import { HeroPlanetMeridian } from '@/components/hero/hero-planet-meridian'

interface HeroPlanetBodyProps {
  radius: number
  className: string
}

export function HeroPlanetBody({ radius, className }: HeroPlanetBodyProps) {
  const diameter = radius * 2
  const bloomSize = diameter + 120
  const coronaSize = diameter + 18

  return (
    <div className={className}>
      {/* Atmosphere Bloom */}
      <div
        style={{
          width: `${bloomSize}px`,
          height: `${bloomSize}px`,
          background:
            'radial-gradient(circle, rgba(163, 230, 53, 0.55) 0%, rgba(163, 230, 53, 0.18) 46%, rgba(163, 230, 53, 0) 72%)',
        }}
        className="hero-bloom absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      />

      {/* Eclipse Corona Crescent */}
      <div
        style={{
          width: `${coronaSize}px`,
          height: `${coronaSize}px`,
          background:
            'radial-gradient(circle at 38% 36%, rgba(217, 255, 112, 0.92) 0%, rgba(163, 230, 53, 0.55) 54%, rgba(163, 230, 53, 0.08) 72%, transparent 80%)',
        }}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
      />

      {/* Pitch-Black Planet Limb + Rotating Clipped 3D Meridian Surface */}
      <div
        style={{
          width: `${diameter}px`,
          height: `${diameter}px`,
          boxShadow:
            'inset 2px 2px 14px rgba(217, 255, 112, 0.32), 0 0 28px rgba(163, 230, 53, 0.28)',
        }}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-accent-medium bg-void"
      >
        <div className="hero-planet-meridian flex h-full w-[200%] text-accent opacity-60">
          <HeroPlanetMeridian />
          <HeroPlanetMeridian />
        </div>
      </div>
    </div>
  )
}
