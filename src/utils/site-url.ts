import { env } from '@/env'

const DEFAULT_LOCAL_SITE_URL = 'http://localhost:3000'

/**
 * Resolves the canonical base URL for metadata, sitemaps, robots, and structured data.
 *
 * Priority order:
 * 1. `NEXT_PUBLIC_SITE_URL` (explicit custom domain override)
 * 2. `https://${VERCEL_PROJECT_PRODUCTION_URL}` (automatic Vercel production domain)
 * 3. `http://localhost:3000` (local development and test fallback)
 *
 * @returns A parsed `URL` instance representing the active site root.
 */
export function resolveSiteUrl(): URL {
  if (env.NEXT_PUBLIC_SITE_URL) {
    return new URL(env.NEXT_PUBLIC_SITE_URL)
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  }

  return new URL(DEFAULT_LOCAL_SITE_URL)
}

/**
 * Returns the canonical origin string (scheme + host, without trailing slash) from {@link resolveSiteUrl}.
 *
 * @returns Canonical origin such as `https://leonardopereira.dev` or `http://localhost:3000`.
 */
export function resolveSiteOrigin(): string {
  return resolveSiteUrl().origin
}

/**
 * Indicates whether search engines and AI crawlers are allowed to index this deployment.
 *
 * Indexing stays disabled until `NEXT_PUBLIC_SITE_URL` is configured with the final custom domain,
 * preventing temporary `*.vercel.app` or local preview URLs from being indexed.
 *
 * @returns `true` when `NEXT_PUBLIC_SITE_URL` is set, otherwise `false`.
 */
export function isSiteIndexable(): boolean {
  return Boolean(env.NEXT_PUBLIC_SITE_URL)
}
