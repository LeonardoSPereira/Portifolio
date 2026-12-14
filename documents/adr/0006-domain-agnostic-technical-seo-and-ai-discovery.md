# ADR-0006: Domain-Agnostic Technical SEO and AI Agent Discovery

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The portfolio is ready for Technical SEO (sitemaps, robots rules, JSON-LD, Web App Manifest, localized social preview images) as well as AI Agent Discovery (`llms.txt` and AI crawler guidance), even though the final custom domain (`NEXT_PUBLIC_SITE_URL`) is not yet attached and the app currently runs on a temporary `*.vercel.app` URL. We needed a setup that works immediately across local, Vercel preview/temp, and production environments without duplicating content or prematurely indexing a temporary hostname.

## Decision

Implement a domain-agnostic SEO and AI discovery architecture driven by pure helpers under `src/utils/` and existing typed dictionaries:

1. **Pre-domain indexing gate (`src/utils/site-url.ts`):** `isSiteIndexable()` returns `true` only when `NEXT_PUBLIC_SITE_URL` is configured. Both `src/app/robots.ts` and `generateMetadata()` (`<meta name="robots">`) disallow indexing until the custom domain is live, then flip automatically without code changes.
2. **Dictionary-driven `/llms.txt` route (`src/app/llms.txt/route.ts` + `src/utils/build-llms-txt.ts`):** Generate Markdown dynamically from `en-us.json`, `env`, and `resolveSiteOrigin()`, and advertise it via `alternates.types['text/markdown'] = '/llms.txt'`.
3. **Localized `next/og` social cards (`src/app/[lang]/opengraph-image.tsx` + `twitter-image.tsx`):** Render localized `1200×630` PNG previews per `[lang]` segment using a shared `OgImageCard` component matching the obsidian-and-lime theme.
4. **Server-rendered JSON-LD `@graph` (`src/utils/build-structured-data.ts` + `src/components/seo/structured-data.tsx`):** Emit `WebSite`, `Person`, and `ItemList` (`CreativeWork`) schemas from the localized dictionary and `env` links.
5. **Cache-compatible sitemap (`src/app/sitemap.ts`):** Use `'use cache'` and `cacheLife('max')` so `sitemap.xml` stays statically prerendered under Next.js 16 `cacheComponents: true`.

## Alternatives Considered

- **Static hand-written files in `public/` (`public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`):** Simple initially, but introduces content drift whenever projects, stack items, or contact links change in dictionaries/`env`, and cannot adapt URLs or indexing rules between `localhost`, `*.vercel.app`, and a custom domain.
- **Indexing `*.vercel.app` immediately:** Splits search authority across a temporary subdomain before migrating to the custom domain.
- **Static single `opengraph-image.png`:** Avoids Satori JSX layout rules, but cannot localize copy per `[lang]` or display the resolved domain host dynamically.

## Consequences

### Positive
- Zero content duplication: translations, projects, stack, and social URLs remain centralized in `src/i18n/dictionaries/*.json` and `src/env.ts`.
- Safe pre-domain deployment: temporary URLs stay unindexed while social previews, `/llms.txt`, and JSON-LD work immediately when shared directly.
- Pure `src/utils/` builders remain fast and straightforward to unit test in Vitest's `node` environment.

### Trade-offs & Mitigations
- Satori (`next/og`) supports a restricted CSS subset (inline flex styles only, no Tailwind classes). Keeping `OgImageCard` isolated in `src/components/seo/og-image-card.tsx` contains that constraint cleanly.
- `robots.ts` allows AI search/citation crawlers once live; if training-only bots ever need to be blocked separately later, `AI_SEARCH_USER_AGENTS` in `src/app/robots.ts` can be split into separate allow/disallow rules in one edit.
