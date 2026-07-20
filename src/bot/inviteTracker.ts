import { Client, GatewayIntentBits, Guild } from 'discord.js';

// Load environment variables from .env if running standalone via tsx
import * as dotenv from 'dotenv';
dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildInvites,
  ],
});

// Global cache: Maps invite code to its use count
const invitesCache = new Map<string, number>();

client.once('ready', async () => {
  console.log(`Bot logged in as ${client.user?.tag}`);

  const guildId = process.env.DISCORD_GUILD_ID;
  if (!guildId) {
    console.error('Missing DISCORD_GUILD_ID in environment variables.');
    return;
  }

  try {
    const guild = await client.guilds.fetch(guildId);
    if (!guild) {
      console.error(`Guild not found for ID: ${guildId}`);
      return;
    }

    // Fetch all current invites and cache their uses
    const invites = await guild.invites.fetch();
    invites.forEach((invite) => {
      invitesCache.set(invite.code, invite.uses || 0);
    });

    console.log(`Successfully cached ${invites.size} invites.`);
  } catch (error) {
    console.error('Failed to fetch initial invites:', error);
  }
});

client.on('guildMemberAdd', async (member) => {
  console.log(`New member joined: ${member.user.tag}`);

  const guild = member.guild;
  if (guild.id !== process.env.DISCORD_GUILD_ID) return;

  try {
    // Fetch the updated list of invites
    const updatedInvites = await guild.invites.fetch();

    // Find the invite that was used by comparing uses against our cache
    const usedInvite = updatedInvites.find((inv) => {
      const cachedUses = invitesCache.get(inv.code) || 0;
      return (inv.uses || 0) > cachedUses;
    });

    // Update the cache with the new counts
    updatedInvites.forEach((invite) => {
      invitesCache.set(invite.code, invite.uses || 0);
    });

    if (usedInvite) {
      console.log(`Member joined using invite code: ${usedInvite.code}`);

      // If the used invite code matches our target code
      if (usedInvite.code === 'ZK2Pz4Nqy') {
        const vipRoleId = process.env.DISCORD_VIP_ROLE_ID;
        
        if (!vipRoleId) {
          console.error('Missing DISCORD_VIP_ROLE_ID in environment variables.');
          return;
        }

        const role = guild.roles.cache.get(vipRoleId) || await guild.roles.fetch(vipRoleId).catch(() => null);

        if (role) {
          await member.roles.add(role);
          console.log(`Assigned VIP role to ${member.user.tag}.`);
        } else {
          console.error(`VIP Role not found for ID: ${vipRoleId}`);
        }
      }
    } else {
      console.log(`Could not determine which invite was used for ${member.user.tag}.`);
    }
  } catch (error) {
    console.error('Error handling guildMemberAdd event:', error);
  }
});

// Login
const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  console.error('Missing DISCORD_BOT_TOKEN in environment variables.');
  process.exit(1);
}

client.login(token);
