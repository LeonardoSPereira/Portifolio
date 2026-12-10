import { describe, expect, it } from 'vitest'

import {
  CORE_STACK_RELATIONS,
  isCoreStackId,
  isRelatedStackItem,
} from './stack-data'

describe('stack-data', () => {
  it('validates known and unknown core stack IDs', () => {
    expect(isCoreStackId('react')).toBe(true)
    expect(isCoreStackId('nextjs')).toBe(true)
    expect(isCoreStackId('react-native')).toBe(true)
    expect(isCoreStackId('expo')).toBe(true)
    expect(isCoreStackId('typescript')).toBe(true)
    expect(isCoreStackId('tailwind')).toBe(true)
    expect(isCoreStackId('unknown-tool')).toBe(false)
  })

  it('matches related secondary stack items and returns false when inactive or unrelated', () => {
    expect(isRelatedStackItem(null, 'nodejs')).toBe(false)
    expect(isRelatedStackItem('nextjs', 'nodejs')).toBe(true)
    expect(isRelatedStackItem('nextjs', 'postgresql')).toBe(true)
    expect(isRelatedStackItem('nextjs', 'docker')).toBe(true)
    expect(isRelatedStackItem('nextjs', 'github-actions')).toBe(true)
    expect(isRelatedStackItem('tailwind', 'postgresql')).toBe(false)
    expect(Object.keys(CORE_STACK_RELATIONS)).toHaveLength(6)
  })
})
