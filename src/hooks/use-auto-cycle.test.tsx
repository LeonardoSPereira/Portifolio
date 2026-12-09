import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useAutoCycle } from './use-auto-cycle'

describe('useAutoCycle', () => {
  let frameCallbacks: Map<number, FrameRequestCallback>
  let nextFrameId: number

  beforeEach(() => {
    frameCallbacks = new Map()
    nextFrameId = 1

    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      const id = nextFrameId++
      frameCallbacks.set(id, callback)
      return id
    })

    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
      frameCallbacks.delete(id)
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  function flushNextFrame(timestamp: number) {
    const entry = frameCallbacks.entries().next().value as
      [number, FrameRequestCallback] | undefined

    if (!entry) {
      throw new Error('No animation frame callback scheduled')
    }

    const [id, callback] = entry
    frameCallbacks.delete(id)
    act(() => {
      callback(timestamp)
    })
  }

  it('advances progress over time and cycles activeIndex cleanly across items', () => {
    const { result, unmount } = renderHook(() =>
      useAutoCycle({
        count: 3,
        cycleDurationMs: 1000,
        fillDurationMs: 800,
        isPaused: false,
        isEnabled: true,
      }),
    )

    expect(result.current.activeIndex).toBe(0)
    expect(result.current.progress.get()).toBe(0)

    flushNextFrame(100)
    expect(result.current.progress.get()).toBe(0)

    flushNextFrame(500)
    expect(result.current.progress.get()).toBeCloseTo(0.5, 2)
    expect(result.current.activeIndex).toBe(0)

    flushNextFrame(1150)
    expect(result.current.activeIndex).toBe(1)
    expect(result.current.progress.get()).toBe(0)

    unmount()
    expect(window.cancelAnimationFrame).toHaveBeenCalled()
  })

  it('pauses without losing elapsed time and resumes from the paused point', () => {
    const { result, rerender } = renderHook(
      ({ isPaused }) =>
        useAutoCycle({
          count: 3,
          cycleDurationMs: 1000,
          fillDurationMs: 1000,
          isPaused,
          isEnabled: true,
        }),
      { initialProps: { isPaused: false } },
    )

    flushNextFrame(100)
    flushNextFrame(500)
    expect(result.current.progress.get()).toBeCloseTo(0.4, 2)

    rerender({ isPaused: true })
    expect(frameCallbacks.size).toBe(0)

    rerender({ isPaused: false })
    flushNextFrame(2000)
    expect(result.current.progress.get()).toBeCloseTo(0.4, 2)

    flushNextFrame(2650)
    expect(result.current.activeIndex).toBe(1)
  })

  it('allows manual selectIndex with wrap-around and resets progress', () => {
    const { result } = renderHook(() =>
      useAutoCycle({
        count: 3,
        isPaused: false,
        isEnabled: true,
      }),
    )

    act(() => {
      result.current.selectIndex(-1)
    })
    expect(result.current.activeIndex).toBe(2)
    expect(result.current.progress.get()).toBe(0)

    act(() => {
      result.current.selectIndex(4)
    })
    expect(result.current.activeIndex).toBe(1)
  })

  it('holds progress at 1 when disabled or count <= 1 and ignores selectIndex when count <= 0', () => {
    const { result } = renderHook(() =>
      useAutoCycle({
        count: 0,
        isPaused: false,
        isEnabled: false,
      }),
    )

    expect(result.current.progress.get()).toBe(1)

    act(() => {
      result.current.selectIndex(2)
    })
    expect(result.current.activeIndex).toBe(0)
  })
})
