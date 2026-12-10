'use client'

import { motion } from 'motion/react'

import {
  type CoreStackId,
  isRelatedStackItem,
  STACK_REVEAL_DURATION,
  STACK_REVEAL_EASE,
  STACK_REVEAL_STAGGER,
  STACK_VIEWPORT_CONFIG,
} from '@/components/stack/stack-data'
import { StackListRow } from '@/components/stack/stack-list-row'
import { cn } from '@/lib/utils'

interface StackCategoryItem {
  id: string
  name: string
  tag: string
}

interface StackCategoryCardProps {
  eyebrow: string
  title: string
  items: ReadonlyArray<StackCategoryItem>
  activeCoreId: CoreStackId | null
  revealOrder: number
  shouldReduceMotion: boolean
  className?: string
}

export function StackCategoryCard({
  eyebrow,
  title,
  items,
  activeCoreId,
  revealOrder,
  shouldReduceMotion,
  className,
}: StackCategoryCardProps) {
  const initialState = shouldReduceMotion ? false : { opacity: 0, y: 16 }
  const revealState = { opacity: 1, y: 0 }
  const revealTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: STACK_REVEAL_DURATION,
        delay: revealOrder * STACK_REVEAL_STAGGER,
        ease: STACK_REVEAL_EASE,
      }

  return (
    <motion.div
      initial={initialState}
      whileInView={revealState}
      viewport={STACK_VIEWPORT_CONFIG}
      transition={revealTransition}
      className={cn(
        'bg-surface border-accent-faint flex flex-col gap-4 rounded-2xl border p-5 lg:p-6',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <p className="type-mono-eyebrow text-accent">{eyebrow}</p>
        <h3 className="font-display text-primary text-lg leading-snug font-bold lg:text-2xl lg:leading-tight">
          {title}
        </h3>
      </div>

      <ul className="flex flex-col gap-1.5 lg:gap-2">
        {items.map((item) => {
          const isHighlighted = isRelatedStackItem(activeCoreId, item.id)
          const isDimmed = activeCoreId !== null && !isHighlighted

          return (
            <StackListRow
              key={item.id}
              name={item.name}
              tag={item.tag}
              isHighlighted={isHighlighted}
              isDimmed={isDimmed}
            />
          )
        })}
      </ul>
    </motion.div>
  )
}
