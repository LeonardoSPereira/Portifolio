import { notFound } from 'next/navigation'

import { AboutSection } from '@/components/about/about-section'
import { ApproachSection } from '@/components/approach/approach-section'
import { getCurrentYear } from '@/components/contact/contact-data'
import { ContactSection } from '@/components/contact/contact-section'
import { HeroSection } from '@/components/hero/hero-section'
import { StackSection } from '@/components/stack/stack-section'
import { WorkSection } from '@/components/work/work-section'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const [dict, currentYear] = await Promise.all([
    getDictionary(lang),
    getCurrentYear(),
  ])

  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex flex-1 flex-col focus:outline-none"
    >
      <HeroSection dict={dict.hero} />
      <AboutSection dict={dict.about} />
      <WorkSection dict={dict.work} />
      <StackSection dict={dict.stack} />
      <ApproachSection dict={dict.approach} />
      <ContactSection dict={dict.contact} currentYear={currentYear} />
    </main>
  )
}
