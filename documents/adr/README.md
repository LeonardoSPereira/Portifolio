# Architecture Decision Records (ADRs)

This directory records the major architectural decisions made in this repository, including the context, alternatives considered, and trade-offs. ADRs are immutable once accepted — if a decision changes later, add a new ADR that supersedes the previous one.

## Index

| ID | Title | Status | Date |
| --- | --- | --- | --- |
| [ADR-0001](0001-nextjs-16-cache-components-and-react-compiler.md) | Adopt Next.js 16 App Router with `cacheComponents`, `partialPrefetching`, and React Compiler | Accepted | 2026-12-14 |
| [ADR-0002](0002-custom-i18n-proxy-over-third-party-library.md) | Use Custom `[lang]` Routing and `src/proxy.ts` Instead of a Third-Party i18n Library | Accepted | 2026-12-14 |
| [ADR-0003](0003-colocated-tests-and-per-file-coverage-gate.md) | Enforce 1:1 Co-Located Tests, 80% Per-File Coverage, and Isolated Playwright E2E | Accepted | 2026-12-14 |
| [ADR-0004](0004-deploy-on-vercel-for-nextjs-hosting.md) | Deploy on Vercel for Zero-Config Next.js Hosting | Accepted | 2026-12-14 |
| [ADR-0005](0005-main-only-vercel-deployments-with-pr-gate.md) | Use Main-Only Vercel Native Git Deployments Behind a GitHub Actions PR Gate | Accepted | 2026-12-14 |
| [ADR-0006](0006-domain-agnostic-technical-seo-and-ai-discovery.md) | Domain-Agnostic Technical SEO and AI Agent Discovery | Accepted | 2026-12-14 |
| [ADR-0007](0007-defer-ab-testing-for-current-portfolio-stage.md) | Defer A/B Testing for the Current Portfolio Stage | Accepted | 2026-12-15 |
| [ADR-0008](0008-vercel-native-cookieless-analytics-and-speed-insights.md) | Use Vercel-Native Cookieless Web Analytics and Speed Insights | Accepted | 2026-12-15 |

## ADR Template

Copy this structure when adding a new ADR alongside a milestone:

```markdown
# ADR-NNNN: <Short Decision Title>

- **Status:** Accepted | Superseded by ADR-XXXX
- **Date:** YYYY-MM-DD

## Context

What problem, constraint, or requirement motivated this decision?

## Decision

What did we choose to do?

## Alternatives Considered

- **Option A:** Brief summary and why it was not chosen.
- **Option B:** Brief summary and why it was not chosen.

## Consequences

### Positive
- Key benefits gained.

### Trade-offs & Mitigations
- Known costs, constraints, or follow-up work.
```
