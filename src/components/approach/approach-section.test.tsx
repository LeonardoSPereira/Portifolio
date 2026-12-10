import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { ApproachSection } from './approach-section'

describe('ApproachSection', () => {
  it('renders localized English approach content without the numbered method eyebrow', () => {
    const { container } = render(
      <ApproachSection dict={enUsDictionary.approach} />,
    )

    expect(container.querySelector('#approach')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: enUsDictionary.approach.heading,
      }),
    ).toBeVisible()
    expect(screen.getByText(enUsDictionary.approach.subtitle)).toBeVisible()
    expect(screen.queryByText(/04 \/ THE METHOD/i)).not.toBeInTheDocument()
    expect(screen.getByText('Clarify the intent')).toBeVisible()
    expect(screen.getByText('Verify & ship sharp')).toBeVisible()
  })

  it('renders localized Portuguese approach content', () => {
    render(<ApproachSection dict={ptBrDictionary.approach} />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: ptBrDictionary.approach.heading,
      }),
    ).toBeVisible()
    expect(screen.getByText('Clarificar a intenção')).toBeVisible()
    expect(screen.getByText('Verificar e entregar afiado')).toBeVisible()
  })
})
