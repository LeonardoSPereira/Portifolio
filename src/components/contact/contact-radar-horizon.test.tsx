import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ContactRadarHorizon } from './contact-radar-horizon'

describe('ContactRadarHorizon', () => {
  it('renders the aria-hidden radar horizon with CW/CCW rigs and zenith beacon halo', () => {
    const { container } = render(<ContactRadarHorizon />)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.contact-horizon-glow')).toBeInTheDocument()
    expect(container.querySelector('.contact-orbit-cw')).toBeInTheDocument()
    expect(container.querySelector('.contact-orbit-ccw')).toBeInTheDocument()
    expect(container.querySelector('.contact-zenith-halo')).toBeInTheDocument()
  })
})
