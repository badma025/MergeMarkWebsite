import { NextResponse } from "next/server";

export async function GET() {
  const channelId = process.env.DISCORD_CHANNEL_ID;
  const botToken = process.env.DISCORD_BOT_TOKEN;

  if (!channelId || !botToken) {
    return NextResponse.json(
      { error: "Server configuration error: Missing Discord credentials." },
      { status: 500 }
    );
  }

  try {
    // 1. First, fetch the channel to get its guild_id
    const channelRes = await fetch(`https://discord.com/api/v10/channels/${channelId}`, {
      headers: { Authorization: `Bot ${botToken}` },
      next: { revalidate: 3600 } // Cache channel info for 1 hour
    });

    if (!channelRes.ok) {
      const errorData = await channelRes.json().catch(() => null);
      console.error("Discord Channel API Error:", errorData || channelRes.statusText);
      return NextResponse.json(
        { 
          error: "Failed to fetch channel from Discord. Check if the channel ID is correct and the bot has permissions.", 
          details: errorData || channelRes.statusText 
        },
        { status: channelRes.status }
      );
    }

    const channelData = await channelRes.json();
    const guildId = channelData.guild_id;

    if (!guildId) {
      return NextResponse.json({ error: "Channel is not part of a server/guild." }, { status: 400 });
    }

    // 2. Fetch all active threads in the guild
    const threadsRes = await fetch(`https://discord.com/api/v10/guilds/${guildId}/threads/active`, {
      headers: { Authorization: `Bot ${botToken}` },
      next: { revalidate: 60 } // Cache active threads for 60 seconds
    });

    if (!threadsRes.ok) {
      const errorData = await threadsRes.json().catch(() => null);
      console.error("Discord Threads API Error:", errorData || threadsRes.statusText);
      return NextResponse.json(
        { 
          error: "Failed to fetch active threads from Discord.", 
          details: errorData || threadsRes.statusText 
        },
        { status: threadsRes.status }
      );
    }

    const threadsData = await threadsRes.json();

    // 3. Filter to only include threads from our specific forum channel
    const forumThreads = threadsData.threads?.filter((thread: any) => thread.parent_id === channelId) || [];
    
    // 4. Fetch the starter message for each thread concurrently to get reaction/upvote counts
    const threadsWithUpvotes = await Promise.all(
      forumThreads.map(async (thread: any) => {
        try {
          const msgRes = await fetch(`https://discord.com/api/v10/channels/${thread.id}/messages/${thread.id}`, {
            headers: { Authorization: `Bot ${botToken}` },
            next: { revalidate: 60 } // Cache message data for 60 seconds
          });
          
          let upvotes = 0;
          if (msgRes.ok) {
            const msgData = await msgRes.json();
            
            if (msgData.reactions && msgData.reactions.length > 0) {
              // Look for a standard thumbs up, or fallback to the most used reaction (usually the upvote)
              const upvoteReaction = msgData.reactions.find((r: any) => r.emoji.name === "👍");
              
              if (upvoteReaction) {
                upvotes = upvoteReaction.count;
              } else {
                // If no standard thumbs up, just take the highest reaction count as the upvote count
                upvotes = Math.max(...msgData.reactions.map((r: any) => r.count));
              }
            }
          }
          
          return { ...thread, upvotes };
        } catch (e) {
          console.error(`Failed to fetch starter message for thread ${thread.id}`);
          return { ...thread, upvotes: 0 };
        }
      })
    );

    // 5. Sort the threads by upvotes in descending order
    threadsWithUpvotes.sort((a, b) => b.upvotes - a.upvotes);

    return NextResponse.json({ 
      threads: threadsWithUpvotes,
      availableTags: channelData.available_tags || [],
    });
  } catch (error) {
    console.error("Error fetching Discord threads:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while fetching threads." },
      { status: 500 }
    );
  }
}
