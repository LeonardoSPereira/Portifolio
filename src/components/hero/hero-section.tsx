import { ArrowDown } from 'lucide-react'

import { ORBIT_SATELLITES } from '@/components/hero/hero-data'
import { HeroOrbits } from '@/components/hero/hero-orbits'
import { HeroPlanet } from '@/components/hero/hero-planet'
import { HeroStarfield } from '@/components/hero/hero-starfield'
import type { Dictionary } from '@/i18n/get-dictionary'

interface HeroSectionProps {
  dict: Dictionary['hero']
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 32% 34%, #10150e 0%, #0a0b0a 55%, #060607 100%)',
      }}
      className="relative flex min-h-svh w-full flex-col overflow-hidden lg:justify-center"
    >
      {/* Top & Bottom Space Dissolve Gradients */}
      <div
        aria-hidden="true"
        className="from-void/75 pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b to-transparent"
      />
      <div
        aria-hidden="true"
        className="to-void/90 pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-linear-to-b from-transparent"
      />

      {/* Ambient Visual Stage (Starfield + Shared Planet/Orbit Origin) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <HeroStarfield />

        <div className="absolute -bottom-48 left-1/2 size-0 lg:-bottom-52 lg:left-4/5">
          <HeroPlanet />
          <HeroOrbits />
        </div>
      </div>

      {/* Foreground Copy Column */}
      <div className="relative z-20 flex flex-1 flex-col justify-start px-5 pt-10 pb-64 md:px-8 md:pt-14 md:pb-72 lg:flex-none lg:justify-center lg:px-12 lg:py-20 xl:px-16 2xl:px-40">
        <div className="flex max-w-xl flex-col items-start gap-5">
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hero-live-dot bg-accent-halo inline-flex size-3 items-center justify-center rounded-full"
            >
              <span className="bg-accent size-1.5 rounded-full" />
            </span>
            <p className="type-mono-telemetry text-accent tracking-widest">
              {dict.statusBadge}
            </p>
          </div>

          <h1
            id="home-heading"
            className="type-heading-h1 sm:type-display-section lg:type-display-hero text-primary"
          >
            {dict.headline.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < dict.headline.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <p className="type-body-base sm:type-body-lead text-secondary max-w-md">
            {dict.subtitle}
          </p>

          <a
            href="#work"
            className="group inline-flex min-h-11 flex-col items-start justify-center gap-2 rounded-xs py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            <span className="type-ui-label text-primary group-hover:text-accent inline-flex items-center gap-3 transition-colors">
              <span>{dict.cta}</span>
              <ArrowDown
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </span>
            <span
              aria-hidden="true"
              className="bg-accent h-px w-full transition-opacity group-hover:opacity-80"
            />
          </a>
        </div>

        {/* Accessible screen-reader summary of the orbital tech stack */}
        <ul aria-label={dict.srTechStackLabel} className="sr-only">
          {ORBIT_SATELLITES.map((satellite) => (
            <li key={satellite.id}>{satellite.name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
