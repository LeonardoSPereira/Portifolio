'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

import {
  APPROACH_ARROW_PATH,
  APPROACH_CURVE_DURATION,
  APPROACH_CURVE_EASE,
  APPROACH_CURVE_PATH,
  APPROACH_RULER_TICKS,
  APPROACH_TRAJECTORY_VIEWBOX,
  APPROACH_VIEWPORT_CONFIG,
  APPROACH_WAYPOINTS,
  type ApproachStepId,
  isApproachStepId,
} from '@/components/approach/approach-data'
import { ApproachTrajectoryWaypoint } from '@/components/approach/approach-trajectory-waypoint'
import type { Dictionary } from '@/i18n/get-dictionary'

interface ApproachTrajectoryProps {
  ariaLabel: string
  steps: Dictionary['approach']['steps']
  activeStepId: ApproachStepId
  pinnedStepId: ApproachStepId | null
  shouldReduceMotion: boolean
  onSelect: (id: ApproachStepId) => void
  onHoverStart: (id: ApproachStepId) => void
  onHoverEnd: (id: ApproachStepId) => void
}

export function ApproachTrajectory({
  ariaLabel,
  steps,
  activeStepId,
  pinnedStepId,
  shouldReduceMotion,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: ApproachTrajectoryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, APPROACH_VIEWPORT_CONFIG)

  const shouldDraw = shouldReduceMotion || isInView

  return (
    <div
      ref={containerRef}
      className="method-trajectory-surface border-accent-faint relative w-full overflow-hidden rounded-2xl border px-2 py-4 md:px-4 md:py-5 lg:p-0"
    >
      <svg
        viewBox={APPROACH_TRAJECTORY_VIEWBOX}
        role="img"
        aria-label={ariaLabel}
        className="block h-36 w-full md:h-52 lg:h-68"
        preserveAspectRatio="xMidYMid meet"
      >
        <g aria-hidden="true" className="hidden lg:block">
          {APPROACH_RULER_TICKS.map((tick) => (
            <line
              key={tick.id}
              x1={tick.x}
              y1={tick.y1}
              x2={tick.x}
              y2={tick.y2}
              stroke="#a3e635"
              strokeOpacity={0.22}
              strokeWidth={1}
            />
          ))}
        </g>

        <motion.path
          d={APPROACH_CURVE_PATH}
          fill="none"
          stroke="#a3e635"
          strokeOpacity={0.78}
          strokeWidth={1.75}
          strokeLinecap="round"
          initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
          animate={
            shouldDraw
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0.4 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : APPROACH_CURVE_DURATION,
            ease: APPROACH_CURVE_EASE,
          }}
        />

        <motion.path
          d={APPROACH_ARROW_PATH}
          fill="none"
          stroke="#a3e635"
          strokeOpacity={0.85}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldDraw ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
            delay: shouldReduceMotion ? 0 : APPROACH_CURVE_DURATION * 0.85,
            ease: APPROACH_CURVE_EASE,
          }}
        />

        {steps.map((step, index) => {
          if (!isApproachStepId(step.id)) {
            return null
          }

          return (
            <ApproachTrajectoryWaypoint
              key={step.id}
              geometry={APPROACH_WAYPOINTS[step.id]}
              order={index}
              label={step.trajectoryLabel}
              collaborators={step.collaborators}
              isActive={activeStepId === step.id}
              isPinned={pinnedStepId === step.id}
              isInView={isInView}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={onSelect}
              onHoverStart={onHoverStart}
              onHoverEnd={onHoverEnd}
            />
          )
        })}
      </svg>
    </div>
  )
}
