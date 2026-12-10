import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { ContactFooter } from './contact-footer'

describe('ContactFooter', () => {
  it('renders dynamic copyright year, email mailto link, and configured social links', () => {
    render(
      <ContactFooter
        footer={enUsDictionary.contact.footer}
        currentYear={2027}
        email="test@leonardopereira.dev"
        mailtoHref="mailto:test@leonardopereira.dev?subject=Hello"
        githubUrl="https://github.com/test-user"
        linkedinUrl="https://linkedin.com/in/test-user"
      />,
    )

    expect(screen.getByText(/© 2027 Leonardo Pereira/)).toBeVisible()

    const githubLink = screen.getByRole('link', { name: 'GitHub' })
    expect(githubLink).toHaveAttribute('href', 'https://github.com/test-user')
    expect(githubLink).toHaveAttribute('target', '_blank')
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer')

    const linkedinLink = screen.getByRole('link', { name: 'LinkedIn' })
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://linkedin.com/in/test-user',
    )
    expect(linkedinLink).toHaveAttribute('target', '_blank')

    const emailLink = screen.getByRole('link', {
      name: 'test@leonardopereira.dev',
    })
    expect(emailLink).toHaveAttribute(
      'href',
      'mailto:test@leonardopereira.dev?subject=Hello',
    )
  })

  it('omits optional GitHub and LinkedIn links when not configured', () => {
    render(
      <ContactFooter
        footer={enUsDictionary.contact.footer}
        currentYear={2026}
        email="test@leonardopereira.dev"
        mailtoHref="mailto:test@leonardopereira.dev"
      />,
    )

    expect(
      screen.queryByRole('link', { name: 'GitHub' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'LinkedIn' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'test@leonardopereira.dev' }),
    ).toBeVisible()
  })
})
