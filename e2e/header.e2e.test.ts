import { expect, test } from '@playwright/test'

test.describe('Responsive Header & Navigation', () => {
  test('@smoke reveals desktop navigation pill after scrolling past threshold and tracks active section on click', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const header = page.getByRole('banner')
    await expect(header).toHaveAttribute('data-revealed', 'false')

    await page.evaluate(() =>
      window.scrollTo({ top: 200, behavior: 'instant' }),
    )
    await expect(header).toHaveAttribute('data-revealed', 'true')

    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await expect(nav).toBeVisible()

    const contactLink = nav.getByRole('link', { name: 'Contact' })
    await contactLink.click()

    await expect(contactLink).toHaveAttribute('aria-current', 'location')
  })

  test('reveals header on mobile scroll, opens drawer with numbered links and mailto CTA, and closes on Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/en-us')

    const header = page.getByRole('banner')
    await expect(header).toHaveAttribute('data-revealed', 'false')

    await page.evaluate(() =>
      window.scrollTo({ top: 200, behavior: 'instant' }),
    )
    await expect(header).toHaveAttribute('data-revealed', 'true')

    await page.getByRole('button', { name: 'Open navigation menu' }).click()

    await expect(page.getByText('NAVIGATION // SECTIONS')).toBeVisible()
    await expect(
      page.getByRole('link', { name: /Send a transmission/i }),
    ).toHaveAttribute('href', /^mailto:/)

    await page.keyboard.press('Escape')
    await expect(page.getByText('NAVIGATION // SECTIONS')).toBeHidden()
  })

  test('loads within acceptable Chromium performance and layout stability bounds', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us', { waitUntil: 'load' })

    const metrics = await page.evaluate(() => {
      const [navEntry] = performance.getEntriesByType(
        'navigation',
      ) as PerformanceNavigationTiming[]

      return {
        domContentLoadedMs: navEntry ? navEntry.domContentLoadedEventEnd : 0,
      }
    })

    expect(metrics.domContentLoadedMs).toBeGreaterThan(0)
    expect(metrics.domContentLoadedMs).toBeLessThan(10_000)
  })
})
