import '../globals.css'

import type { Metadata } from 'next'
import { DM_Sans, Space_Grotesk, Space_Mono } from 'next/font/google'

import { VercelTelemetry } from '@/components/analytics/vercel-telemetry'
import { SiteHeader } from '@/components/header/site-header'
import { env } from '@/env'
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_HTML_LANG,
  LOCALE_OG_LOCALE,
  LOCALES,
} from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'
import { isSiteIndexable, resolveSiteUrl } from '@/utils/site-url'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-space-mono',
})

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params

  const resolvedLang = isValidLocale(lang) ? lang : DEFAULT_LOCALE

  const dict = await getDictionary(resolvedLang)

  const alternateLocales = LOCALES.filter(
    (locale) => locale !== resolvedLang,
  ).map((locale) => LOCALE_OG_LOCALE[locale])

  const siteUrl = resolveSiteUrl()

  return {
    metadataBase: siteUrl,
    title: dict.metadata.title,
    description: dict.metadata.description,
    authors: [{ name: dict.metadata.siteName, url: siteUrl.origin }],
    creator: dict.metadata.siteName,
    keywords: dict.metadata.keywords,
    robots: isSiteIndexable()
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: {
      canonical: `/${resolvedLang}`,
      languages: {
        'en-US': '/en-us',
        'pt-BR': '/pt-br',
        'x-default': `/${DEFAULT_LOCALE}`,
      },
      types: {
        'text/markdown': '/llms.txt',
      },
    },
    openGraph: {
      title: dict.metadata.title,
      description: dict.metadata.description,
      siteName: dict.metadata.siteName,
      url: `/${resolvedLang}`,
      locale: LOCALE_OG_LOCALE[resolvedLang],
      alternateLocale: alternateLocales,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.metadata.title,
      description: dict.metadata.description,
    },
  }
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  const resolvedLang = isValidLocale(lang) ? lang : DEFAULT_LOCALE
  const dict = await getDictionary(resolvedLang)

  const contactLinks = {
    githubUrl: env.NEXT_PUBLIC_GITHUB_URL,
    linkedinUrl: env.NEXT_PUBLIC_LINKEDIN_URL,
    contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,
  }

  return (
    <html
      lang={LOCALE_HTML_LANG[resolvedLang]}
      data-scroll-behavior="smooth"
      className={cn(
        spaceGrotesk.variable,
        dmSans.variable,
        spaceMono.variable,
        'h-full scroll-smooth antialiased',
      )}
    >
      <body className="bg-canvas text-primary flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="bg-accent text-on-accent type-ui-button sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          {dict.header.skipToMain}
        </a>
        <SiteHeader
          locale={resolvedLang}
          dict={dict.header}
          languageSwitcherLabels={dict.languageSwitcher}
          contactLinks={contactLinks}
        />
        {children}
        <VercelTelemetry />
      </body>
    </html>
  )
}
