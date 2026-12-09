import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { WorkShowcase } from './work-showcase'

describe('WorkShowcase', () => {
  it('switches projects on click and supports keyboard navigation (ArrowDown, ArrowUp, Home, End)', async () => {
    const user = userEvent.setup()
    render(<WorkShowcase dict={enUsDictionary.work} />)

    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(5)
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    await user.click(tabs[2])
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true')
    expect(
      screen.getByText('ARCHITECTURE // 03_DATA_GOVERNANCE'),
    ).toBeInTheDocument()

    await user.keyboard('{ArrowDown}')
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{ArrowUp}')
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{End}')
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{Home}')
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('{Escape}')
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
  })

  it('keeps manual pause locked when clicking another card and resumes only when Resume is clicked', async () => {
    const user = userEvent.setup()
    render(<WorkShowcase dict={enUsDictionary.work} />)

    const pauseButton = screen.getByRole('button', {
      name: enUsDictionary.work.pauseCycleAriaLabel,
    })
    await user.click(pauseButton)

    const resumeButton = screen.getByRole('button', {
      name: enUsDictionary.work.resumeCycleAriaLabel,
    })
    expect(resumeButton).toHaveAttribute('aria-pressed', 'true')

    const secondTab = screen.getAllByRole('tab')[1]
    await user.click(secondTab)
    expect(secondTab).toHaveAttribute('aria-selected', 'true')
    expect(
      screen.getByRole('button', {
        name: enUsDictionary.work.resumeCycleAriaLabel,
      }),
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(resumeButton)
    await waitFor(() => {
      expect(
        screen.getByRole('button', {
          name: enUsDictionary.work.pauseCycleAriaLabel,
        }),
      ).toHaveAttribute('aria-pressed', 'false')
    })

    // Blur focus outside the tablist
    await user.click(document.body)
    expect(secondTab).toHaveAttribute('aria-selected', 'true')
  })
})
