import { describe, expect, it, vi } from 'vitest'

vi.mock('next/root-params', () => ({
  lang: vi.fn(),
}))

vi.mock('next/font/google', () => ({
  Space_Grotesk: () => ({ variable: 'font-space-grotesk' }),
  DM_Sans: () => ({ variable: 'font-dm-sans' }),
  Space_Mono: () => ({ variable: 'font-space-mono' }),
}))

vi.mock('@/components/header/site-header', () => ({
  SiteHeader: () => <header data-testid="site-header" />,
}))

import RootLayout, { generateMetadata, generateStaticParams } from './layout'

describe('RootLayout', () => {
  it('generates static params for all supported locales', async () => {
    const params = await generateStaticParams()

    expect(params).toEqual([{ lang: 'en-us' }, { lang: 'pt-br' }])
  })

  it('generates localized SEO metadata with canonical, hreflang, and OpenGraph locales', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ lang: 'pt-br' }),
      children: null,
    })

    expect(metadata.title).toBe('Leonardo Pereira — Portfólio')
    expect(metadata.alternates).toEqual({
      canonical: '/pt-br',
      languages: {
        'en-US': '/en-us',
        'pt-BR': '/pt-br',
        'x-default': '/en-us',
      },
    })
    expect(metadata.openGraph).toMatchObject({
      locale: 'pt_BR',
      alternateLocale: ['en_US'],
      type: 'website',
    })
  })

  it('falls back to default locale metadata for unsupported lang params', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ lang: 'fr-fr' }),
      children: null,
    })

    expect(metadata.title).toBe('Leonardo Pereira — Portfolio')
    expect(metadata.alternates?.canonical).toBe('/en-us')
  })

  it('renders html with BCP 47 lang attribute and data-scroll-behavior="smooth"', async () => {
    const validTree = await RootLayout({
      params: Promise.resolve({ lang: 'pt-br' }),
      children: <div>content</div>,
    })

    expect(validTree.type).toBe('html')
    expect(validTree.props.lang).toBe('pt-BR')
    expect(validTree.props['data-scroll-behavior']).toBe('smooth')

    const fallbackTree = await RootLayout({
      params: Promise.resolve({ lang: 'invalid' }),
      children: <div>content</div>,
    })

    expect(fallbackTree.props.lang).toBe('en-US')
  })
})
