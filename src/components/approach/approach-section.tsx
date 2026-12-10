import { ApproachStage } from '@/components/approach/approach-stage'
import type { Dictionary } from '@/i18n/get-dictionary'

interface ApproachSectionProps {
  dict: Dictionary['approach']
}

export function ApproachSection({ dict }: ApproachSectionProps) {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="bg-canvas w-full scroll-mt-16 px-5 py-16 md:px-8 md:py-20 lg:scroll-mt-18 lg:px-12 lg:py-24 xl:px-16 2xl:px-20 2xl:py-32"
    >
      <div className="mx-auto flex w-full max-w-400 flex-col gap-8 lg:gap-12">
        <div aria-hidden="true" className="bg-accent-subtle h-px w-full" />

        <div className="flex max-w-3xl flex-col gap-3">
          <h2
            id="approach-heading"
            className="font-display text-primary text-3xl leading-tight font-bold tracking-tight md:text-4xl lg:text-5xl"
          >
            {dict.heading}
          </h2>
          <p className="type-body-small md:type-body-base text-secondary max-w-2xl">
            {dict.subtitle}
          </p>
        </div>

        <ApproachStage dict={dict} />
      </div>
    </section>
  )
}
