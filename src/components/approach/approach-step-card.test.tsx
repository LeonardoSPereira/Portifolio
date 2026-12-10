import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ApproachStepCard } from './approach-step-card'

describe('ApproachStepCard', () => {
  it('renders step details and invokes select and hover handlers', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onHoverStart = vi.fn()
    const onHoverEnd = vi.fn()

    render(
      <ApproachStepCard
        id="discover"
        order={0}
        eyebrow="01 // DISCOVER"
        title="Clarify the intent"
        description="Unpack user workflows and goals."
        pills={['Clear scope', 'User & client goals']}
        isActive={false}
        isPinned={false}
        isDimmed={false}
        shouldReduceMotion={false}
        onSelect={onSelect}
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
      />,
    )

    const button = screen.getByRole('button', { name: 'Clarify the intent' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('01 // DISCOVER')).toBeVisible()
    expect(screen.getByText('Clear scope')).toBeVisible()
    expect(screen.getByText('User & client goals')).toBeVisible()

    await user.hover(button)
    expect(onHoverStart).toHaveBeenCalledWith('discover')

    await user.click(button)
    expect(onSelect).toHaveBeenCalledWith('discover')

    await user.unhover(button)
    expect(onHoverEnd).toHaveBeenCalledWith('discover')
  })

  it('reflects active, pinned, dimmed, and reduced-motion states', () => {
    const { container, rerender } = render(
      <ApproachStepCard
        id="build"
        order={2}
        eyebrow="03 // BUILD"
        title="Build & validate early"
        description="Ship tight vertical slices."
        pills={['Vertical slices', 'User validation']}
        isActive={true}
        isPinned={true}
        isDimmed={false}
        shouldReduceMotion={true}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Build & validate early' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(container.querySelector('article')).toHaveClass(
      'border-accent-faint',
    )
    expect(screen.getByText('Vertical slices')).toHaveClass('text-accent')

    rerender(
      <ApproachStepCard
        id="build"
        order={2}
        eyebrow="03 // BUILD"
        title="Build & validate early"
        description="Ship tight vertical slices."
        pills={['Vertical slices', 'User validation']}
        isActive={false}
        isPinned={false}
        isDimmed={true}
        shouldReduceMotion={true}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(container.querySelector('article')).toHaveClass('opacity-55')
  })
})
