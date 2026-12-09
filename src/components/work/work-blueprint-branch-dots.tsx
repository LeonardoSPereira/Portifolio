'use client'

import { motion } from 'motion/react'

interface BranchDot {
  id: string
  cx: number
  cy: number
  pulse?: boolean
}

const TOP_BRANCH_DOTS: readonly BranchDot[] = [
  { id: 'ct-01', cx: 6, cy: 100 },
  { id: 'ct-02', cx: 17, cy: 98 },
  { id: 'ct-03', cx: 26, cy: 92 },
  { id: 'ct-04', cx: 34, cy: 84 },
  { id: 'ct-05', cx: 42, cy: 74 },
  { id: 'ct-06', cx: 50, cy: 62, pulse: true },
  { id: 'ct-07', cx: 58, cy: 50 },
  { id: 'ct-08', cx: 66, cy: 40 },
  { id: 'ct-09', cx: 74, cy: 32 },
  { id: 'ct-10', cx: 83, cy: 26 },
  { id: 'ct-11', cx: 94, cy: 24 },
] as const

const BOTTOM_BRANCH_DOTS: readonly BranchDot[] = [
  { id: 'cb-01', cx: 6, cy: 120 },
  { id: 'cb-02', cx: 17, cy: 122 },
  { id: 'cb-03', cx: 26, cy: 128 },
  { id: 'cb-04', cx: 34, cy: 136 },
  { id: 'cb-05', cx: 42, cy: 146 },
  { id: 'cb-06', cx: 50, cy: 158, pulse: true },
  { id: 'cb-07', cx: 58, cy: 170 },
  { id: 'cb-08', cx: 66, cy: 180 },
  { id: 'cb-09', cx: 74, cy: 188 },
  { id: 'cb-10', cx: 83, cy: 194 },
  { id: 'cb-11', cx: 94, cy: 196 },
] as const

interface WorkBlueprintBranchDotsProps {
  shouldReduceMotion: boolean
}

export function WorkBlueprintBranchDots({
  shouldReduceMotion,
}: WorkBlueprintBranchDotsProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 220"
      fill="none"
      className="pointer-events-none h-48 w-10 shrink-0 lg:h-56 lg:w-14 xl:w-20"
    >
      {TOP_BRANCH_DOTS.map((dot, index) => {
        const delay = shouldReduceMotion ? 0 : 1.14 + index * 0.044
        return (
          <g key={dot.id}>
            {dot.pulse ? (
              <motion.circle
                cx={dot.cx}
                cy={dot.cy}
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
              cy={dot.cy}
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

      {BOTTOM_BRANCH_DOTS.map((dot, index) => {
        const delay = shouldReduceMotion ? 0 : 1.14 + index * 0.044
        return (
          <g key={dot.id}>
            {dot.pulse ? (
              <motion.circle
                cx={dot.cx}
                cy={dot.cy}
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
              cy={dot.cy}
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
