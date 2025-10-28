"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const bot_1 = require("../bot/bot");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
const PORT = Number(process.env.PORT) || 4001;
const WEBHOOK_PATH = `/webhook/${process.env.TELEGRAM_BOT_TOKEN}`;
// Webhook endpoint
app.post(WEBHOOK_PATH, async (req, res) => {
    try {
        await bot_1.bot.handleUpdate(req.body);
        res.sendStatus(200);
    }
    catch (err) {
        console.error("Webhook error:", err);
        res.sendStatus(500);
    }
});
// Локальна перевірка
app.get("/", (_, res) => res.send("Server is running!"));
app.post("/send-message", async (req, res) => {
    try {
        const { telegramid, message } = req.body;
        if (!telegramid || !message) {
            return res
                .status(400)
                .json({ ok: false, error: "Missing telegramId or message" });
        }
        // ✅ Надсилаємо повідомлення через Telegram бота
        await bot_1.bot.telegram.sendMessage(telegramid, message);
        return res.json({ ok: true, message: "Message sent successfully" });
    }
    catch (error) {
        console.error("Error sending Telegram message:", error.message || error);
        return res.status(500).json({ ok: false, error: "Failed to send message" });
    }
});
// Запуск сервера та встановлення webhook
app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    const webhookUrl = `${process.env.WEBHOOK_BASE_URL}${WEBHOOK_PATH}`;
    await bot_1.bot.telegram.setWebhook(webhookUrl);
    console.log(`Webhook встановлено: ${webhookUrl}`);
});
