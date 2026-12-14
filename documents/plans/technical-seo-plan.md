# Technical SEO & AI Agent Discovery Implementation Plan

- **Created at:** `2026-12-14T13:45:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement **Step 2 (Technical SEO)** of the portfolio roadmap — covering both traditional search engines (Google, Bing, social unfurls) and **AI Agent / AI Search Discovery** (`llms.txt`, AI search crawler rules, and rich semantic JSON-LD). Everything is built domain-agnostic so it works immediately on Vercel and automatically transitions to full production indexing the moment `NEXT_PUBLIC_SITE_URL` is configured with the final custom domain.

---

## User Review Required

> [!IMPORTANT]
> **Approved architectural decisions reflected in this plan:**
> - **Pre-domain indexing gate:** `robots.ts` and `<meta name="robots">` in `generateMetadata()` disallow indexing while `NEXT_PUBLIC_SITE_URL` is unset (preventing search/AI engines from indexing the temporary `*.vercel.app` URL). Once `NEXT_PUBLIC_SITE_URL` is set, both automatically flip to indexable with `sitemap.xml` advertised.
> - **AI Agent SEO:** Dynamic `GET /llms.txt` route (`src/app/llms.txt/route.ts`) generated directly from `en-us.json`, `env`, and the resolved site URL (zero manual drift), advertised via `<link rel="alternate" type="text/markdown" href="/llms.txt" />` in metadata, plus explicit AI search bot rules (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`) in `robots.ts` once live.
> - **Social preview images:** Localized dynamic `src/app/[lang]/opengraph-image.tsx` (`1200×630` via `next/og`, matching the obsidian `#090a09` + lime `#a3e635` aerospace telemetry aesthetic) + `src/app/[lang]/twitter-image.tsx` re-export + `summary_large_image` Twitter metadata.
> - **Structured data & Manifest:** Server-rendered JSON-LD `@graph` (`Person` + `WebSite` + `ItemList` of Selected Work) with safe `<` → `\u003c` serialization, plus `src/app/manifest.ts` (`manifest.webmanifest`).
> - **Automated test timing (`AGENTS.md`):** Test scenarios are proposed in the Verification Plan below, but automated tests will only be written after you confirm the feature is complete and request the testing phase.

---

## Architecture Overview

```mermaid
flowchart TD
    ENV["src/env.ts + VERCEL_PROJECT_PRODUCTION_URL"] --> SITE["src/utils/site-url.ts\nresolveSiteUrl() & isSiteIndexable()"]
    DICT["src/i18n/dictionaries/*.json"] --> LAYOUT["src/app/[lang]/layout.tsx\ngenerateMetadata() + robots + twitter + llms.txt alternate"]
    DICT --> JSONLD["src/components/seo/structured-data.tsx\nJSON-LD @graph (Person + WebSite + ItemList)"]
    DICT --> OG["src/app/[lang]/opengraph-image.tsx\n& twitter-image.tsx (1200x630 next/og)"]
    DICT --> LLMS["src/app/llms.txt/route.ts\nDynamic Markdown dossier for AI agents"]

    SITE --> LAYOUT
    SITE --> SITEMAP["src/app/sitemap.ts\n'use cache' + cacheLife('max') + hreflang"]
    SITE --> ROBOTS["src/app/robots.ts\nGated by isSiteIndexable()"]
    SITE --> JSONLD
    SITE --> LLMS

    PROXY["src/proxy.ts\nExclude robots.txt, sitemap.xml,\nmanifest.webmanifest, llms.txt"] -. "Bypass locale redirect" .-> SITEMAP
    PROXY -. "Bypass locale redirect" .-> ROBOTS
    PROXY -. "Bypass locale redirect" .-> LLMS
    PROXY -. "Bypass locale redirect" .-> MANIFEST["src/app/manifest.ts\n/manifest.webmanifest"]
```

---

## Proposed Changes

### 1. Plan Record

#### [NEW] `documents/plans/technical-seo-plan.md`
Save this approved plan into `documents/plans/` before starting implementation, per `AGENTS.md`.

---

### 2. Shared Site URL & Indexability Helper

#### [NEW] `src/utils/site-url.ts`
Extract `resolveMetadataBase()` from `src/app/[lang]/layout.tsx` into a reusable, JSDoc-documented pure utility module:

- `resolveSiteUrl(): URL` — resolves `env.NEXT_PUBLIC_SITE_URL` → `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` → `http://localhost:3000`.
- `resolveSiteOrigin(): string` — returns `resolveSiteUrl().origin` (no trailing slash) for building canonical URLs in `sitemap.ts`, `robots.ts`, `llms.txt`, and JSON-LD.
- `isSiteIndexable(): boolean` — returns `Boolean(env.NEXT_PUBLIC_SITE_URL)` so `robots.ts` and `generateMetadata()` share a single source of truth for the pre-domain indexing gate.

---

### 3. Proxy Exclusion & Root Metadata Routes

#### [MODIFY] `src/proxy.ts`
Update `config.matcher` so `/manifest.webmanifest` and `/llms.txt` bypass locale redirection alongside `robots.txt` and `sitemap.xml`:

```ts
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2)$).*)',
  ],
}
```

#### [NEW] `src/app/sitemap.ts`
Prerendered localized sitemap compatible with Next.js 16 `cacheComponents: true` (per local Next.js 16 docs, using `'use cache'` + `cacheLife('max')` so `lastModified: new Date()` remains statically prerendered):

- Emits entries for both `/en-us` and `/pt-br` with `priority: 1`, `changeFrequency: 'monthly'`, and `alternates.languages` (`'en-US'`, `'pt-BR'`, `'x-default'`).

#### [NEW] `src/app/robots.ts`
Generates `/robots.txt` using `isSiteIndexable()` and `resolveSiteOrigin()`:

- **When `NEXT_PUBLIC_SITE_URL` is NOT set:**
  ```ts
  return {
    rules: { userAgent: '*', disallow: '/' },
  }
  ```
- **When `NEXT_PUBLIC_SITE_URL` IS set:**
  - Allows `userAgent: '*'` on `/` (with `sitemap: `${origin}/sitemap.xml`` and `host: origin`).
  - Explicitly allows AI search/citation crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`) on `/` so AI search engines and assistants can retrieve and cite the portfolio cleanly.

#### [NEW] `src/app/manifest.ts`
Generates `/manifest.webmanifest` (`MetadataRoute.Manifest`) aligned with the obsidian-and-lime theme tokens from `src/app/globals.css`:

- `name: 'Leonardo Pereira — Portfolio'`
- `short_name: 'Leonardo Pereira'`
- `description: 'Software engineer crafting complex ideas into intuitive interfaces.'`
- `start_url: '/'`
- `display: 'standalone'`
- `background_color: '#090a09'`
- `theme_color: '#090a09'`
- `icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }]`

---

### 4. AI Agent Discovery (`/llms.txt`)

#### [NEW] `src/utils/build-llms-txt.ts`
Pure helper that formats a clean, llmstxt.org-compliant Markdown document from the `en-us` dictionary, `resolveSiteOrigin()`, and `env` contact links:

- `# Leonardo Pereira — Portfolio`
- `> Software engineer crafting complex ideas into intuitive interfaces.`
- **Profile & Bio:** lead, body, facts (location, focus, languages), and career trajectory timeline.
- **Canonical URLs:** links to `/en-us` (English) and `/pt-br` (Português — Brasil), plus `/sitemap.xml`.
- **Selected Work:** all 5 projects (`title`, `categoryLabel`, `summary`, `tags`, and architecture highlights).
- **Technical Stack:** Core Daily Stack, Connectivity & Backend, and Craft & Confidence items.
- **Engineering Method:** 4-step workflow (`Discover`, `Analyze & Architect`, `Build`, `Verify`).
- **Contact & Profiles:** `mailto:` email, GitHub, and LinkedIn (when configured).

#### [NEW] `src/app/llms.txt/route.ts`
Next.js 16 Route Handler (`GET`) that loads `getDictionary('en-us')`, builds the Markdown via `buildLlmsTxt()`, and returns:

- `Content-Type: text/markdown; charset=utf-8`
- `Cache-Control: public, max-age=3600, s-maxage=86400`
- Prerendered cleanly alongside `'use cache'` / static generation.

---

### 5. Localized Open Graph & Twitter Images

#### [NEW] `src/components/seo/og-image-card.tsx`
Shared `ImageResponse` JSX builder used by both `opengraph-image.tsx` and `twitter-image.tsx` (1200×630) matching the site's obsidian (`#090a09`) and lime (`#a3e635`) aerospace telemetry aesthetic:

- Subtle radial lime glow + orbital ring arcs + status badge pill (localized from `dict.hero.statusBadge`).
- Brand header (`LEONARDO PEREIRA // PORTFOLIO` or localized equivalent) + locale pill (`EN-US` / `PT-BR`).
- Large high-contrast headline from `dict.metadata.title` / `dict.hero.headline` and subtitle from `dict.metadata.description`.
- Footer bar displaying core stack tags (`React · Next.js · React Native · Expo · TypeScript`) and domain host (`resolveSiteUrl().host`).

#### [NEW] `src/app/[lang]/opengraph-image.tsx`
Next.js 16 dynamic image route (`params: Promise<{ lang: string }>`) exporting:

- `alt`, `size = { width: 1200, height: 630 }`, `contentType = 'image/png'`.
- Default async `Image({ params })` resolving `lang`, loading `getDictionary(resolvedLang)`, and returning `new ImageResponse(renderOgImageCard(...), { ...size })`.

#### [NEW] `src/app/[lang]/twitter-image.tsx`
Re-exports `alt`, `contentType`, `size`, and `default` from `./opengraph-image` so Twitter/X cards get a dedicated `twitter:image` tag with zero duplicated rendering logic.

---

### 6. Localized Metadata Enrichment & JSON-LD Structured Data

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Extend `metadata` in both dictionaries with localized SEO fields:

- `siteName` (`"Leonardo Pereira"`)
- `role` (`"Software Engineer"` / `"Engenheiro de Software"`)
- `ogAlt` (localized OG image alt text)
- `keywords` (curated localized keyword array: React, Next.js, TypeScript, React Native, Expo, Full-Stack, etc.)

#### [MODIFY] `src/app/[lang]/layout.tsx`
Update `generateMetadata()` to:

- Use `resolveSiteUrl()` from `@/utils/site-url` (removing the duplicate inline `resolveMetadataBase()`).
- Add `authors`, `creator`, `keywords`, `robots` (mirrors `isSiteIndexable()` → `{ index: true, follow: true }` when custom domain is set, `{ index: false, follow: false }` beforehand).
- Add `alternates.types: { 'text/markdown': '/llms.txt' }` so crawlers and AI agents discover `/llms.txt` directly from HTML `<head>`.
- Add `openGraph.siteName` and `openGraph.url: \`/\${resolvedLang}\``.
- Add `twitter: { card: 'summary_large_image', title: dict.metadata.title, description: dict.metadata.description }`.

#### [NEW] `src/utils/build-structured-data.ts`
Pure helper building a Schema.org `@graph` JSON-LD object for a given `locale`, `dict`, `origin`, and `contactLinks`:

1. **`WebSite`** (`@id: ${origin}/#website`, `url`, `name`, `description`, `inLanguage`, `author` reference).
2. **`Person`** (`@id: ${origin}/#person`, `name: 'Leonardo Pereira'`, `url`, `jobTitle: dict.metadata.role`, `description`, `email`, `sameAs` filtered to defined `githubUrl` / `linkedinUrl`, `knowsAbout` derived from `dict.stack` items, `knowsLanguage: ['pt-BR', 'en-US']`).
3. **`ItemList`** (`@id: ${origin}/${locale}#work`, `name: dict.work.tablistLabel`, `itemListElement` mapping `dict.work.projects` into `ListItem` → `CreativeWork` entries with `position`, `name`, `description`, `keywords`).

#### [NEW] `src/components/seo/structured-data.tsx`
Thin Server Component that renders `<script type="application/ld+json">` with `JSON.stringify(data).replace(/</g, '\\u003c')` to prevent script-tag injection. Rendered inside `src/app/[lang]/page.tsx`.

#### [MODIFY] `src/app/[lang]/page.tsx`
Compute `structuredData` via `buildStructuredData(...)` using server-only `env` + `resolveSiteOrigin()` and render `<StructuredData data={structuredData} />` inside `<main>` (or fragment wrapping `<main>`).

---

### 7. Continuous Documentation & ADR

#### [NEW] `documents/guides/seo-and-ai-discovery.md`
Living guide documenting:
- Framework-agnostic SEO concepts and the responsibility of each standard artifact (`robots.txt`, `sitemap.xml`, canonical/`hreflang`, JSON-LD, Web Manifest, `llms.txt`), including the differences between Open Graph (`og:*`) and Twitter/X Cards (`twitter:*`).
- Why pure helpers in `src/utils/` are used to generate SEO artifacts dynamically instead of hardcoding static files (zero drift against dictionaries/env, domain-agnostic resolution, clean Node unit testing).
- `resolveSiteUrl()` / `isSiteIndexable()` and the pre-domain indexing gate.
- `sitemap.ts` (`'use cache'` + `cacheLife('max')`), `robots.ts`, `manifest.ts`, localized `opengraph-image.tsx` + `twitter-image.tsx`, JSON-LD `@graph`, and `/llms.txt`.
- **Custom Domain Go-Live Checklist** (setting `NEXT_PUBLIC_SITE_URL`, submitting `/sitemap.xml` in Google Search Console, validating LinkedIn/X social previews and `/llms.txt`).

#### [NEW] `documents/adr/0006-domain-agnostic-technical-seo-and-ai-discovery.md`
Records the architectural decisions, alternatives considered (static `llms.txt` vs. dictionary-driven route, immediate `*.vercel.app` indexing vs. `NEXT_PUBLIC_SITE_URL` gate, static vs. dynamic localized `next/og` images), and trade-offs.

#### [MODIFY] `documents/adr/README.md`, `documents/README.md`, & `README.md`
- Register `ADR-0006` and `seo-and-ai-discovery.md` in `documents/adr/README.md` and `documents/README.md`.
- Mark Step 2 as completed (`[x]`) in `README.md` once implementation is done.

---

## Verification Plan

### During Implementation (Feature Phase)
- `pnpm run lint` — verify ESLint, Prettier, and import sorting pass with zero warnings/errors.
- `npx tsc --noEmit` — verify strict TypeScript parity across both dictionaries, `Metadata`, `MetadataRoute`, and JSON-LD types.
- Run existing test suite (`pnpm run test:run`) to ensure no regressions in existing `layout.test.tsx`, `page.test.tsx`, and `proxy.test.ts` (updating existing assertions only if required by intentional changes such as `proxy.ts` matcher or `layout.tsx` metadata).
- Per `AGENTS.md`, `next build` will **not** be run during active chat; run `pnpm build` separately to confirm `○ (Static)` prerendering on `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/[lang]/opengraph-image`, and `/llms.txt`.

### Proposed Automated Test Scenarios (Testing Phase — After Feature Confirmation)
Per `AGENTS.md`, new co-located test files will be implemented once you confirm the feature is complete and request the testing phase (maintaining `>= 80%` global & per-file Vitest coverage):

- `src/utils/site-url.test.ts` — `NEXT_PUBLIC_SITE_URL` priority, `VERCEL_PROJECT_PRODUCTION_URL` fallback, `localhost` fallback, and `isSiteIndexable()` true/false branches.
- `src/app/sitemap.test.ts` — emits localized `/en-us` and `/pt-br` entries with `alternates.languages` (`en-US`, `pt-BR`, `x-default`).
- `src/app/robots.test.ts` — disallows `/` when `NEXT_PUBLIC_SITE_URL` is unset; allows `/` + AI search bots + `sitemap` URL when set.
- `src/app/manifest.test.ts` — verifies theme colors, icons, and start URL.
- `src/utils/build-llms-txt.test.ts` & `src/app/llms.txt/route.test.ts` — verifies Markdown sections (profile, canonical URLs, projects, stack, method, contact) and `text/markdown` response headers.
- `src/utils/build-structured-data.test.ts` & `src/components/seo/structured-data.test.tsx` — verifies `Person`, `WebSite`, and `ItemList` graph entries, optional `sameAs` filtering, and `<` escaping (`\u003c`).
- `src/components/seo/og-image-card.test.tsx`, `src/app/[lang]/opengraph-image.test.tsx`, `src/app/[lang]/twitter-image.test.tsx` — verifies localized rendering and PNG `ImageResponse` output.
- `e2e/seo.e2e.test.ts` — Playwright assertions verifying `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/llms.txt`, `<script type="application/ld+json">`, `og:image`, `twitter:card`, and `<link rel="alternate" type="text/markdown">` return `200` without locale redirect loops.

### Manual Verification
1. Start `pnpm dev` and inspect:
   - `http://localhost:3000/robots.txt` (shows `Disallow: /` when `NEXT_PUBLIC_SITE_URL` is unset; shows `Allow: /` + AI bots + `Sitemap:` when set).
   - `http://localhost:3000/sitemap.xml` (valid XML with `en-us` and `pt-br` `xhtml:link` alternates).
   - `http://localhost:3000/llms.txt` (clean Markdown profile with all projects, stack, method, and links).
   - `http://localhost:3000/manifest.webmanifest` (valid Web App Manifest JSON).
   - `http://localhost:3000/en-us/opengraph-image` and `http://localhost:3000/pt-br/opengraph-image` (visual check of the 1200×630 obsidian-and-lime cards).
2. Inspect `<head>` and `<script type="application/ld+json">` on `/en-us` and `/pt-br` (and optionally paste the JSON-LD into Schema.org Validator).
