import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

const { mockNotFound } = vi.hoisted(() => ({
  mockNotFound: vi.fn<() => never>(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

vi.mock('next/root-params', () => ({
  lang: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  notFound: mockNotFound,
}))

import Home from './page'

describe('Home page', () => {
  it('renders localized en-us sections with a single h1 and 5 h2 headings', async () => {
    const element = await Home({
      params: Promise.resolve({ lang: 'en-us' }),
      searchParams: Promise.resolve({}),
    })

    const { container } = render(element)

    const main = screen.getByRole('main')
    expect(main).toBeVisible()
    expect(main).toHaveAttribute('id', 'main')
    expect(main).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Complex ideas. Intuitive interfaces.',
    )
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)

    const ldJsonScript = container.querySelector(
      'script[type="application/ld+json"]',
    )
    expect(ldJsonScript).not.toBeNull()
    const ldJson = JSON.parse(ldJsonScript?.innerHTML ?? '{}')
    expect(ldJson['@context']).toBe('https://schema.org')
    expect(ldJson['@graph']).toHaveLength(3)
  })

  it('renders localized pt-br content', async () => {
    const element = await Home({
      params: Promise.resolve({ lang: 'pt-br' }),
      searchParams: Promise.resolve({}),
    })

    render(element)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ideias complexas. Interfaces intuitivas.',
    )
  })

  it('calls notFound for unsupported locales', async () => {
    await expect(
      Home({
        params: Promise.resolve({ lang: 'fr-fr' }),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow('NEXT_NOT_FOUND')

    expect(mockNotFound).toHaveBeenCalledTimes(1)
  })
})
