'use client'

import type { CoreStackId } from '@/components/stack/stack-data'
import { cn } from '@/lib/utils'

interface StackCoreTileProps {
  id: CoreStackId
  index: string
  name: string
  role: string
  isActive: boolean
  isPinned: boolean
  isDimmed: boolean
  onSelect: (id: CoreStackId) => void
  onHoverStart: (id: CoreStackId) => void
  onHoverEnd: (id: CoreStackId) => void
}

export function StackCoreTile({
  id,
  index,
  name,
  role,
  isActive,
  isPinned,
  isDimmed,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: StackCoreTileProps) {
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
    <button
      type="button"
      aria-pressed={isPinned}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'bg-surface border-accent-faint focus-visible:ring-ring flex min-h-28 w-full cursor-pointer flex-col items-start justify-between gap-4 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none md:min-h-32 md:p-4 lg:min-h-36',
        isActive && 'border-accent-strong bg-elevated shadow-sm',
        !isActive && 'hover:border-accent-subtle hover:bg-elevated/60',
        isDimmed && 'opacity-50',
      )}
    >
      <span className="text-accent font-mono text-xs leading-none font-bold">
        {index}
      </span>

      <span className="flex flex-col items-start gap-1">
        <span className="font-display text-primary text-base leading-snug font-bold lg:text-xl lg:leading-tight">
          {name}
        </span>
        <span className="text-secondary font-mono text-xs leading-4">
          {role}
        </span>
      </span>
    </button>
  )
}
