import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HERO_STARS } from './hero-data'
import { HeroStarfield } from './hero-starfield'

describe('HeroStarfield', () => {
  it('renders an aria-hidden starfield with all 48 animated stars', () => {
    const { container } = render(<HeroStarfield />)

    const wrapper = container.firstElementChild
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')

    const stars = container.querySelectorAll('.hero-star')
    expect(stars).toHaveLength(HERO_STARS.length)

    const accentStars = container.querySelectorAll('.hero-star.bg-accent')
    const primaryStars = container.querySelectorAll('.hero-star.bg-primary')
    expect(accentStars.length).toBeGreaterThan(0)
    expect(primaryStars.length).toBeGreaterThan(0)
  })
})
