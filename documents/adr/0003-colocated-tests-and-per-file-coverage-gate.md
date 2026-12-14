# ADR-0003: Enforce 1:1 Co-Located Tests, 80% Per-File Coverage, and Isolated Playwright E2E

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

A portfolio targeting mid-level engineering roles should demonstrate reliable, production-grade verification rather than ad-hoc manual checks. We needed a testing architecture that catches regressions across pure utilities, proxy routing, React components, and live browser flows while remaining fast and predictable in both local development and CI.

## Decision

Establish a two-tier automated test suite enforced on every pull request targeting `main` (`.github/workflows/tests.yml`):

1. **1:1 Co-located Vitest suites:** Every authored source file under `src/` (excluding vendored `src/components/ui/**`, `*.d.ts`, static JSON dictionaries, and `src/lib/zod.ts`) must have a co-located test file (`*.test.ts` in the `node` project, `*.test.tsx` or `*.dom.test.ts` in the `jsdom` project).
2. **80% global and per-file V8 coverage gate:** `vitest.config.ts` enforces at least 80% statements, branches, functions, and lines both globally and per file.
3. **Isolated Playwright E2E:** `playwright.config.ts` runs against a dedicated `next dev` server on port `3100` using `NEXT_DIST_DIR=.next-playwright` so E2E builds never collide with a developer's local `.next` directory.

## Alternatives Considered

- **Global-only coverage threshold:** Allows newly added complex files to ship at 0% coverage as long as older well-tested files keep the global average above 80%.
- **E2E-only testing:** Slower feedback loop and harder to test edge-case branches (such as `resolveMetadataBase()` fallbacks or `parseAcceptLanguage()` quality weights) deterministically.
- **Sharing `.next` between `pnpm dev` and Playwright:** Caused flaky E2E runs and corrupted build caches when running Playwright alongside a local dev server.

## Consequences

### Positive
- Every new module ships with focused tests by convention, keeping regressions localized and easy to diagnose.
- Per-file thresholds prevent coverage debt from silently accumulating.
- Isolated `.next-playwright` makes local and CI E2E runs reliable and reproducible.

### Trade-offs & Mitigations
- Slightly higher upfront effort when adding new files because each file requires its own co-located test. Documented conventions in [the automated testing implementation guide](../automated-testing-implementation.md) keep test setup consistent and low-friction.
