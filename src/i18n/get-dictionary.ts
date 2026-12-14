import { notFound } from 'next/navigation'
import { lang } from 'next/root-params'

import { isValidLocale, type Locale } from './config'
import type enUsDictionary from './dictionaries/en-us.json'

// Infer the canonical dictionary shape from `en-us.json` so TypeScript enforces key parity across locales.
export type Dictionary = typeof enUsDictionary

// Dynamic imports keep each locale JSON isolated to the server and loaded only when requested.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  'en-us': () =>
    import('./dictionaries/en-us.json').then((module) => module.default),
  'pt-br': () =>
    import('./dictionaries/pt-br.json').then((module) => module.default),
}

/**
 * Dynamically loads the typed translation dictionary for an explicit locale.
 *
 * @param locale - Validated lowercase locale key.
 * @returns The full localized {@link Dictionary}.
 */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]()
}

/**
 * Resolves the active `[lang]` root parameter via `next/root-params` and loads its dictionary.
 *
 * Triggers Next.js `notFound()` if the route parameter is not a supported locale.
 *
 * @returns The localized {@link Dictionary} for the current request.
 */
export async function getCurrentDictionary(): Promise<Dictionary> {
  const locale = await lang()

  if (!isValidLocale(locale)) {
    notFound()
  }

  return getDictionary(locale)
}
