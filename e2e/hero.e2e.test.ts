import { expect, test } from '@playwright/test'

test.describe('Hero Section ("Eclipse Horizon & Orbital Stack")', () => {
  test('@smoke occupies the full viewport at scroll top, hides the header until scrolled, and navigates to #work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const header = page.getByRole('banner')
    await expect(header).toHaveAttribute('data-revealed', 'false')

    const hero = page.locator('section#home')
    await expect(hero).toBeVisible()
    await expect(hero).toHaveAttribute('aria-labelledby', 'home-heading')

    const heroBox = await hero.boundingBox()
    expect(heroBox).not.toBeNull()
    expect(heroBox!.y).toBeCloseTo(0, 0)
    expect(heroBox!.height).toBeGreaterThanOrEqual(899)

    await expect(page.getByText('AVAILABLE FOR SELECT PROJECTS')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Complex ideas. Intuitive interfaces.',
    )

    const cta = page.getByRole('link', { name: 'Explore selected work' })
    await expect(cta).toHaveAttribute('href', '#work')
    const ctaBox = await cta.boundingBox()
    expect(Math.round(ctaBox?.height ?? 0)).toBeGreaterThanOrEqual(44)
    await cta.click()

    await expect(header).toHaveAttribute('data-revealed', 'true')
  })

  for (const viewport of [
    { label: 'desktop', width: 1440, height: 900 },
    { label: 'tablet', width: 768, height: 1024 },
    { label: 'mobile', width: 375, height: 812 },
  ]) {
    test(`renders without horizontal overflow on ${viewport.label} (${viewport.width}x${viewport.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      })
      await page.goto('/en-us')

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(0)

      const heroHeight = await page
        .locator('section#home')
        .evaluate((el) => el.getBoundingClientRect().height)
      expect(heroHeight).toBeGreaterThanOrEqual(viewport.height - 1)
    })
  }

  test('pauses all Hero ambient animations under prefers-reduced-motion: reduce', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const states = await page.evaluate(() => {
      const selectors = [
        '.hero-star',
        '.hero-bloom',
        '.hero-planet-meridian',
        '.hero-live-dot',
        '.hero-orbit-pivot-desktop',
        '.hero-orbit-badge-desktop',
      ]

      return selectors.map((selector) => {
        const element = document.querySelector(selector)
        return {
          selector,
          playState: element
            ? getComputedStyle(element).animationPlayState
            : 'missing',
        }
      })
    })

    for (const entry of states) {
      expect(entry.playState, `${entry.selector} should be paused`).toContain(
        'paused',
      )
    }

    await expect(
      page.locator('[data-slot="swapping-text-static"]'),
    ).toBeVisible()
  })

  test('reacts live when prefers-reduced-motion toggles from no-preference to reduce', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const aboutSection = page.locator('section#about')
    await aboutSection.scrollIntoViewIfNeeded()

    await expect(page.locator('[data-slot="swapping-text"]')).toBeVisible()

    await page.emulateMedia({ reducedMotion: 'reduce' })

    await expect(
      page.locator('[data-slot="swapping-text-static"]'),
    ).toBeVisible()
  })
})

test.describe('Hero Performance & Frame Stability', () => {
  test('maintains zero layout shift (CLS), fast paint timing, and smooth animation frame pacing', async ({
    page,
    browserName,
  }) => {
    test.skip(
      browserName !== 'chromium',
      'Web Vitals layout-shift and LCP observers are Chromium-specific',
    )

    await page.addInitScript(() => {
      const state = { cls: 0, lcpMs: 0 }
      ;(window as unknown as { __perfMetrics: typeof state }).__perfMetrics =
        state

      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            value: number
            hadRecentInput: boolean
          }
          if (!shift.hadRecentInput) {
            state.cls += shift.value
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })

      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const last = entries[entries.length - 1]
        if (last) {
          state.lcpMs = last.startTime
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true })
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us', { waitUntil: 'load' })

    const frameStats = await page.evaluate(
      () =>
        new Promise<{
          frames: number
          avgFrameMs: number
          maxFrameMs: number
        }>((resolve) => {
          const deltas: number[] = []
          let previous = performance.now()
          const start = previous

          function tick(now: number) {
            deltas.push(now - previous)
            previous = now

            if (now - start >= 1000) {
              const total = deltas.reduce((sum, value) => sum + value, 0)
              resolve({
                frames: deltas.length,
                avgFrameMs: total / deltas.length,
                maxFrameMs: Math.max(...deltas),
              })
              return
            }

            requestAnimationFrame(tick)
          }

          requestAnimationFrame(tick)
        }),
    )

    const vitals = await page.evaluate(() => {
      const perfState = (
        window as unknown as {
          __perfMetrics: { cls: number; lcpMs: number }
        }
      ).__perfMetrics
      const fcp = performance.getEntriesByName('first-contentful-paint')[0]

      return {
        cls: perfState.cls,
        lcpMs: perfState.lcpMs,
        fcpMs: fcp ? fcp.startTime : 0,
      }
    })

    expect(vitals.cls).toBeLessThan(0.05)
    expect(vitals.fcpMs).toBeGreaterThan(0)
    expect(vitals.fcpMs).toBeLessThan(5_000)
    expect(vitals.lcpMs).toBeGreaterThan(0)
    expect(vitals.lcpMs).toBeLessThan(6_000)

    expect(frameStats.frames).toBeGreaterThanOrEqual(20)
    expect(frameStats.avgFrameMs).toBeLessThan(50)
  })
})
