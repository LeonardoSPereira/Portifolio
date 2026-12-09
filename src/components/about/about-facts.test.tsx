import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { AboutFacts } from './about-facts'

describe('AboutFacts', () => {
  it('renders a definition list with canonical and compact responsive values', () => {
    const { container } = render(
      <AboutFacts facts={enUsDictionary.about.facts} />,
    )

    expect(container.querySelector('dl')).toBeInTheDocument()

    for (const fact of enUsDictionary.about.facts) {
      expect(screen.getByText(fact.label)).toBeInTheDocument()
      expect(screen.getByText(fact.value)).toBeInTheDocument()
      expect(screen.getByText(fact.compactValue)).toHaveAttribute(
        'aria-hidden',
        'true',
      )
    }

    const compactLanguages = screen.getByText('PT · EN')
    expect(compactLanguages).toHaveClass('lg:hidden')

    const compactLocation = screen.getByText('Anápolis · BR')
    expect(compactLocation).toHaveClass('md:hidden')
  })

  it('renders localized Portuguese fact labels and values', () => {
    render(<AboutFacts facts={ptBrDictionary.about.facts} />)

    expect(screen.getByText('BASEADO EM')).toBeInTheDocument()
    expect(screen.getByText('Sistemas Full-Stack')).toBeInTheDocument()
    expect(screen.getByText('Português · Inglês')).toBeInTheDocument()
  })
})
