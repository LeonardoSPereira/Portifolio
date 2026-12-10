'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { NavSectionId } from '@/components/header/nav-items'
import { type Locale, LOCALE_HTML_LANG, LOCALES } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  currentLocale: Locale
  labels: Dictionary['languageSwitcher']
  activeSection?: NavSectionId
  variant?: 'compact' | 'expanded'
  layoutId?: string
  className?: string
}

function buildLocalizedPathname(
  pathname: string,
  currentLocale: Locale,
  targetLocale: Locale,
  activeSection?: NavSectionId,
) {
  let localizedPath: string

  if (pathname === `/${currentLocale}`) {
    localizedPath = `/${targetLocale}`
  } else if (pathname.startsWith(`/${currentLocale}/`)) {
    localizedPath = pathname.replace(`/${currentLocale}/`, `/${targetLocale}/`)
  } else {
    localizedPath = `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
  }

  if (activeSection && localizedPath === `/${targetLocale}`) {
    return `${localizedPath}#${activeSection}`
  }

  return localizedPath
}

export function LanguageSwitcher({
  currentLocale,
  labels,
  activeSection,
  variant = 'expanded',
  layoutId = 'language-switcher-active',
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname()

  if (variant === 'compact') {
    const nextLocale =
      LOCALES.find((locale) => locale !== currentLocale) ?? currentLocale
    const href = buildLocalizedPathname(
      pathname,
      currentLocale,
      nextLocale,
      activeSection,
    )
    const nextHtmlLang = LOCALE_HTML_LANG[nextLocale]
    const nextLanguageName = labels[`${nextLocale}-name`]

    return (
      <Link
        href={href}
        hrefLang={nextHtmlLang}
        lang={LOCALE_HTML_LANG[currentLocale]}
        aria-label={`${labels.label}: ${nextLanguageName}`}
        className={cn(
          'type-mono-micro border-accent-faint bg-glass text-accent hover:border-accent-subtle hover:bg-accent-subtle inline-flex size-11 items-center justify-center rounded-full border font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
          className,
        )}
      >
        {labels[currentLocale]}
      </Link>
    )
  }

  return (
    <div
      role="group"
      aria-label={labels.label}
      className={cn(
        'border-accent-faint bg-glass inline-flex items-center gap-1 rounded-full border p-1',
        className,
      )}
    >
      {LOCALES.map((locale) => {
        const isActive = locale === currentLocale
        const href = buildLocalizedPathname(
          pathname,
          currentLocale,
          locale,
          activeSection,
        )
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
              'type-mono-micro relative inline-flex min-h-8 items-center justify-center rounded-full px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
              isActive
                ? 'text-primary font-bold'
                : 'text-muted hover:text-primary',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="bg-foreground/10 absolute inset-0 rounded-full"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{labels[locale]}</span>
          </Link>
        )
      })}
    </div>
  )
}
