"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bot = void 0;
const telegraf_1 = require("telegraf");
const dotenv_1 = __importDefault(require("dotenv"));
const link_1 = require("./commands/link");
const menu_1 = require("./commands/menu");
dotenv_1.default.config();
exports.bot = new telegraf_1.Telegraf(process.env.TELEGRAM_BOT_TOKEN);
// Команди
exports.bot.start((ctx) => ctx.reply("Вітаю! Напишіть /menu для меню"));
exports.bot.command("link", link_1.linkCommand);
exports.bot.command("menu", menu_1.menuCommand);
