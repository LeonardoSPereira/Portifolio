'use client'

import { motion, type MotionValue } from 'motion/react'
import type { KeyboardEvent } from 'react'

import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

export type WorkProject = Dictionary['work']['projects'][number]

interface WorkProjectCardProps {
  project: WorkProject
  index: number
  isActive: boolean
  progress: MotionValue<number>
  shouldReduceMotion?: boolean
  onSelect: (index: number) => void
  onNavigateKey: (index: number, key: string) => void
  onPauseChange: (paused: boolean) => void
}

const LED_GLIDE_TRANSITION = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.85,
}

const INSTANT_TRANSITION = {
  duration: 0,
}

export function WorkProjectCard({
  project,
  index,
  isActive,
  progress,
  shouldReduceMotion = false,
  onSelect,
  onNavigateKey,
  onPauseChange,
}: WorkProjectCardProps) {
  const ledTransition = shouldReduceMotion
    ? INSTANT_TRANSITION
    : LED_GLIDE_TRANSITION

  function handleClick() {
    onSelect(index)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onNavigateKey(index, event.key)
  }

  function handleMouseEnter() {
    onPauseChange(true)
  }

  function handleMouseLeave() {
    onPauseChange(false)
  }

  return (
    <button
      type="button"
      role="tab"
      id={`work-tab-${project.id}`}
      aria-selected={isActive}
      aria-controls={`work-panel-${project.id}`}
      tabIndex={isActive ? 0 : -1}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group focus-visible:outline-accent relative flex w-full cursor-pointer flex-col items-start gap-2 rounded-xl border px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
        isActive
          ? 'border-transparent bg-transparent'
          : 'border-accent-faint bg-surface/70 hover:border-accent-subtle hover:bg-glass',
      )}
    >
      {isActive ? (
        <>
          <motion.span
            layoutId="work-active-led-surface"
            transition={ledTransition}
            aria-hidden="true"
            className="border-accent-medium bg-glass pointer-events-none absolute -inset-px overflow-hidden rounded-xl border"
          >
            <span className="from-accent-subtle block h-full w-2/5 bg-linear-to-r via-transparent to-transparent" />
          </motion.span>

          <motion.span
            layoutId="work-active-progress"
            transition={ledTransition}
            aria-hidden="true"
            className="bg-accent-subtle pointer-events-none absolute top-3 bottom-3 left-0 z-10 w-1 overflow-hidden rounded-full"
          >
            <motion.span
              className="bg-accent block size-full origin-top rounded-full"
              style={{ scaleY: progress }}
            />
          </motion.span>
        </>
      ) : null}

      <div className="relative z-10 flex w-full items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              'font-mono text-xs font-bold transition-colors',
              isActive
                ? 'text-accent'
                : 'text-accent/85 group-hover:text-accent',
            )}
          >
            {project.index}
          </span>
          <h3
            className={cn(
              'font-display truncate text-base font-bold transition-colors sm:text-lg',
              isActive
                ? 'text-primary'
                : 'text-subtle group-hover:text-primary',
            )}
          >
            {project.title}
          </h3>
        </div>
        <span
          className={cn(
            'hidden shrink-0 font-mono text-xs tracking-wider uppercase transition-colors sm:inline lg:hidden 2xl:inline',
            isActive ? 'text-accent' : 'text-accent/85 group-hover:text-accent',
          )}
        >
          {project.categoryLabel}
        </span>
      </div>

      <p
        className={cn(
          'type-body-small relative z-10 transition-colors',
          isActive ? 'text-secondary' : 'text-muted group-hover:text-secondary',
        )}
      >
        {project.summary}
      </p>

      <ul className="relative z-10 flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className={cn(
              'rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors',
              isActive
                ? 'border-accent-subtle bg-accent-subtle text-primary'
                : 'border-accent-faint bg-surface text-secondary group-hover:border-accent-subtle group-hover:text-primary',
            )}
          >
            {tag}
          </li>
        ))}
      </ul>
    </button>
  )
}
