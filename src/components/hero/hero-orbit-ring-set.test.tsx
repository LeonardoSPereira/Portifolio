import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ORBIT_SATELLITES, ORBIT_TRACKS } from './hero-data'
import { HeroOrbitRingSet } from './hero-orbit-ring-set'

describe('HeroOrbitRingSet', () => {
  it('renders desktop concentric tracks, outer ticks, and all 5 satellite pills', () => {
    const { container } = render(
      <HeroOrbitRingSet mode="desktop" className="hidden lg:block" />,
    )

    expect(container.querySelectorAll('circle')).toHaveLength(
      ORBIT_TRACKS.length,
    )
    expect(container.querySelectorAll('line')).toHaveLength(120)
    expect(
      container.querySelectorAll('.hero-orbit-pivot-desktop'),
    ).toHaveLength(ORBIT_SATELLITES.length)
    expect(
      container.querySelectorAll('.hero-orbit-badge-desktop'),
    ).toHaveLength(ORBIT_SATELLITES.length)

    for (const satellite of ORBIT_SATELLITES) {
      expect(screen.getByText(satellite.name)).toBeInTheDocument()
      expect(screen.getByText(satellite.code)).toBeInTheDocument()
    }
  })

  it('renders mobile orbit pivots and counter-rotating badges', () => {
    const { container } = render(
      <HeroOrbitRingSet mode="mobile" className="lg:hidden" />,
    )

    expect(container.querySelectorAll('.hero-orbit-pivot-mobile')).toHaveLength(
      ORBIT_SATELLITES.length,
    )
    expect(container.querySelectorAll('.hero-orbit-badge-mobile')).toHaveLength(
      ORBIT_SATELLITES.length,
    )
  })
})
