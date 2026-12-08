import { describe, expect, it } from 'vitest'

import { cn } from './utils'

describe('cn', () => {
  it('merges truthy class names and ignores falsy values', () => {
    expect(cn('px-4', false, null, undefined, 'py-2', 'text-primary')).toBe(
      'px-4 py-2 text-primary',
    )
  })

  it('returns an empty string when all inputs are falsy', () => {
    expect(cn(false, null, undefined)).toBe('')
  })
})
