import { DEFAULT_LOCALE, isValidLocale, type Locale } from './config'

// Maps generic primary language subtags (e.g., `pt-PT`, `en-GB`) to our supported regional locales.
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

  // Ignore empty entries and wildcard `*` tags so fallback order stays deterministic.
  if (!tag || tag === '*') {
    return null
  }

  // RFC 9110 defaults omitted quality weights to 1.0.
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

/**
 * Parses an HTTP `Accept-Language` header and returns the highest-priority supported locale.
 *
 * Ranks tags by quality weight (`q`), checking exact regional matches first and then falling
 * back to the primary language subtag (e.g., `pt-PT` -> `pt-br`).
 *
 * @param header - Raw `Accept-Language` header value, or `null` when absent.
 * @returns The best matching {@link Locale}, or `null` if no tag matches.
 */
export function parseAcceptLanguage(header: string | null): Locale | null {
  if (!header) {
    return null
  }

  const parsedTags = header
    .split(',')
    .map(parseLanguageTag)
    .filter((entry): entry is ParsedLanguageTag => entry !== null)
    // Sort descending by quality weight so the user's preferred language is checked first.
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

/**
 * Resolves the target locale for a request using cookie preference, `Accept-Language`, and default fallback.
 *
 * Resolution priority:
 * 1. Valid `NEXT_LOCALE` cookie value (case-insensitive).
 * 2. Best match from the `Accept-Language` header.
 * 3. {@link DEFAULT_LOCALE}.
 *
 * @param params - Optional persisted cookie locale and `Accept-Language` header.
 * @returns A guaranteed valid {@link Locale}.
 */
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
