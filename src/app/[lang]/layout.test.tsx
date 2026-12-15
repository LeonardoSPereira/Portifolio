import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockEnv } = vi.hoisted(() => ({
  mockEnv: {
    NEXT_PUBLIC_SITE_URL: undefined as string | undefined,
    NEXT_PUBLIC_CONTACT_EMAIL: 'hello@example.com',
    NEXT_PUBLIC_GITHUB_URL: 'https://github.com/example',
    NEXT_PUBLIC_LINKEDIN_URL: 'https://linkedin.com/in/example',
  },
}))

vi.mock('@/env', () => ({
  env: mockEnv,
}))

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

vi.mock('@/components/analytics/vercel-telemetry', () => ({
  VercelTelemetry: () => <div data-testid="vercel-telemetry" />,
}))

import RootLayout, { generateMetadata, generateStaticParams } from './layout'

describe('RootLayout', () => {
  afterEach(() => {
    mockEnv.NEXT_PUBLIC_SITE_URL = undefined
    vi.unstubAllEnvs()
  })

  it('generates static params for all supported locales', async () => {
    const params = await generateStaticParams()

    expect(params).toEqual([{ lang: 'en-us' }, { lang: 'pt-br' }])
  })

  it('generates localized SEO metadata with canonical, hreflang, OpenGraph, and localhost metadataBase fallback', async () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '')

    const metadata = await generateMetadata({
      params: Promise.resolve({ lang: 'pt-br' }),
      children: null,
    })

    expect(metadata.metadataBase?.toString()).toBe('http://localhost:3000/')
    expect(metadata.title).toBe('Leonardo Pereira — Portfólio')
    expect(metadata.alternates).toEqual({
      canonical: '/pt-br',
      languages: {
        'en-US': '/en-us',
        'pt-BR': '/pt-br',
        'x-default': '/en-us',
      },
      types: {
        'text/markdown': '/llms.txt',
      },
    })
    expect(metadata.robots).toEqual({ index: false, follow: false })
    expect(metadata.openGraph).toMatchObject({
      siteName: 'Leonardo Pereira',
      url: '/pt-br',
      locale: 'pt_BR',
      alternateLocale: ['en_US'],
      type: 'website',
    })
    expect(metadata.twitter).toEqual({
      card: 'summary_large_image',
      title: 'Leonardo Pereira — Portfólio',
      description:
        'Engenheiro de software transformando ideias complexas em interfaces intuitivas.',
    })
  })

  it('resolves metadataBase from VERCEL_PROJECT_PRODUCTION_URL and prioritizes NEXT_PUBLIC_SITE_URL', async () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'portifolio.vercel.app')

    const vercelMetadata = await generateMetadata({
      params: Promise.resolve({ lang: 'en-us' }),
      children: null,
    })

    expect(vercelMetadata.metadataBase?.toString()).toBe(
      'https://portifolio.vercel.app/',
    )
    expect(vercelMetadata.robots).toEqual({ index: false, follow: false })

    mockEnv.NEXT_PUBLIC_SITE_URL = 'https://leonardopereira.dev'

    const customMetadata = await generateMetadata({
      params: Promise.resolve({ lang: 'en-us' }),
      children: null,
    })

    expect(customMetadata.metadataBase?.toString()).toBe(
      'https://leonardopereira.dev/',
    )
    expect(customMetadata.robots).toEqual({ index: true, follow: true })
    expect(customMetadata.authors).toEqual([
      { name: 'Leonardo Pereira', url: 'https://leonardopereira.dev' },
    ])
    expect(customMetadata.creator).toBe('Leonardo Pereira')
    expect(customMetadata.keywords).toContain('Next.js')
  })

  it('falls back to default locale metadata for unsupported lang params', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ lang: 'fr-fr' }),
      children: null,
    })

    expect(metadata.title).toBe('Leonardo Pereira — Portfolio')
    expect(metadata.alternates?.canonical).toBe('/en-us')
  })

  it('renders html with BCP 47 lang attribute, skip link, and contactLinks passed to SiteHeader', async () => {
    const validTree = await RootLayout({
      params: Promise.resolve({ lang: 'pt-br' }),
      children: <div>content</div>,
    })

    expect(validTree.type).toBe('html')
    expect(validTree.props.lang).toBe('pt-BR')
    expect(validTree.props['data-scroll-behavior']).toBe('smooth')

    const bodyChildren = validTree.props.children.props.children
    const [skipLink, siteHeaderElement, , telemetryElement] = bodyChildren

    expect(skipLink.type).toBe('a')
    expect(skipLink.props.href).toBe('#main')
    expect(skipLink.props.children).toBe('Pular para o conteúdo principal')

    expect(siteHeaderElement.props.contactLinks).toEqual({
      contactEmail: 'hello@example.com',
      githubUrl: 'https://github.com/example',
      linkedinUrl: 'https://linkedin.com/in/example',
    })
    expect(telemetryElement).toBeDefined()

    const fallbackTree = await RootLayout({
      params: Promise.resolve({ lang: 'invalid' }),
      children: <div>content</div>,
    })

    expect(fallbackTree.props.lang).toBe('en-US')
    expect(fallbackTree.props.children.props.children[0].props.children).toBe(
      'Skip to main content',
    )
  })
})
