'use client'

import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'

import {
  formatSectionIndex,
  type NavSectionId,
} from '@/components/header/nav-items'
import { cn } from '@/lib/utils'

interface HeaderMobileDrawerLinkProps {
  id: NavSectionId
  index: number
  label: string
  isActive: boolean
  onSelect: (id: NavSectionId) => void
}

export function HeaderMobileDrawerLink({
  id,
  index,
  label,
  isActive,
  onSelect,
}: HeaderMobileDrawerLinkProps) {
  function handleClick() {
    onSelect(id)
  }

  return (
    <motion.li
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22, delay: 0.04 * index, ease: 'easeOut' }}
    >
      <a
        href={`#${id}`}
        onClick={handleClick}
        aria-current={isActive ? 'location' : undefined}
        className={cn(
          'flex w-full items-center justify-between rounded-lg border px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
          isActive
            ? 'border-accent-subtle bg-accent-subtle text-accent'
            : 'border-transparent text-primary hover:bg-surface',
        )}
      >
        <span className="flex items-center gap-3">
          <span
            className={cn(
              'type-mono-micro font-bold',
              isActive ? 'text-accent' : 'text-muted',
            )}
          >
            {formatSectionIndex(index)}
          </span>
          <span className="type-heading-h3">{label}</span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className={cn('size-4', isActive ? 'text-accent' : 'text-muted')}
        />
      </a>
    </motion.li>
  )
}
