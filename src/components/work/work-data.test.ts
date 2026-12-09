import { describe, expect, it } from 'vitest'

import {
  WORK_CYCLE_DURATION_MS,
  WORK_PROGRESS_FILL_MS,
  WORK_STARS,
} from './work-data'

describe('work-data', () => {
  it('defines expected auto-cycle and progress fill timings', () => {
    expect(WORK_CYCLE_DURATION_MS).toBe(4600)
    expect(WORK_PROGRESS_FILL_MS).toBe(4250)
    expect(WORK_PROGRESS_FILL_MS).toBeLessThan(WORK_CYCLE_DURATION_MS)
  })

  it('provides 24 deterministic stars with valid coordinates, opacity, and accent mix', () => {
    expect(WORK_STARS).toHaveLength(24)

    const ids = new Set(WORK_STARS.map((star) => star.id))
    expect(ids.size).toBe(24)

    for (const star of WORK_STARS) {
      expect(star.x).toBeGreaterThanOrEqual(0)
      expect(star.x).toBeLessThanOrEqual(100)
      expect(star.y).toBeGreaterThanOrEqual(0)
      expect(star.y).toBeLessThanOrEqual(100)
      expect(star.size).toBeGreaterThan(0)
      expect(star.minOpacity).toBeLessThan(star.maxOpacity)
    }

    expect(WORK_STARS.some((star) => star.accent)).toBe(true)
    expect(WORK_STARS.some((star) => !star.accent)).toBe(true)
  })
})
