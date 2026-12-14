import { describe, expect, it, vi } from 'vitest'

vi.mock('next/root-params', () => ({
  lang: vi.fn(),
}))

vi.mock('next/og', () => ({
  ImageResponse: vi.fn(),
}))

import OpenGraphImage from './opengraph-image'
import TwitterImage, { alt, contentType, size } from './twitter-image'

describe('twitter-image', () => {
  it('exports static metadata and re-exports the Open Graph image generator', () => {
    expect(alt).toBe('Leonardo Pereira — Portfolio')
    expect(size).toEqual({ width: 1200, height: 630 })
    expect(contentType).toBe('image/png')
    expect(TwitterImage).toBe(OpenGraphImage)
  })
})
