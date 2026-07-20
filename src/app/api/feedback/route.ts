import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "Server configuration error: Missing Discord Webhook URL." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { title, category, feedback } = body;

    if (!title || !feedback) {
      return NextResponse.json(
        { error: "Title and feedback description are required." },
        { status: 400 }
      );
    }

    // Replace these with your actual Discord tag IDs in your environment
    const BUG_TAG_ID = process.env.DISCORD_BUG_TAG_ID || "YOUR_BUG_TAG_ID";
    const FEATURE_TAG_ID = process.env.DISCORD_FEATURE_TAG_ID || "YOUR_FEATURE_TAG_ID";

    const applied_tags = category === "bug" ? [BUG_TAG_ID] : [FEATURE_TAG_ID];

    // Payload structured specifically for Discord Forum channels via Webhook
    const payload = {
      thread_name: title,
      content: feedback,
      applied_tags: applied_tags,
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      console.error("Discord Webhook API Error:", errorData || response.statusText);
      return NextResponse.json(
        { 
          error: "Failed to submit feedback to Discord.", 
          details: errorData || response.statusText 
        },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while submitting feedback." },
      { status: 500 }
    );
  }
}
