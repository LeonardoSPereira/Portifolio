import { notFound } from 'next/navigation'
import { lang } from 'next/root-params'

import { isValidLocale, type Locale } from './config'
import type enUsDictionary from './dictionaries/en-us.json'

export type Dictionary = typeof enUsDictionary

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  'en-us': () =>
    import('./dictionaries/en-us.json').then((module) => module.default),
  'pt-br': () =>
    import('./dictionaries/pt-br.json').then((module) => module.default),
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]()
}

export async function getCurrentDictionary(): Promise<Dictionary> {
  const locale = await lang()

  if (!isValidLocale(locale)) {
    notFound()
  }

  return getDictionary(locale)
}
