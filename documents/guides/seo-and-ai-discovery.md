# Technical SEO & AI Agent Discovery Guide

## Purpose

This guide explains the framework-agnostic Technical SEO and AI Agent Discovery foundations implemented in this repository, why dynamic pure helpers in `src/utils/` are preferred over static hand-written files, how each Next.js 16 route and metadata convention fits together, and the checklist for going live with a custom domain.

---

## 1. Agnostic SEO Concepts & File Responsibilities

Modern web discoverability serves three distinct consumers: **traditional search crawlers** (Google, Bing), **social/messaging unfurlers** (LinkedIn, WhatsApp, Discord, Slack, X/Twitter), and **AI assistants / AI search engines** (ChatGPT Search, Perplexity, Claude). Each standard artifact has a clear, non-overlapping responsibility:

| Artifact | Standard / Consumer | Responsibility |
| --- | --- | --- |
| **`/robots.txt`** | Robots Exclusion Standard (search & AI crawlers) | Tells compliant crawlers which paths they may crawl (`Allow` / `Disallow`), advertises the sitemap URL, and controls per-bot access rules (such as AI search bots). *Note: `robots.txt` controls crawling, not strictly de-indexing if external links exist — pair it with `<meta name="robots">` when hiding a staging/preview origin.* |
| **`/sitemap.xml`** | Sitemaps XML Protocol (Google, Bing, search indexes) | Declares canonical URLs to index, last modification date, crawl priority, and localized `xhtml:link` alternates (`en-US`, `pt-BR`, `x-default`) so search engines discover every language variant reliably. |
| **HTML `<head>` Metadata (`canonical`, `hreflang`, `<meta>`)** | Search engines & browsers | Defines page title, description, keywords, `robots` indexability directive, canonical URL (preventing duplicate-content splits), and `hreflang` language equivalents. |
| **JSON-LD (`<script type="application/ld+json">`)** | Schema.org (Google Rich Results, Knowledge Graph, LLMs) | Supplies machine-readable entities (`WebSite`, `Person`, `ItemList` of `CreativeWork` projects) rather than forcing parsers to infer roles, skills, or authorship from visual HTML. |
| **`/manifest.webmanifest`** | W3C Web App Manifest (browsers & mobile OS) | Defines app identity (`name`, `short_name`, icons) and theme colors (`#090a09`) for installability, mobile browser chrome, and bookmarking. |
| **`/llms.txt`** | `llmstxt.org` (AI agents, RAG fetchers, LLM browsers) | Serves clean, token-efficient Markdown summarizing the portfolio's bio, projects, stack, engineering method, and contact links — advertised via `<link rel="alternate" type="text/markdown" href="/llms.txt">`. |

### Open Graph (`og:*`) vs. Twitter/X Cards (`twitter:*`)

Although both control how links look when pasted into chats and social feeds, they follow different specs and fallback rules:

| Aspect | Open Graph (`og:*`) | Twitter / X Cards (`twitter:*`) |
| --- | --- | --- |
| **Origin & Spec** | Created by Meta (`ogp.me`); universal standard across LinkedIn, WhatsApp, Discord, Slack, Telegram, iMessage, and Facebook. | Created by Twitter/X (`developer.x.com`); primarily consumed by X/Twitter and a few preview scrapers. |
| **Key Tags** | `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale`, `og:locale:alternate`, `og:site_name` | `twitter:card` (`summary` vs. `summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image` |
| **Fallback Behavior** | Platforms only read `og:*` tags (and `<title>` / `<meta name="description">` as a last resort). | X/Twitter reads `twitter:card` first and falls back to `og:title`, `og:description`, and `og:image` when specific `twitter:*` tags are omitted — **unless** `twitter:card` itself is missing, in which case X may render a tiny or broken card. |
| **Image Convention in Next.js** | `opengraph-image.tsx` emits `og:image`, `og:image:width`, `og:image:height`, `og:image:type`, and `og:image:alt`. | `twitter-image.tsx` emits `twitter:image`, `twitter:image:width`, `twitter:image:height`, `twitter:image:type`, and `twitter:image:alt`. |

Emitting **both** localized `opengraph-image.tsx` + `twitter-image.tsx` and explicit `twitter: { card: 'summary_large_image', ... }` guarantees rich `1200×630` link previews on every platform.

---

## 2. Why Pure Helpers in `src/utils/` Instead of Hardcoded Static Files

Rather than writing static `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, or inline JSON-LD strings directly inside route components, this repository isolates SEO generation logic into pure functions under `src/utils/`:

- **`src/utils/site-url.ts`** (`resolveSiteUrl`, `resolveSiteOrigin`, `isSiteIndexable`)
- **`src/utils/build-llms-txt.ts`** (`buildLlmsTxt`)
- **`src/utils/build-structured-data.ts`** (`buildStructuredData`)

### Benefits of This Pattern

1. **Single Source of Truth (Zero Drift):** Copy, project lists, stack items, and social links already live in `src/i18n/dictionaries/*.json` and `src/env.ts`. Generating `/llms.txt` and JSON-LD from those same typed sources guarantees that updating a project title, stack tool, or GitHub URL automatically updates HTML, JSON-LD, and `/llms.txt` together.
2. **Environment- & Domain-Agnostic Behavior:** Static files cannot adapt between `localhost:3000`, `*.vercel.app`, and a custom production domain. Pure helpers read `resolveSiteUrl()` and `isSiteIndexable()` at build/request time so the exact same codebase stays unindexed on preview/staging origins and becomes fully indexable the moment `NEXT_PUBLIC_SITE_URL` is configured.
3. **Framework Isolation & Fast Unit Testing:** Keeping formatting and schema logic in pure TypeScript functions (accepting `dict`, `origin`, and `contactLinks` as arguments) lets Vitest test every branch in milliseconds inside the `node` test project without booting Next.js HTTP handlers or mocking React trees.

---

## 3. Repository Implementation Map

### Site URL & Pre-Domain Indexing Gate (`src/utils/site-url.ts`)
- `resolveSiteUrl()` checks: `env.NEXT_PUBLIC_SITE_URL` → `https://${VERCEL_PROJECT_PRODUCTION_URL}` → `http://localhost:3000`.
- `isSiteIndexable()` returns `Boolean(env.NEXT_PUBLIC_SITE_URL)`.
- Both `src/app/robots.ts` and `generateMetadata()` in `src/app/[lang]/layout.tsx` read `isSiteIndexable()` so search engines and AI bots do not index temporary `*.vercel.app` URLs before the custom domain is attached.

### Proxy Bypass (`src/proxy.ts`)
- `config.matcher` excludes `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, and `llms.txt` so `src/proxy.ts` never redirects crawlers or AI agents from root metadata endpoints to `/en-us/...`.

### Root & Localized Metadata Routes
- **`src/app/sitemap.ts`:** Uses `'use cache'` and `cacheLife('max')` (per Next.js 16 `cacheComponents` rules) to prerender localized `/en-us` and `/pt-br` entries with `en-US`, `pt-BR`, and `x-default` alternates.
- **`src/app/robots.ts`:** Outputs `Disallow: /` when `!isSiteIndexable()`; outputs `Allow: /`, explicit AI search/assistant user-agents (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`), `sitemap`, and `host` once `NEXT_PUBLIC_SITE_URL` is set.
- **`src/app/manifest.ts`:** Exposes the portfolio Web App Manifest with obsidian canvas colors (`#090a09`) and `/icon.svg`.
- **`src/app/llms.txt/route.ts`:** Serves `text/markdown; charset=utf-8` built via `buildLlmsTxt()` without reading request headers/cookies so Next.js 16 prerenders it cleanly.
- **`src/app/[lang]/opengraph-image.tsx` & `src/app/[lang]/twitter-image.tsx`:** Dynamically render localized `1200×630` PNG social cards via `next/og`'s `ImageResponse` and `OgImageCard` (`src/components/seo/og-image-card.tsx`).
- **`src/components/seo/structured-data.tsx` & `src/app/[lang]/page.tsx`:** Inject localized JSON-LD (`WebSite`, `Person`, `ItemList`) with `<` escaped as `\u003c`.

---

## 4. Custom Domain Go-Live Checklist

When your custom domain is ready:

1. **Attach the domain in Vercel** and set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel Production environment variables.
2. **Deploy `main`** and verify live endpoints:
   - `https://yourdomain.com/robots.txt` shows `Allow: /`, AI bot rules, and `Sitemap: https://yourdomain.com/sitemap.xml`.
   - `https://yourdomain.com/sitemap.xml` resolves all URLs to `https://yourdomain.com/...`.
   - `https://yourdomain.com/llms.txt` renders clean Markdown with `https://yourdomain.com` canonical links.
   - `https://yourdomain.com/en-us/opengraph-image` and `/pt-br/opengraph-image` display `yourdomain.com` in the footer telemetry bar.
3. **Verify `<head>` on `/en-us` and `/pt-br`:** Confirm `<meta name="robots" content="index, follow">`, canonical link, `hreflang` alternates, `og:image`, `twitter:card`, and `<link rel="alternate" type="text/markdown" href="/llms.txt">`.
4. **Register in Search Consoles & Validators:**
   - Verify domain ownership in **Google Search Console** and submit `https://yourdomain.com/sitemap.xml`.
   - Test link unfurling in LinkedIn Post Inspector and X/Twitter Card Validator.
   - Validate JSON-LD in Schema.org Validator.
