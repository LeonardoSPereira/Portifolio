'use client'

import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

import {
  type ApproachStepId,
  DEFAULT_FEATURED_STEP_ID,
  isApproachStepId,
} from '@/components/approach/approach-data'
import { ApproachStepCard } from '@/components/approach/approach-step-card'
import { ApproachTrajectory } from '@/components/approach/approach-trajectory'
import type { Dictionary } from '@/i18n/get-dictionary'

interface ApproachStageProps {
  dict: Dictionary['approach']
}

export function ApproachStage({ dict }: ApproachStageProps) {
  const prefersReducedMotion = useReducedMotion()

  const [isMounted, setIsMounted] = useState(false)
  const [pinnedStepId, setPinnedStepId] = useState<ApproachStepId | null>(null)
  const [hoveredStepId, setHoveredStepId] = useState<ApproachStepId | null>(
    null,
  )
  const [statusMessage, setStatusMessage] = useState('')

  const shouldReduceMotion = isMounted && Boolean(prefersReducedMotion)
  const interactiveStepId = hoveredStepId ?? pinnedStepId
  const activeStepId = interactiveStepId ?? DEFAULT_FEATURED_STEP_ID

  function handleSelectStep(id: ApproachStepId) {
    setPinnedStepId((current) => {
      if (current === id) {
        setStatusMessage(dict.a11y.resetStatus)
        return null
      }

      const selectedStep = dict.steps.find((step) => step.id === id)
      const label = selectedStep ? selectedStep.title : id
      setStatusMessage(dict.a11y.focusStatus.replace('{label}', label))
      return id
    })
  }

  function handleHoverStart(id: ApproachStepId) {
    setHoveredStepId(id)
  }

  function handleHoverEnd(id: ApproachStepId) {
    setHoveredStepId((current) => (current === id ? null : current))
  }

  const handleEscapeKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }

      setPinnedStepId(null)
      setHoveredStepId(null)
      setStatusMessage(dict.a11y.resetStatus)
    },
    [dict.a11y.resetStatus],
  )

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!pinnedStepId) {
      return
    }

    window.addEventListener('keydown', handleEscapeKey)
    return () => {
      window.removeEventListener('keydown', handleEscapeKey)
    }
  }, [pinnedStepId, handleEscapeKey])

  return (
    <div className="flex flex-col gap-8 lg:gap-10">
      <p role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </p>

      <ApproachTrajectory
        ariaLabel={dict.trajectoryAriaLabel}
        steps={dict.steps}
        activeStepId={activeStepId}
        pinnedStepId={pinnedStepId}
        shouldReduceMotion={shouldReduceMotion}
        onSelect={handleSelectStep}
        onHoverStart={handleHoverStart}
        onHoverEnd={handleHoverEnd}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {dict.steps.map((step, index) => {
          if (!isApproachStepId(step.id)) {
            return null
          }

          const isActive = activeStepId === step.id
          const isPinned = pinnedStepId === step.id
          const isDimmed =
            interactiveStepId !== null && interactiveStepId !== step.id

          return (
            <ApproachStepCard
              key={step.id}
              id={step.id}
              order={index}
              eyebrow={step.eyebrow}
              title={step.title}
              description={step.description}
              pills={step.pills}
              isActive={isActive}
              isPinned={isPinned}
              isDimmed={isDimmed}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={handleSelectStep}
              onHoverStart={handleHoverStart}
              onHoverEnd={handleHoverEnd}
            />
          )
        })}
      </div>
    </div>
  )
}
