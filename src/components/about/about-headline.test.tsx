import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { AboutHeadline } from './about-headline'

describe('AboutHeadline', () => {
  it('exposes the full static sr-only heading while hiding the animated visual wrapper', () => {
    const { container } = render(
      <AboutHeadline headline={enUsDictionary.about.headline} />,
    )

    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveAttribute('id', 'about-heading')
    expect(heading).toHaveTextContent(enUsDictionary.about.headline.srFullText)

    const visualWrapper = container.querySelector('[aria-hidden="true"]')
    expect(visualWrapper).toBeInTheDocument()
    expect(visualWrapper).toHaveTextContent('Part engineer,')
  })

  it('renders localized Portuguese headline copy', () => {
    render(
      <AboutHeadline
        headline={ptBrDictionary.about.headline}
        className="custom-headline"
      />,
    )

    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveClass('custom-headline')
    expect(heading).toHaveTextContent(ptBrDictionary.about.headline.srFullText)
  })
})
