import { expect, test } from '@playwright/test'

test.describe('About Section ("The Person")', () => {
  test('@smoke renders accessible headline, facts, and 4-stage chronological timeline on desktop', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const about = page.locator('section#about')
    await expect(about).toBeVisible()

    await expect(
      about.getByRole('heading', {
        level: 2,
        name: 'Part engineer, part pilot, gamer, space fanatic, and motorsport fan.',
      }),
    ).toBeVisible()

    await expect(about.getByText('BASED IN')).toBeVisible()
    await expect(about.getByText('TIMELINE // CAREER TRAJECTORY')).toBeVisible()
    await expect(about.locator('ol > li')).toHaveCount(4)
    await expect(about.getByText('2023 — NOW')).toBeVisible()
  })

  test('renders localized pt-BR content without horizontal overflow on mobile (375x812)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/pt-br')

    const about = page.locator('section#about')
    await expect(about).toBeVisible()

    await expect(
      about.getByRole('heading', {
        level: 2,
        name: 'Parte engenheiro, parte piloto, gamer, entusiasta espacial e fã de automobilismo.',
      }),
    ).toBeVisible()
    await expect(about.getByText('2023 — ATUAL')).toBeVisible()

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('pauses SwappingText on the first phrase when prefers-reduced-motion is enabled', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const about = page.locator('section#about')
    await expect(about).toBeVisible()

    const staticPhrase = about.locator('[data-slot="swapping-text-static"]')
    await expect(staticPhrase).toHaveText('pilot.')
  })
})
