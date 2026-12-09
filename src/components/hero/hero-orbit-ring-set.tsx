import type { CSSProperties } from 'react'

import {
  getOrbitTrack,
  ORBIT_SATELLITES,
  ORBIT_TRACKS,
} from '@/components/hero/hero-data'

const OUTER_TICK_ANGLES = Array.from({ length: 120 }, (_, index) => index * 3)

interface HeroOrbitRingSetProps {
  mode: 'mobile' | 'desktop'
  className: string
}

export function HeroOrbitRingSet({ mode, className }: HeroOrbitRingSetProps) {
  const isDesktop = mode === 'desktop'
  const maxRadius = isDesktop
    ? ORBIT_TRACKS[ORBIT_TRACKS.length - 1].radiusDesktop
    : ORBIT_TRACKS[ORBIT_TRACKS.length - 1].radiusMobile
  const svgSize = (maxRadius + 24) * 2
  const center = svgSize / 2

  return (
    <div className={className}>
      {/* Concentric SVG Orbital Tracks */}
      <svg
        width={svgSize}
        height={svgSize}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        fill="none"
        aria-hidden="true"
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 overflow-visible"
      >
        {ORBIT_TRACKS.map((track) => {
          const radius = isDesktop ? track.radiusDesktop : track.radiusMobile

          return (
            <g key={track.id}>
              <circle
                cx={center}
                cy={center}
                r={radius}
                stroke="var(--color-border-accent-subtle)"
                strokeWidth="1"
                strokeDasharray={track.dashed ? '4 6' : undefined}
              />

              {track.hasTicks &&
                OUTER_TICK_ANGLES.map((angle) => {
                  const radians = (angle * Math.PI) / 180
                  const x1 = center + Math.cos(radians) * radius
                  const y1 = center + Math.sin(radians) * radius
                  const x2 = center + Math.cos(radians) * (radius + 6)
                  const y2 = center + Math.sin(radians) * (radius + 6)

                  return (
                    <line
                      key={`tick-${angle}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="var(--color-border-accent-faint)"
                      strokeWidth="1"
                    />
                  )
                })}
            </g>
          )
        })}
      </svg>

      {/* Equally Distributed Orbiting Tech Satellites */}
      {ORBIT_SATELLITES.map((satellite) => {
        const track = getOrbitTrack(satellite.track)
        const radius = isDesktop ? track.radiusDesktop : track.radiusMobile
        const delaySeconds = -(satellite.phase * track.durationSeconds)
        const timingStyle = {
          '--orbit-duration': `${track.durationSeconds}s`,
          '--orbit-delay': `${delaySeconds.toFixed(2)}s`,
        } as CSSProperties

        return (
          <div
            key={`${mode}-${satellite.id}`}
            style={timingStyle}
            className={
              isDesktop
                ? 'hero-orbit-pivot-desktop absolute top-0 left-0 size-0'
                : 'hero-orbit-pivot-mobile absolute top-0 left-0 size-0'
            }
          >
            <div
              style={{
                transform: `translate3d(${radius}px, 0, 0)`,
              }}
              className="absolute top-0 left-0 size-0"
            >
              <div
                style={timingStyle}
                className={
                  isDesktop
                    ? 'hero-orbit-badge-desktop absolute top-0 left-0 size-0'
                    : 'hero-orbit-badge-mobile absolute top-0 left-0 size-0'
                }
              >
                {/* Glowing satellite node locked dead-center on the orbit track */}
                <span className="bg-accent-halo absolute top-0 left-0 inline-flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full">
                  <span className="bg-accent size-1.5 rounded-full" />
                </span>

                {/* Horizontal upright tech pill tethered right beside the node */}
                <div className="border-accent-subtle bg-glass absolute top-0 left-3.5 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border px-3 py-1.5 shadow-lg backdrop-blur-sm">
                  <span className="bg-accent size-1.5 shrink-0 rounded-full" />
                  <span className="text-primary font-mono text-xs font-bold whitespace-nowrap">
                    {satellite.name}
                  </span>
                  <span className="text-accent hidden font-mono text-xs whitespace-nowrap sm:inline">
                    {satellite.code}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
