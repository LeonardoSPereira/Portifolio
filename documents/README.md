# Engineering Documentation

This directory holds the repository's living engineering guides, Architecture Decision Records (ADRs), approved implementation plans, and audit reports.

## Engineering & Implementation Guides

Living references describing how key systems work and how to extend them safely:

- [Environment Variables & Server/Client Boundary Guide](guides/environment-and-config.md) — `@t3-oss/env-nextjs` + Zod validation, keeping `env`/`zod` out of Client Components via server-passed props, and `metadataBase` resolution.
- [Motion, Animations & Reduced-Motion Guide](guides/motion-and-reduced-motion.md) — Two-layer CSS/Motion architecture, SSR-safe `usePrefersReducedMotion()`, viewport-gating, and CLS prevention.
- [Internationalization (i18n) Architecture Guide](guides/i18n-architecture.md) — `[lang]` routing, `src/proxy.ts` negotiation, typed dictionaries, and extending locales/copy.
- [Technical SEO & AI Agent Discovery Guide](guides/seo-and-ai-discovery.md) — Agnostic SEO foundations, Open Graph vs. Twitter Cards, `src/utils/` builders, `sitemap.ts`, `robots.ts`, `llms.txt`, JSON-LD, and custom-domain launch checklist.
- [Analytics & Telemetry Guide](guides/analytics-and-telemetry.md) — Vercel Web Analytics & Speed Insights, cookieless privacy posture, `beforeSend` URL sanitization, `_vercel` proxy bypass, and dashboard setup.
- [Automated Testing Implementation Guide](guides/automated-testing-implementation.md) — Vitest (Node + jsdom), 80% global and per-file coverage gates, Playwright E2E, and CI workflow conventions.

## Architecture Decision Records (ADRs)

Immutable records explaining *why* major technical choices were made, including alternatives and trade-offs:

- [ADR Index & Template](adr/README.md)
- [ADR-0001: Next.js 16 `cacheComponents`, `partialPrefetching`, and React Compiler](adr/0001-nextjs-16-cache-components-and-react-compiler.md)
- [ADR-0002: Custom `[lang]` Routing and `src/proxy.ts` over Third-Party i18n Libraries](adr/0002-custom-i18n-proxy-over-third-party-library.md)
- [ADR-0003: 1:1 Co-Located Tests, 80% Per-File Coverage, and Isolated Playwright E2E](adr/0003-colocated-tests-and-per-file-coverage-gate.md)
- [ADR-0004: Deploy on Vercel for Zero-Config Next.js Hosting](adr/0004-deploy-on-vercel-for-nextjs-hosting.md)
- [ADR-0005: Main-Only Vercel Native Git Deployments Behind a GitHub Actions PR Gate](adr/0005-main-only-vercel-deployments-with-pr-gate.md)
- [ADR-0006: Domain-Agnostic Technical SEO and AI Agent Discovery](adr/0006-domain-agnostic-technical-seo-and-ai-discovery.md)
- [ADR-0007: Defer A/B Testing for the Current Portfolio Stage](adr/0007-defer-ab-testing-for-current-portfolio-stage.md)
- [ADR-0008: Use Vercel-Native Cookieless Web Analytics and Speed Insights](adr/0008-vercel-native-cookieless-analytics-and-speed-insights.md)

## Implementation Plans & Audit Reports

- **Approved Implementation Plans (`documents/plans/`):** Stable records of approved scope, architecture, and acceptance criteria for each feature and remediation.
- **Audit Reports (`documents/reports/`):** Point-in-time performance and accessibility audit findings and verification results.
