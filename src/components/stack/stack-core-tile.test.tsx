import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { StackCoreTile } from './stack-core-tile'

describe('StackCoreTile', () => {
  it('renders index, name, role, and invokes click and hover callbacks with its ID', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onHoverStart = vi.fn()
    const onHoverEnd = vi.fn()

    render(
      <StackCoreTile
        id="react"
        index="01"
        name="React"
        role="UI Runtime"
        isActive={false}
        isPinned={false}
        isDimmed={false}
        onSelect={onSelect}
        onHoverStart={onHoverStart}
        onHoverEnd={onHoverEnd}
      />,
    )

    const button = screen.getByRole('button', { name: /React/ })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('01')).toBeVisible()
    expect(screen.getByText('UI Runtime')).toBeVisible()

    await user.hover(button)
    expect(onHoverStart).toHaveBeenCalledWith('react')

    await user.click(button)
    expect(onSelect).toHaveBeenCalledWith('react')

    await user.unhover(button)
    expect(onHoverEnd).toHaveBeenCalledWith('react')
  })

  it('reflects active, pinned, and dimmed states', () => {
    const { rerender } = render(
      <StackCoreTile
        id="nextjs"
        index="02"
        name="Next.js"
        role="Full-Stack Web"
        isActive={true}
        isPinned={true}
        isDimmed={false}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    const button = screen.getByRole('button', { name: /Next\.js/ })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveClass('border-accent-strong')

    rerender(
      <StackCoreTile
        id="nextjs"
        index="02"
        name="Next.js"
        role="Full-Stack Web"
        isActive={false}
        isPinned={false}
        isDimmed={true}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveClass('opacity-50')
  })
})
