import { AboutFacts } from '@/components/about/about-facts'
import { AboutHeadline } from '@/components/about/about-headline'
import { AboutPortrait } from '@/components/about/about-portrait'
import { AboutTimeline } from '@/components/about/about-timeline'
import type { Dictionary } from '@/i18n/get-dictionary'

interface AboutSectionProps {
  dict: Dictionary['about']
}

export function AboutSection({ dict }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-canvas w-full scroll-mt-16 px-5 py-16 md:px-8 md:py-20 lg:scroll-mt-18 lg:px-12 lg:py-24 xl:px-16 2xl:px-20 2xl:py-32"
    >
      <div className="mx-auto flex w-full max-w-400 flex-col gap-10 lg:gap-24">
        <div aria-hidden="true" className="bg-accent-subtle h-px w-full" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-6 md:gap-y-4 lg:items-end lg:gap-x-16 lg:gap-y-8 xl:gap-x-32">
          <AboutHeadline
            headline={dict.headline}
            className="md:col-start-1 md:row-start-1"
          />

          <AboutPortrait
            alt={dict.portraitAlt}
            className="md:col-start-2 md:row-span-2 md:self-center lg:self-end"
          />

          <div className="flex flex-col gap-4 md:col-start-1 md:row-start-2 lg:gap-8">
            <p className="text-primary font-sans text-sm leading-relaxed md:text-base lg:text-xl lg:leading-relaxed">
              {dict.lead}
            </p>
            <p className="text-secondary font-sans text-sm leading-relaxed lg:text-base lg:leading-relaxed">
              {dict.body}
            </p>
            <AboutFacts facts={dict.facts} />
          </div>
        </div>

        <AboutTimeline timeline={dict.timeline} />
      </div>
    </section>
  )
}
