import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockIsSiteIndexable, mockResolveSiteOrigin } = vi.hoisted(() => ({
  mockIsSiteIndexable: vi.fn(() => false),
  mockResolveSiteOrigin: vi.fn(() => 'https://leonardopereira.dev'),
}))

vi.mock('@/utils/site-url', () => ({
  isSiteIndexable: mockIsSiteIndexable,
  resolveSiteOrigin: mockResolveSiteOrigin,
}))

import robots from './robots'

describe('robots', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('disallows all crawlers when the site is not yet indexable', () => {
    mockIsSiteIndexable.mockReturnValue(false)

    expect(robots()).toEqual({
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    })
  })

  it('allows general and AI search crawlers and advertises sitemap when indexable', () => {
    mockIsSiteIndexable.mockReturnValue(true)

    expect(robots()).toEqual({
      rules: [
        {
          userAgent: '*',
          allow: '/',
        },
        {
          userAgent: [
            'OAI-SearchBot',
            'GPTBot',
            'Claude-SearchBot',
            'ClaudeBot',
            'PerplexityBot',
            'Applebot-Extended',
          ],
          allow: '/',
        },
      ],
      sitemap: 'https://leonardopereira.dev/sitemap.xml',
      host: 'https://leonardopereira.dev',
    })
  })
})
