export type ApproachStepId = 'discover' | 'architect' | 'build' | 'verify'

export interface ApproachWaypointGeometry {
  id: ApproachStepId
  x: number
  y: number
  labelY: number
  collaboratorY: number
}

export interface ApproachRulerTick {
  id: number
  x: number
  y1: number
  y2: number
}

export const DEFAULT_FEATURED_STEP_ID: ApproachStepId = 'build'

export const APPROACH_TRAJECTORY_VIEWBOX = '0 0 1600 272'

export const APPROACH_CURVE_PATH =
  'M 68 204 C 122 201 162 198 204 194 C 330 182 456 154 584 136 C 722 116 856 102 994 102 C 1118 102 1236 120 1354 120 L 1516 120'

export const APPROACH_ARROW_PATH = 'M 1502 111 L 1518 120 L 1502 129'

export const APPROACH_DROP_LINE_BOTTOM_Y = 246

export const APPROACH_WAYPOINTS: Record<
  ApproachStepId,
  ApproachWaypointGeometry
> = {
  discover: {
    id: 'discover',
    x: 204,
    y: 194,
    labelY: 148,
    collaboratorY: 224,
  },
  architect: {
    id: 'architect',
    x: 584,
    y: 136,
    labelY: 90,
    collaboratorY: 224,
  },
  build: {
    id: 'build',
    x: 994,
    y: 102,
    labelY: 56,
    collaboratorY: 224,
  },
  verify: {
    id: 'verify',
    x: 1354,
    y: 120,
    labelY: 74,
    collaboratorY: 224,
  },
}

export const APPROACH_RULER_TICKS: ReadonlyArray<ApproachRulerTick> =
  Array.from({ length: 35 }, (_, index) => {
    const x = Math.round(80 + index * (1440 / 34))
    const isMajor = index % 5 === 0

    return {
      id: index,
      x,
      y1: isMajor ? 248 : 252,
      y2: 258,
    }
  })

export const APPROACH_CURVE_EASE = [0.22, 1, 0.36, 1] as const
export const APPROACH_CURVE_DURATION = 1.1
export const APPROACH_REVEAL_DURATION = 0.5
export const APPROACH_REVEAL_STAGGER = 0.08
export const APPROACH_VIEWPORT_CONFIG = { once: true, amount: 0.2 } as const

export function isApproachStepId(value: string): value is ApproachStepId {
  return value in APPROACH_WAYPOINTS
}
