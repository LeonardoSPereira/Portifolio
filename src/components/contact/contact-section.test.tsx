import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { ContactSection } from './contact-section'

describe('ContactSection', () => {
  it('renders localized English contact section with single mailto CTA and footer', () => {
    const { container } = render(
      <ContactSection dict={enUsDictionary.contact} currentYear={2026} />,
    )

    expect(container.querySelector('#contact')).toBeInTheDocument()
    expect(screen.getByText('DIRECT TRANSMISSION')).toBeVisible()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Have a complex idea\?.*Let’s put it in orbit\./,
      }),
    ).toBeVisible()

    const cta = screen.getByRole('link', { name: 'Send a transmission' })
    expect(cta.getAttribute('href')).toContain(
      'mailto:test@leonardopereira.dev?subject=',
    )
    expect(screen.getByText(/© 2026 Leonardo Pereira/)).toBeVisible()
  })

  it('renders localized Portuguese contact content', () => {
    render(<ContactSection dict={ptBrDictionary.contact} currentYear={2026} />)

    expect(screen.getByText('TRANSMISSÃO DIRETA')).toBeVisible()
    expect(
      screen.getByRole('link', { name: 'Enviar uma transmissão' }),
    ).toBeVisible()
  })
})
