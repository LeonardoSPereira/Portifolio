import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockEnv } = vi.hoisted(() => ({
  mockEnv: {
    NEXT_PUBLIC_SITE_URL: undefined as string | undefined,
  },
}))

vi.mock('@/env', () => ({
  env: mockEnv,
}))

import { isSiteIndexable, resolveSiteOrigin, resolveSiteUrl } from './site-url'

describe('site-url utilities', () => {
  afterEach(() => {
    mockEnv.NEXT_PUBLIC_SITE_URL = undefined
    vi.unstubAllEnvs()
  })

  it('falls back to localhost when neither NEXT_PUBLIC_SITE_URL nor VERCEL_PROJECT_PRODUCTION_URL is set', () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '')

    expect(resolveSiteUrl().toString()).toBe('http://localhost:3000/')
    expect(resolveSiteOrigin()).toBe('http://localhost:3000')
    expect(isSiteIndexable()).toBe(false)
  })

  it('uses VERCEL_PROJECT_PRODUCTION_URL with https when NEXT_PUBLIC_SITE_URL is unset', () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'portfolio-preview.vercel.app')

    expect(resolveSiteUrl().toString()).toBe(
      'https://portfolio-preview.vercel.app/',
    )
    expect(resolveSiteOrigin()).toBe('https://portfolio-preview.vercel.app')
    expect(isSiteIndexable()).toBe(false)
  })

  it('prioritizes NEXT_PUBLIC_SITE_URL over VERCEL_PROJECT_PRODUCTION_URL and enables indexability', () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'portfolio-preview.vercel.app')
    mockEnv.NEXT_PUBLIC_SITE_URL = 'https://leonardopereira.dev/portfolio'

    expect(resolveSiteUrl().toString()).toBe(
      'https://leonardopereira.dev/portfolio',
    )
    expect(resolveSiteOrigin()).toBe('https://leonardopereira.dev')
    expect(isSiteIndexable()).toBe(true)
  })
})
