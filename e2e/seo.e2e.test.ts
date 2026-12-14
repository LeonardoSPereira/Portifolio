import { expect, test } from '@playwright/test'

test.describe('Technical SEO & AI Agent Discovery', () => {
  test('@smoke serves robots.txt, sitemap.xml, manifest.webmanifest, and llms.txt without locale redirects', async ({
    request,
  }) => {
    const robotsRes = await request.get('/robots.txt', { maxRedirects: 0 })
    expect(robotsRes.status()).toBe(200)
    const robotsBody = await robotsRes.text()
    expect(robotsBody).toContain('User-Agent: *')
    expect(robotsBody).toContain('Disallow: /')

    const sitemapRes = await request.get('/sitemap.xml', { maxRedirects: 0 })
    expect(sitemapRes.status()).toBe(200)
    const sitemapBody = await sitemapRes.text()
    expect(sitemapBody).toContain('/en-us')
    expect(sitemapBody).toContain('/pt-br')
    expect(sitemapBody).toContain('hreflang="en-US"')
    expect(sitemapBody).toContain('hreflang="pt-BR"')
    expect(sitemapBody).toContain('hreflang="x-default"')

    const manifestRes = await request.get('/manifest.webmanifest', {
      maxRedirects: 0,
    })
    expect(manifestRes.status()).toBe(200)
    const manifestJson = await manifestRes.json()
    expect(manifestJson).toMatchObject({
      name: 'Leonardo Pereira — Portfolio',
      short_name: 'Leonardo Pereira',
      background_color: '#090a09',
      theme_color: '#090a09',
    })

    const llmsRes = await request.get('/llms.txt', { maxRedirects: 0 })
    expect(llmsRes.status()).toBe(200)
    expect(llmsRes.headers()['content-type']).toContain('text/markdown')
    const llmsBody = await llmsRes.text()
    expect(llmsBody).toContain('# Leonardo Pereira — Portfolio')
    expect(llmsBody).toContain('## Selected Work')
    expect(llmsBody).toContain('## Technical Stack')
    expect(llmsBody).toContain('mailto:test@leonardopereira.dev')
  })

  test('renders dynamic localized Open Graph and Twitter PNG images', async ({
    request,
  }) => {
    for (const path of [
      '/en-us/opengraph-image',
      '/pt-br/opengraph-image',
      '/en-us/twitter-image',
    ]) {
      const response = await request.get(path, { maxRedirects: 0 })
      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toContain('image/png')
    }
  })

  test('exposes SEO head tags, llms.txt alternate, and JSON-LD structured data on localized pages', async ({
    page,
  }) => {
    await page.goto('/pt-br')

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /noindex,\s*nofollow/,
    )
    await expect(
      page.locator('link[rel="alternate"][type="text/markdown"]'),
    ).toHaveAttribute('href', /\/llms\.txt$/)
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/pt-br\/opengraph-image/,
    )
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      'content',
      /\/pt-br\/twitter-image/,
    )

    const ldJsonText = await page
      .locator('script[type="application/ld+json"]')
      .textContent()
    expect(ldJsonText).toBeTruthy()
    const parsed = JSON.parse(ldJsonText ?? '{}')
    expect(parsed['@context']).toBe('https://schema.org')
    expect(parsed['@graph']).toHaveLength(3)
    expect(parsed['@graph'][0]['@type']).toBe('WebSite')
    expect(parsed['@graph'][0].inLanguage).toBe('pt-BR')
    expect(parsed['@graph'][1]['@type']).toBe('Person')
    expect(parsed['@graph'][2]['@type']).toBe('ItemList')
  })
})
