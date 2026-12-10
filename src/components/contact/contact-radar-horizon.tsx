import {
  RADAR_CENTER_X,
  RADAR_CENTER_Y,
  RADAR_COMPASS_RAYS,
  RADAR_MIDDLE_BEACONS,
  RADAR_OUTER_TICKS,
  RADAR_RADIUS_INNERMOST,
  RADAR_RADIUS_MIDDLE,
  RADAR_RADIUS_OUTER,
  RADAR_RADIUS_ZENITH,
  RADAR_VIEWBOX,
  RADAR_ZENITH_X,
  RADAR_ZENITH_Y,
} from '@/components/contact/contact-data'

const ORBIT_TRANSFORM_ORIGIN = {
  transformOrigin: `${RADAR_CENTER_X}px ${RADAR_CENTER_Y}px`,
} as const

const ZENITH_TRANSFORM_ORIGIN = {
  transformOrigin: `${RADAR_ZENITH_X}px ${RADAR_ZENITH_Y}px`,
} as const

export function ContactRadarHorizon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="contact-horizon-glow absolute inset-x-0 -bottom-16 mx-auto h-80 w-full max-w-5xl rounded-full blur-2xl lg:h-96" />

      <svg
        viewBox={RADAR_VIEWBOX}
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <radialGradient
            id="contact-ray-fade"
            cx={RADAR_CENTER_X}
            cy={RADAR_CENTER_Y}
            r={RADAR_RADIUS_OUTER}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="82%" stopColor="#a3e635" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#a3e635" stopOpacity="0.02" />
          </radialGradient>
        </defs>

        <g>
          {RADAR_COMPASS_RAYS.map((ray) => (
            <line
              key={ray.id}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="url(#contact-ray-fade)"
              strokeWidth={1}
            />
          ))}
        </g>

        <circle
          cx={RADAR_CENTER_X}
          cy={RADAR_CENTER_Y}
          r={RADAR_RADIUS_INNERMOST}
          stroke="#a3e635"
          strokeOpacity={0.14}
          strokeWidth={1}
        />

        <circle
          cx={RADAR_CENTER_X}
          cy={RADAR_CENTER_Y}
          r={RADAR_RADIUS_ZENITH}
          stroke="#a3e635"
          strokeOpacity={0.55}
          strokeWidth={1.5}
        />

        <g className="contact-orbit-cw" style={ORBIT_TRANSFORM_ORIGIN}>
          <circle
            cx={RADAR_CENTER_X}
            cy={RADAR_CENTER_Y}
            r={RADAR_RADIUS_OUTER}
            stroke="#a3e635"
            strokeOpacity={0.18}
            strokeWidth={1}
          />

          {RADAR_OUTER_TICKS.map((tick) => (
            <line
              key={tick.id}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="#a3e635"
              strokeOpacity={tick.major ? 0.5 : 0.22}
              strokeWidth={tick.major ? 1.25 : 1}
            />
          ))}
        </g>

        <g className="contact-orbit-ccw" style={ORBIT_TRANSFORM_ORIGIN}>
          <circle
            cx={RADAR_CENTER_X}
            cy={RADAR_CENTER_Y}
            r={RADAR_RADIUS_MIDDLE}
            stroke="#a3e635"
            strokeOpacity={0.3}
            strokeWidth={1}
            strokeDasharray="6 6"
          />

          {RADAR_MIDDLE_BEACONS.map((beacon) => (
            <g key={beacon.id}>
              <circle
                cx={beacon.cx}
                cy={beacon.cy}
                r={9}
                fill="#a3e635"
                fillOpacity={0.2}
              />
              <circle cx={beacon.cx} cy={beacon.cy} r={3.5} fill="#d9ff70" />
            </g>
          ))}
        </g>

        <g>
          <circle
            cx={RADAR_ZENITH_X}
            cy={RADAR_ZENITH_Y}
            r={16}
            fill="#a3e635"
            fillOpacity={0.28}
            className="contact-zenith-halo"
            style={ZENITH_TRANSFORM_ORIGIN}
          />
          <circle
            cx={RADAR_ZENITH_X}
            cy={RADAR_ZENITH_Y}
            r={5}
            fill="#d9ff70"
          />
        </g>
      </svg>
    </div>
  )
}
