'use client'

import { motion } from 'motion/react'

const MOBILE_DOT_IDS = ['md-1', 'md-2', 'md-3', 'md-4', 'md-5'] as const

interface WorkBlueprintMobileDotsProps {
  baseDelay: number
  shouldReduceMotion: boolean
}

export function WorkBlueprintMobileDots({
  baseDelay,
  shouldReduceMotion,
}: WorkBlueprintMobileDotsProps) {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center justify-center gap-1.5 py-1"
    >
      {MOBILE_DOT_IDS.map((id, index) => {
        const isPulse = index === 2
        const delay = shouldReduceMotion ? 0 : baseDelay + index * 0.06

        return (
          <motion.span
            key={id}
            initial={
              shouldReduceMotion
                ? { opacity: isPulse ? 1 : 0.65 }
                : { opacity: 0 }
            }
            animate={{ opacity: isPulse ? 1 : 0.65 }}
            transition={{
              delay,
              duration: shouldReduceMotion ? 0 : 0.16,
              ease: 'easeOut',
            }}
            className={
              isPulse
                ? 'bg-accent shadow-accent/60 size-2 rounded-full shadow-sm'
                : 'bg-accent size-1 rounded-full'
            }
          />
        )
      })}
    </div>
  )
}
