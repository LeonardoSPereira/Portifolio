import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WorkBlueprintMobileDots } from './work-blueprint-mobile-dots'

describe('WorkBlueprintMobileDots', () => {
  it('renders 5 vertical flow dots with a highlighted center pulse dot', () => {
    const { container } = render(
      <WorkBlueprintMobileDots baseDelay={0.36} shouldReduceMotion={false} />,
    )

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    const dots = container.querySelectorAll('span')
    expect(dots).toHaveLength(5)
    expect(dots[2]).toHaveClass('size-2')
  })

  it('renders statically under reduced motion', () => {
    const { container } = render(
      <WorkBlueprintMobileDots baseDelay={0.36} shouldReduceMotion />,
    )

    expect(container.querySelectorAll('span')).toHaveLength(5)
  })
})
