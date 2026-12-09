'use client'

import { motion } from 'motion/react'

import { cn } from '@/lib/utils'

export interface BlueprintNodeData {
  id: string
  tag: string
  title: string
  highlights: string[]
}

interface WorkBlueprintNodeProps {
  node: BlueprintNodeData
  featured?: boolean
  delay: number
  duration: number
  shouldReduceMotion: boolean
  className?: string
}

export function WorkBlueprintNode({
  node,
  featured = false,
  delay,
  duration,
  shouldReduceMotion,
  className,
}: WorkBlueprintNodeProps) {
  const initial = shouldReduceMotion
    ? { opacity: 1, y: 0, scale: 1 }
    : { opacity: 0, y: 10, scale: 0.96 }

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { delay, duration, ease: 'easeOut' as const }

  return (
    <motion.div
      initial={initial}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={transition}
      className={cn(
        'bg-surface flex flex-col gap-1.5 rounded-xl border p-3.5 xl:gap-2 xl:p-4',
        featured
          ? 'border-accent-strong shadow-accent/20 ring-accent/25 shadow-lg ring-1'
          : 'border-accent-faint',
        className,
      )}
    >
      <p className="text-accent font-mono text-xs font-bold tracking-wider uppercase">
        {node.tag}
      </p>
      <h4
        className={cn(
          'font-display text-primary leading-snug font-bold',
          featured ? 'text-base xl:text-lg' : 'text-sm xl:text-base',
        )}
      >
        {node.title}
      </h4>
      <ul className="text-secondary flex flex-col gap-0.5 font-mono text-xs leading-relaxed">
        {node.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </motion.div>
  )
}
