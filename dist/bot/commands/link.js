"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linkCommand = linkCommand;
const db_1 = require("../../db/db");
async function linkCommand(ctx) {
    const args = ctx.state.args ?? [];
    const token = args[0];
    if (!token)
        return ctx.reply("Будь ласка, введіть код після /link");
    try {
        const user = await (0, db_1.getUserByEmailOrToken)(token);
        if (!user)
            return ctx.reply("Помилка: невірний код або користувач не знайдений");
        await (0, db_1.linkTelegram)(user.id, ctx.from.id);
        await ctx.reply(`Telegram успішно прив'язано до користувача ${user.email}`);
    }
    catch (err) {
        console.error(err);
        await ctx.reply("Сталася помилка при прив'язці Telegram");
    }
}
