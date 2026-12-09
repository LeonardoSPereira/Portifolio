import { expect, test } from '@playwright/test'

test.describe('Selected Work Section ("Architecture")', () => {
  test('@smoke switches blueprints on card click and honors manual pause/resume without restarting on card change', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const work = page.locator('section#work')
    await expect(work).toBeVisible()

    const tabs = work.getByRole('tab')
    await expect(tabs).toHaveCount(5)
    await expect(work.getByText('PROTECTED')).toBeVisible()

    const pauseButton = work.getByRole('button', {
      name: 'Pause automatic project cycling',
    })
    await pauseButton.click()

    const resumeButton = work.getByRole('button', {
      name: 'Resume automatic project cycling',
    })
    await expect(resumeButton).toHaveAttribute('aria-pressed', 'true')

    // Clicking another project switches the blueprint but keeps cycling paused
    await tabs.nth(3).click()
    await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true')
    await expect(
      work.getByText('ARCHITECTURE // 04_AGRI_COMMERCE'),
    ).toBeVisible()
    await expect(resumeButton).toHaveAttribute('aria-pressed', 'true')

    // Clicking Resume restarts cycling
    await resumeButton.click()
    await expect(
      work.getByRole('button', { name: 'Pause automatic project cycling' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  test('renders localized pt-BR anonymized projects without horizontal overflow on mobile (375x812)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/pt-br')

    const work = page.locator('section#work')
    await expect(work).toBeVisible()

    await expect(work.getByText('PROTEGIDO')).toBeVisible()
    await expect(
      work.getByRole('tab', { name: /Plataforma de Avatares IA/i }),
    ).toBeVisible()

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('hides auto-cycle toggle and pauses stars under prefers-reduced-motion: reduce', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us')

    const work = page.locator('section#work')
    await expect(work).toBeVisible()

    await expect(
      work.getByRole('button', { name: /automatic project cycling/i }),
    ).toBeHidden()

    await expect(work.locator('.hero-star').first()).toHaveCSS(
      'animation-play-state',
      'paused',
    )
  })
})
