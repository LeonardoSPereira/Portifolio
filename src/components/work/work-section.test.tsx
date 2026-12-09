import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { WorkSection } from './work-section'

describe('WorkSection', () => {
  it('renders the #work landmark with heading, subtitle, and 5 anonymized English projects', () => {
    render(<WorkSection dict={enUsDictionary.work} />)

    const section = screen.getByRole('region', {
      name: enUsDictionary.work.heading,
    })
    expect(section).toHaveAttribute('id', 'work')

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      enUsDictionary.work.heading,
    )
    expect(screen.getByText(enUsDictionary.work.subtitle)).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(5)
    expect(screen.getByText('AI Avatar Commerce Platform')).toBeInTheDocument()
  })

  it('renders localized Portuguese content including anonymized Project 05', () => {
    render(<WorkSection dict={ptBrDictionary.work} />)

    expect(
      screen.getByRole('region', { name: ptBrDictionary.work.heading }),
    ).toBeInTheDocument()
    expect(screen.getByText('Plataforma de Avatares IA')).toBeInTheDocument()
    expect(screen.getByText('PROTEGIDO')).toBeInTheDocument()
  })
})
