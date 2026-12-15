# Leonardo Pereira — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**. Designed around a dark obsidian-and-lime aerospace telemetry aesthetic with full **English (`en-us`)** and **Brazilian Portuguese (`pt-br`)** localization, WCAG AA accessibility, and automated unit + E2E quality gates.

## Sections & Features

- **Adaptive Site Header & Scroll-Spy Navigation (`src/components/header/`):** Scroll-revealed glass navigation bar, active-section tracking (`useActiveSection`), responsive mobile drawer, and locale switcher (`EN` / `PT`) that preserves the active section hash.
- **01 · Hero (`#home`):** GPU-composited twinkling starfield, rotating planetary meridian, counter-rotating orbital tech badges, live status pulse, and primary CTA.
- **02 · About (`#about`):** Animated swapping headline, portrait (`next/image` with optional Google Drive URL resolution), compact responsive fact chips, and a 4-stage career timeline.
- **03 · Selected Work (`#work`):** Interactive 5-project split showcase with pauseable auto-cycling (`useAutoCycle`), gliding progress indicator, keyboard-accessible `tablist` navigation, and an animated 4-node architecture blueprint with sequential dot-by-dot flow cascades.
- **04 · Stack (`#stack`):** Responsive 3-card Bento grid (`Core Daily Stack`, `Connectivity & Backend`, and `Craft & Confidence`) with interactive Core tile hover/click cross-highlighting (`aria-pressed`, `Escape` reset, `aria-live="polite"`) and `whileInView` reveals.
- **05 · Method (`#approach`):** Scroll-drawn inline SVG flight-path trajectory (`pathLength`) with bidirectional hover/click sync between 4 interactive waypoints and the 4-step workflow grid below, plus progressive responsive detail across Desktop, Tablet, and Mobile.
- **06 · Contact & Footer (`#contact`):** Synchronized 42-star twinkling backdrop, GPU-composited Aerospace Radar Horizon (concentric rings, counter-rotating compass ticks and orbital beacons, pulsing zenith beacon), single localized `mailto:` transmission CTA with pre-populated subject and message, and integrated footer with dynamic cached copyright year (`'use cache'`).

All animations respect `@media (prefers-reduced-motion: reduce)` and `usePrefersReducedMotion()`.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`, React Compiler)
- **UI & Styling:** React 19, TypeScript 5, Tailwind CSS v4, `motion`, `lucide-react`, shadcn/ui (`@base-ui/react`)
- **Validation & Env:** `@t3-oss/env-nextjs`, Zod v4 (configured in `src/lib/zod.ts`)
- **Internationalization:** Custom App Router `[lang]` segment (`en-us`, `pt-br`), cookie + `Accept-Language` negotiation via `src/proxy.ts`, localized `generateMetadata` with canonical & `hreflang` alternates
- **Technical SEO & AI Discovery:** Localized `sitemap.xml`, domain-gated `robots.txt`, dynamic localized Open Graph & Twitter images (`next/og`), JSON-LD `@graph` (`WebSite`, `Person`, `ItemList`), `manifest.webmanifest`, and dynamic `/llms.txt`
- **Testing & Quality:** Vitest 5 (Node + jsdom projects, V8 coverage with 80% global and per-file thresholds), React Testing Library, Playwright E2E, ESLint 10, Prettier (with `prettier-plugin-tailwindcss`)
- **Package Manager & Hosting:** `pnpm` 12, Vercel (`main`-only production deployments via `vercel.json`)

## Project Structure

```text
├── .github/workflows/       # PR quality gate (lint, coverage, Chromium E2E)
├── documents/
│   ├── README.md            # Engineering documentation index
│   ├── adr/                 # Architecture Decision Records & template
│   ├── guides/              # Implementation guides (env, motion, i18n)
│   ├── plans/               # Approved implementation plans
│   ├── reports/             # Performance & accessibility audit reports
│   └── automated-testing-implementation.md
├── e2e/                     # Playwright E2E suites (*.e2e.test.ts)
├── public/                  # Static SVG/image assets (imported via @assets/*)
├── src/
│   ├── app/
│   │   ├── [lang]/          # Localized root layout & Home page
│   │   └── globals.css      # Theme tokens, typography utilities, GPU keyframes
│   ├── components/
│   │   ├── about/           # About section components + co-located tests
│   │   ├── approach/        # Method section components + co-located tests
│   │   ├── contact/         # Contact & Footer components + co-located tests
│   │   ├── header/          # Header, nav & mobile drawer + co-located tests
│   │   ├── hero/            # Hero stage & orbital visuals + co-located tests
│   │   ├── stack/           # Stack Bento components + co-located tests
│   │   ├── work/            # Selected Work showcase + co-located tests
│   │   └── ui/              # Vendored shadcn/ui primitives
│   ├── hooks/               # useActiveSection, useAutoCycle, usePrefersReducedMotion, useScrollThreshold
│   ├── i18n/                # Locale config, negotiation, dictionaries (en-us, pt-br)
│   ├── lib/                 # Library configuration (utils, zod)
│   ├── utils/               # General-purpose pure helpers
│   ├── env.ts               # Validated environment variables
│   └── proxy.ts             # Locale routing & cookie persistence
├── tests/setup/             # jsdom test setup (jest-dom, observers, matchMedia)
├── next.config.ts
├── playwright.config.ts
├── vercel.json
└── vitest.config.ts
```

## Environment Variables

Copy `.env.example` to `.env` and configure the values below:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes | Destination email for the Contact CTA and footer `mailto:` links |
| `NEXT_PUBLIC_GITHUB_URL` | No | GitHub profile URL displayed in the footer when set |
| `NEXT_PUBLIC_LINKEDIN_URL` | No | LinkedIn profile URL displayed in the footer when set |
| `NEXT_PUBLIC_SITE_URL` | No | Overrides `VERCEL_PROJECT_PRODUCTION_URL` for SEO `metadataBase` |
| `NEXT_PUBLIC_PROFILE_PHOTO_URL` | No | Direct image URL or Google Drive share link for the About portrait |

## Getting Started

Prerequisites: **Node.js LTS** and **pnpm** (`corepack enable`).

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) — `src/proxy.ts` automatically negotiates and redirects to `/en-us` or `/pt-br`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Build the production application |
| `pnpm start` | Start the production server |
| `pnpm run lint` | Run ESLint (includes Prettier & Tailwind class-order checks) |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `pnpm test` | Run Vitest in watch mode |
| `pnpm run test:run` | Run all Vitest suites once |
| `pnpm run test:coverage` | Run Vitest with V8 coverage and enforce 80% global & per-file gates |
| `pnpm run test:e2e:smoke` | Run `@smoke` Playwright tests in Chromium |
| `pnpm run test:e2e:chromium` | Run all Playwright E2E tests in Chromium |
| `pnpm run test:e2e:all` | Run Playwright E2E tests across Chromium, Firefox, and WebKit |
| `pnpm run test:e2e:ui` | Open Playwright UI mode |

## Testing & CI

- **Co-located Vitest suites:** Every authored source module under `src/` has a 1:1 co-located test file (`*.test.ts` in Node or `*.test.tsx` in jsdom), gated at **≥ 80%** statements, branches, functions, and lines globally and per file.
- **Playwright E2E:** Covers i18n routing, SEO metadata, responsive header/drawer, Hero, About, and Work flows against an isolated local server.
- **GitHub Actions (`.github/workflows/tests.yml`):** Pull requests targeting `main` run `pnpm run lint`, `pnpm run test:coverage`, and Chromium Playwright E2E before merging. See [documents/automated-testing-implementation.md](documents/automated-testing-implementation.md) for full testing conventions.

## Documentation

Engineering guides, Architecture Decision Records (ADRs), approved implementation plans, and audit reports live under `documents/`. Start at the [Engineering Documentation Index](documents/README.md) for:

- **Guides:** Environment & Server/Client boundaries, Motion & Reduced-Motion architecture, i18n routing, and Automated Testing.
- **ADRs:** Key architectural decisions, alternatives considered, and trade-offs.
- **Plans & Reports:** Approved feature plans and performance/accessibility audits.

## Deployment

Production deployments are hosted on **Vercel** and restricted to the `main` branch via `vercel.json` (`ignoreCommand`). Development happens on `dev` and merges into `main` through pull requests once CI checks pass.

## Next Steps

Planned milestones ordered by engineering dependencies, with engineering documentation and ADRs updated alongside each feature:

- [x] **1. Baseline Engineering Docs & ADRs:** Document existing patterns (`src/env.ts` and `src/app/[lang]/layout.tsx` env usage, motion and reduced-motion architecture with `src/hooks/use-prefers-reduced-motion.ts`) and record baseline ADRs for core architectural choices.
- [x] **2. Technical SEO:** Add `sitemap.ts`, `robots.ts`, JSON-LD structured data, and dynamic localized Open Graph / Twitter images (plus `manifest.ts` and `/llms.txt` AI discovery).
- [x] **3. Analytics & Speed Insights:** Add privacy-friendly, cookieless Vercel Web Analytics and Speed Insights telemetry.
- [~] **4. A/B Testing *(Deferred)*:** Intentionally deferred for the current portfolio stage — see [ADR-0007](documents/adr/0007-defer-ab-testing-for-current-portfolio-stage.md).
- [ ] **5. Error Monitoring & Resilience Boundaries:** Add localized `not-found` and `error` / `global-error` boundaries alongside production error monitoring.
- [ ] **6. Security Headers & CSP:** Configure hardened HTTP security headers and a Content-Security-Policy covering all external scripts and telemetry endpoints.
