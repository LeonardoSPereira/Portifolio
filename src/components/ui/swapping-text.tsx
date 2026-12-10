'use client'

import {
  SwappingText as SwappingTextPrimitive,
  type SwappingTextProps as SwappingTextPrimitiveProps,
} from '@animate-ui/react/primitives/texts/swapping'
import { useInView } from 'motion/react'
import { useRef } from 'react'

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { cn } from '@/lib/utils'

export interface SwappingTextProps extends SwappingTextPrimitiveProps {
  lockSize?: boolean
}

export function SwappingText({
  text,
  direction = 'up',
  stagger = 0.05,
  duration = 2000,
  lockSize = true,
  className,
  ...props
}: SwappingTextProps) {
  const shouldReduceMotion = usePrefersReducedMotion()
  const wrapperRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(wrapperRef, { amount: 0.1 })

  const phrases = Array.isArray(text) ? text : [text]
  const firstPhrase = phrases[0] ?? ''
  const shouldRenderStatic = shouldReduceMotion || !isInView

  const renderedText = shouldRenderStatic ? (
    <span data-slot="swapping-text-static">{firstPhrase}</span>
  ) : (
    <SwappingTextPrimitive
      text={phrases}
      direction={direction}
      stagger={stagger}
      duration={duration}
      {...props}
    />
  )

  if (!lockSize) {
    return (
      <span
        ref={wrapperRef}
        data-slot="swapping-text-wrapper"
        className={cn('inline-block', className)}
      >
        {renderedText}
      </span>
    )
  }

  return (
    <span
      ref={wrapperRef}
      data-slot="swapping-text-wrapper"
      className={cn('inline-grid align-bottom', className)}
    >
      {phrases.map((phrase) => (
        <span
          key={phrase}
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 select-none"
        >
          {phrase}
        </span>
      ))}
      <span className="col-start-1 row-start-1">{renderedText}</span>
    </span>
  )
}
