import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'
import ptBrDictionary from '@/i18n/dictionaries/pt-br.json'

import { StackSection } from './stack-section'

describe('StackSection', () => {
  it('renders localized English stack content without the numbered toolkit eyebrow', () => {
    const { container } = render(<StackSection dict={enUsDictionary.stack} />)

    expect(container.querySelector('#stack')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: enUsDictionary.stack.heading,
      }),
    ).toBeVisible()
    expect(screen.getByText(enUsDictionary.stack.subtitle)).toBeVisible()
    expect(screen.queryByText(/03 \/ THE TOOLKIT/i)).not.toBeInTheDocument()
    expect(screen.getByText('PostgreSQL')).toBeVisible()
    expect(screen.getByText('Docker')).toBeVisible()
    expect(screen.getByText('GitHub Actions')).toBeVisible()
  })

  it('renders localized Portuguese stack content', () => {
    render(<StackSection dict={ptBrDictionary.stack} />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: ptBrDictionary.stack.heading,
      }),
    ).toBeVisible()
    expect(screen.getByText('Conectividade & Backend')).toBeVisible()
    expect(screen.getByText('Qualidade & Arquitetura')).toBeVisible()
  })
})
