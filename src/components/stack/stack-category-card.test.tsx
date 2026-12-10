import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { StackCategoryCard } from './stack-category-card'

describe('StackCategoryCard', () => {
  it('renders category eyebrow, title, and highlights related rows for an active core ID', () => {
    render(
      <StackCategoryCard
        eyebrow={enUsDictionary.stack.backend.eyebrow}
        title={enUsDictionary.stack.backend.title}
        items={enUsDictionary.stack.backend.items}
        activeCoreId="nextjs"
        revealOrder={1}
        shouldReduceMotion={false}
      />,
    )

    expect(screen.getByText('02 // DATA & BACKEND')).toBeVisible()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Connectivity & Backend' }),
    ).toBeVisible()
    expect(screen.getAllByRole('listitem')).toHaveLength(8)
    expect(screen.getByText('PostgreSQL').closest('li')).toHaveClass(
      'bg-accent-subtle',
    )
    expect(screen.getByText('WebRTC').closest('li')).toHaveClass('opacity-35')
  })

  it('renders at full opacity with no active core ID and supports reduced motion', () => {
    render(
      <StackCategoryCard
        eyebrow={enUsDictionary.stack.systems.eyebrow}
        title={enUsDictionary.stack.systems.title}
        items={enUsDictionary.stack.systems.items}
        activeCoreId={null}
        revealOrder={2}
        shouldReduceMotion={true}
      />,
    )

    expect(screen.getByText('GitHub Actions').closest('li')).not.toHaveClass(
      'opacity-35',
    )
  })
})
