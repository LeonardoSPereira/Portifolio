import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { HeaderBrand } from './header-brand'

vi.mock('next/image', () => ({
  default: ({
    alt,
    priority: _priority,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt ?? ''} {...props} />
  ),
}))

describe('HeaderBrand', () => {
  it('renders localized home link, brand wordmark, and fires onNavigate on click', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn()

    render(
      <HeaderBrand
        locale="pt-br"
        ariaLabel="Leonardo Pereira — Início"
        onNavigate={onNavigate}
      />,
    )

    const link = screen.getByRole('link', {
      name: 'Leonardo Pereira — Início',
    })

    expect(link).toHaveAttribute('href', '/pt-br#home')
    expect(screen.getByText('Leonardo Pereira')).toBeVisible()

    await user.click(link)
    expect(onNavigate).toHaveBeenCalledTimes(1)
  })
})
