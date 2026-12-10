import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { motionValue } from 'motion/react'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { WorkProjectCard } from './work-project-card'

describe('WorkProjectCard', () => {
  const project = enUsDictionary.work.projects[0]

  it('renders an active tab with progress indicator and triggers selection, keyboard, and hover callbacks', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onNavigateKey = vi.fn()
    const onPauseChange = vi.fn()

    render(
      <WorkProjectCard
        project={project}
        index={0}
        isActive
        progress={motionValue(0.5)}
        onSelect={onSelect}
        onNavigateKey={onNavigateKey}
        onPauseChange={onPauseChange}
      />,
    )

    const tab = screen.getByRole('tab', { name: /Offline Fleet Operations/i })
    expect(tab).toHaveAttribute('aria-selected', 'true')
    expect(tab).toHaveAttribute('tabindex', '0')
    expect(tab).toHaveAttribute('aria-controls', `work-panel-${project.id}`)

    await user.hover(tab)
    expect(onPauseChange).toHaveBeenCalledWith(true)

    await user.unhover(tab)
    expect(onPauseChange).toHaveBeenCalledWith(false)

    await user.click(tab)
    expect(onSelect).toHaveBeenCalledWith(0)

    await user.keyboard('{ArrowDown}')
    expect(onNavigateKey).toHaveBeenCalledWith(0, 'ArrowDown')
  })

  it('renders an inactive tab without progress bar and with tabIndex -1', () => {
    const { container } = render(
      <WorkProjectCard
        project={project}
        index={2}
        isActive={false}
        progress={motionValue(0)}
        onSelect={vi.fn()}
        onNavigateKey={vi.fn()}
        onPauseChange={vi.fn()}
      />,
    )

    const tab = screen.getByRole('tab', { name: /Offline Fleet Operations/i })
    expect(tab).toHaveAttribute('aria-selected', 'false')
    expect(tab).toHaveAttribute('tabindex', '-1')
    expect(tab).not.toHaveClass('opacity-55')
    expect(container.querySelector('.bg-accent.origin-top')).toBeNull()
    expect(container.querySelector('.border-accent-medium')).toBeNull()
  })

  it('renders the active LED surface and progress indicator under reduced motion', () => {
    const { container } = render(
      <WorkProjectCard
        project={project}
        index={0}
        isActive
        shouldReduceMotion
        progress={motionValue(1)}
        onSelect={vi.fn()}
        onNavigateKey={vi.fn()}
        onPauseChange={vi.fn()}
      />,
    )

    expect(container.querySelector('.border-accent-medium')).not.toBeNull()
    expect(container.querySelector('.bg-accent.origin-top')).not.toBeNull()
  })
})
