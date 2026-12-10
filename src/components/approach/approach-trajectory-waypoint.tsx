'use client'

import { motion } from 'motion/react'
import type { KeyboardEvent } from 'react'

import {
  APPROACH_CURVE_EASE,
  APPROACH_DROP_LINE_BOTTOM_Y,
  type ApproachStepId,
  type ApproachWaypointGeometry,
} from '@/components/approach/approach-data'

interface ApproachTrajectoryWaypointProps {
  geometry: ApproachWaypointGeometry
  order: number
  label: string
  collaborators: string
  isActive: boolean
  isPinned: boolean
  isInView: boolean
  shouldReduceMotion: boolean
  onSelect: (id: ApproachStepId) => void
  onHoverStart: (id: ApproachStepId) => void
  onHoverEnd: (id: ApproachStepId) => void
}

export function ApproachTrajectoryWaypoint({
  geometry,
  order,
  label,
  collaborators,
  isActive,
  isPinned,
  isInView,
  shouldReduceMotion,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: ApproachTrajectoryWaypointProps) {
  const { id, x, y, labelY, collaboratorY } = geometry
  const entryDelay = shouldReduceMotion ? 0 : 0.25 + order * 0.14
  const isVisible = shouldReduceMotion || isInView

  function handleClick() {
    onSelect(id)
  }

  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return
    }

    event.preventDefault()
    onSelect(id)
  }

  function handleMouseEnter() {
    onHoverStart(id)
  }

  function handleMouseLeave() {
    onHoverEnd(id)
  }

  return (
    <motion.g
      role="button"
      tabIndex={0}
      aria-pressed={isPinned}
      aria-label={`${label} — ${collaborators}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: entryDelay,
        ease: APPROACH_CURVE_EASE,
      }}
      className="group cursor-pointer outline-none"
    >
      <line
        x1={x}
        y1={y + 18}
        x2={x}
        y2={APPROACH_DROP_LINE_BOTTOM_Y}
        stroke={isActive ? '#a3e635' : '#a3e635'}
        strokeOpacity={isActive ? 0.36 : 0.16}
        strokeWidth={1}
        strokeDasharray="2 5"
        className="hidden transition-all duration-200 lg:block"
      />

      <circle
        cx={x}
        cy={y}
        r={isActive ? 26 : 16}
        fill="#a3e635"
        fillOpacity={isActive ? 0.18 : 0.08}
        className="transition-all duration-200"
      />

      <circle
        cx={x}
        cy={y}
        r={isActive ? 15 : 10}
        fill="#a3e635"
        fillOpacity={isActive ? 0.28 : 0.16}
        className="transition-all duration-200"
      />

      <circle
        cx={x}
        cy={y}
        r={24}
        fill="none"
        stroke="#a3e635"
        strokeWidth={2}
        className="opacity-0 transition-opacity group-focus-visible:opacity-100"
      />

      <circle
        cx={x}
        cy={y}
        r={isActive ? 6.5 : 5}
        fill={isActive ? '#d9ff70' : '#a3e635'}
        className="transition-all duration-200"
      />

      <circle cx={x} cy={y} r={32} fill="transparent" />

      <text
        x={x}
        y={labelY}
        textAnchor="middle"
        fill="#a3e635"
        fillOpacity={isActive ? 1 : 0.82}
        fontSize={12}
        fontWeight={700}
        letterSpacing="1.2px"
        className="hidden font-mono transition-opacity duration-200 md:block"
      >
        {label}
      </text>

      <text
        x={x}
        y={collaboratorY}
        textAnchor="middle"
        fill={isActive ? '#a3e635' : '#a1a1aa'}
        fontSize={11}
        fontWeight={isActive ? 700 : 400}
        letterSpacing="1px"
        className="hidden font-mono transition-colors duration-200 lg:block"
      >
        {collaborators}
      </text>
    </motion.g>
  )
}
