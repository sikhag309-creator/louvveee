require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log("louvveee is awake 🤍");
});

client.on("messageCreate", async (message) => {
  if (message.content === "!louve") {
    const channel = message.member.voice.channel;

    if (!channel) {
      return message.reply("pehle VC join karo 🤍");
    }

    joinVoiceChannel({
      channelId: channel.id,
      guildId: message.guild.id,
      adapterCreator: message.guild.voiceAdapterCreator
    });

    message.reply("i’m here 🤍");
  }
});

client.login(process.env.TOKEN);
