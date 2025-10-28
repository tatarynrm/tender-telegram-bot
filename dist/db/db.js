"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.getUserByEmailOrToken = getUserByEmailOrToken;
exports.linkTelegram = linkTelegram;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.pool = new pg_1.Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    port: Number(process.env.POSTGRES_PORT),
});
async function getUserByEmailOrToken(tokenOrEmail) {
    const res = await exports.pool.query(`SELECT * FROM usr WHERE email = $1 OR telegram_token = $2`, [tokenOrEmail, tokenOrEmail]);
    return res.rows[0];
}
async function linkTelegram(userId, telegramId) {
    await exports.pool.query(`UPDATE usr SET telegramid = $1, telegram_token = NULL WHERE id = $2`, [telegramId, userId]);
}
