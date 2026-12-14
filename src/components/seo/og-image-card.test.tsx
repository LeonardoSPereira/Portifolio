import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { OG_IMAGE_SIZE, OgImageCard } from './og-image-card'

describe('OgImageCard', () => {
  it('exports standard 1200x630 Open Graph dimensions', () => {
    expect(OG_IMAGE_SIZE).toEqual({ width: 1200, height: 630 })
  })

  it('renders localized headline, description, role, locale badge, and host', () => {
    render(
      <OgImageCard
        locale="pt-br"
        statusBadge="DISPONÍVEL PARA PROJETOS SELECIONADOS"
        headline="Ideias complexas. Interfaces intuitivas."
        description="Engenheiro de software transformando ideias complexas em interfaces intuitivas."
        role="Engenheiro de Software"
        host="leonardopereira.dev"
      />,
    )

    expect(screen.getByText('LEONARDO PEREIRA')).toBeInTheDocument()
    expect(screen.getByText('ENGENHEIRO DE SOFTWARE')).toBeInTheDocument()
    expect(screen.getByText('PT-BR')).toBeInTheDocument()
    expect(
      screen.getByText('DISPONÍVEL PARA PROJETOS SELECIONADOS'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Ideias complexas. Interfaces intuitivas.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Engenheiro de software transformando ideias complexas em interfaces intuitivas.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('leonardopereira.dev')).toBeInTheDocument()
  })
})
