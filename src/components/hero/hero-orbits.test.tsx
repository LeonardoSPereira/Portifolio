import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HeroOrbits } from './hero-orbits'

describe('HeroOrbits', () => {
  it('renders mobile and desktop orbit ring sets inside an aria-hidden wrapper', () => {
    const { container } = render(<HeroOrbits />)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.lg\\:hidden')).toBeInTheDocument()
    expect(container.querySelector('.hidden.lg\\:block')).toBeInTheDocument()
  })
})
