# Vercel Web Analytics & Speed Insights Implementation Plan

- **Created at:** `2026-12-15T11:12:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement **Step 3 (Analytics & Speed Insights)** of the portfolio roadmap using **Vercel Web Analytics (`@vercel/analytics`)** and **Vercel Speed Insights (`@vercel/speed-insights`)**. Both services are cookieless by default (preserving the site's banner-free LGPD/GDPR/CCPA posture), run on Vercel's first-party `/_vercel/*` paths (keeping Step 6 CSP minimal), and add real-user traffic and Core Web Vitals (LCP, INP, CLS, TTFB) observability without adding a second vendor.

---

## User Review Required

> [!IMPORTANT]
> **Approved architectural decisions reflected in this plan:**
> - **Integration pattern:** Wrap `<Analytics />` and `<SpeedInsights />` in a dedicated `'use client'` component (`src/components/analytics/vercel-telemetry.tsx`) mounted in `src/app/[lang]/layout.tsx`, keeping `RootLayout` a Server Component and enabling a `beforeSend` sanitization hook.
> - **Privacy hygiene (`src/utils/telemetry.ts`):** Pure `beforeSend` helper strips sensitive query parameters (`token`, `email`, `key`, `secret`, `password`, `auth`, `code`) from telemetry URLs and honors a local `va-disable` opt-out flag in `localStorage`.
> - **Sampling & logging:** Default `mode="auto"`, `sampleRate={1}` (100% Core Web Vitals capture on production), and `debug={false}` so local dev and Playwright consoles stay clean.
> - **Proxy exclusion:** Exclude `_vercel` in `src/proxy.ts` `config.matcher` so `/_vercel/insights/*` and `/_vercel/speed-insights/*` are never redirected to `/en-us/_vercel/...`.
> - **Automated test timing (`AGENTS.md`):** Test scenarios are proposed in the Verification Plan below, but new test files will only be written after you confirm the feature is complete and request the testing phase.
> - **Vercel Dashboard prerequisite (manual step):** Enable **Web Analytics** and **Speed Insights** in your Vercel Project Dashboard before or right after deploying to `main`.

---

## Architecture Overview

```mermaid
flowchart TD
    LAYOUT["src/app/[lang]/layout.tsx\n(Server Component)"] --> TELEMETRY["src/components/analytics/vercel-telemetry.tsx\n('use client' wrapper)"]
    TELEMETRY --> VA["@vercel/analytics/next\n<Analytics beforeSend debug={false} />"]
    TELEMETRY --> SI["@vercel/speed-insights/next\n<SpeedInsights beforeSend sampleRate={1} debug={false} />"]
    TELEMETRY --> HELPER["src/utils/telemetry.ts\nfilterTelemetryEvent() + sanitizeTelemetryUrl() + isTelemetryOptedOut()"]

    VA -. "First-party beacon" .-> VERCEL_PATH["/_vercel/insights/*"]
    SI -. "First-party beacon" .-> VERCEL_SI_PATH["/_vercel/speed-insights/*"]
    PROXY["src/proxy.ts\nExclude _vercel in config.matcher"] -. "Bypass locale redirect" .-> VERCEL_PATH
    PROXY -. "Bypass locale redirect" .-> VERCEL_SI_PATH
```

---

## Proposed Changes

### 1. Plan Record

#### [NEW] `documents/plans/vercel-analytics-and-speed-insights-plan.md`
Save this approved plan into `documents/plans/` before implementation begins, per `AGENTS.md`.

---

### 2. Dependencies

#### [MODIFY] `package.json` & `pnpm-lock.yaml`
Install Vercel's official Next.js telemetry packages:

```bash
pnpm add @vercel/analytics @vercel/speed-insights
```

---

### 3. Proxy Exclusion for `/_vercel/*`

#### [MODIFY] `src/proxy.ts`
Add `_vercel` to `config.matcher` exclusion regex so Vercel's first-party analytics and speed-insights scripts/beacons (`/_vercel/insights/*`, `/_vercel/speed-insights/*`) bypass locale negotiation:

```ts
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|_vercel|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2)$).*)',
  ],
}
```

---

### 4. Telemetry Sanitizer & Client Wrapper

#### [NEW] `src/utils/telemetry.ts`
Pure, JSDoc-documented helpers for `beforeSend` privacy hygiene:

- `TELEMETRY_OPT_OUT_KEY = 'va-disable'`
- `SENSITIVE_QUERY_PARAMS = new Set(['token', 'email', 'key', 'secret', 'password', 'auth', 'code'])`
- `sanitizeTelemetryUrl(rawUrl: string): string` — parses `rawUrl` with `new URL(...)`, removes any query parameter whose lowercase key is in `SENSITIVE_QUERY_PARAMS` (preserving harmless params like `utm_*` and path/hash), and returns the raw string unchanged if unparseable.
- `isTelemetryOptedOut(): boolean` — safely checks `window.localStorage.getItem(TELEMETRY_OPT_OUT_KEY)` inside a `try/catch` (returns `false` in SSR or when storage is blocked).
- `filterTelemetryEvent<T extends { url: string }>(event: T): T | null` — returns `null` when opted out; otherwise returns `{ ...event, url: sanitizeTelemetryUrl(event.url) }`.

#### [NEW] `src/components/analytics/vercel-telemetry.tsx`
Thin `'use client'` wrapper following `AGENTS.md` conventions (named export, no inline event/callback functions in JSX props):

```tsx
'use client'

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'
import {
  type BeforeSendEvent as SpeedInsightsBeforeSendEvent,
  SpeedInsights,
} from '@vercel/speed-insights/next'

import { filterTelemetryEvent } from '@/utils/telemetry'

export function VercelTelemetry() {
  function handleAnalyticsBeforeSend(event: BeforeSendEvent) {
    return filterTelemetryEvent(event)
  }

  function handleSpeedInsightsBeforeSend(event: SpeedInsightsBeforeSendEvent) {
    return filterTelemetryEvent(event)
  }

  return (
    <>
      <Analytics beforeSend={handleAnalyticsBeforeSend} debug={false} />
      <SpeedInsights
        beforeSend={handleSpeedInsightsBeforeSend}
        sampleRate={1}
        debug={false}
      />
    </>
  )
}
```

#### [MODIFY] `src/app/[lang]/layout.tsx`
Import `VercelTelemetry` from `@/components/analytics/vercel-telemetry` and render `<VercelTelemetry />` inside `<body>` after `{children}`.

---

### 5. Continuous Documentation & ADR

#### [NEW] `documents/guides/analytics-and-telemetry.md`
Living guide documenting:
- What `@vercel/analytics` (pageviews, referrers, devices, locales) and `@vercel/speed-insights` (LCP, INP, CLS, FCP, TTFB) measure.
- Cookieless privacy posture (why no cookie consent banner is required under LGPD, EU ePrivacy/GDPR, and North America laws) + `va-disable` local opt-out and `beforeSend` query-param redaction.
- Why `_vercel` must remain excluded in `src/proxy.ts`.
- Vercel Hobby tier boundaries (custom events require Pro) and how to enable both toggles in the Vercel Dashboard.
- How Step 6 (CSP) will allowlist `/_vercel/*` under `'self'`.

#### [NEW] `documents/adr/0008-vercel-native-cookieless-analytics-and-speed-insights.md`
Records the decision to adopt Vercel Web Analytics + Speed Insights, alternatives considered (PostHog, Umami, GA4), and trade-offs/mitigations.

#### [MODIFY] `documents/adr/README.md`, `documents/README.md`, & `README.md`
- Register `ADR-0008` and `analytics-and-telemetry.md` in `documents/adr/README.md` and `documents/README.md`.
- Mark Step 3 as completed (`[x]`) in `README.md` once implementation is done.

---

## Verification Plan

### During Implementation (Feature Phase)
- `pnpm run lint` — verify ESLint, Prettier, and import sorting pass with zero warnings/errors.
- `npx tsc --noEmit` — verify strict TypeScript compatibility with `@vercel/analytics/next` and `@vercel/speed-insights/next` types.
- `pnpm run test:run` — ensure all existing Vitest suites (`layout.test.tsx`, `proxy.test.ts`, etc.) continue to pass (mocking `@/components/analytics/vercel-telemetry` in `layout.test.tsx` only if needed).
- Per `AGENTS.md`, `next build` will **not** be run during active chat; run `pnpm build` separately to confirm clean production bundling.

### Proposed Automated Test Scenarios (Testing Phase — After Feature Confirmation)
Per `AGENTS.md`, new co-located test files will be implemented once you confirm the feature is complete and request the testing phase (maintaining `>= 80%` global & per-file Vitest coverage):

- `src/utils/telemetry.dom.test.ts` — covers `sanitizeTelemetryUrl` (strips sensitive params case-insensitively, preserves `utm_*`, handles invalid URLs), `isTelemetryOptedOut` (absent, set, and `localStorage` error fallback), and `filterTelemetryEvent` (redacts URL vs. returns `null` when opted out).
- `src/components/analytics/vercel-telemetry.test.tsx` — mocks `@vercel/analytics/next` and `@vercel/speed-insights/next`, verifies both components render with `debug={false}`, `sampleRate={1}`, and wired `beforeSend` handlers delegating to `filterTelemetryEvent`.
- `src/proxy.test.ts` — extends matcher assertion to verify `_vercel` is excluded.
- `src/app/[lang]/layout.test.tsx` — verifies `<VercelTelemetry />` is rendered inside `<body>`.

### Manual Verification
1. Enable **Web Analytics** and **Speed Insights** in your **Vercel Project Dashboard** (Analytics tab + Speed Insights tab).
2. Run `pnpm dev`, open `http://localhost:3000/en-us`, and confirm zero console errors/noise (`debug={false}`).
3. After deploying to `main` on Vercel, open DevTools → Network on your live site and confirm requests to `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` return `200` (not `307` redirected to `/en-us/_vercel/...`), then verify live pageviews and Core Web Vitals appear in the Vercel Dashboard.
