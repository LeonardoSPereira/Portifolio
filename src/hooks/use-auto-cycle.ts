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

export function useAutoCycle({
  count,
  cycleDurationMs = 4600,
  fillDurationMs = 4250,
  isPaused,
  isEnabled,
}: UseAutoCycleOptions): UseAutoCycleResult {
  const progress = useMotionValue(0)

  const elapsedRef = useRef(0)
  const lastTimestampRef = useRef<number | null>(null)
  const frameIdRef = useRef<number | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)

  function selectIndex(index: number) {
    if (count <= 0) {
      return
    }

    const normalizedIndex = ((index % count) + count) % count
    elapsedRef.current = 0
    lastTimestampRef.current = null
    progress.set(isEnabled ? 0 : 1)
    setActiveIndex(normalizedIndex)
  }

  const stepFrame = useCallback(
    function runFrame(timestamp: number) {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp
      }

      const delta = timestamp - lastTimestampRef.current
      lastTimestampRef.current = timestamp
      elapsedRef.current += delta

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
      progress.set(1)
      return
    }

    if (isPaused) {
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
