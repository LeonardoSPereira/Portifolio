import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { ApproachTrajectory } from './approach-trajectory'

describe('ApproachTrajectory', () => {
  it('renders the trajectory SVG, ruler ticks, and all 4 valid waypoints', () => {
    render(
      <ApproachTrajectory
        ariaLabel={enUsDictionary.approach.trajectoryAriaLabel}
        steps={enUsDictionary.approach.steps}
        activeStepId="build"
        pinnedStepId={null}
        shouldReduceMotion={false}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('img', {
        name: enUsDictionary.approach.trajectoryAriaLabel,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(4)
  })

  it('skips unknown step IDs and supports reduced motion', () => {
    const stepsWithUnknown = [
      ...enUsDictionary.approach.steps,
      {
        ...enUsDictionary.approach.steps[0],
        id: 'unknown',
        trajectoryLabel: '99 · UNKNOWN',
      },
    ]

    render(
      <ApproachTrajectory
        ariaLabel={enUsDictionary.approach.trajectoryAriaLabel}
        steps={stepsWithUnknown}
        activeStepId="discover"
        pinnedStepId="discover"
        shouldReduceMotion={true}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(screen.getAllByRole('button')).toHaveLength(4)
    expect(screen.queryByText('99 · UNKNOWN')).not.toBeInTheDocument()
  })
})
