import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  filterTelemetryEvent,
  isTelemetryOptedOut,
  sanitizeTelemetryUrl,
  TELEMETRY_OPT_OUT_KEY,
} from './telemetry'

describe('telemetry utilities', () => {
  afterEach(() => {
    window.localStorage.clear()
    vi.restoreAllMocks()
  })

  describe('sanitizeTelemetryUrl', () => {
    it('strips sensitive query parameters case-insensitively while preserving benign params and hash', () => {
      const sanitized = sanitizeTelemetryUrl(
        'https://leonardopereira.dev/en-us?utm_source=linkedin&Token=abc&email=user@example.com&secret=xyz&ref=github#work',
      )

      expect(sanitized).toBe(
        'https://leonardopereira.dev/en-us?utm_source=linkedin&ref=github#work',
      )
    })

    it('returns unparseable URLs unchanged without throwing', () => {
      expect(sanitizeTelemetryUrl('not a valid url')).toBe('not a valid url')
    })
  })

  describe('isTelemetryOptedOut', () => {
    it('returns false by default and true when va-disable is set in localStorage', () => {
      expect(isTelemetryOptedOut()).toBe(false)

      window.localStorage.setItem(TELEMETRY_OPT_OUT_KEY, '1')
      expect(isTelemetryOptedOut()).toBe(true)
    })

    it('returns false when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('SecurityError')
      })

      expect(isTelemetryOptedOut()).toBe(false)
    })

    it('returns false when window is undefined (SSR)', () => {
      vi.stubGlobal('window', undefined)
      try {
        expect(isTelemetryOptedOut()).toBe(false)
      } finally {
        vi.unstubAllGlobals()
      }
    })
  })

  describe('filterTelemetryEvent', () => {
    it('returns a sanitized copy of the event when not opted out', () => {
      const event = {
        type: 'pageview',
        url: 'https://leonardopereira.dev/pt-br?auth=secret&utm_medium=social',
      }

      expect(filterTelemetryEvent(event)).toEqual({
        type: 'pageview',
        url: 'https://leonardopereira.dev/pt-br?utm_medium=social',
      })
    })

    it('returns null when the user has opted out via localStorage', () => {
      window.localStorage.setItem(TELEMETRY_OPT_OUT_KEY, '1')

      expect(
        filterTelemetryEvent({
          type: 'pageview',
          url: 'https://leonardopereira.dev/en-us',
        }),
      ).toBeNull()
    })
  })
})
