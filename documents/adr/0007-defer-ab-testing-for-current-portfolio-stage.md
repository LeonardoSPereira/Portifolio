# ADR-0007: Defer A/B Testing for the Current Portfolio Stage

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

The initial 6-step roadmap included an A/B testing milestone (Step 4) to evaluate alternative layouts such as section ordering and tie variant attribution to analytics events. While planning Step 3 (Analytics & Speed Insights), we evaluated whether introducing experimentation infrastructure now provides genuine product and engineering value.

## Decision

**Intentionally defer A/B testing** for the current stage of the portfolio and keep Step 3 focused on lightweight telemetry and analytics.

Key reasons for deferring:

- **Insufficient traffic for statistical significance:** A personal portfolio does not receive the sustained visitor volume per variant needed for split tests to reach reliable statistical conclusions.
- **No active product hypothesis:** Without a concrete conversion funnel or competing feature designs to validate, testing cosmetic variations (such as section ordering) adds complexity without actionable insight.
- **Unnecessary architectural and privacy overhead:** Adding persistent variant bucketing introduces extra routing/precompute complexity under Next.js 16 `cacheComponents`, potential third-party SDK weight (or multi-vendor sprawl), and cookie/consent edge cases under EU ePrivacy and LGPD.
- **Higher-leverage priorities:** Engineering effort is better spent on real-user Core Web Vitals telemetry, resilient error/not-found boundaries, and hardened security headers/CSP.

## Alternatives Considered

- **PostHog for Analytics + A/B Testing:** Generous free tier with built-in experiments and custom events, but introduces a second analytics/experimentation vendor and larger client SDK footprint for experiments that lack meaningful traffic.
- **Vercel Flags (`flags` + `@flags-sdk/vercel`):** Native Next.js integration with edge precompute and zero layout shift, but measuring variant conversion rates via custom events requires Vercel Pro plan or pairing with a second analytics provider.
- **Custom cookie-based split in `src/proxy.ts`:** Avoids third-party vendors, but still lacks statistical value and introduces a non-essential cookie that complicates the current banner-free privacy posture.

## Consequences

### Positive
- Avoids over-engineering and keeps the codebase, bundle size, and future Content-Security-Policy lean.
- Keeps the portfolio 100% Vercel-native and cookieless (no cookie consent banner required) for Step 3.
- Demonstrates deliberate scope and trade-off judgment rather than adding infrastructure for its own sake.

### Trade-offs & Mitigations
- No live experimentation showcase in the portfolio today. If the site later introduces high-traffic interactive flows, lead-generation forms, or a concrete product hypothesis, A/B testing can be revisited in a superseding ADR.
