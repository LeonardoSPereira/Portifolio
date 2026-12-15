# Analytics & Telemetry Guide

## Purpose

This guide documents how real-user traffic analytics and Core Web Vitals telemetry are configured in this repository using **Vercel Web Analytics** and **Vercel Speed Insights**, including privacy hygiene, proxy routing exclusions, and Vercel Dashboard setup.

---

## Architecture Overview

| Service | Package | What It Measures | First-Party Endpoint |
| --- | --- | --- | --- |
| **Vercel Web Analytics** | `@vercel/analytics/next` | Pageviews, referrers, countries, devices, OS, browsers, and localized routes (`/en-us`, `/pt-br`) | `/_vercel/insights/*` |
| **Vercel Speed Insights** | `@vercel/speed-insights/next` | Real-user Core Web Vitals (`LCP`, `INP`, `CLS`, `FCP`, `TTFB`) per route | `/_vercel/speed-insights/*` |

Both components are wrapped in a dedicated `'use client'` component (`src/components/analytics/vercel-telemetry.tsx`) and mounted inside `<body>` in `src/app/[lang]/layout.tsx`. Wrapping them keeps `RootLayout` a Server Component while allowing function props (`beforeSend`) to run on the client.

---

## Privacy Posture & `beforeSend` Hygiene (`src/utils/telemetry.ts`)

- **Cookieless by default:** Neither `@vercel/analytics` nor `@vercel/speed-insights` sets browser cookies or tracks users across sites. This preserves the repository's banner-free compliance posture under Brazil's **LGPD**, **EU ePrivacy / GDPR**, and **North America** privacy laws.
- **Query-parameter redaction (`sanitizeTelemetryUrl`):** Every outgoing event URL passes through `filterTelemetryEvent()`, which strips sensitive query parameters (`token`, `email`, `key`, `secret`, `password`, `auth`, `code`) case-insensitively while keeping harmless attribution parameters (such as `utm_*` or `ref`).
- **Local opt-out (`va-disable`):** Setting `localStorage.setItem('va-disable', '1')` in the browser causes `filterTelemetryEvent()` to return `null`, dropping both Web Analytics and Speed Insights events locally (useful for excluding your own visits).

---

## Proxy Exclusion (`src/proxy.ts`)

`src/proxy.ts` negotiates locale prefixes for incoming page requests. Its `config.matcher` explicitly excludes `_vercel` so first-party telemetry scripts and beacons (`/_vercel/insights/script.js`, `/_vercel/speed-insights/script.js`) are never redirected to `/en-us/_vercel/...`.

---

## Environment, Sampling & Plan Boundaries

- **`mode="auto"` (default):** Live beacons only transmit in production deployments on Vercel; local development and Playwright E2E runs never send production telemetry.
- **`debug={false}`:** Keeps browser and Playwright consoles clean during development and automated testing.
- **`sampleRate={1}`:** Captures 100% of Speed Insights Core Web Vitals samples, which fits comfortably within Vercel Hobby traffic limits for a personal portfolio.
- **Hobby plan note:** Custom conversion events (`track()`) require Vercel Pro. On Hobby, Web Analytics focuses on privacy-friendly pageview and traffic metrics, while A/B testing is intentionally deferred (see [ADR-0007](../adr/0007-defer-ab-testing-for-current-portfolio-stage.md)).

---

