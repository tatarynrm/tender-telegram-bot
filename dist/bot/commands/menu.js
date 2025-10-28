"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuCommand = menuCommand;
async function menuCommand(ctx) {
    await ctx.reply("Оберіть дію:", {
        reply_markup: {
            keyboard: [
                [{ text: "📊 Статистика" }, { text: "⚙️ Налаштування" }],
                [{ text: "ℹ️ Інформація" }],
            ],
            resize_keyboard: true,
            one_time_keyboard: true,
        },
    });
}
