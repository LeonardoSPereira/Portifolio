'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { type Locale, LOCALE_HTML_LANG, LOCALES } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  currentLocale: Locale
  labels: Dictionary['languageSwitcher']
}

function buildLocalizedPathname(
  pathname: string,
  currentLocale: Locale,
  targetLocale: Locale,
) {
  if (pathname === `/${currentLocale}`) {
    return `/${targetLocale}`
  }

  if (pathname.startsWith(`/${currentLocale}/`)) {
    return pathname.replace(`/${currentLocale}/`, `/${targetLocale}/`)
  }

  return `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}

export function LanguageSwitcher({
  currentLocale,
  labels,
}: LanguageSwitcherProps) {
  const pathname = usePathname()

  return (
    <nav
      aria-label={labels.label}
      className="inline-flex items-center gap-1 rounded-full border border-accent-faint bg-surface p-1"
    >
      {LOCALES.map((locale) => {
        const isActive = locale === currentLocale
        const href = buildLocalizedPathname(pathname, currentLocale, locale)
        const htmlLang = LOCALE_HTML_LANG[locale]
        const fullName = labels[`${locale}-name`]

        return (
          <Link
            key={locale}
            href={href}
            hrefLang={htmlLang}
            lang={htmlLang}
            aria-label={fullName}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'type-mono-eyebrow rounded-full px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
              isActive
                ? 'bg-accent text-on-accent'
                : 'text-secondary hover:text-primary',
            )}
          >
            {labels[locale]}
          </Link>
        )
      })}
    </nav>
  )
}
