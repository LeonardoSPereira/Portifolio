# Automated Testing Implementation Guide

## Purpose

This guide describes how automated testing is implemented in this repository and how contributors should extend it. Unlike the foundation plan, update this guide when the testing structure, configuration, commands, CI workflow, or contributor conventions materially change. Routine additions or edits to test cases do not require a documentation update.

The approved design and acceptance criteria live in [`documents/plans/automated-testing-foundation-plan.md`](plans/automated-testing-foundation-plan.md).

## Tooling

- **Vitest** runs unit, hook, proxy, utility, and React component tests.
- **V8 coverage** measures authored frontend code with global and per-file 80% gates.
- **React Testing Library**, `@testing-library/jest-dom`, and `@testing-library/user-event` exercise React behavior through user-visible semantics.
- **jsdom** supplies a DOM for component and browser-dependent hook/utility tests.
- **Playwright** runs browser-level i18n, routing, responsive header/drawer, scroll-spy, SEO/accessibility, and performance scenarios.

## Repository structure

| Path                          | Responsibility                                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| `vitest.config.ts`            | Vitest projects, deterministic test env values, discovery patterns, coverage scope, and thresholds.  |
| `playwright.config.ts`        | Browser projects, isolated local web server, CI workers/retries, reports, traces, and failure limits. |
| `tests/setup/dom.ts`          | Loads `jest-dom`, RTL cleanup, and `matchMedia`, `ResizeObserver`, and `IntersectionObserver` mocks. |
| `src/**/*.test.ts`            | Node-oriented unit tests co-located with source files.                                               |
| `src/**/*.test.tsx`           | React component and hook tests that run in the `jsdom` project.                                      |
| `src/**/*.dom.test.ts`        | Non-React TypeScript tests that explicitly require `jsdom`.                                          |
| `e2e/*.e2e.test.ts`           | Playwright browser E2E test files.                                                                   |
| `e2e/*.setup.e2e.test.ts`     | Playwright setup-project tests, excluded from browser scenario projects.                             |
| `.github/workflows/tests.yml` | Pull-request quality gate targeting `main` and manual cross-browser automation.                      |

### Per-file test convention

Every authored source file under `src/` must have its own co-located test file (`foo.ts` → `foo.test.ts`, `foo.tsx` → `foo.test.tsx`, or `foo.dom.test.ts`). You may also add separate integration test files (for example `site-header.integration.test.tsx`) to verify multiple modules working together in sync, but an integration test file does not replace each individual module's own test file.

Files explicitly excluded from this requirement and from coverage:

- test files (`*.test.*`, `*.e2e.test.*`)
- vendored shadcn/ui primitives (`src/components/ui/**`)
- declaration and type-only files (`**/*.d.ts`)
- static JSON translation dictionaries (`src/i18n/dictionaries/**`)
- thin library re-exports (`src/lib/zod.ts`)

## Vitest configuration

`vitest.config.ts` sets deterministic values for `src/env.ts` before application modules load:

- `NEXT_PUBLIC_CONTACT_EMAIL=test@leonardopereira.dev`
- `NEXT_PUBLIC_GITHUB_URL=https://github.com/test-user`
- `NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/test-user`

Vitest defines two projects:

1. **node** runs `src/**/*.test.ts` and excludes `src/**/*.dom.test.ts`.
2. **jsdom** runs `src/**/*.test.tsx` and `src/**/*.dom.test.ts`, loading `tests/setup/dom.ts`.

Both projects clear mocks and restore spies automatically. Vitest globals are disabled, so import `describe`, `it`, `expect`, `vi`, and lifecycle hooks explicitly from `vitest`.

## Coverage policy

The CI quality gate requires at least **80% globally and per file** for every included V8 metric:

- statements
- branches
- functions
- lines

`pnpm run test:coverage` exits unsuccessfully when the aggregate or any individual included file falls below 80% for any metric. Do not exclude difficult authored modules merely to satisfy the gate.

## Test implementation timing

Propose automated test scenarios during feature development, but create or extend tests only after the user explicitly confirms that the feature is complete and requests the testing phase, as specified in `AGENTS.md`. Do not infer this signal from implementation progress. Manual validation, lint/type checks, and running existing tests remain available. Coverage thresholds and CI gates remain unchanged.

## Creating a Vitest test

1. Choose the smallest suitable environment:
   - use `*.test.ts` for pure functions, i18n helpers, env validation, and Next.js proxy tests;
   - use `*.test.tsx` for React components and hooks;
   - use `*.dom.test.ts` for non-React TypeScript that requires DOM APIs.
2. Co-locate the test next to the source file it verifies (1:1). Add a separate `*.integration.test.ts(x)` file when testing multiple modules together in sync.
3. Test observable behavior, accessibility attributes, and public boundaries rather than implementation details.
4. Cover default, localized, boundary, error, and cleanup behavior as applicable.
5. Mock only external boundaries (Next.js navigation hooks, `next/root-params`, `IntersectionObserver`, timers).
6. Run the focused test while developing, then run the full coverage command.

For React tests:

- create interactions with `const user = userEvent.setup()`;
- query by accessible role, label, or visible text whenever possible;
- use `findBy*` or `waitFor` for asynchronous UI changes;
- rely on the shared `tests/setup/dom.ts` cleanup instead of manually clearing the DOM.

## Creating a Playwright test (E2E)

- Name every Playwright test `*.e2e.test.ts` and place it under `e2e/`.
- Name setup-project tests `*.setup.e2e.test.ts` so browser projects exclude them automatically.
- Playwright starts an isolated Next.js server at `http://127.0.0.1:3100` (`reuseExistingServer: false`) with deterministic `NEXT_PUBLIC_*` environment variables.
- Query the page by roles, labels, headings, and visible names.
- Verify SEO and accessibility signals (`<html lang>`, canonical/alternate `hreflang` links, keyboard navigation, `aria-current`, focus visibility).
- Include Chromium performance assertions (e.g., navigation timing, LCP, and layout stability / CLS thresholds) where appropriate.
- Add `@smoke` only when the scenario belongs in the fast pull-request gate.

## Commands

| Command                    | Purpose                                                               |
| -------------------------- | --------------------------------------------------------------------- |
| `pnpm test`                | Run Vitest in watch mode.                                             |
| `pnpm run test:run`        | Run all Vitest tests once.                                            |
| `pnpm run test:coverage`   | Run Vitest once, generate coverage reports, and enforce the 80% gate. |
| `pnpm run test:e2e:smoke`  | Run only `@smoke` tests in Chromium.                                  |
| `pnpm run test:e2e:chromium` | Run the complete Playwright suite in Chromium.                      |
| `pnpm run test:e2e:all`    | Run the complete suite in Chromium, Firefox, and WebKit.              |
| `pnpm run test:e2e:ui`     | Open Playwright UI mode for local investigation.                      |

Before submitting testing changes, run at least:

```sh
pnpm run test:coverage
pnpm run lint
npx tsc --noEmit
```

Run the relevant Playwright command when browser behavior, routing, i18n, performance, or E2E configuration changes.

## Continuous integration

`.github/workflows/tests.yml` defines the `Tests` workflow with read-only repository contents permission, concurrency cancellation, `pnpm`, Node.js LTS (`lts/*`), and GitHub repository variables (`vars.NEXT_PUBLIC_CONTACT_EMAIL`, `vars.NEXT_PUBLIC_GITHUB_URL`, `vars.NEXT_PUBLIC_LINKEDIN_URL`). CI runs Chromium-only Playwright suites.

### Pull requests targeting `main` and manual runs

The single `pr-gate` job runs on opened, synchronized, and reopened pull requests targeting `main`, as well as manual `workflow_dispatch` triggers. It has a 20-minute timeout and performs:

1. repository checkout;
2. `pnpm` and Node.js LTS setup with the `pnpm` store cache;
3. `pnpm install --frozen-lockfile`;
4. `pnpm run lint`;
5. `pnpm run test:coverage`;
6. Chromium-only Playwright installation;
7. `pnpm run test:e2e:chromium -- --workers=1`.

The job limits Playwright to one worker and one final failure, while `playwright.config.ts` allows at most one CI retry. Test summary, coverage, and Playwright reports are uploaded for seven days; failure diagnostics are uploaded only when the job fails.

Repository administrators should configure branch protection on `main` to require `Tests / pr-gate` so Vercel production deployments only proceed after all checks pass.

## Generated artifacts

The following paths are generated locally or in CI and ignored by Git:

- `coverage/`
- `playwright-report/`
- `test-results/`
