import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WorkBlueprintDots } from './work-blueprint-dots'

describe('WorkBlueprintDots', () => {
  it('renders the 9 horizontal dots plus center pulse halo when motion is enabled', () => {
    const { container } = render(
      <WorkBlueprintDots shouldReduceMotion={false} />,
    )

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('circle')).toHaveLength(10)
  })

  it('renders all dots statically when reduced motion is enabled', () => {
    const { container } = render(<WorkBlueprintDots shouldReduceMotion />)

    expect(container.querySelectorAll('circle')).toHaveLength(10)
  })
})
