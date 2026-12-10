import { act, renderHook } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { usePrefersReducedMotion } from './use-prefers-reduced-motion'

type ChangeListener = () => void

function createMatchMediaMock(initialMatches: boolean) {
  let matches = initialMatches
  const listeners = new Set<ChangeListener>()

  const addEventListener = vi.fn((event: string, listener: ChangeListener) => {
    if (event === 'change') {
      listeners.add(listener)
    }
  })

  const removeEventListener = vi.fn(
    (event: string, listener: ChangeListener) => {
      if (event === 'change') {
        listeners.delete(listener)
      }
    },
  )

  const matchMedia = vi.fn((query: string) => ({
    get matches() {
      return matches
    },
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener,
    removeEventListener,
    dispatchEvent: vi.fn(() => false),
  }))

  return {
    matchMedia,
    addEventListener,
    removeEventListener,
    setMatches(next: boolean) {
      matches = next
      for (const listener of listeners) {
        listener()
      }
    },
  }
}

function ServerProbe() {
  return <span>{String(usePrefersReducedMotion())}</span>
}

describe('usePrefersReducedMotion', () => {
  const originalMatchMedia = window.matchMedia

  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    })
  })

  it('returns the initial media query state and reacts to live change events', () => {
    const controller = createMatchMediaMock(false)
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(false)

    act(() => {
      controller.setMatches(true)
    })
    expect(result.current).toBe(true)

    act(() => {
      controller.setMatches(false)
    })
    expect(result.current).toBe(false)
  })

  it('returns true when prefers-reduced-motion is already enabled on mount', () => {
    const controller = createMatchMediaMock(true)
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(true)
  })

  it('unsubscribes the change listener on unmount', () => {
    const controller = createMatchMediaMock(false)
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: controller.matchMedia,
    })

    const { unmount } = renderHook(() => usePrefersReducedMotion())
    expect(controller.addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )

    unmount()
    expect(controller.removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )
  })

  it('falls back to false when window.matchMedia is unavailable', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: undefined,
    })

    const { result, unmount } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(false)
    expect(() => unmount()).not.toThrow()
  })

  it('returns false during server-side rendering via getServerSnapshot', () => {
    const html = renderToString(<ServerProbe />)
    expect(html).toContain('false')
  })
})
