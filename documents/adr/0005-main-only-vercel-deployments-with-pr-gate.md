# ADR-0005: Use Main-Only Vercel Native Git Deployments Behind a GitHub Actions PR Gate

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The repository uses a `dev` → `main` pull-request workflow hosted on GitHub and deployed to Vercel. We wanted every production release to pass lint, 80% coverage, and Playwright E2E checks before deploying, without storing long-lived Vercel API tokens in GitHub Actions or spending build minutes on unreviewed PR preview deployments.

## Decision

Combine GitHub Branch Protection with Vercel's native Git integration and an Ignored Build Step (`vercel.json`):

- **PR quality gate:** GitHub Branch Protection on `main` blocks direct pushes and requires `Tests / pr-gate` (`.github/workflows/tests.yml`: ESLint, Vitest coverage, Chromium Playwright E2E) to pass before merge.
- **Main-only Vercel builds:** `vercel.json` sets `"ignoreCommand": "[ \"$VERCEL_GIT_COMMIT_REF\" != \"main\" ]"`, which exits `0` (skip build) on feature/PR branches and exits `1` (proceed with build) only when commits land on `main`.
- **Zero deployment secrets in CI:** Vercel deploys directly from its native GitHub app integration on `main`.

## Alternatives Considered

- **Deploying from GitHub Actions via `vercel deploy --prod`:** Requires managing `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` secrets in GitHub and duplicates Vercel's native build orchestration.
- **Allowing Vercel preview deployments on every push/PR:** Triggers builds before CI passes and consumes unnecessary build quota for a solo-maintained repository.

## Consequences

### Positive
- Clean separation of concerns: GitHub Actions owns quality verification; Vercel owns production builds and hosting.
- No long-lived deployment tokens stored in GitHub Secrets.
- Production deploys only happen after a passing PR merge to `main`.

### Trade-offs & Mitigations
- No automatic preview URLs for PR branches. Visual and browser verification happens locally via `pnpm dev` and automatically via Playwright E2E in CI. If preview URLs become necessary later (for example, to validate production-only features), `ignoreCommand` can be updated in a superseding ADR.
