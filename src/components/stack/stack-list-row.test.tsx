import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { StackListRow } from './stack-list-row'

describe('StackListRow', () => {
  it('renders name and tag in default, highlighted, and dimmed states', () => {
    const { rerender } = render(
      <ul>
        <StackListRow
          name="Node.js"
          tag="FASTIFY / NESTJS"
          isHighlighted={false}
          isDimmed={false}
        />
      </ul>,
    )

    const item = screen.getByRole('listitem')
    expect(screen.getByText('Node.js')).toHaveClass('text-primary')
    expect(screen.getByText('FASTIFY / NESTJS')).toHaveClass('text-secondary')
    expect(item).not.toHaveClass('opacity-35')

    rerender(
      <ul>
        <StackListRow
          name="Node.js"
          tag="FASTIFY / NESTJS"
          isHighlighted={true}
          isDimmed={false}
        />
      </ul>,
    )

    expect(item).toHaveClass('bg-accent-subtle')
    expect(screen.getByText('Node.js')).toHaveClass('text-bright')
    expect(screen.getByText('FASTIFY / NESTJS')).toHaveClass('text-accent')

    rerender(
      <ul>
        <StackListRow
          name="Node.js"
          tag="FASTIFY / NESTJS"
          isHighlighted={false}
          isDimmed={true}
        />
      </ul>,
    )

    expect(item).toHaveClass('opacity-35')
  })
})
