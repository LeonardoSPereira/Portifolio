'use client'

import WorkBlueprintGridSVG from '@assets/work-blueprint-grid.svg'
import { Lock, Pause, Play } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'

import { WorkBlueprintBranchDots } from '@/components/work/work-blueprint-branch-dots'
import { WorkBlueprintDots } from '@/components/work/work-blueprint-dots'
import { WorkBlueprintMobileDots } from '@/components/work/work-blueprint-mobile-dots'
import { WorkBlueprintNode } from '@/components/work/work-blueprint-node'
import type { WorkProject } from '@/components/work/work-project-card'
import { cn } from '@/lib/utils'

interface WorkBlueprintViewportProps {
  project: WorkProject
  hudPrefix: string
  protectedLabel: string
  pauseCycleLabel: string
  resumeCycleLabel: string
  pauseCycleAriaLabel: string
  resumeCycleAriaLabel: string
  isManuallyPaused: boolean
  shouldReduceMotion: boolean
  onPauseChange: (paused: boolean) => void
  onToggleManualPause: () => void
}

export function WorkBlueprintViewport({
  project,
  hudPrefix,
  protectedLabel,
  pauseCycleLabel,
  resumeCycleLabel,
  pauseCycleAriaLabel,
  resumeCycleAriaLabel,
  isManuallyPaused,
  shouldReduceMotion,
  onPauseChange,
  onToggleManualPause,
}: WorkBlueprintViewportProps) {
  function handleMouseEnter() {
    onPauseChange(true)
  }

  function handleMouseLeave() {
    onPauseChange(false)
  }

  return (
    <div
      role="tabpanel"
      id={`work-panel-${project.id}`}
      aria-labelledby={`work-tab-${project.id}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="border-accent-faint bg-surface relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border"
    >
      {/* Static blueprint dot-grid background SVG */}
      <Image
        src={WorkBlueprintGridSVG}
        alt=""
        fill
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-80"
      />

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 lg:px-7 lg:pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-accent font-mono text-xs font-bold tracking-widest uppercase">
            {hudPrefix} {'//'} {project.slug}
          </p>
          <span className="border-accent-subtle bg-accent-subtle text-accent inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-bold tracking-wider uppercase">
            <Lock aria-hidden="true" className="size-3" />
            <span>{protectedLabel}</span>
          </span>
        </div>

        {!shouldReduceMotion ? (
          <button
            type="button"
            aria-pressed={isManuallyPaused}
            aria-label={
              isManuallyPaused ? resumeCycleAriaLabel : pauseCycleAriaLabel
            }
            onClick={onToggleManualPause}
            className={cn(
              'focus-visible:outline-accent inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hidden',
              isManuallyPaused
                ? 'border-accent-medium bg-accent-subtle text-accent hover:border-accent-strong'
                : 'border-accent-faint bg-void/60 text-secondary hover:border-accent-subtle hover:text-primary',
            )}
          >
            {isManuallyPaused ? (
              <Play aria-hidden="true" className="size-3" />
            ) : (
              <Pause aria-hidden="true" className="size-3" />
            )}
            <span>{isManuallyPaused ? resumeCycleLabel : pauseCycleLabel}</span>
          </button>
        ) : null}
      </div>

      {/* Animated Architecture Canvas */}
      <div className="relative z-10 flex flex-1 items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="w-full"
          >
            {/* Desktop & Tablet 4-node horizontal flow diagram (non-overlapping CSS Grid) */}
            <div className="relative hidden min-h-104 w-full items-center px-5 py-10 md:flex lg:min-h-128 lg:px-7 xl:px-9">
              {/* Centered Core Orbital Halo */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                fill="none"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.92 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : 0.8,
                  duration: shouldReduceMotion ? 0 : 0.34,
                  ease: 'easeOut',
                }}
                className="text-accent pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 lg:size-96 xl:size-105"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="154"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="204"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
              </motion.svg>

              <div className="relative z-10 grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)] items-center">
                {/* 01 // ENTRY */}
                <WorkBlueprintNode
                  node={project.preview.entry}
                  delay={0.08}
                  duration={0.28}
                  shouldReduceMotion={shouldReduceMotion}
                />

                {/* 01 -> 02 horizontal flow dots */}
                <WorkBlueprintDots shouldReduceMotion={shouldReduceMotion} />

                {/* 02 // CORE RUNTIME */}
                <WorkBlueprintNode
                  node={project.preview.core}
                  featured
                  delay={0.8}
                  duration={0.34}
                  shouldReduceMotion={shouldReduceMotion}
                />

                {/* 02 -> 03 & 04 curved flow dots */}
                <WorkBlueprintBranchDots
                  shouldReduceMotion={shouldReduceMotion}
                />

                {/* 03 & 04 stacked branches */}
                <div className="flex flex-col gap-6 lg:gap-8">
                  <WorkBlueprintNode
                    node={project.preview.branchTop}
                    delay={1.6}
                    duration={0.32}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                  <WorkBlueprintNode
                    node={project.preview.branchBottom}
                    delay={1.6}
                    duration={0.32}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>
              </div>
            </div>

            {/* Mobile vertical 4-node stack */}
            <div className="flex flex-col gap-2 px-5 py-6 md:hidden">
              <WorkBlueprintNode
                node={project.preview.entry}
                delay={0.08}
                duration={0.28}
                shouldReduceMotion={shouldReduceMotion}
              />

              <WorkBlueprintMobileDots
                baseDelay={0.36}
                shouldReduceMotion={shouldReduceMotion}
              />

              <WorkBlueprintNode
                node={project.preview.core}
                featured
                delay={0.72}
                duration={0.32}
                shouldReduceMotion={shouldReduceMotion}
              />

              <WorkBlueprintMobileDots
                baseDelay={1.04}
                shouldReduceMotion={shouldReduceMotion}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <WorkBlueprintNode
                  node={project.preview.branchTop}
                  delay={1.36}
                  duration={0.3}
                  shouldReduceMotion={shouldReduceMotion}
                />
                <WorkBlueprintNode
                  node={project.preview.branchBottom}
                  delay={1.36}
                  duration={0.3}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Telemetry Footer */}
      <dl className="border-accent-subtle bg-void/40 relative z-10 grid grid-cols-1 gap-4 border-t px-5 py-4 sm:grid-cols-3 lg:px-8">
        {project.telemetry.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1">
            <dt className="text-secondary font-mono text-xs tracking-wider uppercase">
              {metric.label}
            </dt>
            <dd className="text-primary font-mono text-xs font-bold tracking-wide uppercase">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
