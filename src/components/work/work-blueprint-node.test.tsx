import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { WorkBlueprintNode } from './work-blueprint-node'

describe('WorkBlueprintNode', () => {
  const sampleNode = enUsDictionary.work.projects[0].preview.entry
  const coreNode = enUsDictionary.work.projects[0].preview.core

  it('renders standard node tag, heading, and highlight list', () => {
    render(
      <WorkBlueprintNode
        node={sampleNode}
        delay={0.08}
        duration={0.28}
        shouldReduceMotion={false}
      />,
    )

    expect(screen.getByText(sampleNode.tag)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(
      sampleNode.title,
    )

    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items.map((item) => item.textContent)).toEqual(sampleNode.highlights)
  })

  it('applies featured styling and supports reduced motion', () => {
    const { container } = render(
      <WorkBlueprintNode
        node={coreNode}
        featured
        delay={0.8}
        duration={0.34}
        shouldReduceMotion
        className="custom-node"
      />,
    )

    expect(container.firstElementChild).toHaveClass(
      'border-accent-strong',
      'custom-node',
    )
    expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(
      coreNode.title,
    )
  })
})
