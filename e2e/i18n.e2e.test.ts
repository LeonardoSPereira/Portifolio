import { expect, test } from '@playwright/test'

test.describe('Internationalization (i18n)', () => {
  test('@smoke redirects root using Accept-Language and persists NEXT_LOCALE cookie', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'pt-BR' })
    const page = await context.newPage()

    await page.goto('/')
    await expect(page).toHaveURL(/\/pt-br$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Ideias complexas. Interfaces intuitivas.',
    )

    const cookies = await context.cookies()
    const localeCookie = cookies.find((cookie) => cookie.name === 'NEXT_LOCALE')
    expect(localeCookie?.value).toBe('pt-br')

    await context.close()
  })

  test('falls back to en-us for unsupported Accept-Language headers', async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: 'fr-FR' })
    const page = await context.newPage()

    await page.goto('/')
    await expect(page).toHaveURL(/\/en-us$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Complex ideas. Intuitive interfaces.',
    )

    await context.close()
  })

  test('preserves active section hash when switching language and honors cookie on revisit', async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en-us#contact')
    await page.locator('section#contact').scrollIntoViewIfNeeded()

    const header = page.getByRole('banner')
    await expect(header).toHaveAttribute('data-revealed', 'true')
    await expect(page.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'aria-current',
      'location',
    )

    await page.getByRole('link', { name: 'Português (Brasil)' }).click()

    await expect(page).toHaveURL(/\/pt-br#contact$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.getByRole('link', { name: 'Contato' })).toHaveAttribute(
      'aria-current',
      'location',
    )

    await page.goto('/')
    await expect(page).toHaveURL(/\/pt-br$/)

    const cookies = await context.cookies()
    expect(cookies.find((cookie) => cookie.name === 'NEXT_LOCALE')?.value).toBe(
      'pt-br',
    )
  })

  test('exposes canonical and alternate hreflang SEO metadata', async ({
    page,
  }) => {
    await page.goto('/en-us')

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/en-us$/,
    )
    await expect(
      page.locator('link[rel="alternate"][hreflang="pt-BR"]'),
    ).toHaveAttribute('href', /\/pt-br$/)
    await expect(
      page.locator('link[rel="alternate"][hreflang="x-default"]'),
    ).toHaveAttribute('href', /\/en-us$/)
  })

  test('returns 404 for unsupported locale paths', async ({ page }) => {
    const response = await page.goto('/fr-fr')
    expect(response?.status()).toBe(404)
  })
})
