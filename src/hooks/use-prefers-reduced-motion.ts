'use client'

import { useSyncExternalStore } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(callback: () => void) {
  // Guard for non-browser or test environments where `matchMedia` is unavailable.
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return () => {}
  }

  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
  mediaQuery.addEventListener('change', callback)

  return () => {
    mediaQuery.removeEventListener('change', callback)
  }
}

function getSnapshot() {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false
  }

  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

// Always return `false` during SSR so server and initial client hydration snapshots match.
function getServerSnapshot() {
  return false
}

/**
 * Subscribes to the user's `(prefers-reduced-motion: reduce)` media query in an SSR-safe way.
 *
 * Uses `useSyncExternalStore` so components react live to OS accessibility changes without
 * hydration mismatches.
 *
 * @returns `true` when the user prefers reduced motion, otherwise `false`.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
