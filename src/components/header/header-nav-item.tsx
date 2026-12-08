'use client'

import { motion } from 'motion/react'

import type { NavSectionId } from '@/components/header/nav-items'
import { cn } from '@/lib/utils'

interface HeaderNavItemProps {
  id: NavSectionId
  label: string
  isActive: boolean
  onSelect: (id: NavSectionId) => void
}

export function HeaderNavItem({
  id,
  label,
  isActive,
  onSelect,
}: HeaderNavItemProps) {
  function handleClick() {
    onSelect(id)
  }

  return (
    <a
      href={`#${id}`}
      onClick={handleClick}
      aria-current={isActive ? 'location' : undefined}
      className={cn(
        'relative inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:px-4 lg:py-2 lg:text-sm',
        isActive ? 'text-accent' : 'text-secondary hover:text-primary',
      )}
    >
      {isActive && (
        <motion.span
          layoutId="header-active-nav"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="absolute inset-0 rounded-full bg-accent-subtle"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{label}</span>
    </a>
  )
}
