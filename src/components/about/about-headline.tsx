import { SwappingText } from '@/components/ui/swapping-text'
import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface AboutHeadlineProps {
  headline: Dictionary['about']['headline']
  className?: string
}

export function AboutHeadline({ headline, className }: AboutHeadlineProps) {
  return (
    <h2 id="about-heading" className={cn('min-w-0', className)}>
      <span className="sr-only">{headline.srFullText}</span>
      <span
        aria-hidden="true"
        className="font-display flex flex-col gap-1 text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl xl:leading-none"
      >
        <span className="text-primary">{headline.staticLine}</span>
        <span className="text-muted flex flex-wrap items-baseline gap-x-2 md:gap-x-3 lg:gap-x-5">
          <span>{headline.fixedPrefix.trim()}</span>
          <SwappingText text={headline.swappingPhrases} />
        </span>
      </span>
    </h2>
  )
}
