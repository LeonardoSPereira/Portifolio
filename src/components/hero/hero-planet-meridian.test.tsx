import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HeroPlanetMeridian } from './hero-planet-meridian'

describe('HeroPlanetMeridian', () => {
  it('renders meridian curves, latitude lines, surface pings, and the rotating GND label', () => {
    const { container } = render(<HeroPlanetMeridian />)

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('viewBox', '0 0 960 960')

    expect(container.querySelectorAll('path')).toHaveLength(12)
    expect(container.querySelectorAll('line')).toHaveLength(7)
    expect(container.querySelectorAll('circle')).toHaveLength(8)
    expect(container.querySelector('text')).toHaveTextContent('GND // -23.55°S')
  })
})
