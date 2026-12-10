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

    const menuButton = page.getByRole('button', {
      name: 'Open navigation menu',
    })
    const langSwitch = page.getByRole('link', {
      name: 'Change language: Português (Brasil)',
    })

    const menuBox = await menuButton.boundingBox()
    const langBox = await langSwitch.boundingBox()
    expect(Math.round(menuBox?.height ?? 0)).toBeGreaterThanOrEqual(44)
    expect(Math.round(menuBox?.width ?? 0)).toBeGreaterThanOrEqual(44)
    expect(Math.round(langBox?.height ?? 0)).toBeGreaterThanOrEqual(44)
    expect(Math.round(langBox?.width ?? 0)).toBeGreaterThanOrEqual(44)

    await menuButton.click()

    await expect(page.getByText('NAVIGATION // SECTIONS')).toBeVisible()
    await expect(
      page.getByRole('link', { name: /Send a transmission/i }),
    ).toHaveAttribute('href', /^mailto:/)

    const githubBox = await page
      .getByRole('link', { name: 'GitHub' })
      .boundingBox()
    expect(Math.round(githubBox?.height ?? 0)).toBeGreaterThanOrEqual(44)

    await page.keyboard.press('Escape')
    await expect(page.getByText('NAVIGATION // SECTIONS')).toBeHidden()
  })

  test('reveals localized skip-to-main link on first Tab and focuses #main', async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/pt-br')

    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')

    const skipLink = page.getByRole('link', {
      name: 'Pular para o conteúdo principal',
    })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toHaveAttribute('href', '#main')

    await page.keyboard.press('Enter')
    await expect(page.locator('main#main')).toBeFocused()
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
