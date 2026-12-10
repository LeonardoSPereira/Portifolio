import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { SiteHeader } from './site-header'

vi.mock('next/navigation', () => ({
  usePathname: () => '/en-us',
}))

vi.mock('next/image', () => ({
  default: ({
    alt,
    priority: _priority,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt ?? ''} {...props} />
  ),
}))

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    writable: true,
    value,
  })
}

describe('SiteHeader', () => {
  afterEach(() => {
    setScrollY(0)
  })

  it('starts hidden at scroll top, reveals after passing the scroll threshold, and updates active section on click', async () => {
    const user = userEvent.setup()
    setScrollY(0)

    render(
      <SiteHeader
        locale="en-us"
        dict={enUsDictionary.header}
        languageSwitcherLabels={enUsDictionary.languageSwitcher}
      />,
    )

    const banner = screen.getByRole('banner')
    expect(banner).toHaveAttribute('data-revealed', 'false')

    act(() => {
      setScrollY(120)
      window.dispatchEvent(new Event('scroll'))
    })

    expect(banner).toHaveAttribute('data-revealed', 'true')
    expect(
      screen.getByRole('navigation', {
        name: enUsDictionary.header.navAriaLabel,
      }),
    ).toBeInTheDocument()

    const homeLink = screen.getByRole('link', { name: 'Home' })
    const contactLink = screen.getByRole('link', { name: 'Contact' })

    expect(homeLink).toHaveAttribute('aria-current', 'location')
    expect(contactLink).not.toHaveAttribute('aria-current')

    await user.click(contactLink)

    expect(contactLink).toHaveAttribute('aria-current', 'location')
    expect(homeLink).not.toHaveAttribute('aria-current')
  })

  it('forwards contactLinks to the mobile drawer', async () => {
    const user = userEvent.setup()

    render(
      <SiteHeader
        locale="en-us"
        dict={enUsDictionary.header}
        languageSwitcherLabels={enUsDictionary.languageSwitcher}
        contactLinks={{
          contactEmail: 'hello@example.com',
          githubUrl: 'https://github.com/example',
          linkedinUrl: 'https://linkedin.com/in/example',
        }}
      />,
    )

    await user.click(
      screen.getByRole('button', { name: enUsDictionary.header.openMenu }),
    )

    expect(
      screen.getByRole('link', { name: enUsDictionary.header.cta }),
    ).toHaveAttribute('href', 'mailto:hello@example.com')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/example',
    )
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/example',
    )
  })
})
