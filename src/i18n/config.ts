import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zh', 'en'],
  defaultLocale: 'zh',
  localePrefix: 'always'
});

export const localeNames: Record<string, string> = {
  zh: '中文',
  en: 'English'
};
