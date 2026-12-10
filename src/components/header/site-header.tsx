'use client'

import { MotionConfig } from 'motion/react'

import { HeaderBrand } from '@/components/header/header-brand'
import {
  type HeaderContactLinks,
  HeaderMobileDrawer,
} from '@/components/header/header-mobile-drawer'
import { HeaderNavItem } from '@/components/header/header-nav-item'
import { NAV_SECTION_IDS } from '@/components/header/nav-items'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useActiveSection } from '@/hooks/use-active-section'
import { useScrollThreshold } from '@/hooks/use-scroll-threshold'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

const HEADER_REVEAL_SCROLL_THRESHOLD = 80

interface SiteHeaderProps {
  locale: Locale
  dict: Dictionary['header']
  languageSwitcherLabels: Dictionary['languageSwitcher']
  contactLinks?: HeaderContactLinks
}

export function SiteHeader({
  locale,
  dict,
  languageSwitcherLabels,
  contactLinks,
}: SiteHeaderProps) {
  const { activeSection, selectSection } = useActiveSection('home')
  const isRevealed = useScrollThreshold(HEADER_REVEAL_SCROLL_THRESHOLD)

  return (
    <MotionConfig reducedMotion="user">
      <header
        data-revealed={isRevealed}
        className={cn(
          'border-accent-faint bg-canvas/90 lg:from-void/90 lg:via-canvas/70 lg:to-canvas/15 fixed inset-x-0 top-0 z-50 w-full border-b backdrop-blur-md transition-[translate,opacity] duration-300 ease-out focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:transition-none lg:border-b-0 lg:bg-transparent lg:bg-linear-to-b',
          isRevealed
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0 focus-within:pointer-events-auto',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 md:px-8 lg:h-18 lg:px-12 xl:px-16 2xl:px-20">
          <HeaderBrand locale={locale} ariaLabel={dict.brandAriaLabel} />

          <nav
            aria-label={dict.navAriaLabel}
            className="border-accent-faint bg-glass lg:border-accent-subtle hidden items-center gap-1 rounded-full border px-1.5 py-1 md:flex lg:px-2"
          >
            {NAV_SECTION_IDS.map((id) => (
              <HeaderNavItem
                key={id}
                id={id}
                label={dict.sections[id].short}
                isActive={activeSection === id}
                onSelect={selectSection}
              />
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            <LanguageSwitcher
              currentLocale={locale}
              labels={languageSwitcherLabels}
              activeSection={activeSection}
              variant="compact"
              className="lg:hidden"
            />
            <LanguageSwitcher
              currentLocale={locale}
              labels={languageSwitcherLabels}
              activeSection={activeSection}
              variant="expanded"
              layoutId="desktop-header-language-active"
              className="hidden lg:inline-flex"
            />
            <HeaderMobileDrawer
              locale={locale}
              activeSection={activeSection}
              onSelectSection={selectSection}
              dict={dict}
              languageSwitcherLabels={languageSwitcherLabels}
              contactLinks={contactLinks}
            />
          </div>
        </div>
      </header>
    </MotionConfig>
  )
}
