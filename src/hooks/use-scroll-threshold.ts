'use client'

import { useCallback, useSyncExternalStore } from 'react'

function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener('scroll', onStoreChange, { passive: true })
  window.addEventListener('resize', onStoreChange, { passive: true })

  return () => {
    window.removeEventListener('scroll', onStoreChange)
    window.removeEventListener('resize', onStoreChange)
  }
}

function getServerSnapshot() {
  return false
}

export function useScrollThreshold(threshold: number) {
  const getSnapshot = useCallback(() => window.scrollY > threshold, [threshold])

  return useSyncExternalStore(subscribeToScroll, getSnapshot, getServerSnapshot)
}
