'use client'

import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

import { StackCategoryCard } from '@/components/stack/stack-category-card'
import { StackCoreCard } from '@/components/stack/stack-core-card'
import type { CoreStackId } from '@/components/stack/stack-data'
import type { Dictionary } from '@/i18n/get-dictionary'

interface StackBentoProps {
  dict: Dictionary['stack']
}

export function StackBento({ dict }: StackBentoProps) {
  const prefersReducedMotion = useReducedMotion()

  const [isMounted, setIsMounted] = useState(false)
  const [pinnedCoreId, setPinnedCoreId] = useState<CoreStackId | null>(null)
  const [hoveredCoreId, setHoveredCoreId] = useState<CoreStackId | null>(null)
  const [statusMessage, setStatusMessage] = useState('')

  const shouldReduceMotion = isMounted && Boolean(prefersReducedMotion)
  const activeCoreId = hoveredCoreId ?? pinnedCoreId

  function handleSelectCore(id: CoreStackId) {
    setPinnedCoreId((current) => {
      if (current === id) {
        setStatusMessage(dict.a11y.clearStatus)
        return null
      }

      const selectedItem = dict.core.items.find((item) => item.id === id)
      const label = selectedItem ? selectedItem.name : id
      setStatusMessage(dict.a11y.highlightStatus.replace('{name}', label))
      return id
    })
  }

  function handleHoverStart(id: CoreStackId) {
    setHoveredCoreId(id)
  }

  function handleHoverEnd(id: CoreStackId) {
    setHoveredCoreId((current) => (current === id ? null : current))
  }

  const handleEscapeKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }

      setPinnedCoreId(null)
      setHoveredCoreId(null)
      setStatusMessage(dict.a11y.clearStatus)
    },
    [dict.a11y.clearStatus],
  )

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!pinnedCoreId) {
      return
    }

    window.addEventListener('keydown', handleEscapeKey)
    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
    }
  }, [pinnedCoreId, handleEscapeKey])

  return (
    <div className="flex flex-col">
      <p role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-14 lg:gap-6">
        <StackCoreCard
          core={dict.core}
          activeCoreId={activeCoreId}
          pinnedCoreId={pinnedCoreId}
          shouldReduceMotion={shouldReduceMotion}
          onSelect={handleSelectCore}
          onHoverStart={handleHoverStart}
          onHoverEnd={handleHoverEnd}
          className="md:col-span-2 lg:col-span-6"
        />

        <StackCategoryCard
          eyebrow={dict.backend.eyebrow}
          title={dict.backend.title}
          items={dict.backend.items}
          activeCoreId={activeCoreId}
          revealOrder={1}
          shouldReduceMotion={shouldReduceMotion}
          className="lg:col-span-4"
        />

        <StackCategoryCard
          eyebrow={dict.systems.eyebrow}
          title={dict.systems.title}
          items={dict.systems.items}
          activeCoreId={activeCoreId}
          revealOrder={2}
          shouldReduceMotion={shouldReduceMotion}
          className="lg:col-span-4"
        />
      </div>
    </div>
  )
}
