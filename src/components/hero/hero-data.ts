export interface HeroStar {
  id: string
  x: number
  y: number
  size: number
  duration: number
  delay: number
  minOpacity: number
  maxOpacity: number
  accent: boolean
}

export type OrbitTrackId = 'inner' | 'middle' | 'outer'

export interface OrbitTrack {
  id: OrbitTrackId
  radiusMobile: number
  radiusDesktop: number
  durationSeconds: number
  dashed: boolean
  hasTicks: boolean
}

export interface OrbitSatellite {
  id: string
  name: string
  code: string
  track: OrbitTrackId
  phase: number
}

export const PLANET_RADIUS_MOBILE = 260
export const PLANET_RADIUS_DESKTOP = 710

export const ORBIT_TRACKS: readonly OrbitTrack[] = [
  {
    id: 'inner',
    radiusMobile: 320,
    radiusDesktop: 805,
    durationSeconds: 32,
    dashed: false,
    hasTicks: false,
  },
  {
    id: 'middle',
    radiusMobile: 385,
    radiusDesktop: 915,
    durationSeconds: 44,
    dashed: true,
    hasTicks: false,
  },
  {
    id: 'outer',
    radiusMobile: 450,
    radiusDesktop: 1025,
    durationSeconds: 58,
    dashed: false,
    hasTicks: true,
  },
] as const

export const ORBIT_SATELLITES: readonly OrbitSatellite[] = [
  {
    id: 'react',
    name: 'React',
    code: 'ORB-01',
    track: 'inner',
    phase: 0.18,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    code: 'ORB-03',
    track: 'inner',
    phase: 0.68,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    code: 'ORB-02',
    track: 'middle',
    phase: 0.36,
  },
  {
    id: 'expo',
    name: 'Expo',
    code: 'ORB-05',
    track: 'middle',
    phase: 0.86,
  },
  {
    id: 'react-native',
    name: 'React Native',
    code: 'ORB-04',
    track: 'outer',
    phase: 0.5,
  },
] as const

const STAR_COLUMNS = 8
const STAR_ROWS = 6

function hashUnit(seed: number): number {
  const value = Math.sin(seed) * 43758.5453123
  return value - Math.floor(value)
}

export const HERO_STARS: readonly HeroStar[] = Array.from(
  { length: STAR_COLUMNS * STAR_ROWS },
  (_, index) => {
    const col = index % STAR_COLUMNS
    const row = Math.floor(index / STAR_COLUMNS)
    const jitterX = 0.15 + hashUnit(col * 127.1 + row * 311.7 + 1.3) * 0.7
    const jitterY = 0.15 + hashUnit(col * 269.5 + row * 183.3 + 4.7) * 0.7
    const cellWidth = 96 / STAR_COLUMNS
    const cellHeight = 90 / STAR_ROWS

    const x = Number((2 + (col + jitterX) * cellWidth).toFixed(2))
    const y = Number((3 + (row + jitterY) * cellHeight).toFixed(2))
    const sizeHash = hashUnit(index * 41.9 + 7.1)
    const size = sizeHash > 0.82 ? 2.5 : sizeHash > 0.38 ? 2 : 1.5
    const duration = Number(
      (2.4 + hashUnit(index * 73.3 + 2.9) * 3.8).toFixed(2),
    )
    const delay = Number(
      (-(hashUnit(index * 19.7 + 5.3) * duration)).toFixed(2),
    )
    const minOpacity = Number(
      (0.1 + hashUnit(index * 29.1 + 3.7) * 0.14).toFixed(2),
    )
    const maxOpacity = Number(
      (0.72 + hashUnit(index * 59.3 + 8.9) * 0.28).toFixed(2),
    )
    const accent = hashUnit(index * 97.7 + 11.3) > 0.8

    return {
      id: `star-${index}`,
      x,
      y,
      size,
      duration,
      delay,
      minOpacity,
      maxOpacity,
      accent,
    }
  },
)

export function getOrbitTrack(id: OrbitTrackId): OrbitTrack {
  return ORBIT_TRACKS.find((track) => track.id === id) ?? ORBIT_TRACKS[0]
}
