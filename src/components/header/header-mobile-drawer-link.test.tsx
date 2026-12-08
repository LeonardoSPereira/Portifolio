import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { HeaderMobileDrawerLink } from './header-mobile-drawer-link'

describe('HeaderMobileDrawerLink', () => {
  it('renders formatted index, active state, and calls onSelect on click', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(
      <ul>
        <HeaderMobileDrawerLink
          id="work"
          index={2}
          label="Selected Work"
          isActive
          onSelect={onSelect}
        />
      </ul>,
    )

    const link = screen.getByRole('link', { name: /03.*Selected Work/i })

    expect(link).toHaveAttribute('href', '#work')
    expect(link).toHaveAttribute('aria-current', 'location')

    await user.click(link)
    expect(onSelect).toHaveBeenCalledWith('work')
  })

  it('omits aria-current when inactive', () => {
    render(
      <ul>
        <HeaderMobileDrawerLink
          id="about"
          index={1}
          label="About"
          isActive={false}
          onSelect={vi.fn()}
        />
      </ul>,
    )

    expect(
      screen.getByRole('link', { name: /02.*About/i }),
    ).not.toHaveAttribute('aria-current')
  })
})
