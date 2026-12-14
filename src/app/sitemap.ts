import type { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'

import { DEFAULT_LOCALE, LOCALE_HTML_LANG, LOCALES } from '@/i18n/config'
import { resolveSiteOrigin } from '@/utils/site-url'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache'
  cacheLife('max')

  const origin = resolveSiteOrigin()
  const lastModified = new Date()

  const languages = {
    ...Object.fromEntries(
      LOCALES.map((locale) => [
        LOCALE_HTML_LANG[locale],
        `${origin}/${locale}`,
      ]),
    ),
    'x-default': `${origin}/${DEFAULT_LOCALE}`,
  }

  return LOCALES.map((locale) => ({
    url: `${origin}/${locale}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: {
      languages,
    },
  }))
}
