import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { StackCoreCard } from './stack-core-card'

describe('StackCoreCard', () => {
  it('renders the core eyebrow and all 6 valid core tiles', () => {
    render(
      <StackCoreCard
        core={enUsDictionary.stack.core}
        activeCoreId="react"
        pinnedCoreId="react"
        shouldReduceMotion={false}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(
      screen.getByRole('heading', { level: 3, name: '01 // CORE DAILY STACK' }),
    ).toBeVisible()
    expect(screen.getAllByRole('button')).toHaveLength(6)
    expect(screen.getByRole('button', { name: /UI Runtime/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('skips unknown core IDs and supports reduced motion', () => {
    const coreWithUnknown = {
      ...enUsDictionary.stack.core,
      items: [
        ...enUsDictionary.stack.core.items,
        { id: 'unknown', index: '99', name: 'Unknown', role: 'Ignored' },
      ],
    }

    render(
      <StackCoreCard
        core={coreWithUnknown}
        activeCoreId={null}
        pinnedCoreId={null}
        shouldReduceMotion={true}
        onSelect={vi.fn()}
        onHoverStart={vi.fn()}
        onHoverEnd={vi.fn()}
      />,
    )

    expect(screen.getAllByRole('button')).toHaveLength(6)
    expect(screen.queryByText('Unknown')).not.toBeInTheDocument()
  })
})
