import { notFound } from 'next/navigation'

import { LanguageSwitcher } from '@/components/language-switcher'
import { isValidLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params

  if (!isValidLocale(lang)) {
    notFound()
  }

  const dict = await getDictionary(lang)

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <p className="type-mono-eyebrow text-accent">{dict.home.eyebrow}</p>
      <h1 className="type-heading-h1 max-w-2xl text-primary">
        {dict.home.headline}
      </h1>
      <p className="type-body-lead max-w-xl text-secondary">
        {dict.home.description}
      </p>
      <LanguageSwitcher currentLocale={lang} labels={dict.languageSwitcher} />
    </main>
  )
}
