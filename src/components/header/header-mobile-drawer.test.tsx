import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { HeaderMobileDrawer } from './header-mobile-drawer'

const { mockEnv } = vi.hoisted(() => ({
  mockEnv: {
    NEXT_PUBLIC_CONTACT_EMAIL: 'hello@example.com',
    NEXT_PUBLIC_GITHUB_URL: 'https://github.com/example' as string | undefined,
    NEXT_PUBLIC_LINKEDIN_URL: 'https://linkedin.com/in/example' as
      string | undefined,
  },
}))

vi.mock('@/env', () => ({
  env: mockEnv,
}))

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

describe('HeaderMobileDrawer', () => {
  it('opens drawer, renders numbered links, mailto CTA, and social links, and closes on selection', async () => {
    const user = userEvent.setup()
    const onSelectSection = vi.fn()

    mockEnv.NEXT_PUBLIC_GITHUB_URL = 'https://github.com/example'
    mockEnv.NEXT_PUBLIC_LINKEDIN_URL = 'https://linkedin.com/in/example'

    render(
      <HeaderMobileDrawer
        locale="en-us"
        activeSection="home"
        onSelectSection={onSelectSection}
        dict={enUsDictionary.header}
        languageSwitcherLabels={enUsDictionary.languageSwitcher}
      />,
    )

    await user.click(
      screen.getByRole('button', { name: enUsDictionary.header.openMenu }),
    )

    expect(
      screen.getByText(enUsDictionary.header.mobileNavEyebrow),
    ).toBeVisible()

    const ctaLink = screen.getByRole('link', {
      name: enUsDictionary.header.cta,
    })
    expect(ctaLink).toHaveAttribute('href', 'mailto:hello@example.com')

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/example',
    )
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/example',
    )

    await user.click(screen.getByRole('link', { name: /03.*Selected Work/i }))
    expect(onSelectSection).toHaveBeenCalledWith('work')
  })

  it('omits optional social links when env variables are undefined', async () => {
    const user = userEvent.setup()

    mockEnv.NEXT_PUBLIC_GITHUB_URL = undefined
    mockEnv.NEXT_PUBLIC_LINKEDIN_URL = undefined

    render(
      <HeaderMobileDrawer
        locale="en-us"
        activeSection="home"
        onSelectSection={vi.fn()}
        dict={enUsDictionary.header}
        languageSwitcherLabels={enUsDictionary.languageSwitcher}
      />,
    )

    await user.click(
      screen.getByRole('button', { name: enUsDictionary.header.openMenu }),
    )

    expect(
      screen.queryByRole('link', { name: 'GitHub' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'LinkedIn' }),
    ).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('link', { name: enUsDictionary.header.cta }),
    )
    expect(
      screen.queryByText(enUsDictionary.header.mobileNavEyebrow),
    ).not.toBeInTheDocument()
  })
})
