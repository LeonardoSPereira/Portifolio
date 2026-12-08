'use client'

import { MotionConfig } from 'motion/react'

import { HeaderBrand } from '@/components/header/header-brand'
import { HeaderMobileDrawer } from '@/components/header/header-mobile-drawer'
import { HeaderNavItem } from '@/components/header/header-nav-item'
import { NAV_SECTION_IDS } from '@/components/header/nav-items'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useActiveSection } from '@/hooks/use-active-section'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'

interface SiteHeaderProps {
  locale: Locale
  dict: Dictionary['header']
  languageSwitcherLabels: Dictionary['languageSwitcher']
}

export function SiteHeader({
  locale,
  dict,
  languageSwitcherLabels,
}: SiteHeaderProps) {
  const { activeSection, selectSection } = useActiveSection('home')

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50 w-full border-b border-accent-faint bg-canvas/90 backdrop-blur-md lg:border-b-0 lg:bg-transparent lg:bg-linear-to-b lg:from-void/90 lg:via-canvas/70 lg:to-canvas/15">
        <div className="flex items-center justify-between px-5 py-3.5 md:px-8 lg:px-16 lg:py-4 xl:px-40">
          <HeaderBrand locale={locale} ariaLabel={dict.brandAriaLabel} />

          <nav
            aria-label={dict.navAriaLabel}
            className="hidden items-center gap-1 rounded-full border border-accent-faint bg-glass px-1.5 py-1 md:flex lg:border-accent-subtle lg:px-2"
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
            />
          </div>
        </div>
      </header>
    </MotionConfig>
  )
}
