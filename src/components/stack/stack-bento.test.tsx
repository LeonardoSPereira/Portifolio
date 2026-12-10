import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { StackBento } from './stack-bento'

describe('StackBento', () => {
  it('highlights related tools on hover and pins/clears on click and Escape', async () => {
    const user = userEvent.setup()
    render(<StackBento dict={enUsDictionary.stack} />)

    const nextButton = screen.getByRole('button', { name: /Next\.js/ })
    const tailwindButton = screen.getByRole('button', { name: /Tailwind CSS/ })

    await user.hover(nextButton)
    expect(screen.getByText('PostgreSQL').closest('li')).toHaveClass(
      'bg-accent-subtle',
    )
    expect(screen.getByText('Maestro').closest('li')).toHaveClass('opacity-35')

    await user.unhover(nextButton)
    expect(screen.getByText('Maestro').closest('li')).not.toHaveClass(
      'opacity-35',
    )

    await user.click(nextButton)
    expect(nextButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(
      'Highlighting tools connected to Next.js',
    )

    await user.keyboard('{Enter}')
    expect(nextButton).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent('Showing full stack')

    await user.click(tailwindButton)
    expect(tailwindButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Design Systems').closest('li')).toHaveClass(
      'bg-accent-subtle',
    )

    await user.keyboard('a')
    expect(tailwindButton).toHaveAttribute('aria-pressed', 'true')

    await user.keyboard('{Escape}')
    expect(tailwindButton).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('status')).toHaveTextContent('Showing full stack')
  })
})
