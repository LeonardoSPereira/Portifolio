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
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

export interface HeaderContactLinks {
  githubUrl?: string
  linkedinUrl?: string
  contactEmail?: string
}

interface HeaderMobileDrawerProps {
  locale: Locale
  activeSection: NavSectionId
  onSelectSection: (id: NavSectionId) => void
  dict: Dictionary['header']
  languageSwitcherLabels: Dictionary['languageSwitcher']
  contactLinks?: HeaderContactLinks
}

export function HeaderMobileDrawer({
  locale,
  activeSection,
  onSelectSection,
  dict,
  languageSwitcherLabels,
  contactLinks,
}: HeaderMobileDrawerProps) {
  const [open, setOpen] = useState(false)

  const githubUrl = contactLinks?.githubUrl
  const linkedinUrl = contactLinks?.linkedinUrl
  const contactEmail = contactLinks?.contactEmail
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
          className="border-accent-faint bg-glass text-primary hover:border-accent-subtle hover:bg-accent-subtle hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <Equal aria-hidden="true" className="size-4" />
        </SheetTrigger>

        <SheetContent
          side="right"
          showCloseButton={false}
          className="border-accent-faint bg-canvas flex h-full w-full max-w-sm flex-col justify-between gap-0 border-l p-0"
        >
          <SheetTitle className="sr-only">{dict.navAriaLabel}</SheetTitle>

          <div className="flex flex-col">
            <div className="border-accent-faint flex h-16 items-center justify-between border-b px-5">
              <HeaderBrand
                locale={locale}
                ariaLabel={dict.brandAriaLabel}
                onNavigate={handleClose}
              />
              <SheetClose
                aria-label={dict.closeMenu}
                className="border-accent-faint bg-glass text-primary hover:border-accent-subtle hover:bg-accent-subtle hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              >
                <X aria-hidden="true" className="size-4" />
              </SheetClose>
            </div>

            <nav
              aria-label={dict.navAriaLabel}
              className="flex flex-col gap-2 px-5 pt-8 pb-6"
            >
              <p className="type-mono-micro text-muted font-bold tracking-widest">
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
            <div className="bg-accent-subtle h-px w-full" aria-hidden="true" />

            <div className="flex items-center justify-between">
              <span className="type-mono-micro text-muted tracking-widest">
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

            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                onClick={handleClose}
                className={cn(buttonVariants(), 'w-full')}
              >
                <span>{dict.cta}</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}

            {hasSocialLinks && (
              <div className="type-mono-micro text-secondary flex items-center justify-center gap-2">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary inline-flex min-h-11 items-center gap-1 px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
                    className="hover:text-primary inline-flex min-h-11 items-center gap-1 px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
