'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import {
  isNavSectionId,
  NAV_SECTION_IDS,
  type NavSectionId,
} from '@/components/header/nav-items'

// Safety fallback to release a programmatic scroll lock if `scrollend` never fires.
const SCROLL_LOCK_TIMEOUT_MS = 1000

/**
 * Tracks the currently visible page section using `IntersectionObserver` and URL hash changes.
 *
 * When a user explicitly selects a nav item, observer updates are temporarily locked to that
 * target section so smooth-scrolling past intermediate sections does not cause active-state flicker.
 *
 * @param defaultSection - Initial section ID used before the observer or URL hash resolves.
 * @returns The active section ID and a `selectSection` handler for programmatic navigation.
 */
export function useActiveSection(defaultSection: NavSectionId = 'home') {
  const lockedTargetRef = useRef<NavSectionId | null>(null)
  const unlockTimerRef = useRef<number | null>(null)

  const [activeSection, setActiveSection] =
    useState<NavSectionId>(defaultSection)

  const clearScrollLock = useCallback(() => {
    lockedTargetRef.current = null

    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current)
      unlockTimerRef.current = null
    }
  }, [])

  const selectSection = useCallback(
    (id: NavSectionId) => {
      // Lock active state to the clicked target until smooth scrolling reaches it or times out.
      clearScrollLock()
      lockedTargetRef.current = id
      setActiveSection(id)

      unlockTimerRef.current = window.setTimeout(() => {
        clearScrollLock()
      }, SCROLL_LOCK_TIMEOUT_MS)
    },
    [clearScrollLock],
  )

  const syncFromHash = useCallback(() => {
    const hash = window.location.hash.replace('#', '')

    if (isNavSectionId(hash)) {
      selectSection(hash)
    }
  }, [selectSection])

  useEffect(() => {
    // Respect deep-linked section hashes (e.g., `/en-us#work`) on initial mount.
    syncFromHash()

    const elements = NAV_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const lockedTarget = lockedTargetRef.current

        if (lockedTarget) {
          // Ignore intermediate sections until the locked destination intersects the active band.
          const targetReached = entries.some(
            (entry) => entry.isIntersecting && entry.target.id === lockedTarget,
          )

          if (targetReached) {
            clearScrollLock()
          }

          return
        }

        // Prefer the intersecting section with the highest visible ratio in the viewport band.
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        const targetId = visibleEntry?.target.id

        if (targetId && isNavSectionId(targetId)) {
          setActiveSection(targetId)
        }
      },
      {
        // Shrink the observation band to the upper-middle 15% of the viewport.
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    // Release the lock on manual user scroll input or native scroll completion.
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('scrollend', clearScrollLock)
    window.addEventListener('wheel', clearScrollLock, { passive: true })
    window.addEventListener('touchstart', clearScrollLock, { passive: true })

    return () => {
      clearScrollLock()
      observer.disconnect()
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('scrollend', clearScrollLock)
      window.removeEventListener('wheel', clearScrollLock)
      window.removeEventListener('touchstart', clearScrollLock)
    }
  }, [clearScrollLock, syncFromHash])

  return { activeSection, selectSection }
}
