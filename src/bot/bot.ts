import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import { linkCommand } from "./commands/link";
import { menuCommand } from "./commands/menu";

dotenv.config();

export const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);

// Команди
bot.start((ctx) => ctx.reply("Вітаю! Напишіть /menu для меню"));
bot.command("link", linkCommand);
bot.command("menu", menuCommand);
