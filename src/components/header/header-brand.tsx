import LogoSVG from '@assets/logo.svg'
import Image from 'next/image'
import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'

interface HeaderBrandProps {
  locale: Locale
  ariaLabel: string
  onNavigate?: () => void
  className?: string
}

export function HeaderBrand({
  locale,
  ariaLabel,
  onNavigate,
  className,
}: HeaderBrandProps) {
  return (
    <Link
      href={`/${locale}#home`}
      aria-label={ariaLabel}
      onClick={onNavigate}
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5 rounded-full transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:gap-3',
        className,
      )}
    >
      <Image
        src={LogoSVG}
        alt=""
        width={32}
        height={32}
        priority
        className="size-7 shrink-0 lg:size-8"
      />
      <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-primary">
        Leonardo Pereira
      </span>
    </Link>
  )
}
