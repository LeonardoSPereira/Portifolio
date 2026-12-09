import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { AboutTimeline } from './about-timeline'

describe('AboutTimeline', () => {
  it('renders the chronological ordered timeline and highlights the active stage', () => {
    render(<AboutTimeline timeline={enUsDictionary.about.timeline} />)

    expect(
      screen.getByText(enUsDictionary.about.timeline.header),
    ).toBeInTheDocument()

    const list = screen.getByRole('list')
    const items = within(list).getAllByRole('listitem')
    expect(items).toHaveLength(enUsDictionary.about.timeline.items.length)

    const headings = screen.getAllByRole('heading', { level: 3 })
    expect(headings.map((h) => h.textContent)).toEqual(
      enUsDictionary.about.timeline.items.map((item) => item.title),
    )

    expect(screen.getByText('2023 — NOW')).toHaveClass('text-accent')
    expect(screen.getByText('2017 – 2021')).toHaveClass('text-muted')
  })

  it('renders localized Portuguese timeline stages', () => {
    render(<AboutTimeline timeline={ptBrDictionary.about.timeline} />)

    expect(
      screen.getByText('LINHA DO TEMPO // TRAJETÓRIA PROFISSIONAL'),
    ).toBeInTheDocument()
    expect(screen.getByText('2023 — ATUAL')).toHaveClass('text-accent')
    expect(
      screen.getByText(/onde comecei minha jornada para me tornar piloto/),
    ).toBeInTheDocument()
  })
})
