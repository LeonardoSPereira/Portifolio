import { notFound } from 'next/navigation'

import { AboutSection } from '@/components/about/about-section'
import {
  formatSectionIndex,
  NAV_SECTION_IDS,
} from '@/components/header/nav-items'
import { HeroSection } from '@/components/hero/hero-section'
import { WorkSection } from '@/components/work/work-section'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

const PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(3)

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const dict = await getDictionary(lang)

  return (
    <main className="flex flex-1 flex-col">
      <HeroSection dict={dict.hero} />
      <AboutSection dict={dict.about} />
      <WorkSection dict={dict.work} />

      {PLACEHOLDER_SECTION_IDS.map((id, index) => (
        <section
          key={id}
          id={id}
          className="border-accent-faint flex min-h-screen scroll-mt-16 flex-col items-center justify-center gap-4 border-b px-5 py-24 text-center md:px-8 lg:scroll-mt-18 lg:px-12 xl:px-16 2xl:px-20"
        >
          <p className="type-mono-eyebrow text-accent">
            {formatSectionIndex(index + 3)} {'//'}{' '}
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
