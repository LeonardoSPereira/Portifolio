# ADR-0008: Use Vercel-Native Cookieless Web Analytics and Speed Insights

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

Step 3 of the roadmap requires privacy-friendly traffic analytics and real-user Core Web Vitals monitoring. Because the site is hosted on Vercel Hobby (`ADR-0004`), has no cookie consent banner, and intentionally deferred A/B testing (`ADR-0007`), we needed a lightweight telemetry solution that avoids third-party vendor sprawl, keeps client JavaScript minimal, and stays compatible with a strict Content-Security-Policy (Step 6).

## Decision

Adopt **Vercel Web Analytics (`@vercel/analytics/next`)** and **Vercel Speed Insights (`@vercel/speed-insights/next`)**, mounted via a dedicated `'use client'` wrapper (`src/components/analytics/vercel-telemetry.tsx`) with a pure `beforeSend` sanitizer (`src/utils/telemetry.ts`) and `_vercel` excluded in `src/proxy.ts`.

## Alternatives Considered

- **PostHog:** Offers free custom events, funnels, and A/B testing, but adds a second SaaS vendor, larger client SDK footprint, and reverse-proxy configuration that are unnecessary once A/B testing is deferred (`ADR-0007`).
- **Umami Cloud / Plausible:** Lightweight cookieless web analytics, but Plausible has no free hosted tier, neither includes Core Web Vitals, and both introduce an external domain/vendor separate from Vercel.
- **Google Analytics 4 (GA4):** Relies on cookies and cross-site tracking, which would require implementing a full LGPD/GDPR opt-in cookie consent banner and adds heavier client scripts.

## Consequences

### Positive
- Zero extra accounts or third-party domains — both telemetry scripts serve from first-party `/_vercel/*` paths, simplifying future CSP headers.
- Cookieless by default, preserving the banner-free LGPD/GDPR/CCPA privacy posture.
- Real-user Core Web Vitals (LCP, INP, CLS, FCP, TTFB) and route traffic are captured with a ~2 KB footprint.
- `beforeSend` query-parameter redaction and `va-disable` opt-out are isolated in pure, unit-testable helpers under `src/utils/telemetry.ts`.

### Trade-offs & Mitigations
- Custom event tracking (`track()`) is gated behind Vercel Pro. If custom conversion funnels become necessary in the future, either upgrade to Pro or introduce a dedicated product analytics provider in a superseding ADR.
- Tied to Vercel hosting; mitigated by isolating both SDK imports inside `src/components/analytics/vercel-telemetry.tsx` so replacing or removing telemetry touches a single component.
