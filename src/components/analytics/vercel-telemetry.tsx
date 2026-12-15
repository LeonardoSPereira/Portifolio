'use client'

import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { filterTelemetryEvent } from '@/utils/telemetry'

export function VercelTelemetry() {
  return (
    <>
      <Analytics beforeSend={filterTelemetryEvent} debug={false} />
      <SpeedInsights
        beforeSend={filterTelemetryEvent}
        sampleRate={1}
        debug={false}
      />
    </>
  )
}
