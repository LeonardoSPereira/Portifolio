import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { ApproachStage } from './approach-stage'

describe('ApproachStage', () => {
  it('syncs hover, click pinning, second-click reset, and Escape reset between trajectory and steps', async () => {
    const user = userEvent.setup()
    render(<ApproachStage dict={enUsDictionary.approach} />)

    const discoverStep = screen.getByRole('button', {
      name: 'Clarify the intent',
    })
    const verifyWaypoint = screen.getByRole('button', {
      name: '04 · VERIFY & SHIP — + QA · CLIENT SIGN-OFF',
    })

    await user.hover(discoverStep)
    expect(discoverStep.closest('article')).toHaveClass('border-accent-faint')

    await user.unhover(discoverStep)
    expect(discoverStep.closest('article')).not.toHaveClass(
      'border-accent-faint',
    )

    await user.click(discoverStep)
    expect(discoverStep).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Focused on step Clarify the intent',
    )

    await user.click(discoverStep)
    expect(discoverStep).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Reset to default method overview',
    )

    await user.click(verifyWaypoint)
    expect(verifyWaypoint).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Focused on step Verify & ship sharp',
    )

    await user.keyboard('a')
    expect(verifyWaypoint).toHaveAttribute('aria-pressed', 'true')

    await user.keyboard('{Escape}')
    expect(verifyWaypoint).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Reset to default method overview',
    )
  })
})
