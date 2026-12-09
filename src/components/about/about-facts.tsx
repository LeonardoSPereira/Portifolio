import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface AboutFactsProps {
  facts: Dictionary['about']['facts']
}

export function AboutFacts({ facts }: AboutFactsProps) {
  return (
    <dl className="lg:border-subtle-14 flex items-start justify-between gap-4 md:justify-start md:gap-6 lg:gap-10 lg:border-t lg:pt-8">
      {facts.map((fact) => {
        const isLargeBreakpoint = fact.compactBelow === 'lg'

        return (
          <div key={fact.id} className="flex flex-col gap-1 lg:gap-2">
            <dt className="text-muted font-mono text-xs font-bold tracking-widest uppercase">
              {fact.label}
            </dt>
            <dd className="text-primary font-sans text-xs font-medium lg:text-base">
              <span
                aria-hidden="true"
                className={cn(isLargeBreakpoint ? 'lg:hidden' : 'md:hidden')}
              >
                {fact.compactValue}
              </span>
              <span
                className={cn(
                  'sr-only',
                  isLargeBreakpoint ? 'lg:not-sr-only' : 'md:not-sr-only',
                )}
              >
                {fact.value}
              </span>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
