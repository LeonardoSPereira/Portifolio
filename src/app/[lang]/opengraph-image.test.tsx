import { render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const { mockImageResponseSpy, mockResolveSiteUrl } = vi.hoisted(() => ({
  mockImageResponseSpy: vi.fn(),
  mockResolveSiteUrl: vi.fn(() => new URL('https://leonardopereira.dev')),
}))

vi.mock('next/root-params', () => ({
  lang: vi.fn(),
}))

vi.mock('next/og', () => ({
  ImageResponse: class MockImageResponse {
    element: ReactElement
    options: { width: number; height: number }

    constructor(
      element: ReactElement,
      options: { width: number; height: number },
    ) {
      this.element = element
      this.options = options
      mockImageResponseSpy(element, options)
    }
  },
}))

vi.mock('@/utils/site-url', () => ({
  resolveSiteUrl: mockResolveSiteUrl,
}))

import Image, { alt, contentType, size } from './opengraph-image'

describe('opengraph-image', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('exports static image metadata', () => {
    expect(alt).toBe('Leonardo Pereira — Portfolio')
    expect(size).toEqual({ width: 1200, height: 630 })
    expect(contentType).toBe('image/png')
  })

  it('renders localized pt-br card inside ImageResponse with resolved host', async () => {
    const response = (await Image({
      params: Promise.resolve({ lang: 'pt-br' }),
    })) as unknown as {
      element: ReactElement
      options: { width: number; height: number }
    }

    expect(mockImageResponseSpy).toHaveBeenCalledTimes(1)
    expect(response.options).toEqual({ width: 1200, height: 630 })

    render(response.element)

    expect(screen.getByText('PT-BR')).toBeInTheDocument()
    expect(
      screen.getByText('Ideias complexas. Interfaces intuitivas.'),
    ).toBeInTheDocument()
    expect(screen.getByText('leonardopereira.dev')).toBeInTheDocument()
  })

  it('falls back to default locale en-us when lang param is invalid', async () => {
    const response = (await Image({
      params: Promise.resolve({ lang: 'fr-fr' }),
    })) as unknown as {
      element: ReactElement
      options: { width: number; height: number }
    }

    render(response.element)

    expect(screen.getByText('EN-US')).toBeInTheDocument()
    expect(
      screen.getByText('Complex ideas. Intuitive interfaces.'),
    ).toBeInTheDocument()
  })
})
