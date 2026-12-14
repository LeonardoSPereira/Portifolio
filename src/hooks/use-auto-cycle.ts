'use client'

import { type MotionValue, useMotionValue } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseAutoCycleOptions {
  count: number
  cycleDurationMs?: number
  fillDurationMs?: number
  isPaused: boolean
  isEnabled: boolean
}

export interface UseAutoCycleResult {
  activeIndex: number
  progress: MotionValue<number>
  selectIndex: (index: number) => void
}

/**
 * Cycles through a fixed list of items on a `requestAnimationFrame` clock while exposing
 * a smooth `0..1` `MotionValue` progress indicator without triggering React re-renders per frame.
 *
 * @param options - Item count, cycle/fill timings, pause state, and reduced-motion/enable flag.
 * @returns The active index, continuous `progress` motion value, and a manual `selectIndex` helper.
 */
export function useAutoCycle({
  count,
  cycleDurationMs = 4600,
  fillDurationMs = 4250,
  isPaused,
  isEnabled,
}: UseAutoCycleOptions): UseAutoCycleResult {
  // Stored as a MotionValue so progress bars animate smoothly outside React state updates.
  const progress = useMotionValue(0)

  const elapsedRef = useRef(0)
  const lastTimestampRef = useRef<number | null>(null)
  const frameIdRef = useRef<number | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)

  function selectIndex(index: number) {
    if (count <= 0) {
      return
    }

    // Wrap negative or out-of-range indexes safely into `[0, count - 1]`.
    const normalizedIndex = ((index % count) + count) % count
    elapsedRef.current = 0
    lastTimestampRef.current = null
    // Show a full static bar when auto-cycling is disabled (e.g., reduced motion).
    progress.set(isEnabled ? 0 : 1)
    setActiveIndex(normalizedIndex)
  }

  const stepFrame = useCallback(
    function runFrame(timestamp: number) {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp
      }

      // Accumulate frame delta so pausing and resuming continues from the same progress point.
      const delta = timestamp - lastTimestampRef.current
      lastTimestampRef.current = timestamp
      elapsedRef.current += delta

      // Fill completes slightly before `cycleDurationMs` to give the bar a brief resting beat.
      const nextProgress = Math.min(elapsedRef.current / fillDurationMs, 1)
      progress.set(nextProgress)

      if (elapsedRef.current >= cycleDurationMs) {
        elapsedRef.current = 0
        lastTimestampRef.current = timestamp
        progress.set(0)
        setActiveIndex((current) => (current + 1) % count)
      }

      frameIdRef.current = window.requestAnimationFrame(runFrame)
    },
    [count, cycleDurationMs, fillDurationMs, progress],
  )

  useEffect(() => {
    if (count <= 1 || !isEnabled) {
      // Keep the indicator filled when cycling is unnecessary or disabled.
      progress.set(1)
      return
    }

    if (isPaused) {
      // Reset the timestamp anchor so the next resumed frame does not include paused duration.
      lastTimestampRef.current = null
      return
    }

    lastTimestampRef.current = null
    frameIdRef.current = window.requestAnimationFrame(stepFrame)

    return () => {
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current)
        frameIdRef.current = null
      }
    }
  }, [count, isEnabled, isPaused, progress, stepFrame])

  return {
    activeIndex,
    progress,
    selectIndex,
  }
}
