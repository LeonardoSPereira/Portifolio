import { describe, expect, it } from 'vitest'

import {
  formatSectionIndex,
  isNavSectionId,
  NAV_SECTION_IDS,
} from './nav-items'

describe('nav-items', () => {
  it('defines the 6 sections in the expected order', () => {
    expect(NAV_SECTION_IDS).toEqual([
      'home',
      'about',
      'work',
      'stack',
      'approach',
      'contact',
    ])
  })

  it('validates section IDs', () => {
    expect(isNavSectionId('home')).toBe(true)
    expect(isNavSectionId('contact')).toBe(true)
    expect(isNavSectionId('unknown')).toBe(false)
  })

  it('formats zero-based indices as two-digit 1-based strings', () => {
    expect(formatSectionIndex(0)).toBe('01')
    expect(formatSectionIndex(5)).toBe('06')
    expect(formatSectionIndex(9)).toBe('10')
  })
})
