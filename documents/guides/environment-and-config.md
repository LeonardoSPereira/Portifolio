# Environment Variables & Server/Client Boundary Guide

## Purpose

This guide documents how environment variables are validated, consumed, and isolated across Server and Client Components in this repository, including SEO `metadataBase` resolution and deterministic test configuration.

## Schema & Validation (`src/env.ts`)

All application-facing environment variables are validated at startup with `@t3-oss/env-nextjs` and the project's configured Zod v4 instance (`src/lib/zod.ts`):

- **`emptyStringAsUndefined: true`** ensures blank values (such as `NEXT_PUBLIC_PROFILE_PHOTO_URL=""` in `.env` or CI) are treated as `undefined` rather than failing URL validation.
- **`experimental__runtimeEnv`** explicitly maps every `NEXT_PUBLIC_*` variable so Next.js can statically inline values when needed.

| Variable | Required | Validation | Used In |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes | `z.email()` | `src/app/[lang]/layout.tsx`, `src/components/contact/contact-section.tsx` |
| `NEXT_PUBLIC_GITHUB_URL` | No | `z.url().optional()` | `src/app/[lang]/layout.tsx`, `src/components/contact/contact-section.tsx` |
| `NEXT_PUBLIC_LINKEDIN_URL` | No | `z.url().optional()` | `src/app/[lang]/layout.tsx`, `src/components/contact/contact-section.tsx` |
| `NEXT_PUBLIC_SITE_URL` | No | `z.url().optional()` | `src/app/[lang]/layout.tsx` (`resolveMetadataBase`) |
| `NEXT_PUBLIC_PROFILE_PHOTO_URL` | No | `z.url().optional()` | `src/components/about/about-portrait.tsx` |

Platform and build-only variables (`VERCEL_PROJECT_PRODUCTION_URL`, `NEXT_DIST_DIR`, `PLAYWRIGHT_BASE_URL`, `PLAYWRIGHT_MAX_FAILURES`) are intentionally read directly from `process.env` at the platform/config boundary rather than exposed through `src/env.ts`.

## Server-Only Consumption Rule

Even though `NEXT_PUBLIC_*` variables are client-safe by name, **do not import `@/env` inside `'use client'` components**.

### Why

Importing `src/env.ts` in a Client Component pulls `@t3-oss/env-nextjs` and `zod` (via `src/lib/zod.ts`) into the client JavaScript bundle, inflating mobile payload and parse/hydration cost.

### Pattern Used in `src/app/[lang]/layout.tsx`

Read `env` in a Server Component (such as `RootLayout` in `src/app/[lang]/layout.tsx`) and pass plain serializable props down to Client Components:

```tsx
// src/app/[lang]/layout.tsx (Server Component)
const contactLinks = {
  githubUrl: env.NEXT_PUBLIC_GITHUB_URL,
  linkedinUrl: env.NEXT_PUBLIC_LINKEDIN_URL,
  contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL,
}

<SiteHeader
  locale={resolvedLang}
  dict={dict.header}
  languageSwitcherLabels={dict.languageSwitcher}
  contactLinks={contactLinks}
/>
```

`SiteHeader` forwards `contactLinks` to `HeaderMobileDrawer`, keeping the entire header client bundle free of Zod and env validation code.

## Production SEO `metadataBase` Resolution

`resolveMetadataBase()` in `src/app/[lang]/layout.tsx` determines the canonical base URL for `generateMetadata()` in priority order:

1. `env.NEXT_PUBLIC_SITE_URL` — explicit custom domain override (when configured).
2. `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` — automatic fallback on Vercel deployments when no custom domain override is set.
3. `http://localhost:3000` — local development and test fallback.

## Testing & Local Setup

- **Local development:** Copy `.env.example` to `.env` and populate at least `NEXT_PUBLIC_CONTACT_EMAIL`.
- **Vitest (`vitest.config.ts`):** Injects deterministic `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, and `NEXT_PUBLIC_LINKEDIN_URL` before test modules load.
- **Playwright (`playwright.config.ts`):** Injects deterministic env values plus `NEXT_DIST_DIR=.next-playwright` so E2E runs never collide with a local `pnpm dev` `.next` cache.

## Checklist for Adding a New Environment Variable

1. Add the variable to `src/env.ts` (`server` for secrets, `client` + `experimental__runtimeEnv` for public values) using `z` from `src/lib/zod.ts`.
2. Document it in `.env.example` and the table in `README.md`.
3. Read it in a Server Component (or server-only module) and pass plain props to any Client Component that needs the value.
4. Update `vitest.config.ts`, `playwright.config.ts`, and `src/env.test.ts` if the variable is required or introduces new branches.
