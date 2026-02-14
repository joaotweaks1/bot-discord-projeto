const { Client, GatewayIntentBits, Partials } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const TOKEN = "const TOKEN = process.env.TOKEN;";
const ROLE_NAME = "Membro"; // Nome do cargo que libera acesso
const CHANNEL_ID = "ID_DO_CANAL"; // ID do canal onde estará a mensagem

client.once('ready', () => {
    console.log(`Bot online como ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.content === "!verificar") {
        const msg = await message.channel.send("Clique na reação abaixo para ser verificado ✅");
        await msg.react("✅");
    }
});

client.on('messageReactionAdd', async (reaction, user) => {
    if (user.bot) return;

    if (reaction.emoji.name === "✅") {
        const member = await reaction.message.guild.members.fetch(user.id);
        const role = reaction.message.guild.roles.cache.find(r => r.name === ROLE_NAME);

        if (role) {
            await member.roles.add(role);
            user.send("Você foi verificado com sucesso!");
        }
    }
});

client.login(TOKEN);
