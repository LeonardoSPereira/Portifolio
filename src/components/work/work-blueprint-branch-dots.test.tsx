import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WorkBlueprintBranchDots } from './work-blueprint-branch-dots'

describe('WorkBlueprintBranchDots', () => {
  it('renders both 11-dot curved branches plus two pulse halos when motion is enabled', () => {
    const { container } = render(
      <WorkBlueprintBranchDots shouldReduceMotion={false} />,
    )

    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('circle')).toHaveLength(24)
  })

  it('renders both branches statically when reduced motion is enabled', () => {
    const { container } = render(<WorkBlueprintBranchDots shouldReduceMotion />)

    expect(container.querySelectorAll('circle')).toHaveLength(24)
  })
})
