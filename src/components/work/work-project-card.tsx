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
  onSelect: (index: number) => void
  onNavigateKey: (index: number, key: string) => void
  onPauseChange: (paused: boolean) => void
}

export function WorkProjectCard({
  project,
  index,
  isActive,
  progress,
  onSelect,
  onNavigateKey,
  onPauseChange,
}: WorkProjectCardProps) {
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
        'group bg-glass focus-visible:outline-accent relative flex w-full cursor-pointer flex-col items-start gap-2 rounded-xl border px-5 py-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
        isActive
          ? 'border-accent-medium opacity-100'
          : 'border-accent-faint hover:border-accent-subtle opacity-55 hover:opacity-85',
      )}
    >
      {isActive ? (
        <motion.span
          layoutId="work-active-progress"
          aria-hidden="true"
          className="bg-accent-subtle pointer-events-none absolute top-3 bottom-3 left-0 w-1 overflow-hidden rounded-full"
        >
          <motion.span
            className="bg-accent shadow-accent/50 block size-full origin-top rounded-full shadow-sm"
            style={{ scaleY: progress }}
          />
        </motion.span>
      ) : null}

      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="text-accent font-mono text-xs font-bold">
            {project.index}
          </span>
          <h3 className="font-display text-primary truncate text-base font-bold sm:text-lg">
            {project.title}
          </h3>
        </div>
        <span className="text-accent hidden shrink-0 font-mono text-xs tracking-wider uppercase sm:inline lg:hidden 2xl:inline">
          {project.categoryLabel}
        </span>
      </div>

      <p className="type-body-small text-secondary">{project.summary}</p>

      <ul className="flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="border-accent-subtle bg-accent-subtle text-primary rounded-full border px-2.5 py-0.5 font-mono text-xs"
          >
            {tag}
          </li>
        ))}
      </ul>
    </button>
  )
}
