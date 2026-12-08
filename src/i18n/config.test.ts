import { describe, expect, it } from 'vitest'

import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
  LOCALE_HTML_LANG,
  LOCALE_OG_LOCALE,
  LOCALES,
} from './config'

describe('i18n config', () => {
  it('exposes the supported locales and default fallback', () => {
    expect(LOCALES).toEqual(['en-us', 'pt-br'])
    expect(DEFAULT_LOCALE).toBe('en-us')
    expect(LOCALE_COOKIE_NAME).toBe('NEXT_LOCALE')
    expect(LOCALE_COOKIE_MAX_AGE).toBe(60 * 60 * 24 * 365)
    expect(LOCALE_HTML_LANG).toEqual({ 'en-us': 'en-US', 'pt-br': 'pt-BR' })
    expect(LOCALE_OG_LOCALE).toEqual({ 'en-us': 'en_US', 'pt-br': 'pt_BR' })
  })

  it('validates supported and unsupported locales', () => {
    expect(isValidLocale('en-us')).toBe(true)
    expect(isValidLocale('pt-br')).toBe(true)
    expect(isValidLocale('pt-BR')).toBe(false)
    expect(isValidLocale('fr-fr')).toBe(false)
    expect(isValidLocale('')).toBe(false)
  })
})
