import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { AboutSection } from './about-section'

describe('AboutSection', () => {
  it('renders the #about landmark with heading, bio copy, facts, and timeline in English', () => {
    render(<AboutSection dict={enUsDictionary.about} />)

    const section = screen.getByRole('region', {
      name: enUsDictionary.about.headline.srFullText,
    })
    expect(section).toHaveAttribute('id', 'about')

    expect(screen.getByText(enUsDictionary.about.lead)).toBeInTheDocument()
    expect(screen.getByText(enUsDictionary.about.body)).toBeInTheDocument()
    expect(
      screen.getByText(enUsDictionary.about.timeline.header),
    ).toBeInTheDocument()
  })

  it('renders localized Portuguese content', () => {
    render(<AboutSection dict={ptBrDictionary.about} />)

    expect(
      screen.getByRole('region', {
        name: ptBrDictionary.about.headline.srFullText,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(ptBrDictionary.about.lead)).toBeInTheDocument()
  })
})
