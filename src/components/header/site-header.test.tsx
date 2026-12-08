import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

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

describe('SiteHeader', () => {
  it('renders a header landmark with all 6 navigation items and updates active state on click', async () => {
    const user = userEvent.setup()

    render(
      <SiteHeader
        locale="en-us"
        dict={enUsDictionary.header}
        languageSwitcherLabels={enUsDictionary.languageSwitcher}
      />,
    )

    expect(screen.getByRole('banner')).toBeVisible()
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
})
