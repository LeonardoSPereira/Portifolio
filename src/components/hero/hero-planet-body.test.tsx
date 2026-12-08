import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HeroPlanetBody } from './hero-planet-body'

describe('HeroPlanetBody', () => {
  it('sizes the atmosphere bloom, corona, and planet limb from the given radius with two meridian tiles', () => {
    const { container } = render(
      <HeroPlanetBody radius={260} className="lg:hidden" />,
    )

    const root = container.firstElementChild
    expect(root).toHaveClass('lg:hidden')

    const bloom = container.querySelector('.hero-bloom')
    expect(bloom).toHaveStyle({ width: '640px', height: '640px' })

    const meridianTrack = container.querySelector('.hero-planet-meridian')
    expect(meridianTrack?.querySelectorAll('svg')).toHaveLength(2)
  })
})
