import { type NextRequest, NextResponse } from 'next/server'

import {
  isValidLocale,
  type Locale,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
} from '@/i18n/config'
import { resolveLocale } from '@/i18n/detect-locale'

const LOCALE_COOKIE_OPTIONS = {
  path: '/',
  maxAge: LOCALE_COOKIE_MAX_AGE,
  sameSite: 'lax' as const,
}

function extractLocaleFromPathname(pathname: string): {
  rawSegment: string
  locale: Locale
} | null {
  const firstSegment = pathname.split('/')[1]

  if (!firstSegment) {
    return null
  }

  const normalized = firstSegment.toLowerCase()

  if (!isValidLocale(normalized)) {
    return null
  }

  return { rawSegment: firstSegment, locale: normalized }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value
  const matched = extractLocaleFromPathname(pathname)

  if (matched) {
    if (matched.rawSegment !== matched.locale) {
      const normalizedUrl = request.nextUrl.clone()
      normalizedUrl.pathname = pathname.replace(
        `/${matched.rawSegment}`,
        `/${matched.locale}`,
      )

      const response = NextResponse.redirect(normalizedUrl)
      response.cookies.set(
        LOCALE_COOKIE_NAME,
        matched.locale,
        LOCALE_COOKIE_OPTIONS,
      )
      return response
    }

    const response = NextResponse.next()

    if (cookieLocale !== matched.locale) {
      response.cookies.set(
        LOCALE_COOKIE_NAME,
        matched.locale,
        LOCALE_COOKIE_OPTIONS,
      )
    }

    return response
  }

  const resolvedLocale = resolveLocale({
    cookieLocale,
    acceptLanguage: request.headers.get('accept-language'),
  })

  const redirectUrl = request.nextUrl.clone()
  redirectUrl.pathname =
    pathname === '/' ? `/${resolvedLocale}` : `/${resolvedLocale}${pathname}`

  const response = NextResponse.redirect(redirectUrl)
  response.cookies.set(
    LOCALE_COOKIE_NAME,
    resolvedLocale,
    LOCALE_COOKIE_OPTIONS,
  )

  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|_vercel|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2)$).*)',
  ],
}
