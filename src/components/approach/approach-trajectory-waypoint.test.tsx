import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { APPROACH_WAYPOINTS } from './approach-data'
import { ApproachTrajectoryWaypoint } from './approach-trajectory-waypoint'

describe('ApproachTrajectoryWaypoint', () => {
  it('renders waypoint labels and triggers pointer and keyboard callbacks', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onHoverStart = vi.fn()
    const onHoverEnd = vi.fn()

    render(
      <svg>
        <ApproachTrajectoryWaypoint
          geometry={APPROACH_WAYPOINTS.discover}
          order={0}
          label="01 · DISCOVER"
          collaborators="+ PRODUCT · UI/UX · CLIENT"
          isActive={false}
          isPinned={false}
          isInView={true}
          shouldReduceMotion={false}
          onSelect={onSelect}
          onHoverStart={onHoverStart}
          onHoverEnd={onHoverEnd}
        />
      </svg>,
    )

    const waypoint = screen.getByRole('button', {
      name: '01 · DISCOVER — + PRODUCT · UI/UX · CLIENT',
    })
    expect(waypoint).toHaveAttribute('aria-pressed', 'false')

    await user.hover(waypoint)
    expect(onHoverStart).toHaveBeenCalledWith('discover')

    await user.click(waypoint)
    expect(onSelect).toHaveBeenCalledWith('discover')

    fireEvent.keyDown(waypoint, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledTimes(2)

    fireEvent.keyDown(waypoint, { key: ' ' })
    expect(onSelect).toHaveBeenCalledTimes(3)

    fireEvent.keyDown(waypoint, { key: 'Tab' })
    expect(onSelect).toHaveBeenCalledTimes(3)

    await user.unhover(waypoint)
    expect(onHoverEnd).toHaveBeenCalledWith('discover')
  })

  it('renders active, pinned, and reduced-motion states', () => {
    render(
      <svg>
        <ApproachTrajectoryWaypoint
          geometry={APPROACH_WAYPOINTS.build}
          order={2}
          label="03 · BUILD & VALIDATE"
          collaborators="+ BACKEND · UI/UX · USERS"
          isActive={true}
          isPinned={true}
          isInView={false}
          shouldReduceMotion={true}
          onSelect={vi.fn()}
          onHoverStart={vi.fn()}
          onHoverEnd={vi.fn()}
        />
      </svg>,
    )

    const waypoint = screen.getByRole('button', {
      name: '03 · BUILD & VALIDATE — + BACKEND · UI/UX · USERS',
    })
    expect(waypoint).toHaveAttribute('aria-pressed', 'true')
  })
})
