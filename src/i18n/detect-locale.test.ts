import { describe, expect, it } from 'vitest'

import { parseAcceptLanguage, resolveLocale } from './detect-locale'

describe('parseAcceptLanguage', () => {
  it('returns null for null or empty headers', () => {
    expect(parseAcceptLanguage(null)).toBeNull()
    expect(parseAcceptLanguage('')).toBeNull()
    expect(parseAcceptLanguage('*')).toBeNull()
  })

  it('matches exact supported locales case-insensitively', () => {
    expect(parseAcceptLanguage('pt-BR,pt;q=0.9,en-US;q=0.8')).toBe('pt-br')
    expect(parseAcceptLanguage('en-US,en;q=0.9')).toBe('en-us')
  })

  it('sorts entries by quality factor descending', () => {
    expect(parseAcceptLanguage('en-US;q=0.7, pt-BR;q=0.9')).toBe('pt-br')
    expect(parseAcceptLanguage('fr-FR;q=0.9, en;q=0.8, pt;q=0.5')).toBe('en-us')
  })

  it('falls back to primary language subtags and ignores invalid quality values', () => {
    expect(parseAcceptLanguage('pt-PT;q=invalid')).toBe('pt-br')
    expect(parseAcceptLanguage('en-GB;q=0.8')).toBe('en-us')
  })

  it('returns null when no language matches', () => {
    expect(parseAcceptLanguage('es-ES,fr;q=0.8,de;q=0.5')).toBeNull()
  })
})

describe('resolveLocale', () => {
  it('prioritizes a valid cookie over Accept-Language', () => {
    expect(
      resolveLocale({
        cookieLocale: 'pt-BR',
        acceptLanguage: 'en-US,en;q=0.9',
      }),
    ).toBe('pt-br')
  })

  it('falls back to Accept-Language when cookie is missing or invalid', () => {
    expect(
      resolveLocale({
        cookieLocale: 'fr-fr',
        acceptLanguage: 'pt-BR,pt;q=0.9',
      }),
    ).toBe('pt-br')
  })

  it('falls back to default en-us when neither cookie nor header matches', () => {
    expect(
      resolveLocale({
        cookieLocale: undefined,
        acceptLanguage: 'de-DE,fr;q=0.8',
      }),
    ).toBe('en-us')
    expect(resolveLocale({})).toBe('en-us')
  })
})
