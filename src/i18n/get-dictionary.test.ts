import { describe, expect, it, vi } from 'vitest'

const { mockLang, mockNotFound } = vi.hoisted(() => ({
  mockLang: vi.fn<() => Promise<string>>(),
  mockNotFound: vi.fn<() => never>(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

vi.mock('next/root-params', () => ({
  lang: mockLang,
}))

vi.mock('next/navigation', () => ({
  notFound: mockNotFound,
}))

import { getCurrentDictionary, getDictionary } from './get-dictionary'

describe('getDictionary', () => {
  it('loads the en-us dictionary', async () => {
    const dict = await getDictionary('en-us')

    expect(dict.metadata.title).toContain('Portfolio')
    expect(dict.header.sections.home.short).toBe('Home')
  })

  it('loads the pt-br dictionary', async () => {
    const dict = await getDictionary('pt-br')

    expect(dict.metadata.title).toContain('Portfólio')
    expect(dict.header.sections.home.short).toBe('Início')
  })
})

describe('getCurrentDictionary', () => {
  it('loads dictionary for the active root lang param', async () => {
    mockLang.mockResolvedValueOnce('pt-br')

    const dict = await getCurrentDictionary()

    expect(dict.header.sections.work.short).toBe('Projetos')
  })

  it('calls notFound when the root lang param is invalid', async () => {
    mockLang.mockResolvedValueOnce('es-es')

    await expect(getCurrentDictionary()).rejects.toThrow('NEXT_NOT_FOUND')
    expect(mockNotFound).toHaveBeenCalledTimes(1)
  })
})
