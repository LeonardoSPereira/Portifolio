import {
  PLANET_RADIUS_DESKTOP,
  PLANET_RADIUS_MOBILE,
} from '@/components/hero/hero-data'
import { HeroPlanetBody } from '@/components/hero/hero-planet-body'

export function HeroPlanet() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <HeroPlanetBody radius={PLANET_RADIUS_MOBILE} className="lg:hidden" />
      <HeroPlanetBody
        radius={PLANET_RADIUS_DESKTOP}
        className="hidden lg:block"
      />
    </div>
  )
}
