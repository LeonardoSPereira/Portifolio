'use client'

import { motion } from 'motion/react'

import { StackCoreTile } from '@/components/stack/stack-core-tile'
import {
  type CoreStackId,
  isCoreStackId,
  STACK_REVEAL_DURATION,
  STACK_REVEAL_EASE,
  STACK_VIEWPORT_CONFIG,
} from '@/components/stack/stack-data'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface StackCoreCardProps {
  core: Dictionary['stack']['core']
  activeCoreId: CoreStackId | null
  pinnedCoreId: CoreStackId | null
  shouldReduceMotion: boolean
  onSelect: (id: CoreStackId) => void
  onHoverStart: (id: CoreStackId) => void
  onHoverEnd: (id: CoreStackId) => void
  className?: string
}

export function StackCoreCard({
  core,
  activeCoreId,
  pinnedCoreId,
  shouldReduceMotion,
  onSelect,
  onHoverStart,
  onHoverEnd,
  className,
}: StackCoreCardProps) {
  const initialState = shouldReduceMotion ? false : { opacity: 0, y: 16 }
  const revealState = { opacity: 1, y: 0 }
  const revealTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: STACK_REVEAL_DURATION, ease: STACK_REVEAL_EASE }

  return (
    <motion.div
      initial={initialState}
      whileInView={revealState}
      viewport={STACK_VIEWPORT_CONFIG}
      transition={revealTransition}
      className={cn(
        'stack-core-surface border-accent-faint flex flex-col gap-5 rounded-2xl border p-5 lg:p-6',
        className,
      )}
    >
      <h3 className="type-mono-eyebrow text-accent">{core.eyebrow}</h3>

      <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-3.5">
        {core.items.map((item) => {
          if (!isCoreStackId(item.id)) {
            return null
          }

          const isActive = activeCoreId === item.id
          const isPinned = pinnedCoreId === item.id
          const isDimmed = activeCoreId !== null && !isActive

          return (
            <StackCoreTile
              key={item.id}
              id={item.id}
              index={item.index}
              name={item.name}
              role={item.role}
              isActive={isActive}
              isPinned={isPinned}
              isDimmed={isDimmed}
              onSelect={onSelect}
              onHoverStart={onHoverStart}
              onHoverEnd={onHoverEnd}
            />
          )
        })}
      </div>
    </motion.div>
  )
}
