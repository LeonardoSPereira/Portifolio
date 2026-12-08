'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import {
  isNavSectionId,
  NAV_SECTION_IDS,
  type NavSectionId,
} from '@/components/header/nav-items'

const SCROLL_LOCK_TIMEOUT_MS = 1000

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
    syncFromHash()

    const elements = NAV_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => element !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const lockedTarget = lockedTargetRef.current

        if (lockedTarget) {
          const targetReached = entries.some(
            (entry) => entry.isIntersecting && entry.target.id === lockedTarget,
          )

          if (targetReached) {
            clearScrollLock()
          }

          return
        }

        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        const targetId = visibleEntry?.target.id

        if (targetId && isNavSectionId(targetId)) {
          setActiveSection(targetId)
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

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
