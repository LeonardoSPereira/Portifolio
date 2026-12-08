import { describe, expect, it } from 'vitest'

import {
  getOrbitTrack,
  HERO_STARS,
  ORBIT_SATELLITES,
  ORBIT_TRACKS,
  type OrbitTrackId,
  PLANET_RADIUS_DESKTOP,
  PLANET_RADIUS_MOBILE,
} from './hero-data'

describe('hero-data', () => {
  it('defines increasing mobile and desktop radii from planet limb outward', () => {
    expect(PLANET_RADIUS_MOBILE).toBeGreaterThan(0)
    expect(PLANET_RADIUS_DESKTOP).toBeGreaterThan(PLANET_RADIUS_MOBILE)

    let previousMobile = PLANET_RADIUS_MOBILE
    let previousDesktop = PLANET_RADIUS_DESKTOP

    for (const track of ORBIT_TRACKS) {
      expect(track.radiusMobile).toBeGreaterThan(previousMobile)
      expect(track.radiusDesktop).toBeGreaterThan(previousDesktop)
      expect(track.durationSeconds).toBeGreaterThan(0)
      previousMobile = track.radiusMobile
      previousDesktop = track.radiusDesktop
    }
  })

  it('distributes satellites evenly by phase on shared orbits', () => {
    expect(ORBIT_SATELLITES).toHaveLength(5)

    const innerPhases = ORBIT_SATELLITES.filter(
      (satellite) => satellite.track === 'inner',
    ).map((satellite) => satellite.phase)
    const middlePhases = ORBIT_SATELLITES.filter(
      (satellite) => satellite.track === 'middle',
    ).map((satellite) => satellite.phase)

    expect(innerPhases).toHaveLength(2)
    expect(Math.abs(innerPhases[1] - innerPhases[0])).toBeCloseTo(0.5, 5)
    expect(middlePhases).toHaveLength(2)
    expect(Math.abs(middlePhases[1] - middlePhases[0])).toBeCloseTo(0.5, 5)
  })

  it('generates 48 deterministic stars distributed across the viewport', () => {
    expect(HERO_STARS).toHaveLength(48)

    for (const star of HERO_STARS) {
      expect(star.x).toBeGreaterThanOrEqual(2)
      expect(star.x).toBeLessThanOrEqual(98)
      expect(star.y).toBeGreaterThanOrEqual(3)
      expect(star.y).toBeLessThanOrEqual(94)
      expect(star.minOpacity).toBeLessThan(star.maxOpacity)
      expect(star.duration).toBeGreaterThan(0)
      expect(star.delay).toBeLessThanOrEqual(0)
    }

    expect(HERO_STARS.some((star) => star.accent)).toBe(true)
    expect(HERO_STARS.some((star) => !star.accent)).toBe(true)
  })

  it('resolves orbit tracks by id and falls back to the inner track for unknown ids', () => {
    expect(getOrbitTrack('middle').id).toBe('middle')
    expect(getOrbitTrack('outer').id).toBe('outer')
    expect(getOrbitTrack('unknown' as OrbitTrackId).id).toBe('inner')
  })
})
