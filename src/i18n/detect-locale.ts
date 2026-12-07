import { DEFAULT_LOCALE, isValidLocale, type Locale } from './config'

const PRIMARY_SUBTAG_MAP: Record<string, Locale> = {
  en: 'en-us',
  pt: 'pt-br',
}

interface ParsedLanguageTag {
  tag: string
  quality: number
}

function parseLanguageTag(rawEntry: string): ParsedLanguageTag | null {
  const [rawTag, ...params] = rawEntry.trim().split(';')
  const tag = rawTag?.trim().toLowerCase()

  if (!tag || tag === '*') {
    return null
  }

  let quality = 1

  for (const param of params) {
    const [key, value] = param.trim().split('=')

    if (key?.toLowerCase() === 'q' && value) {
      const parsed = Number.parseFloat(value)

      if (!Number.isNaN(parsed)) {
        quality = parsed
      }
    }
  }

  return { tag, quality }
}

export function parseAcceptLanguage(header: string | null): Locale | null {
  if (!header) {
    return null
  }

  const parsedTags = header
    .split(',')
    .map(parseLanguageTag)
    .filter((entry): entry is ParsedLanguageTag => entry !== null)
    .sort((a, b) => b.quality - a.quality)

  for (const { tag } of parsedTags) {
    if (isValidLocale(tag)) {
      return tag
    }

    const primarySubtag = tag.split('-')[0]

    if (primarySubtag && primarySubtag in PRIMARY_SUBTAG_MAP) {
      return PRIMARY_SUBTAG_MAP[primarySubtag]
    }
  }

  return null
}

interface ResolveLocaleParams {
  cookieLocale?: string
  acceptLanguage?: string | null
}

export function resolveLocale({
  cookieLocale,
  acceptLanguage,
}: ResolveLocaleParams): Locale {
  const normalizedCookie = cookieLocale?.toLowerCase()

  if (normalizedCookie && isValidLocale(normalizedCookie)) {
    return normalizedCookie
  }

  const detectedFromHeader = parseAcceptLanguage(acceptLanguage ?? null)

  if (detectedFromHeader) {
    return detectedFromHeader
  }

  return DEFAULT_LOCALE
}
