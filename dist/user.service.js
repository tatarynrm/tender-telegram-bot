"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const users = [
    { id: 1, email: 'user1@example.com' },
    { id: 2, email: 'user2@example.com' },
];
exports.userService = {
    linkTelegram: (telegramId, token) => {
        const user = users.find(u => u.telegramToken === token);
        if (!user)
            throw new Error('Невірний токен');
        user.telegramId = telegramId;
        user.telegramToken = undefined;
        return user;
    },
    generateTelegramToken: (userId) => {
        const user = users.find(u => u.id === userId);
        if (!user)
            throw new Error('User not found');
        const token = Math.floor(100000 + Math.random() * 900000).toString();
        user.telegramToken = token;
        return token;
    },
    getUserByTelegramId: (telegramId) => users.find(u => u.telegramId === telegramId),
};
