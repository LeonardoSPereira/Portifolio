import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WORK_STARS } from './work-data'
import { WorkStarfield } from './work-starfield'

describe('WorkStarfield', () => {
  it('renders an aria-hidden ambient starfield with all deterministic stars', () => {
    const { container } = render(<WorkStarfield />)

    const wrapper = container.firstElementChild
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')

    const stars = container.querySelectorAll('.hero-star')
    expect(stars).toHaveLength(WORK_STARS.length)
    expect(container.querySelector('svg path')).toBeInTheDocument()
  })
})
