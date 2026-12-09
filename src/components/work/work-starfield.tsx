import type { CSSProperties } from 'react'

import { WORK_STARS } from '@/components/work/work-data'
import { cn } from '@/lib/utils'

export function WorkStarfield() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden"
    >
      {/* Top-right subtle cosmic atmosphere glow */}
      <div
        className="absolute -top-44 right-0 h-80 w-full max-w-5xl rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 72% 28%, rgba(163, 230, 53, 0.14) 0%, rgba(163, 230, 53, 0.04) 48%, transparent 75%)',
        }}
      />

      {/* Faint top-right orbital transition arc */}
      <svg
        viewBox="0 0 740 70"
        fill="none"
        className="text-accent/25 absolute top-0 right-0 hidden h-16 w-185 lg:block"
      >
        <path
          d="M 10 2 Q 380 86 740 10"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
      </svg>

      {/* Individually twinkling stars */}
      {WORK_STARS.map((star) => {
        const style = {
          left: `${star.x}%`,
          top: `${star.y}%`,
          width: `${star.size}px`,
          height: `${star.size}px`,
          '--star-min': star.minOpacity,
          '--star-max': star.maxOpacity,
          '--star-duration': `${star.duration}s`,
          '--star-delay': `${star.delay}s`,
        } as CSSProperties

        return (
          <span
            key={star.id}
            style={style}
            className={cn(
              'hero-star absolute rounded-full',
              star.accent ? 'bg-accent' : 'bg-primary',
            )}
          />
        )
      })}
    </div>
  )
}
