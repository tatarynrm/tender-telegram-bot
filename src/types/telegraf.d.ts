import 'telegraf';

declare module 'telegraf' {
  interface Context {
    state: {
      text?: string;
      args?: string[];
      [k: string]: any;
    }
  }
}