'use client'

import { ArrowUpRight, Equal, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { HeaderBrand } from '@/components/header/header-brand'
import { HeaderMobileDrawerLink } from '@/components/header/header-mobile-drawer-link'
import {
  NAV_SECTION_IDS,
  type NavSectionId,
} from '@/components/header/nav-items'
import { LanguageSwitcher } from '@/components/language-switcher'
import { buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { env } from '@/env'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface HeaderMobileDrawerProps {
  locale: Locale
  activeSection: NavSectionId
  onSelectSection: (id: NavSectionId) => void
  dict: Dictionary['header']
  languageSwitcherLabels: Dictionary['languageSwitcher']
}

export function HeaderMobileDrawer({
  locale,
  activeSection,
  onSelectSection,
  dict,
  languageSwitcherLabels,
}: HeaderMobileDrawerProps) {
  const [open, setOpen] = useState(false)

  const githubUrl = env.NEXT_PUBLIC_GITHUB_URL
  const linkedinUrl = env.NEXT_PUBLIC_LINKEDIN_URL
  const contactEmail = env.NEXT_PUBLIC_CONTACT_EMAIL
  const hasSocialLinks = Boolean(githubUrl || linkedinUrl)

  function handleClose() {
    setOpen(false)
  }

  function handleSelectSection(id: NavSectionId) {
    onSelectSection(id)
    setOpen(false)
  }

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label={dict.openMenu}
          className="inline-flex size-9 items-center justify-center rounded-full border border-accent-faint bg-glass text-primary transition-colors hover:border-accent-subtle hover:bg-accent-subtle hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <Equal aria-hidden="true" className="size-4" />
        </SheetTrigger>

        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex h-full w-full max-w-sm flex-col justify-between gap-0 border-l border-accent-faint bg-canvas p-0"
        >
          <SheetTitle className="sr-only">{dict.navAriaLabel}</SheetTitle>

          <div className="flex flex-col">
            <div className="flex h-16 items-center justify-between border-b border-accent-faint px-5">
              <HeaderBrand
                locale={locale}
                ariaLabel={dict.brandAriaLabel}
                onNavigate={handleClose}
              />
              <SheetClose
                aria-label={dict.closeMenu}
                className="inline-flex size-9 items-center justify-center rounded-full border border-accent-faint bg-glass text-primary transition-colors hover:border-accent-subtle hover:bg-accent-subtle hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              >
                <X aria-hidden="true" className="size-4" />
              </SheetClose>
            </div>

            <nav
              aria-label={dict.navAriaLabel}
              className="flex flex-col gap-2 px-5 pt-8 pb-6"
            >
              <p className="type-mono-micro font-bold tracking-widest text-muted">
                {dict.mobileNavEyebrow}
              </p>
              <ul className="flex flex-col gap-1.5">
                {NAV_SECTION_IDS.map((id, index) => (
                  <HeaderMobileDrawerLink
                    key={id}
                    id={id}
                    index={index}
                    label={dict.sections[id].mobile}
                    isActive={activeSection === id}
                    onSelect={handleSelectSection}
                  />
                ))}
              </ul>
            </nav>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.14, ease: 'easeOut' }}
            className="flex flex-col gap-5 px-5 pt-5 pb-8"
          >
            <div className="h-px w-full bg-accent-subtle" aria-hidden="true" />

            <div className="flex items-center justify-between">
              <span className="type-mono-micro tracking-widest text-muted">
                {dict.preferences}
              </span>
              <LanguageSwitcher
                currentLocale={locale}
                labels={languageSwitcherLabels}
                activeSection={activeSection}
                variant="expanded"
                layoutId="mobile-drawer-language-active"
              />
            </div>

            <a
              href={`mailto:${contactEmail}`}
              onClick={handleClose}
              className={cn(buttonVariants(), 'w-full')}
            >
              <span>{dict.cta}</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>

            {hasSocialLinks && (
              <div className="type-mono-micro flex items-center justify-center gap-5 text-secondary">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
