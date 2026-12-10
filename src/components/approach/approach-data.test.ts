import { describe, expect, it } from 'vitest'

import {
  APPROACH_RULER_TICKS,
  APPROACH_WAYPOINTS,
  DEFAULT_FEATURED_STEP_ID,
  isApproachStepId,
} from './approach-data'

describe('approach-data', () => {
  it('validates known and unknown approach step IDs', () => {
    expect(DEFAULT_FEATURED_STEP_ID).toBe('build')
    expect(isApproachStepId('discover')).toBe(true)
    expect(isApproachStepId('architect')).toBe(true)
    expect(isApproachStepId('build')).toBe(true)
    expect(isApproachStepId('verify')).toBe(true)
    expect(isApproachStepId('invalid')).toBe(false)
  })

  it('defines deterministic waypoints and 35 bottom ruler ticks', () => {
    expect(Object.keys(APPROACH_WAYPOINTS)).toHaveLength(4)
    expect(APPROACH_RULER_TICKS).toHaveLength(35)
    expect(APPROACH_RULER_TICKS[0].y1).toBe(248)
    expect(APPROACH_RULER_TICKS[1].y1).toBe(252)
  })
})
