import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HeroPlanet } from './hero-planet'

describe('HeroPlanet', () => {
  it('renders responsive mobile and desktop planet bodies inside an aria-hidden wrapper', () => {
    const { container } = render(<HeroPlanet />)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.lg\\:hidden')).toBeInTheDocument()
    expect(container.querySelector('.hidden.lg\\:block')).toBeInTheDocument()
  })
})
