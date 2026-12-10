import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import enUsDictionary from '@/i18n/dictionaries/en-us.json'

import { ORBIT_SATELLITES } from './hero-data'
import { HeroSection } from './hero-section'

describe('HeroSection', () => {
  it('renders localized hero copy, #work CTA, and an accessible screen-reader tech stack list', () => {
    render(<HeroSection dict={enUsDictionary.hero} />)

    expect(
      screen.getByText(enUsDictionary.hero.statusBadge),
    ).toBeInTheDocument()
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveAttribute('id', 'home-heading')
    expect(heading).toHaveTextContent('Complex ideas. Intuitive interfaces.')
    const heroRegion = screen.getByRole('region', { name: /Complex ideas/i })
    expect(heroRegion).toHaveAttribute('id', 'home')
    expect(heroRegion).toHaveAttribute('aria-labelledby', 'home-heading')
    expect(screen.getByText(enUsDictionary.hero.subtitle)).toBeInTheDocument()

    const cta = screen.getByRole('link', { name: enUsDictionary.hero.cta })
    expect(cta).toHaveAttribute('href', '#work')

    const techList = screen.getByRole('list', {
      name: enUsDictionary.hero.srTechStackLabel,
    })
    const items = within(techList).getAllByRole('listitem')
    expect(items).toHaveLength(ORBIT_SATELLITES.length)
    expect(items.map((item) => item.textContent)).toEqual(
      ORBIT_SATELLITES.map((satellite) => satellite.name),
    )
  })
})
