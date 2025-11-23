export const i18n = {
  defaultLocale: 'en',
  locales: ['en', 'fr', 'ar', 'ru'],
  langDirection: {
    en: 'ltr',
    fr: 'ltr',
    ar: 'rtl',
    ru: 'ltl'
  }
} as const

export type Locale = (typeof i18n)['locales'][number]
