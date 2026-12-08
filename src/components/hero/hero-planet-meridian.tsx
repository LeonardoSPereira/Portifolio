const TILE_SIZE = 960
const MERIDIAN_SPACING = 80
const MERIDIAN_BULGE = 48

const MERIDIAN_X_POSITIONS = Array.from(
  { length: TILE_SIZE / MERIDIAN_SPACING },
  (_, index) => MERIDIAN_SPACING / 2 + index * MERIDIAN_SPACING,
)

const LATITUDE_Y_POSITIONS = [120, 240, 360, 480, 600, 720, 840] as const

const SURFACE_PINGS = [
  { meridian: 3, latitude: 1, r: 3.5, label: true },
  { meridian: 6, latitude: 0, r: 2.5, label: false },
  { meridian: 8, latitude: 2, r: 3.5, label: false },
  { meridian: 10, latitude: 1, r: 2.5, label: false },
] as const

function getMeridianX(baseX: number, y: number): number {
  const t = y / TILE_SIZE

  return baseX + 2 * t * (1 - t) * MERIDIAN_BULGE
}

export function HeroPlanetMeridian() {
  return (
    <svg
      viewBox={`0 0 ${TILE_SIZE} ${TILE_SIZE}`}
      fill="none"
      aria-hidden="true"
      className="h-full w-1/2 shrink-0"
    >
      {MERIDIAN_X_POSITIONS.map((x) => (
        <path
          key={`meridian-${x}`}
          d={`M ${x} 0 Q ${x + MERIDIAN_BULGE} ${TILE_SIZE / 2} ${x} ${TILE_SIZE}`}
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      ))}

      {LATITUDE_Y_POSITIONS.map((y) => (
        <line
          key={`lat-${y}`}
          x1="0"
          y1={y}
          x2={TILE_SIZE}
          y2={y}
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      ))}

      {SURFACE_PINGS.map((ping) => {
        const y = LATITUDE_Y_POSITIONS[ping.latitude]
        const x = getMeridianX(MERIDIAN_X_POSITIONS[ping.meridian], y)

        return (
          <g key={`ping-${ping.meridian}-${ping.latitude}`}>
            <circle
              cx={x}
              cy={y}
              r={ping.r * 3}
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <circle
              cx={x}
              cy={y}
              r={ping.r}
              fill="currentColor"
              fillOpacity="0.55"
            />
            {ping.label && (
              <text
                x={x + ping.r * 3 + 8}
                y={y + 3}
                fill="currentColor"
                fillOpacity="0.5"
                fontSize="9"
                letterSpacing="1"
                className="font-mono"
              >
                GND {'//'} -23.55°S
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
