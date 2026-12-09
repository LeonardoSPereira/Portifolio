import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { WorkBlueprintViewport } from './work-blueprint-viewport'

describe('WorkBlueprintViewport', () => {
  const project = enUsDictionary.work.projects[0]

  it('renders HUD, PROTECTED badge, Pause/Resume toggle, telemetry footer, and hover pause handlers', async () => {
    const user = userEvent.setup()
    const onPauseChange = vi.fn()
    const onToggleManualPause = vi.fn()

    const { rerender } = render(
      <WorkBlueprintViewport
        project={project}
        hudPrefix={enUsDictionary.work.hudPrefix}
        protectedLabel={enUsDictionary.work.protectedLabel}
        pauseCycleLabel={enUsDictionary.work.pauseCycleLabel}
        resumeCycleLabel={enUsDictionary.work.resumeCycleLabel}
        pauseCycleAriaLabel={enUsDictionary.work.pauseCycleAriaLabel}
        resumeCycleAriaLabel={enUsDictionary.work.resumeCycleAriaLabel}
        isManuallyPaused={false}
        shouldReduceMotion={false}
        onPauseChange={onPauseChange}
        onToggleManualPause={onToggleManualPause}
      />,
    )

    const panel = screen.getByRole('tabpanel')
    expect(panel).toHaveAttribute('id', `work-panel-${project.id}`)
    expect(
      screen.getByText(`ARCHITECTURE // ${project.slug}`),
    ).toBeInTheDocument()
    expect(screen.getByText('PROTECTED')).toBeInTheDocument()

    const pauseButton = screen.getByRole('button', {
      name: enUsDictionary.work.pauseCycleAriaLabel,
    })
    expect(pauseButton).toHaveAttribute('aria-pressed', 'false')
    expect(pauseButton).toHaveTextContent('Pause')

    await user.hover(panel)
    expect(onPauseChange).toHaveBeenCalledWith(true)

    await user.click(pauseButton)
    expect(onToggleManualPause).toHaveBeenCalledTimes(1)

    await user.unhover(panel)
    expect(onPauseChange).toHaveBeenCalledWith(false)

    for (const metric of project.telemetry) {
      expect(screen.getByText(metric.label)).toBeInTheDocument()
      expect(screen.getByText(metric.value)).toBeInTheDocument()
    }

    rerender(
      <WorkBlueprintViewport
        project={project}
        hudPrefix={enUsDictionary.work.hudPrefix}
        protectedLabel={enUsDictionary.work.protectedLabel}
        pauseCycleLabel={enUsDictionary.work.pauseCycleLabel}
        resumeCycleLabel={enUsDictionary.work.resumeCycleLabel}
        pauseCycleAriaLabel={enUsDictionary.work.pauseCycleAriaLabel}
        resumeCycleAriaLabel={enUsDictionary.work.resumeCycleAriaLabel}
        isManuallyPaused
        shouldReduceMotion={false}
        onPauseChange={onPauseChange}
        onToggleManualPause={onToggleManualPause}
      />,
    )

    const resumeButton = screen.getByRole('button', {
      name: enUsDictionary.work.resumeCycleAriaLabel,
    })
    expect(resumeButton).toHaveAttribute('aria-pressed', 'true')
    expect(resumeButton).toHaveTextContent('Resume')
  })

  it('hides the pause/resume toggle when prefers-reduced-motion is active', () => {
    render(
      <WorkBlueprintViewport
        project={project}
        hudPrefix={enUsDictionary.work.hudPrefix}
        protectedLabel={enUsDictionary.work.protectedLabel}
        pauseCycleLabel={enUsDictionary.work.pauseCycleLabel}
        resumeCycleLabel={enUsDictionary.work.resumeCycleLabel}
        pauseCycleAriaLabel={enUsDictionary.work.pauseCycleAriaLabel}
        resumeCycleAriaLabel={enUsDictionary.work.resumeCycleAriaLabel}
        isManuallyPaused={false}
        shouldReduceMotion
        onPauseChange={vi.fn()}
        onToggleManualPause={vi.fn()}
      />,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
