export const LOCALES = ['en-us', 'pt-br'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en-us'

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  'en-us': 'en-US',
  'pt-br': 'pt-BR',
}

export const LOCALE_OG_LOCALE: Record<Locale, string> = {
  'en-us': 'en_US',
  'pt-br': 'pt_BR',
}

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale)
}
