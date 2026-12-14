import { notFound } from 'next/navigation'

import { AboutSection } from '@/components/about/about-section'
import { ApproachSection } from '@/components/approach/approach-section'
import { getCurrentYear } from '@/components/contact/contact-data'
import { ContactSection } from '@/components/contact/contact-section'
import { HeroSection } from '@/components/hero/hero-section'
import { StructuredData } from '@/components/seo/structured-data'
import { StackSection } from '@/components/stack/stack-section'
import { WorkSection } from '@/components/work/work-section'
import { env } from '@/env'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { buildStructuredData } from '@/utils/build-structured-data'
import { resolveSiteOrigin } from '@/utils/site-url'

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const [dict, currentYear] = await Promise.all([
    getDictionary(lang),
    getCurrentYear(),
  ])

  const structuredData = buildStructuredData({
    locale: lang,
    dict,
    origin: resolveSiteOrigin(),
    contactLinks: {
      contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,
      githubUrl: env.NEXT_PUBLIC_GITHUB_URL,
      linkedinUrl: env.NEXT_PUBLIC_LINKEDIN_URL,
    },
  })

  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex flex-1 flex-col focus:outline-none"
    >
      <StructuredData data={structuredData} />
      <HeroSection dict={dict.hero} />
      <AboutSection dict={dict.about} />
      <WorkSection dict={dict.work} />
      <StackSection dict={dict.stack} />
      <ApproachSection dict={dict.approach} />
      <ContactSection dict={dict.contact} currentYear={currentYear} />
    </main>
  )
}
