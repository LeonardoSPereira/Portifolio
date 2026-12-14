import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockCacheLife, mockResolveSiteOrigin } = vi.hoisted(() => ({
  mockCacheLife: vi.fn(),
  mockResolveSiteOrigin: vi.fn(() => 'https://leonardopereira.dev'),
}))

vi.mock('next/cache', () => ({
  cacheLife: mockCacheLife,
}))

vi.mock('@/utils/site-url', () => ({
  resolveSiteOrigin: mockResolveSiteOrigin,
}))

import sitemap from './sitemap'

describe('sitemap', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('configures max cacheLife and returns localized en-us and pt-br entries with hreflang alternates', async () => {
    const entries = await sitemap()

    expect(mockCacheLife).toHaveBeenCalledWith('max')
    expect(entries).toHaveLength(2)

    expect(entries[0]).toMatchObject({
      url: 'https://leonardopereira.dev/en-us',
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          'en-US': 'https://leonardopereira.dev/en-us',
          'pt-BR': 'https://leonardopereira.dev/pt-br',
          'x-default': 'https://leonardopereira.dev/en-us',
        },
      },
    })
    expect(entries[0].lastModified).toBeInstanceOf(Date)

    expect(entries[1]).toMatchObject({
      url: 'https://leonardopereira.dev/pt-br',
      changeFrequency: 'monthly',
      priority: 1,
    })
  })
})
