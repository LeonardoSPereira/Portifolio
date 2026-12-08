import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { LanguageSwitcher } from './language-switcher'

const { mockUsePathname } = vi.hoisted(() => ({
  mockUsePathname: vi.fn<() => string>(() => '/en-us'),
}))

vi.mock('next/navigation', () => ({
  usePathname: mockUsePathname,
}))

describe('LanguageSwitcher', () => {
  it('renders expanded links with accessibility attributes and preserves active section hash', () => {
    mockUsePathname.mockReturnValue('/en-us')

    render(
      <LanguageSwitcher
        currentLocale="en-us"
        labels={enUsDictionary.languageSwitcher}
        activeSection="contact"
        variant="expanded"
      />,
    )

    const enLink = screen.getByRole('link', {
      name: 'English (United States)',
    })
    const ptLink = screen.getByRole('link', {
      name: 'Português (Brasil)',
    })

    expect(enLink).toHaveAttribute('href', '/en-us#contact')
    expect(enLink).toHaveAttribute('hrefLang', 'en-US')
    expect(enLink).toHaveAttribute('aria-current', 'page')

    expect(ptLink).toHaveAttribute('href', '/pt-br#contact')
    expect(ptLink).toHaveAttribute('hrefLang', 'pt-BR')
    expect(ptLink).not.toHaveAttribute('aria-current')
  })

  it('renders compact circular toggle pointing to the alternate locale', () => {
    mockUsePathname.mockReturnValue('/en-us')

    render(
      <LanguageSwitcher
        currentLocale="en-us"
        labels={enUsDictionary.languageSwitcher}
        activeSection="work"
        variant="compact"
      />,
    )

    const link = screen.getByRole('link', {
      name: 'Change language: Português (Brasil)',
    })

    expect(link).toHaveTextContent('EN')
    expect(link).toHaveAttribute('href', '/pt-br#work')
    expect(link).toHaveAttribute('hrefLang', 'pt-BR')
  })

  it('replaces locale prefix on nested paths without appending a section hash', () => {
    mockUsePathname.mockReturnValue('/en-us/projects')

    render(
      <LanguageSwitcher
        currentLocale="en-us"
        labels={enUsDictionary.languageSwitcher}
        activeSection="contact"
        variant="expanded"
      />,
    )

    expect(
      screen.getByRole('link', { name: 'Português (Brasil)' }),
    ).toHaveAttribute('href', '/pt-br/projects')
  })

  it('prefixes paths that do not start with the current locale', () => {
    mockUsePathname.mockReturnValue('/custom')

    render(
      <LanguageSwitcher
        currentLocale="en-us"
        labels={enUsDictionary.languageSwitcher}
        variant="compact"
      />,
    )

    expect(screen.getByRole('link')).toHaveAttribute('href', '/pt-br/custom')
  })
})
