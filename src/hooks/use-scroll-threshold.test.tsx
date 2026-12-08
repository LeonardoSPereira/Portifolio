import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useScrollThreshold } from './use-scroll-threshold'

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    writable: true,
    value,
  })
}

describe('useScrollThreshold', () => {
  afterEach(() => {
    setScrollY(0)
  })

  it('returns false at the top of the page and true once scrollY exceeds the threshold', () => {
    setScrollY(0)
    const { result } = renderHook(() => useScrollThreshold(80))

    expect(result.current).toBe(false)

    act(() => {
      setScrollY(80)
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(false)

    act(() => {
      setScrollY(81)
      window.dispatchEvent(new Event('scroll'))
    })
    expect(result.current).toBe(true)

    act(() => {
      setScrollY(20)
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(false)
  })

  it('unsubscribes scroll and resize listeners on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useScrollThreshold(80))

    unmount()

    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
    expect(removeSpy).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})
