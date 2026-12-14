// Canonical lowercase URL route segments supported by the `[lang]` App Router segment.
export const LOCALES = ['en-us', 'pt-br'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en-us'

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

// Persist the user's explicit locale choice for one year.
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

// BCP 47 values formatted for the `<html lang="...">` attribute.
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  'en-us': 'en-US',
  'pt-br': 'pt-BR',
}

// Underscore-delimited values required by Open Graph `og:locale` metadata.
export const LOCALE_OG_LOCALE: Record<Locale, string> = {
  'en-us': 'en_US',
  'pt-br': 'pt_BR',
}

/**
 * Type guard that verifies whether an arbitrary string is a supported lowercase {@link Locale}.
 *
 * @param value - Candidate locale segment or cookie value.
 * @returns `true` if `value` is included in {@link LOCALES}.
 */
export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale)
}
