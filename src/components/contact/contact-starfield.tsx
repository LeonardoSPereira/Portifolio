import type { CSSProperties } from 'react'

import { CONTACT_STARS } from '@/components/contact/contact-data'
import { cn } from '@/lib/utils'

export function ContactStarfield() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {CONTACT_STARS.map((star) => {
        const style = {
          left: `${star.x}%`,
          top: `${star.y}%`,
          width: `${star.size}px`,
          height: `${star.size}px`,
          '--star-min': star.minOpacity,
          '--star-max': star.maxOpacity,
          '--star-duration': `${star.duration}s`,
          '--star-delay': `${star.delay}s`,
        } as CSSProperties

        return (
          <span
            key={star.id}
            style={style}
            className={cn(
              'hero-star absolute rounded-full',
              star.accent ? 'bg-accent' : 'bg-primary',
            )}
          />
        )
      })}
    </div>
  )
}
