import { HeroOrbitRingSet } from '@/components/hero/hero-orbit-ring-set'

export function HeroOrbits() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <HeroOrbitRingSet mode="mobile" className="lg:hidden" />
      <HeroOrbitRingSet mode="desktop" className="hidden lg:block" />
    </div>
  )
}
