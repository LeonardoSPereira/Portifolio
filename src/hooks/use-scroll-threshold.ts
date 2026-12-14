'use client'

import { useCallback, useSyncExternalStore } from 'react'

function subscribeToScroll(onStoreChange: () => void) {
  // Listen passively so scroll and viewport resize checks never block browser scrolling.
  window.addEventListener('scroll', onStoreChange, { passive: true })
  window.addEventListener('resize', onStoreChange, { passive: true })

  return () => {
    window.removeEventListener('scroll', onStoreChange)
    window.removeEventListener('resize', onStoreChange)
  }
}

// Default to unscrolled (`false`) during SSR to prevent hydration mismatches.
function getServerSnapshot() {
  return false
}

/**
 * Returns whether the vertical scroll position has passed a given pixel threshold.
 *
 * Backed by `useSyncExternalStore` so React only re-renders consumers when the boolean
 * crosses the threshold rather than on every scroll pixel.
 *
 * @param threshold - Vertical scroll offset in pixels (`window.scrollY > threshold`).
 * @returns `true` once scrolled past `threshold`, otherwise `false`.
 */
export function useScrollThreshold(threshold: number) {
  const getSnapshot = useCallback(() => window.scrollY > threshold, [threshold])

  return useSyncExternalStore(subscribeToScroll, getSnapshot, getServerSnapshot)
}
