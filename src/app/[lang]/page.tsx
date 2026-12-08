import { notFound } from 'next/navigation'

import {
  formatSectionIndex,
  NAV_SECTION_IDS,
} from '@/components/header/nav-items'
import { HeroSection } from '@/components/hero/hero-section'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

const PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(1)

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const dict = await getDictionary(lang)

  return (
    <main className="flex flex-1 flex-col">
      <HeroSection dict={dict.hero} />

      {PLACEHOLDER_SECTION_IDS.map((id, index) => (
        <section
          key={id}
          id={id}
          className="flex min-h-screen scroll-mt-16 flex-col items-center justify-center gap-4 border-b border-accent-faint px-5 py-24 text-center md:px-8 lg:scroll-mt-18 lg:px-16 xl:px-40"
        >
          <p className="type-mono-eyebrow text-accent">
            {formatSectionIndex(index + 1)} {'//'}{' '}
            {dict.header.sections[id].short}
          </p>
          <h2 className="type-heading-h2 text-primary">
            {dict.header.sections[id].mobile}
          </h2>
        </section>
      ))}
    </main>
  )
}
