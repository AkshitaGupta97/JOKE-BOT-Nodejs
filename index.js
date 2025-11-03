//const TelegramBot = require('node-telegram-bot-api'); // Import the Telegram Bot API
//const TOKEN = `8407657120:AAHUN7FbXl7YfanmKXoB6mKPiR3_cKKm0YM`
//https://web.telegram.org/a/#8407657120

/*
require('dotenv').config(); // Load environment variables from .env file
const BOT_TOKEN = process.env.BOT_TOKEN; // Get the bot token from environment variables
console.log("Bot Token:", BOT_TOKEN); // Log the bot token to verify it's loaded correctly
*/

const TelegramBot = require('node-telegram-bot-api'); // Import the Telegram Bot API
const dotenv = require('dotenv');
dotenv.config(); // Load environment variables from .env file

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, {polling: true}); // Create a new bot instance with polling enabled 

bot.on('message', (msg) => {
    console.log("Received message:", msg); // Log the received message for debugging
    
    bot.sendMessage(msg.chat.id, 'Hello! This is a joke bot.'); // Respond to the user
}); // Listen for incoming messages

