import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CONTACT_STARS } from './contact-data'
import { ContactStarfield } from './contact-starfield'

describe('ContactStarfield', () => {
  it('renders an aria-hidden starfield with all 42 twinkling stars', () => {
    const { container } = render(<ContactStarfield />)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('.hero-star')).toHaveLength(
      CONTACT_STARS.length,
    )
    expect(
      container.querySelectorAll('.hero-star.bg-accent').length,
    ).toBeGreaterThan(0)
    expect(
      container.querySelectorAll('.hero-star.bg-primary').length,
    ).toBeGreaterThan(0)
  })
})
