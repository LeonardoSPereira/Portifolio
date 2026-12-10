export interface ContactStar {
  id: number
  x: number
  y: number
  size: number
  minOpacity: number
  maxOpacity: number
  duration: number
  delay: number
  accent: boolean
}

export interface RadarLineSegment {
  id: number
  x1: number
  y1: number
  x2: number
  y2: number
  major?: boolean
}

export interface RadarBeaconPoint {
  id: number
  cx: number
  cy: number
}

export const RADAR_VIEWBOX = '0 0 1920 780'
export const RADAR_CENTER_X = 960
export const RADAR_CENTER_Y = 1520

export const RADAR_RADIUS_INNERMOST = 840
export const RADAR_RADIUS_ZENITH = 900
export const RADAR_RADIUS_MIDDLE = 960
export const RADAR_RADIUS_OUTER = 1020

export const RADAR_ZENITH_X = RADAR_CENTER_X
export const RADAR_ZENITH_Y = RADAR_CENTER_Y - RADAR_RADIUS_ZENITH

const STAR_DURATIONS = [3, 4, 6, 8] as const

function roundCoord(value: number): number {
  return Math.round(value * 100) / 100
}

function polarToCartesian(radius: number, angleDegFromTop: number) {
  const rad = ((angleDegFromTop - 90) * Math.PI) / 180

  return {
    x: roundCoord(RADAR_CENTER_X + radius * Math.cos(rad)),
    y: roundCoord(RADAR_CENTER_Y + radius * Math.sin(rad)),
  }
}

export const CONTACT_STARS: ReadonlyArray<ContactStar> = Array.from(
  { length: 42 },
  (_, index) => {
    const x = roundCoord(((index * 23 + 7) % 94) + 3)
    const y = roundCoord(((index * 19 + 5) % 64) + 3)
    const isLarge = index % 5 === 0
    const size = isLarge ? 3 : index % 2 === 0 ? 2 : 1.5
    const duration = STAR_DURATIONS[index % STAR_DURATIONS.length]
    const delay = roundCoord(-((index * 1.37) % duration))

    return {
      id: index,
      x,
      y,
      size,
      minOpacity: isLarge ? 0.22 : 0.14,
      maxOpacity: isLarge ? 0.96 : 0.78,
      duration,
      delay,
      accent: index % 7 === 0,
    }
  },
)

export const RADAR_COMPASS_RAYS: ReadonlyArray<RadarLineSegment> = Array.from(
  { length: 9 },
  (_, index) => {
    const angleDeg = -32 + index * 8
    const inner = polarToCartesian(RADAR_RADIUS_INNERMOST, angleDeg)
    const outer = polarToCartesian(RADAR_RADIUS_OUTER, angleDeg)

    return {
      id: index,
      x1: inner.x,
      y1: inner.y,
      x2: outer.x,
      y2: outer.y,
    }
  },
)

export const RADAR_OUTER_TICKS: ReadonlyArray<RadarLineSegment> = Array.from(
  { length: 97 },
  (_, index) => {
    const angleDeg = -72 + index * 1.5
    const major = index % 6 === 0
    const inner = polarToCartesian(RADAR_RADIUS_OUTER, angleDeg)
    const outer = polarToCartesian(
      RADAR_RADIUS_OUTER + (major ? 14 : 7),
      angleDeg,
    )

    return {
      id: index,
      x1: inner.x,
      y1: inner.y,
      x2: outer.x,
      y2: outer.y,
      major,
    }
  },
)

export const RADAR_MIDDLE_BEACONS: ReadonlyArray<RadarBeaconPoint> = Array.from(
  { length: 10 },
  (_, index) => {
    const angleDeg = 18 + index * 36
    const point = polarToCartesian(RADAR_RADIUS_MIDDLE, angleDeg)

    return {
      id: index,
      cx: point.x,
      cy: point.y,
    }
  },
)

export async function getCurrentYear(): Promise<number> {
  'use cache'
  return new Date().getFullYear()
}

export function buildMailtoHref(
  email: string,
  subject: string,
  body: string,
): string {
  const params = new URLSearchParams({
    subject,
    body,
  })

  return `mailto:${email}?${params.toString().replaceAll('+', '%20')}`
}
