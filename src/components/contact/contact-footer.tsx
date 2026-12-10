import { ArrowUpRight } from 'lucide-react'

import type { Dictionary } from '@/i18n/get-dictionary'

interface ContactFooterProps {
  footer: Dictionary['contact']['footer']
  currentYear: number
  email: string
  mailtoHref: string
  githubUrl?: string
  linkedinUrl?: string
}

export function ContactFooter({
  footer,
  currentYear,
  email,
  mailtoHref,
  githubUrl,
  linkedinUrl,
}: ContactFooterProps) {
  const copyrightText = footer.copyright.replace('{year}', String(currentYear))

  return (
    <footer className="relative z-10 mx-auto w-full max-w-400">
      <div className="flex flex-col-reverse items-center justify-between gap-4 py-6 font-mono text-xs md:flex-row">
        <p className="text-secondary text-center md:text-left">
          <span className="hidden lg:inline">{footer.craftNote} · </span>
          {copyrightText}
        </p>

        <nav
          aria-label={footer.navAriaLabel}
          className="flex flex-wrap items-center justify-center gap-5 md:gap-6"
        >
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent focus-visible:ring-ring inline-flex items-center gap-1 rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              {footer.githubLabel}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          )}

          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent focus-visible:ring-ring inline-flex items-center gap-1 rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              {footer.linkedinLabel}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          )}

          <a
            href={mailtoHref}
            className="text-primary hover:text-accent focus-visible:ring-ring rounded-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            {email}
          </a>
        </nav>
      </div>
    </footer>
  )
}
