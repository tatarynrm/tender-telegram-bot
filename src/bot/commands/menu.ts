import { Context } from "telegraf";

export async function menuCommand(ctx: Context) {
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
