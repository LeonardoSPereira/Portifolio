# Vercel Deployment & Merge-Gated Release Plan

- **Created at:** `2026-12-08T14:00:00-03:00`
- **Status:** `Implemented`

## Goal Description

Configure the repository for production deployment on **Vercel** using Vercel's native Git integration so that deployments **only** run after a pull request targeting `main` passes the `Tests / pr-gate` GitHub Actions check and is merged into `main`, with zero preview builds on PR branches and automatic absolute SEO URLs via `metadataBase`.

---

## User Review Required

> [!IMPORTANT]
> **Approved architectural decisions reflected in this plan:**
> - **Deployment mechanism:** Vercel native Git integration (no long-lived `VERCEL_TOKEN` secrets in GitHub Actions).
> - **Merge-only gate:** GitHub Branch Protection on `main` blocks direct pushes and requires `Tests / pr-gate` to pass before merging; `vercel.json` `ignoreCommand` skips all builds where `VERCEL_GIT_COMMIT_REF != "main"` so PR branches never trigger Vercel builds.
> - **Production SEO `metadataBase`:** Add optional `NEXT_PUBLIC_SITE_URL` to `src/env.ts` and resolve `metadataBase` in `src/app/[lang]/layout.tsx` via `NEXT_PUBLIC_SITE_URL` → `https://${VERCEL_PROJECT_PRODUCTION_URL}` → `http://localhost:3000`.

---

## End-to-End Release Flow

```mermaid
flowchart LR
    A["Open / Update PR to main"] --> B["GitHub Actions: Tests / pr-gate\n(lint + Vitest 80% coverage + Chromium E2E)"]
    A -. "Vercel Git webhook" .-> C["vercel.json ignoreCommand\nVERCEL_GIT_COMMIT_REF != main -> exit 0 (Build skipped)"]
    B -- "Fails" --> D["Merge blocked by Branch Protection"]
    B -- "Passes" --> E["PR Merged into main"]
    E --> F["Vercel Git webhook on main\nignoreCommand -> exit 1 (Build proceeds)"]
    F --> G["Vercel builds & deploys Production"]
```

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/vercel-deployment-plan.md`
Save this approved plan into `documents/plans/` before starting implementation, per `AGENTS.md`.

---

### Vercel Configuration

#### [NEW] `vercel.json`
Configure Vercel to skip builds on every branch other than `main` and pin the framework to Next.js:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "ignoreCommand": "[ \"$VERCEL_GIT_COMMIT_REF\" != \"main\" ]"
}
```

> [!NOTE]
> In Vercel's Ignored Build Step convention, exit code `0` **skips** the build and exit code `1` **proceeds** with the build. When `VERCEL_GIT_COMMIT_REF` is `main`, `[ "main" != "main" ]` returns `1` (build runs); on any PR/feature branch it returns `0` (build skipped).

---

### Production SEO `metadataBase` & Environment Schema

#### [MODIFY] `src/env.ts`
Add optional `NEXT_PUBLIC_SITE_URL: z.url().optional()` to `client` and `experimental__runtimeEnv` (kept optional so Vercel's automatic `VERCEL_PROJECT_PRODUCTION_URL` works out of the box without a custom domain).

#### [MODIFY] `.env.example`
Document optional `NEXT_PUBLIC_SITE_URL` (commented out by default until a custom domain is configured).

#### [MODIFY] `src/app/[lang]/layout.tsx`
Add a pure helper `resolveMetadataBase()` and set `metadataBase: resolveMetadataBase()` inside `generateMetadata`:
1. If `env.NEXT_PUBLIC_SITE_URL` is set, return `new URL(env.NEXT_PUBLIC_SITE_URL)`.
2. Else if `process.env.VERCEL_PROJECT_PRODUCTION_URL` is set, return `new URL(\`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}\`)`.
3. Else return `new URL('http://localhost:3000')`.

#### [MODIFY] `src/app/[lang]/layout.test.tsx` & `src/env.test.ts`
Update existing co-located tests to cover the new `NEXT_PUBLIC_SITE_URL` env field and `metadataBase` resolution branches (custom URL, `VERCEL_PROJECT_PRODUCTION_URL`, and `localhost` fallback) so per-file 80% coverage thresholds remain green.

---

## Verification Plan

### Static, Lint & Unit Verification (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `npx --no-install eslint`
- Run `npx --no-install vitest run --coverage` (verifying 100% pass and `>= 80%` global + per-file thresholds)
- Per `AGENTS.md`, `next build` will **not** be run during the active chat; run `pnpm build` separately to verify a clean local production build before opening your first PR to `main`.

### Manual Verification (After Dashboard & GitHub Setup)
1. Push a feature branch and open a PR targeting `main`.
2. Confirm in GitHub that `Tests / pr-gate` runs and **blocks merge** until green, while Vercel shows the PR build as **Skipped/Ignored** (no preview deploy).
3. Once `Tests / pr-gate` passes, merge the PR into `main`.
4. Confirm Vercel immediately triggers a **Production** build on `main` and deploys live.
5. Inspect the live page's `<head>` to verify `<link rel="canonical" href="https://<your-vercel-url>/en-us">` and `hreflang` alternate links resolve to your live production domain.
