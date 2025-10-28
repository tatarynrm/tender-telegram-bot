import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { bot } from "../bot/bot";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 4001;
const WEBHOOK_PATH = `/webhook/${process.env.TELEGRAM_BOT_TOKEN}`;

// Webhook endpoint
app.post(WEBHOOK_PATH, async (req, res) => {
  try {
    await bot.handleUpdate(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook error:", err);
    res.sendStatus(500);
  }
});

// Локальна перевірка
app.get("/", (_, res) => res.send("Server is running!"));

app.post("/send-message", async (req: Request, res: Response) => {
  try {
    const { telegramid, message } = req.body;

    if (!telegramid || !message) {
      return res
        .status(400)
        .json({ ok: false, error: "Missing telegramId or message" });
    }

    // ✅ Надсилаємо повідомлення через Telegram бота
    await bot.telegram.sendMessage(telegramid, message);

    return res.json({ ok: true, message: "Message sent successfully" });
  } catch (error: any) {
    console.error("Error sending Telegram message:", error.message || error);
    return res.status(500).json({ ok: false, error: "Failed to send message" });
  }
});
// Запуск сервера та встановлення webhook
app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  const webhookUrl = `${process.env.WEBHOOK_BASE_URL}${WEBHOOK_PATH}`;
  await bot.telegram.setWebhook(webhookUrl);
  console.log(`Webhook встановлено: ${webhookUrl}`);
});
