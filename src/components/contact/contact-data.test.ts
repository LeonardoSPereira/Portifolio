import { describe, expect, it } from 'vitest'

import {
  buildMailtoHref,
  CONTACT_STARS,
  getCurrentYear,
  RADAR_COMPASS_RAYS,
  RADAR_MIDDLE_BEACONS,
  RADAR_OUTER_TICKS,
} from './contact-data'

describe('contact-data', () => {
  it('defines deterministic starfield and radar geometry arrays', () => {
    expect(CONTACT_STARS).toHaveLength(42)
    expect(RADAR_COMPASS_RAYS).toHaveLength(9)
    expect(RADAR_OUTER_TICKS).toHaveLength(97)
    expect(RADAR_MIDDLE_BEACONS).toHaveLength(10)
    expect(RADAR_OUTER_TICKS[0].major).toBe(true)
    expect(RADAR_OUTER_TICKS[1].major).toBe(false)
  })

  it('returns the current year from getCurrentYear', async () => {
    const year = await getCurrentYear()
    expect(year).toBe(new Date().getFullYear())
  })

  it('builds a percent-encoded mailto URI with subject and body', () => {
    const href = buildMailtoHref(
      'test@leonardopereira.dev',
      'Project inquiry',
      'Hi Leonardo,\nLet us talk.',
    )

    expect(href).toBe(
      'mailto:test@leonardopereira.dev?subject=Project%20inquiry&body=Hi%20Leonardo%2C%0ALet%20us%20talk.',
    )
  })
})
