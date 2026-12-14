import { ImageResponse } from 'next/og'

import { OG_IMAGE_SIZE, OgImageCard } from '@/components/seo/og-image-card'
import { DEFAULT_LOCALE, isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { resolveSiteUrl } from '@/utils/site-url'

export const alt = 'Leonardo Pereira — Portfolio'
export const size = {
  width: OG_IMAGE_SIZE.width,
  height: OG_IMAGE_SIZE.height,
}
export const contentType = 'image/png'

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const resolvedLang = isValidLocale(lang) ? lang : DEFAULT_LOCALE
  const dict = await getDictionary(resolvedLang)
  const host = resolveSiteUrl().host

  return new ImageResponse(
    <OgImageCard
      locale={resolvedLang}
      statusBadge={dict.hero.statusBadge}
      headline={dict.hero.headline.join(' ')}
      description={dict.metadata.description}
      role={dict.metadata.role}
      host={host}
    />,
    {
      ...size,
    },
  )
}
