import { notFound } from 'next/navigation'

import {
  formatSectionIndex,
  NAV_SECTION_IDS,
} from '@/components/header/nav-items'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const dict = await getDictionary(lang)

  return (
    <main className="flex flex-1 flex-col">
      {NAV_SECTION_IDS.map((id, index) => (
        <section
          key={id}
          id={id}
          className="flex min-h-screen scroll-mt-20 flex-col items-center justify-center gap-4 border-b border-accent-faint px-5 py-24 text-center md:px-8 lg:px-16 xl:px-40"
        >
          <p className="type-mono-eyebrow text-accent">
            {formatSectionIndex(index)} {'//'} {dict.header.sections[id].short}
          </p>
          {index === 0 ? (
            <h1 className="type-heading-h1 max-w-2xl text-primary">
              {dict.home.headline}
            </h1>
          ) : (
            <h2 className="type-heading-h2 text-primary">
              {dict.header.sections[id].mobile}
            </h2>
          )}
          {index === 0 && (
            <p className="type-body-lead max-w-xl text-secondary">
              {dict.home.description}
            </p>
          )}
        </section>
      ))}
    </main>
  )
}
