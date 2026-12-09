import Image from 'next/image'

import { env } from '@/env'
import { cn } from '@/lib/utils'
import { resolveImageUrl } from '@/utils/resolve-image-url'

interface AboutPortraitProps {
  alt: string
  className?: string
}

export function AboutPortrait({ alt, className }: AboutPortraitProps) {
  const photoUrl = resolveImageUrl(env.NEXT_PUBLIC_PROFILE_PHOTO_URL)

  return (
    <div
      className={cn(
        'border-subtle-14 from-elevated to-surface relative h-64 w-full overflow-hidden rounded-2xl border bg-linear-to-b sm:h-72 md:h-72 md:w-56 lg:h-96 lg:w-80 lg:rounded-3xl xl:h-135 xl:w-110',
        className,
      )}
    >
      {photoUrl ? (
        <>
          <Image
            src={photoUrl}
            alt={alt}
            fill
            sizes="(min-width: 1280px) 440px, (min-width: 1024px) 320px, (min-width: 768px) 224px, calc(100vw - 40px)"
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="from-canvas/45 to-canvas/15 pointer-events-none absolute inset-0 bg-linear-to-t via-transparent ring-1 ring-white/5 ring-inset"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="flex size-full flex-col items-center justify-end gap-4 pt-12"
        >
          <span className="bg-primary/10 size-18 rounded-full lg:size-28" />
          <span className="bg-primary/10 h-32 w-40 rounded-t-full lg:h-56 lg:w-64" />
        </div>
      )}
    </div>
  )
}
