interface User {
  id: number;
  email: string;
  telegramId?: number;
  telegramToken?: string;
}

const users: User[] = [
  { id: 1, email: 'user1@example.com' },
  { id: 2, email: 'user2@example.com' },
];

export const userService = {
  linkTelegram: (telegramId: number, token: string) => {
    const user = users.find(u => u.telegramToken === token);
    if (!user) throw new Error('Невірний токен');
    user.telegramId = telegramId;
    user.telegramToken = undefined;
    return user;
  },

  generateTelegramToken: (userId: number) => {
    const user = users.find(u => u.id === userId);
    if (!user) throw new Error('User not found');
    const token = Math.floor(100000 + Math.random() * 900000).toString();
    user.telegramToken = token;
    return token;
  },

  getUserByTelegramId: (telegramId: number) => users.find(u => u.telegramId === telegramId),
};
