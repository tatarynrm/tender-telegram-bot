import { Context } from "telegraf";
import { getUserByEmailOrToken, linkTelegram } from "../../db/db";

export async function linkCommand(ctx: Context) {
  const args = ctx.state.args ?? [];
  const token = args[0];
  if (!token) return ctx.reply("Будь ласка, введіть код після /link");

  try {
    const user = await getUserByEmailOrToken(token);
    if (!user)
      return ctx.reply("Помилка: невірний код або користувач не знайдений");

    await linkTelegram(user.id, ctx.from!.id);
    await ctx.reply(`Telegram успішно прив'язано до користувача ${user.email}`);
  } catch (err) {
    console.error(err);
    await ctx.reply("Сталася помилка при прив'язці Telegram");
  }
}
