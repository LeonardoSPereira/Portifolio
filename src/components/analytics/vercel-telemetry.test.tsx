import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

const { mockAnalyticsProps, mockSpeedInsightsProps } = vi.hoisted(() => ({
  mockAnalyticsProps: vi.fn(),
  mockSpeedInsightsProps: vi.fn(),
}))

vi.mock('@vercel/analytics/next', () => ({
  Analytics: (props: Record<string, unknown>) => {
    mockAnalyticsProps(props)
    return <div data-testid="vercel-analytics" />
  },
}))

vi.mock('@vercel/speed-insights/next', () => ({
  SpeedInsights: (props: Record<string, unknown>) => {
    mockSpeedInsightsProps(props)
    return <div data-testid="vercel-speed-insights" />
  },
}))

import { filterTelemetryEvent } from '@/utils/telemetry'

import { VercelTelemetry } from './vercel-telemetry'

describe('VercelTelemetry', () => {
  it('renders Analytics and SpeedInsights with beforeSend sanitization, full sampleRate, and debug disabled', () => {
    render(<VercelTelemetry />)

    expect(screen.getByTestId('vercel-analytics')).toBeInTheDocument()
    expect(screen.getByTestId('vercel-speed-insights')).toBeInTheDocument()

    expect(mockAnalyticsProps).toHaveBeenCalledWith({
      beforeSend: filterTelemetryEvent,
      debug: false,
    })
    expect(mockSpeedInsightsProps).toHaveBeenCalledWith({
      beforeSend: filterTelemetryEvent,
      sampleRate: 1,
      debug: false,
    })
  })
})
