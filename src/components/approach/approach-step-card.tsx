'use client'

import { motion } from 'motion/react'

import {
  APPROACH_CURVE_EASE,
  APPROACH_REVEAL_DURATION,
  APPROACH_REVEAL_STAGGER,
  APPROACH_VIEWPORT_CONFIG,
  type ApproachStepId,
} from '@/components/approach/approach-data'
import { cn } from '@/lib/utils'

interface ApproachStepCardProps {
  id: ApproachStepId
  order: number
  eyebrow: string
  title: string
  description: string
  pills: ReadonlyArray<string>
  isActive: boolean
  isPinned: boolean
  isDimmed: boolean
  shouldReduceMotion: boolean
  onSelect: (id: ApproachStepId) => void
  onHoverStart: (id: ApproachStepId) => void
  onHoverEnd: (id: ApproachStepId) => void
}

export function ApproachStepCard({
  id,
  order,
  eyebrow,
  title,
  description,
  pills,
  isActive,
  isPinned,
  isDimmed,
  shouldReduceMotion,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: ApproachStepCardProps) {
  const initialState = shouldReduceMotion ? false : { opacity: 0, y: 14 }
  const revealState = { opacity: 1, y: 0 }
  const revealTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: APPROACH_REVEAL_DURATION,
        delay: order * APPROACH_REVEAL_STAGGER,
        ease: APPROACH_CURVE_EASE,
      }

  function handleClick() {
    onSelect(id)
  }

  function handleMouseEnter() {
    onHoverStart(id)
  }

  function handleMouseLeave() {
    onHoverEnd(id)
  }

  return (
    <motion.article
      initial={initialState}
      whileInView={revealState}
      viewport={APPROACH_VIEWPORT_CONFIG}
      transition={revealTransition}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'focus-within:ring-ring relative -m-3 flex flex-col items-start gap-3 rounded-xl border border-transparent p-3 text-left transition-all duration-200 focus-within:ring-2',
        isActive && 'border-accent-faint bg-surface/70',
        !isActive && 'hover:border-accent-faint/60 hover:bg-surface/40',
        isDimmed && 'opacity-55',
      )}
    >
      <span className="type-mono-eyebrow text-accent">{eyebrow}</span>

      <h3 className="font-display text-primary text-lg leading-snug font-bold md:text-xl lg:text-2xl lg:leading-tight">
        <button
          type="button"
          aria-pressed={isPinned}
          onClick={handleClick}
          className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:content-['']"
        >
          {title}
        </button>
      </h3>

      <p className="text-secondary font-sans text-sm leading-relaxed">
        {description}
      </p>

      <ul className="flex flex-wrap gap-2 pt-1">
        {pills.map((pill) => (
          <li
            key={pill}
            className={cn(
              'bg-accent-subtle border-accent-subtle rounded-full border px-3 py-1 font-mono text-xs leading-none transition-colors duration-200',
              isActive ? 'text-accent border-accent-medium' : 'text-primary',
            )}
          >
            {pill}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
