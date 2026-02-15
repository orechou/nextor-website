type Messages = typeof import('../../messages/zh.json');

declare global {
  interface IntlMessages extends Messages {}
}

export {};
