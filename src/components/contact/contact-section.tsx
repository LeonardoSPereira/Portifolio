import { ArrowUpRight } from 'lucide-react'

import { buildMailtoHref } from '@/components/contact/contact-data'
import { ContactFooter } from '@/components/contact/contact-footer'
import { ContactRadarHorizon } from '@/components/contact/contact-radar-horizon'
import { ContactStarfield } from '@/components/contact/contact-starfield'
import { env } from '@/env'
import type { Dictionary } from '@/i18n/get-dictionary'

interface ContactSectionProps {
  dict: Dictionary['contact']
  currentYear: number
}

export function ContactSection({ dict, currentYear }: ContactSectionProps) {
  const email = env.NEXT_PUBLIC_CONTACT_EMAIL
  const mailtoHref = buildMailtoHref(
    email,
    dict.mailto.subject,
    dict.mailto.body,
  )

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-section-surface relative flex min-h-160 w-full scroll-mt-16 flex-col justify-between overflow-hidden px-5 pt-0 pb-2 md:min-h-172 md:px-8 lg:min-h-195 lg:scroll-mt-18 lg:px-12 xl:px-16 2xl:px-20"
    >
      <ContactStarfield />
      <ContactRadarHorizon />

      <div className="relative z-10 mx-auto w-full max-w-400">
        <div aria-hidden="true" className="bg-accent-subtle h-px w-full" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-start gap-5 pt-16 pb-48 text-center md:pt-20 md:pb-56 lg:pt-24 lg:pb-64">
        <p className="type-mono-eyebrow text-accent">{dict.eyebrow}</p>

        <h2
          id="contact-heading"
          className="font-display text-primary text-3xl leading-tight font-bold tracking-tight md:text-5xl lg:text-6xl lg:leading-tight"
        >
          <span className="block">{dict.headline[0]}</span>
          <span className="block">{dict.headline[1]}</span>
        </h2>

        <p className="type-body-small md:type-body-base lg:type-body-lead text-secondary max-w-xl">
          {dict.subtitle}
        </p>

        <div className="pt-3">
          <a
            href={mailtoHref}
            className="bg-accent text-on-accent hover:bg-accent-glow focus-visible:ring-ring focus-visible:ring-offset-canvas inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-sans text-sm font-semibold shadow-lg shadow-lime-400/25 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-lime-400/35 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none md:text-base"
          >
            <span>{dict.cta}</span>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <ContactFooter
        footer={dict.footer}
        currentYear={currentYear}
        email={email}
        mailtoHref={mailtoHref}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
      />
    </section>
  )
}
