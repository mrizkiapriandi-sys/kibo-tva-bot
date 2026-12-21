
const { Client, GatewayIntentBits } = require('discord.js');
const {
  joinVoiceChannel,
  entersState,
  VoiceConnectionStatus
} = require('@discordjs/voice');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const CHANNEL_ID = process.env.VOICE_CHANNEL_ID;

client.once('ready', async () => {
  console.log(`KIBO TVA aktif sebagai ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    if (!channel || !channel.isVoiceBased()) {
      throw new Error('Voice channel tidak ditemukan.');
    }

    const connection = joinVoiceChannel({
      channelId: channel.id,
      guildId: channel.guild.id,
      adapterCreator: channel.guild.voiceAdapterCreator,
      selfDeaf: true,
      selfMute: true
    });

    await entersState(
      connection,
      VoiceConnectionStatus.Ready,
      30000
    );

    console.log('KIBO TVA berhasil masuk voice channel!');
  } catch (error) {
    console.error('Gagal masuk voice:', error);
  }
});

client.login(process.env.DISCORD_TOKEN);
