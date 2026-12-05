
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} is online!`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    message.reply("Pong! I'm online.");
  }

  if (message.content === "!hello") {
    message.reply(`Hey ${message.author.username}!`);
  }

  if (message.content === "!help") {
    message.reply(
      "**BOT COMMANDS**\n" +
      "`!ping` Check if I'm online\n" +
      "`!hello` Say hello\n" +
      "`!help` Show commands"
    );
  }
});

// We will connect the bot securely when we set up hosting.

