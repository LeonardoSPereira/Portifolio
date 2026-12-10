'use client'

import { LayoutGroup, useInView } from 'motion/react'
import { type FocusEvent, useRef, useState } from 'react'

import { WorkBlueprintViewport } from '@/components/work/work-blueprint-viewport'
import {
  WORK_CYCLE_DURATION_MS,
  WORK_PROGRESS_FILL_MS,
} from '@/components/work/work-data'
import { WorkProjectCard } from '@/components/work/work-project-card'
import { useAutoCycle } from '@/hooks/use-auto-cycle'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import type { Dictionary } from '@/i18n/get-dictionary'

interface WorkShowcaseProps {
  dict: Dictionary['work']
}

export function WorkShowcase({ dict }: WorkShowcaseProps) {
  const shouldReduceMotion = usePrefersReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(stageRef, { amount: 0.15 })

  const [isManuallyPaused, setIsManuallyPaused] = useState(false)
  const [isHoverPaused, setIsHoverPaused] = useState(false)
  const [isFocusPaused, setIsFocusPaused] = useState(false)

  const { activeIndex, progress, selectIndex } = useAutoCycle({
    count: dict.projects.length,
    cycleDurationMs: WORK_CYCLE_DURATION_MS,
    fillDurationMs: WORK_PROGRESS_FILL_MS,
    isPaused: isManuallyPaused || isHoverPaused || isFocusPaused,
    isEnabled: isInView && !shouldReduceMotion,
  })

  const activeProject = dict.projects[activeIndex] ?? dict.projects[0]

  function handleHoverPauseChange(paused: boolean) {
    setIsHoverPaused(paused)
  }

  function handleToggleManualPause() {
    setIsManuallyPaused((current) => {
      const nextPaused = !current
      if (!nextPaused) {
        setIsHoverPaused(false)
      }
      return nextPaused
    })
  }

  function handleFocus() {
    setIsFocusPaused(true)
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget)) {
      return
    }
    setIsFocusPaused(false)
  }

  function handleNavigateKey(currentIndex: number, key: string) {
    const total = dict.projects.length
    if (total <= 0) {
      return
    }

    let nextIndex: number | null = null
    if (key === 'ArrowDown' || key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total
    } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total
    } else if (key === 'Home') {
      nextIndex = 0
    } else if (key === 'End') {
      nextIndex = total - 1
    }

    if (nextIndex === null) {
      return
    }

    selectIndex(nextIndex)
    const nextProject = dict.projects[nextIndex]
    if (nextProject) {
      document.getElementById(`work-tab-${nextProject.id}`)?.focus()
    }
  }

  return (
    <div
      ref={stageRef}
      className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,0.40fr)_minmax(0,0.60fr)] lg:gap-8 xl:grid-cols-[minmax(0,0.39fr)_minmax(0,0.61fr)] xl:gap-10 2xl:grid-cols-[580px_minmax(0,1fr)]"
    >
      {/* Project Index List (left on Desktop, below Viewport on Mobile/Tablet) */}
      <LayoutGroup id="work-showcase-cards">
        <div
          role="tablist"
          aria-label={dict.tablistLabel}
          aria-orientation="vertical"
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="order-2 flex flex-col gap-3 lg:order-1"
        >
          {dict.projects.map((project, index) => (
            <WorkProjectCard
              key={project.id}
              project={project}
              index={index}
              isActive={index === activeIndex}
              progress={progress}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={selectIndex}
              onNavigateKey={handleNavigateKey}
              onPauseChange={handleHoverPauseChange}
            />
          ))}
        </div>
      </LayoutGroup>

      {/* Protected Architecture Viewport (right on Desktop, top on Mobile/Tablet) */}
      <div className="order-1 lg:order-2">
        <WorkBlueprintViewport
          project={activeProject}
          hudPrefix={dict.hudPrefix}
          protectedLabel={dict.protectedLabel}
          pauseCycleLabel={dict.pauseCycleLabel}
          resumeCycleLabel={dict.resumeCycleLabel}
          pauseCycleAriaLabel={dict.pauseCycleAriaLabel}
          resumeCycleAriaLabel={dict.resumeCycleAriaLabel}
          isManuallyPaused={isManuallyPaused}
          shouldReduceMotion={shouldReduceMotion}
          onPauseChange={handleHoverPauseChange}
          onToggleManualPause={handleToggleManualPause}
        />
      </div>
    </div>
  )
}
