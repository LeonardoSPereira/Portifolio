# Internationalization (i18n) Implementation Plan

- **Created at:** `2026-12-07T14:22:00-03:00`
- **Status:** `Implemented`

## Goal Description

Add native internationalization (i18n) to the Next.js 16.5 portfolio supporting two locales: **`en-us`** (default/fallback) and **`pt-br`**.

On initial visit, the application detects the user's preferred language from a persisted cookie first, then the browser's `Accept-Language` header, falling back to `en-us`. The active locale is reflected in the URL (`/en-us/...`, `/pt-br/...`) and persisted in a `NEXT_LOCALE` cookie so subsequent visits open directly in the user's chosen language.

Because `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`, using Next.js 16's `src/proxy.ts` for request-edge detection/cookie persistence paired with `generateStaticParams()` under `src/app/[lang]/` keeps every page and layout statically prerenderable without blocking-prerender errors from runtime `cookies()` or `headers()` reads.

---

## User Review Required

> [!IMPORTANT]
> **Approved architectural choices reflected in this plan:**
> - **URL strategy:** Sub-path locale prefixes (`/en-us`, `/pt-br`) with canonical BCP 47 `<html lang>` values (`en-US`, `pt-BR`).
> - **Implementation:** Native Next.js 16 App Router i18n with strictly typed JSON dictionaries and `src/proxy.ts` (zero extra runtime dependencies).
> - **Cookie persistence:** `NEXT_LOCALE` cookie (`Max-Age=31536000`, `Path=/`, `SameSite=Lax`) set/updated automatically by `src/proxy.ts` on both initial redirects and explicit locale navigations.

---

## Request & Cookie Flow

```mermaid
flowchart TD
    A["Incoming Request"] --> B{"Path starts with /en-us or /pt-br?"}
    B -- Yes --> C["NextResponse.next()"]
    C --> D{"NEXT_LOCALE cookie matches URL locale?"}
    D -- Yes --> E["Serve prerendered /app/[lang] route"]
    D -- No --> F["Set NEXT_LOCALE cookie to URL locale"]
    F --> E
    B -- No --> G{"Valid NEXT_LOCALE cookie?"}
    G -- Yes --> H["Use cookie locale"]
    G -- No --> I{"Accept-Language matches pt* or en*?"}
    I -- Yes --> J["Map pt* -> pt-br, en* -> en-us"]
    I -- No --> K["Fallback to en-us"]
    H --> L["307 Redirect to /{locale}{pathname}{search} + set NEXT_LOCALE cookie"]
    J --> L
    K --> L
```

---

## Proposed Changes

### Plan Record (Repository Workflow)

#### [NEW] `documents/plans/i18n-implementation-plan.md`
Save this approved plan into `documents/plans/` before starting implementation, per `AGENTS.md`.

---

### i18n Configuration, Detection & Dictionaries

#### [NEW] `src/i18n/config.ts`
Defines the supported locales, default fallback, cookie metadata, BCP 47 `<html lang>` mapping, and type guard:
- `LOCALES = ['en-us', 'pt-br'] as const`
- `DEFAULT_LOCALE: Locale = 'en-us'`
- `LOCALE_COOKIE_NAME = 'NEXT_LOCALE'`
- `LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365` (1 year)
- `LOCALE_HTML_LANG: Record<Locale, string>` (`'en-us': 'en-US'`, `'pt-br': 'pt-BR'`)
- `isValidLocale(value: string): value is Locale`

#### [NEW] `src/i18n/detect-locale.ts`
Pure, dependency-free locale resolution utilities:
- `parseAcceptLanguage(header: string | null): Locale | null`: Parses `Accept-Language` entries (e.g., `pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7`), sorts by quality factor `q` descending, and matches exact locale (`pt-br`, `en-us`) or primary language subtag (`pt` → `pt-br`, `en` → `en-us`).
- `resolveLocale(params: { cookieLocale?: string; acceptLanguage?: string | null }): Locale`:
  1. Returns `cookieLocale` if `isValidLocale(cookieLocale)`.
  2. Otherwise returns `parseAcceptLanguage(acceptLanguage)` if matched.
  3. Otherwise returns `DEFAULT_LOCALE` (`'en-us'`).

#### [NEW] `src/i18n/dictionaries/en-us.json`
Base English (`en-us`) dictionary defining the canonical schema (starter `metadata` and `languageSwitcher` keys, ready to be extended as portfolio sections are built):

```json
{
  "metadata": {
    "title": "Leonardo Pereira — Portfolio",
    "description": "Software engineer crafting complex ideas into intuitive interfaces."
  },
  "home": {
    "eyebrow": "00 // I18N VERIFICATION",
    "headline": "Complex ideas. Intuitive interfaces.",
    "description": "Internationalization is active in English (en-US)."
  },
  "languageSwitcher": {
    "label": "Change language",
    "en-us": "EN",
    "pt-br": "PT",
    "en-us-name": "English (United States)",
    "pt-br-name": "Português (Brasil)"
  }
}
```

#### [NEW] `src/i18n/dictionaries/pt-br.json`
Brazilian Portuguese (`pt-br`) dictionary matching the exact structure of `en-us.json`:

```json
{
  "metadata": {
    "title": "Leonardo Pereira — Portfólio",
    "description": "Engenheiro de software transformando ideias complexas em interfaces intuitivas."
  },
  "home": {
    "eyebrow": "00 // VERIFICAÇÃO DE I18N",
    "headline": "Ideias complexas. Interfaces intuitivas.",
    "description": "Internacionalização ativa em Português (pt-BR)."
  },
  "languageSwitcher": {
    "label": "Alterar idioma",
    "en-us": "EN",
    "pt-br": "PT",
    "en-us-name": "English (United States)",
    "pt-br-name": "Português (Brasil)"
  }
}
```

#### [NEW] `src/i18n/get-dictionary.ts`
Server-only dictionary loader with compile-time schema verification (`Dictionary` inferred from `en-us.json`, enforced on all locale loaders):
- `getDictionary(locale: Locale): Promise<Dictionary>` — dynamically imports the matching JSON dictionary on the server.
- `getCurrentDictionary(): Promise<Dictionary>` — reads `lang()` from `next/root-params`, validates with `isValidLocale`, calls `notFound()` if invalid, and returns `getDictionary(locale)`.

---

### Next.js 16 Proxy (Detection, Redirect & Cookie Persistence)

#### [NEW] `src/proxy.ts`
Next.js 16 `proxy` entrypoint (replaces legacy `middleware.ts`):
- Checks whether `request.nextUrl.pathname` already starts with a supported locale (`/en-us` or `/pt-br`, case-insensitive normalized to lowercase if needed).
  - If present: continues with `NextResponse.next()` and sets/updates the `NEXT_LOCALE` cookie when missing or out of sync with the URL locale.
  - If absent: resolves the locale via `resolveLocale({ cookieLocale, acceptLanguage })`, redirects (`NextResponse.redirect`) to `/${locale}${pathname}` preserving query parameters, and sets the `NEXT_LOCALE` cookie on the redirect response.
- Cookie options: `{ path: '/', maxAge: LOCALE_COOKIE_MAX_AGE, sameSite: 'lax' }`.
- `config.matcher` excludes `_next/static`, `_next/image`, `api`, `favicon.ico`, `robots.txt`, `sitemap.xml`, and common static asset extensions.

---

### Localized App Router Structure

#### [NEW] `src/app/[lang]/layout.tsx`
Replaces `src/app/layout.tsx`:
- Imports `'../globals.css'`.
- Preserves the `Space_Grotesk`, `DM_Sans`, and `Space_Mono` `next/font/google` configuration.
- Exports `generateStaticParams()` returning `LOCALES.map((lang) => ({ lang }))` (required by Next.js 16 `cacheComponents: true`).
- Exports `generateMetadata({ params }: LayoutProps<'/[lang]'>)` with full SEO metadata:
  - Localized `title` and `description`
  - `alternates.canonical` set to `/${lang}`
  - `alternates.languages` set to `'en-US': '/en-us'`, `'pt-BR': '/pt-br'`, and `'x-default': '/en-us'`
  - `openGraph.locale` (`en_US` / `pt_BR`) and `openGraph.alternateLocale`
- Validates `lang` with `isValidLocale(lang)` (calling `notFound()` if unsupported) and sets `<html lang={LOCALE_HTML_LANG[lang]}>`.

#### [NEW] `src/app/[lang]/page.tsx`
Replaces `src/app/page.tsx`:
- Remains a Server Component (`PageProps<'/[lang]'>`), validates `lang`, and loads the dictionary via `getDictionary(lang)`.
- Renders a minimal, accessible `<main>` preview containing:
  - A localized eyebrow, `<h1>` headline, and short status description (`dict.home.*`) styled with the project's typography and semantic color tokens.
  - The `<LanguageSwitcher />` toggle so you can immediately verify language switching, URL updates, `<html lang>`, metadata, and `NEXT_LOCALE` cookie persistence.

#### [DELETE] `src/app/layout.tsx`
Removed because the root layout now lives at `src/app/[lang]/layout.tsx`.

#### [DELETE] `src/app/page.tsx`
Removed because `/` is redirected by `src/proxy.ts` to `/en-us` or `/pt-br`.

---

### Reusable Language Switcher Component

#### [NEW] `src/components/language-switcher.tsx`
A lightweight, accessible Client Component (`'use client'`) using named export `LanguageSwitcher`:
- Accepts `currentLocale: Locale` and localized labels as props (no client-side dictionary bundle needed).
- Reads `usePathname()` and builds the target href for each locale by replacing the leading `/${currentLocale}` segment while preserving nested paths.
- Wraps links in `<nav aria-label={labels.label}>` for screen readers.
- Renders each locale as a Next.js `<Link>` with `hrefLang={LOCALE_HTML_LANG[locale]}`, `lang={LOCALE_HTML_LANG[locale]}`, `aria-label` (full language name), `aria-current={isActive ? 'page' : undefined}`, and `focus-visible` outline styling using the project's style guide tokens (`bg-surface`, `border-accent-faint`, `bg-accent`, `text-on-accent`, `type-mono-eyebrow`, `rounded-full`).
- Clicking a locale link navigates to the new localized route, and `src/proxy.ts` automatically updates the `NEXT_LOCALE` cookie.

---

## Verification Plan

### Static & Lint Checks (During Implementation)
- Run `npx --no-install next typegen` (if needed to generate `next/root-params` and `LayoutProps<'/[lang]'>` types)
- Run `npx --no-install tsc --noEmit`
- Run `npx --no-install eslint`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat; the developer can run `pnpm build` separately if desired.

### Manual Verification
1. Start the dev server (`pnpm dev`).
2. **Default / `Accept-Language` startup detection:**
   - Clear cookies and visit `http://localhost:3000/` with browser language set to `pt-BR` → verify redirect to `/pt-br`, `<html lang="pt-BR">`, Portuguese document title, and `NEXT_LOCALE=pt-br` cookie set.
   - Clear cookies and visit `http://localhost:3000/` with browser language set to an unsupported language (e.g. `fr-FR`) → verify fallback redirect to `/en-us`, `<html lang="en-US">`, English document title, and `NEXT_LOCALE=en-us` cookie set.
3. **Cookie persistence across visits:**
   - Visit `/pt-br` directly (or via `LanguageSwitcher`), confirm `NEXT_LOCALE` updates to `pt-br`, then navigate back to `/` → verify immediate redirect to `/pt-br` regardless of `Accept-Language`.
4. **Invalid locale handling:**
   - Visit `/fr-fr` → verify `notFound()` 404 response.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, automated tests will **not** be written until you confirm the feature is complete and explicitly request the testing phase.

- **Unit tests (`src/i18n/detect-locale.test.ts`):**
  - `parseAcceptLanguage`: exact match (`pt-BR`, `en-US`), primary subtag match (`pt`, `en-GB`), quality-weight ordering (`en;q=0.7, pt-BR;q=0.9` → `pt-br`), unsupported languages (`es-ES, fr;q=0.8` → `null`), empty/null header (`null`).
  - `resolveLocale`: cookie overrides `Accept-Language`; invalid cookie falls back to `Accept-Language`; missing/unsupported both fall back to `en-us`.
- **Proxy unit tests (`src/proxy.test.ts`):**
  - Redirects `/` to `/pt-br` when `Accept-Language: pt-BR` and no cookie; sets `NEXT_LOCALE=pt-br`.
  - Redirects `/` to `/en-us` when `NEXT_LOCALE=en-us` even if `Accept-Language: pt-BR`.
  - Preserves sub-paths and query strings on redirect (`/projects?tag=web` → `/en-us/projects?tag=web`).
  - Passes through `/pt-br/projects` and updates `NEXT_LOCALE` cookie when it differs.
- **E2E tests (`i18n.e2e.test.ts`):**
  - First visit startup detection, cookie persistence on reload to `/`, and switching languages via `LanguageSwitcher`.
