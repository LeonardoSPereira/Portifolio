# Automated Testing Foundation and PR Quality Gate

- Created: `2026-12-08T11:25:00-03:00`
- Implementation status: `Implemented`

## Purpose and maintenance policy

This document is the approved implementation plan for the repository's automated-testing foundation. It records the intended scope, architecture, delivery phases, and acceptance criteria.

This plan is not a test inventory, implementation guide, coverage report, or change log. Do not edit it when individual tests are added, removed, renamed, or refactored. Update it only when the team approves a foundational change to the testing strategy, tooling, coverage policy, CI design, or acceptance criteria.

The implemented structure and contributor workflow are documented in [`documents/automated-testing-implementation.md`](../automated-testing-implementation.md).

## Objectives

- Establish deterministic unit, component, integration, and browser testing for the portfolio.
- Enforce a **1:1 co-located test file requirement** for every authored source file under `src/`, while allowing additional cross-file integration test files to verify multiple modules working in sync.
- Enforce global and per-file minimum coverage of **80%** for statements, branches, functions, and lines across authored code.
- Provide a bounded pull-request quality gate targeting `main` so future Vercel production deployments only proceed after tests pass.
- Keep browser testing fast and maintainable with Chromium smoke checks on PRs and full cross-browser execution available via manual dispatch.

## Implementation scope

### Test environment

- Provide deterministic test values in `vitest.config.ts`, `playwright.config.ts`, and CI for `src/env.ts` (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`).
- Keep production builds outside the interactive implementation workflow.

### Vitest foundation

- Use the latest Vitest with V8 coverage for authored TypeScript and React code.
- Define separate `node` and `jsdom` projects so each test runs in the smallest appropriate environment.
- Enable automatic mock clearing/restoration, React Testing Library DOM cleanup, and jsdom polyfills (`matchMedia`, `ResizeObserver`, `IntersectionObserver`).
- Require every authored source file under `src/` to have its own co-located test file (`*.test.ts`, `*.test.tsx`, or `*.dom.test.ts`), while allowing separate cross-file integration test files (e.g., `*.integration.test.tsx`) when verifying multi-module behavior.
- Exclude vendored UI primitives (`src/components/ui/**`), declaration/type-only files (`**/*.d.ts`), static JSON dictionaries (`src/i18n/dictionaries/**`), and thin library re-exports (`src/lib/zod.ts`) from coverage and the 1:1 test requirement.

### Browser testing (Playwright)

- Use Playwright for end-to-end verification of internationalization startup detection, `NEXT_LOCALE` cookie persistence, responsive header and mobile drawer behavior, scroll-spy navigation, SEO/accessibility attributes, and performance checks (Core Web Vitals / load and layout stability assertions in Chromium).
- Maintain a small Chromium `@smoke` suite for pull requests.
- Keep full cross-browser execution (Chromium, Firefox, WebKit) available through manual `workflow_dispatch`.

### Commands and artifacts

- Provide `pnpm` scripts for watch mode, one-shot Vitest, coverage, Chromium smoke, complete Chromium, complete cross-browser, and Playwright UI mode.
- Produce text, HTML, LCOV, and JSON-summary coverage reports.
- Produce Playwright HTML and JSON reports plus failure diagnostics (traces and screenshots).
- Keep generated coverage, Playwright reports, and test-result artifacts out of version control.

### GitHub Actions quality gate

- Use a dedicated `Tests` workflow (`.github/workflows/tests.yml`) triggered on pull requests targeting `main` and manual `workflow_dispatch` cross-browser runs (no weekly scheduled job).
- Use `pnpm` and Node.js LTS (`lts/*`).
- On pull requests (`pr-gate`), install dependencies with `--frozen-lockfile`, run ESLint, enforce Vitest coverage, install Chromium only, and run the `@smoke` suite.
- Limit CI browser work with one worker, bounded retries and failures, job timeouts, and concurrency cancellation.
- Upload test summary, coverage, and browser reports with short retention periods (7 days).
- Configure repository branch protection on `main` to require `Tests / pr-gate` so future Vercel deployments only trigger on verified merges.

## Delivery phases

1. Update `AGENTS.md`, this foundation plan, and `documents/automated-testing-implementation.md` to match the portfolio architecture.
2. Install the latest Vitest, Testing Library, jsdom, and Playwright packages and add `pnpm` scripts and `.gitignore` entries.
3. Configure `vitest.config.ts`, `tests/setup/dom.ts`, and `playwright.config.ts`.
4. Update `.github/workflows/tests.yml` for `pnpm`, Node.js LTS, `main`, and portfolio env variables.
5. Validate TypeScript, ESLint, and Vitest runner execution.
6. Write feature tests only when explicitly requested during the testing phase, enforcing the 1:1 per-file test rule and 80% coverage gate.
7. Configure GitHub branch protection on `main` to require `Tests / pr-gate` alongside Vercel deployment integration.

## Acceptance criteria

- Every authored source file under `src/` (outside explicit exclusions) has its own co-located test file, with optional separate integration test files allowed.
- Unit and component tests run in their configured `node` or `jsdom` Vitest project.
- Coverage fails when any global or per-file metric is below 80%.
- Pull requests targeting `main` run lint, coverage, and the Chromium `@smoke` suite using `pnpm` and Node.js LTS.
- Manual cross-browser runs remain bounded by workers, retries, failure limits, and timeouts.
- Reports and failure artifacts are generated without being committed.

## Non-goals

- Tracking the number or names of current tests in this plan.
- Recording measured coverage percentages in this plan.
- Updating this plan for routine test maintenance.
- Testing vendored shadcn/ui primitives under `src/components/ui/**`.
- Running all supported browsers on every pull request or on a weekly schedule.
