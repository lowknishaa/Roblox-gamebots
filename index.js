
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on("guildMemberAdd", (member) => {
  const channel = member.guild.channels.cache.find(
    channel => channel.name === "welcome"
  );
client.on("guildMemberAdd", async (member) => {
  const channel = member.guild.channels.cache.find(
  ch => ch.name.toLowerCase() === "welcome"
);
console.log("NEW MEMBER JOINED:", member.user.tag);
  if (!channel) {
    console.log("Welcome channel not found!");
    return;
  }

  try {
   client.on("guildMemberAdd", async (member) => {
  console.log("NEW MEMBER:", member.user.tag);

  console.log("AVAILABLE CHANNELS:");

  member.guild.channels.cache.forEach(channel => {
    console.log(channel.name, channel.id);
  });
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

