'use client'

import { motion } from 'motion/react'

interface HorizontalDot {
  id: string
  cx: number
  pulse?: boolean
}

const HORIZONTAL_DOTS: readonly HorizontalDot[] = [
  { id: 'ec-01', cx: 8 },
  { id: 'ec-02', cx: 18 },
  { id: 'ec-03', cx: 28 },
  { id: 'ec-04', cx: 38 },
  { id: 'ec-05', cx: 50, pulse: true },
  { id: 'ec-06', cx: 62 },
  { id: 'ec-07', cx: 72 },
  { id: 'ec-08', cx: 82 },
  { id: 'ec-09', cx: 92 },
] as const

interface WorkBlueprintDotsProps {
  shouldReduceMotion: boolean
}

export function WorkBlueprintDots({
  shouldReduceMotion,
}: WorkBlueprintDotsProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 24"
      fill="none"
      className="pointer-events-none h-6 w-10 shrink-0 lg:w-14 xl:w-20"
    >
      {HORIZONTAL_DOTS.map((dot, index) => {
        const delay = shouldReduceMotion ? 0 : 0.36 + index * 0.05
        return (
          <g key={dot.id}>
            {dot.pulse ? (
              <motion.circle
                cx={dot.cx}
                cy={12}
                r={7}
                fill="#A3E635"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0.28, scale: 1 }
                    : { opacity: 0, scale: 0.4 }
                }
                animate={{ opacity: 0.28, scale: 1 }}
                transition={{
                  delay,
                  duration: shouldReduceMotion ? 0 : 0.24,
                  ease: 'easeOut',
                }}
              />
            ) : null}
            <motion.circle
              cx={dot.cx}
              cy={12}
              r={dot.pulse ? 3.2 : 1.8}
              fill="#A3E635"
              initial={
                shouldReduceMotion
                  ? { opacity: dot.pulse ? 1 : 0.72 }
                  : { opacity: 0 }
              }
              animate={{ opacity: dot.pulse ? 1 : 0.72 }}
              transition={{
                delay,
                duration: shouldReduceMotion ? 0 : 0.16,
                ease: 'easeOut',
              }}
            />
          </g>
        )
      })}
    </svg>
  )
}
