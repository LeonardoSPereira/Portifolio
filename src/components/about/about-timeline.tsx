import type { Dictionary } from '@/i18n/get-dictionary'
import { cn } from '@/lib/utils'

interface AboutTimelineProps {
  timeline: Dictionary['about']['timeline']
}

export function AboutTimeline({ timeline }: AboutTimelineProps) {
  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      <p className="type-mono-telemetry text-muted tracking-widest">
        {timeline.header}
      </p>

      <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {timeline.items.map((item) => (
          <li
            key={item.id}
            className="flex flex-col items-start gap-2 lg:gap-4"
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-px w-full',
                item.active ? 'bg-accent' : 'bg-subtle-14 lg:bg-bright/60',
              )}
            />
            <p
              className={cn(
                'font-mono text-xs font-bold tracking-widest lg:pt-1',
                item.active ? 'text-accent' : 'text-muted',
              )}
            >
              {item.year}
            </p>
            <h3 className="type-heading-h4 lg:type-heading-h3 text-primary">
              {item.title}
            </h3>
            <p className="type-body-small lg:type-body-base text-secondary">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
