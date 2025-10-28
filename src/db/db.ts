import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  user: process.env.POSTGRES_USER!,
  host: process.env.POSTGRES_HOST!,
  database: process.env.POSTGRES_DB!,
  password: process.env.POSTGRES_PASSWORD!,
  port: Number(process.env.POSTGRES_PORT),
});

export async function getUserByEmailOrToken(tokenOrEmail: string) {
  const res = await pool.query(
    `SELECT * FROM usr WHERE email = $1 OR telegram_token = $2`,
    [tokenOrEmail, tokenOrEmail]
  );
  return res.rows[0];
}

export async function linkTelegram(userId: number, telegramId: number) {
  await pool.query(
    `UPDATE usr SET telegramid = $1, telegram_token = NULL WHERE id = $2`,
    [telegramId, userId]
  );
}
