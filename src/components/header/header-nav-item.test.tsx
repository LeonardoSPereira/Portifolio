import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { HeaderNavItem } from './header-nav-item'

describe('HeaderNavItem', () => {
  it('marks active item with aria-current and invokes onSelect on click', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(
      <HeaderNavItem id="work" label="Work" isActive onSelect={onSelect} />,
    )

    const link = screen.getByRole('link', { name: 'Work' })

    expect(link).toHaveAttribute('href', '#work')
    expect(link).toHaveAttribute('aria-current', 'location')

    await user.click(link)
    expect(onSelect).toHaveBeenCalledWith('work')
  })

  it('omits aria-current when inactive', () => {
    render(
      <HeaderNavItem
        id="contact"
        label="Contact"
        isActive={false}
        onSelect={vi.fn()}
      />,
    )

    expect(screen.getByRole('link', { name: 'Contact' })).not.toHaveAttribute(
      'aria-current',
    )
  })
})
