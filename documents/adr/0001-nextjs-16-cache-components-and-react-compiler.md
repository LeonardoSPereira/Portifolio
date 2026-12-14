# ADR-0001: Adopt Next.js 16 App Router with `cacheComponents`, `partialPrefetching`, and React Compiler

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The portfolio is a localized, content-rich single-page experience with interactive visual sections (Work showcase, Stack Bento, Approach trajectory) and dynamic elements such as the footer copyright year (`getCurrentYear()`). We wanted fast initial loads, strong SEO, minimal client JavaScript, and modern React/Next.js patterns without manual memoization boilerplate.

## Decision

Configure Next.js 16 App Router (`next.config.ts`) with:

- **`cacheComponents: true`** — Enables explicit `'use cache'` boundaries (such as `getCurrentYear()` in `src/components/contact/contact-data.ts`) alongside static `[lang]` route generation (`generateStaticParams`).
- **`partialPrefetching: true`** — Optimizes navigation prefetching behavior.
- **`reactCompiler: true`** — Enables `babel-plugin-react-compiler` for automatic React 19 memoization without scattering manual `useMemo`/`useCallback` calls.
- **Strict Server/Client boundary** — Keep `src/app/[lang]/layout.tsx` and `src/app/[lang]/page.tsx` as Server Components, isolating browser-only state and animations in leaf Client Components.

## Alternatives Considered

- **Static HTML export (`output: 'export'`):** Eliminates server runtime features such as `src/proxy.ts` locale negotiation (`Accept-Language` + `NEXT_LOCALE` cookie), dynamic OG image routes, and future server-side A/B experiment assignment.
- **Standard Next.js App Router without `cacheComponents` or React Compiler:** Requires either manual route-segment cache flags or manual memoization hooks across interactive components.

## Consequences

### Positive
- Fast server-rendered HTML with explicit, composable caching (`'use cache'`) and zero manual memoization clutter.
- Preserves full server and edge capabilities for upcoming milestones (dynamic OG images, analytics/A/B testing, security headers).

### Trade-offs & Mitigations
- `cacheComponents` requires explicit cache/suspense awareness whenever reading runtime data (cookies, headers, or `new Date()`). Keep runtime-only reads isolated in small, dedicated helpers or cached functions.
- Future features (such as A/B testing) must be designed to stay compatible with `cacheComponents` and static route shells.
