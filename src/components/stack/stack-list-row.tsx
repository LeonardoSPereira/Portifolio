import { cn } from '@/lib/utils'

interface StackListRowProps {
  name: string
  tag: string
  isHighlighted: boolean
  isDimmed: boolean
}

export function StackListRow({
  name,
  tag,
  isHighlighted,
  isDimmed,
}: StackListRowProps) {
  return (
    <li
      className={cn(
        '-mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition-all duration-200',
        isHighlighted && 'bg-accent-subtle',
        isDimmed && 'opacity-35',
      )}
    >
      <span
        className={cn(
          'font-sans text-sm leading-5 font-medium lg:text-base lg:leading-6',
          isHighlighted ? 'text-bright' : 'text-primary',
        )}
      >
        {name}
      </span>

      <span
        className={cn(
          'type-mono-micro shrink-0 text-right transition-colors duration-200',
          isHighlighted ? 'text-accent' : 'text-secondary',
        )}
      >
        {tag}
      </span>
    </li>
  )
}
