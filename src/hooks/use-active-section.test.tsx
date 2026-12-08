import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { NAV_SECTION_IDS } from '@/components/header/nav-items'

import { useActiveSection } from './use-active-section'

function createEntry(
  target: HTMLElement,
  intersectionRatio: number,
): IntersectionObserverEntry {
  return {
    isIntersecting: true,
    intersectionRatio,
    target,
  } as unknown as IntersectionObserverEntry
}

describe('useActiveSection', () => {
  let observerCallback: IntersectionObserverCallback | null = null
  const observe = vi.fn()
  const disconnect = vi.fn()

  beforeEach(() => {
    vi.useFakeTimers()
    window.history.replaceState(null, '', '/en-us')

    for (const id of NAV_SECTION_IDS) {
      const section = document.createElement('section')
      section.id = id
      document.body.appendChild(section)
    }

    class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback
      }

      observe = observe
      unobserve = vi.fn()
      disconnect = disconnect
      takeRecords = vi.fn(() => [])
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    document.body.innerHTML = ''
    observerCallback = null
  })

  it('defaults to home and observes all section elements', () => {
    const { result, unmount } = renderHook(() => useActiveSection())

    expect(result.current.activeSection).toBe('home')
    expect(observe).toHaveBeenCalledTimes(NAV_SECTION_IDS.length)

    unmount()
    expect(disconnect).toHaveBeenCalledTimes(1)
  })

  it('syncs active section from initial location hash and hashchange events', () => {
    window.history.replaceState(null, '', '/en-us#contact')

    const { result } = renderHook(() => useActiveSection())
    expect(result.current.activeSection).toBe('contact')

    act(() => {
      window.history.replaceState(null, '', '/en-us#stack')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })

    expect(result.current.activeSection).toBe('stack')
  })

  it('updates active section from IntersectionObserver when unlocked', () => {
    const { result } = renderHook(() => useActiveSection())
    const workElement = document.getElementById('work')!
    const stackElement = document.getElementById('stack')!

    act(() => {
      observerCallback?.(
        [createEntry(workElement, 0.3), createEntry(stackElement, 0.8)],
        {} as IntersectionObserver,
      )
    })

    expect(result.current.activeSection).toBe('stack')
  })

  it('locks scroll-spy during programmatic selection until target arrives or timeout elapses', () => {
    const { result } = renderHook(() => useActiveSection())
    const stackElement = document.getElementById('stack')!
    const contactElement = document.getElementById('contact')!

    act(() => {
      result.current.selectSection('contact')
    })

    expect(result.current.activeSection).toBe('contact')

    act(() => {
      observerCallback?.(
        [createEntry(stackElement, 0.9)],
        {} as IntersectionObserver,
      )
    })

    expect(result.current.activeSection).toBe('contact')

    act(() => {
      observerCallback?.(
        [createEntry(contactElement, 0.9)],
        {} as IntersectionObserver,
      )
    })

    act(() => {
      observerCallback?.(
        [createEntry(stackElement, 0.9)],
        {} as IntersectionObserver,
      )
    })

    expect(result.current.activeSection).toBe('stack')

    act(() => {
      result.current.selectSection('about')
      vi.advanceTimersByTime(1000)
      observerCallback?.(
        [createEntry(contactElement, 0.9)],
        {} as IntersectionObserver,
      )
    })

    expect(result.current.activeSection).toBe('contact')
  })
})
