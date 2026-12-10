# Performance & Accessibility Remediation Plan

- **Created:** `2026-12-10T13:39:04-03:00`
- **Status:** `Implemented`
- **Source Audit:** [performance-and-accessibility-audit-2026-12-10.md](file:///Users/leonardospereira/Documents/programming/portifolio/documents/reports/performance-and-accessibility-audit-2026-12-10.md)

---

## Goal Description

Remediate every accessibility, reduced-motion, mobile ergonomics, and client-bundle performance issue identified in the 2026-12-10 Chrome DevTools desktop and amplified mobile audit:

1. **Eliminate all 15 Lighthouse `color-contrast` failures** (`97` → `100/100` Accessibility on both `/en-us` and `/pt-br`).
2. **Fix the `prefers-reduced-motion: reduce` regression** where `#about`'s `SwappingText` kept cycling words when reduced motion was enabled at runtime, and unify reduced-motion reactivity across all interactive sections.
3. **Fix WCAG 2.2 AA tap-target failures** (`16 px` mobile drawer social links) and upgrade mobile header/CTA touch targets toward `44×44 px`.
4. **Add a localized "Skip to main content" link** and expose `<section id="home">` as a named landmark region.
5. **Eliminate `zod` v4 (`173.5 kB` encoded / `1.45 MB` decoded in dev) from the client JS bundle** to reduce mobile cold-load TBT (`459 ms` under `Slow 4G + 4× CPU`), and pause off-screen `SwappingText` cycles when `#about` is outside the viewport.

---

## Proposed Changes

### 1. WCAG AA Color Contrast (`globals.css` & `#work` Tabs)
- **`src/app/globals.css`:** Update `--color-text-muted` from `#71717a` (`4.10:1` on `#090a09`) to `#82828c` (`5.21:1` on `#090a09`, `5.18:1` on `#0b0c0b`).
- **`src/components/work/work-project-card.tsx`:** Replace `opacity-55 hover:opacity-85` on inactive `<button role="tab">` cards with explicit contrast-safe surface, border, and text tokens (`bg-surface/70 hover:bg-glass`, `text-accent/85`, `text-subtle`, `text-muted`).

### 2. Reactive `prefers-reduced-motion` Hook & `SwappingText` Optimization
- **`src/hooks/use-prefers-reduced-motion.ts` (New):** SSR-safe `useSyncExternalStore` hook subscribing to `window.matchMedia('(prefers-reduced-motion: reduce)')` `change` events.
- **`src/components/ui/swapping-text.tsx`:** Switch to `usePrefersReducedMotion()` and pause/render static when out of viewport via `useInView`.
- **`src/components/work/work-showcase.tsx`, `src/components/approach/approach-stage.tsx`, `src/components/stack/stack-bento.tsx`:** Switch from `motion/react`'s `useReducedMotion()` + `isMounted` state to `usePrefersReducedMotion()`.

### 3. Skip-to-Main Link & `#home` Landmark
- **`src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`:** Add `header.skipToMain`.
- **`src/app/[lang]/layout.tsx`:** Render a localized `.sr-only focus:not-sr-only` skip link (`href="#main"`) before `<SiteHeader />`.
- **`src/app/[lang]/page.tsx`:** Add `id="main"` and `tabIndex={-1}` on `<main>`.
- **`src/components/hero/hero-section.tsx`:** Add `id="home-heading"` on `<h1>` and `aria-labelledby="home-heading"` on `<section id="home">`.

### 4. Client Bundle Hygiene (Remove `zod` v4 from Client Chunks)
- **`src/app/[lang]/layout.tsx`:** Read `env.NEXT_PUBLIC_GITHUB_URL`, `env.NEXT_PUBLIC_LINKEDIN_URL`, and `env.NEXT_PUBLIC_CONTACT_EMAIL` on the server and pass `contactLinks` to `<SiteHeader />`.
- **`src/components/header/site-header.tsx`:** Forward `contactLinks` to `<HeaderMobileDrawer />`.
- **`src/components/header/header-mobile-drawer.tsx`:** Remove `import { env } from '@/env'` and read URLs/email from `contactLinks`.

### 5. WCAG 2.2 AA & Mobile Ergonomics Tap Targets
- **`src/components/header/header-mobile-drawer.tsx`:** Expand social links (`GitHub`, `LinkedIn`) to `min-h-11 px-3` (`44 px` height) and menu trigger/close buttons from `size-9` (`36 px`) to `size-11` (`44 px`).
- **`src/components/language-switcher.tsx`:** Expand compact toggle from `size-9` (`36 px`) to `size-11` (`44 px`) and expanded links to `min-h-8 py-1.5` (`32 px` height).
- **`src/components/hero/hero-section.tsx`:** Expand Hero CTA hit area to `min-h-11 justify-center py-2` (`44 px` height).

---

## Verification & Deferred Automated Test Scenarios

### Verification
- `pnpm run lint` and `npx tsc --noEmit`.
- Chrome DevTools re-audit: Lighthouse `100/100` Accessibility (`0` contrast failures), `0` `zod` client chunks, reduced-motion live toggle pass on Hero and `SwappingText`, skip-link & `#home` landmark verification, `44 px` tap targets, and throttled mobile (`Slow 4G` + `4× CPU`) comparison.
- Production build (`pnpm build && pnpm start`) to be run separately by the developer when ready.

### Proposed Automated Tests (Deferred Until Feature Confirmation)
- `src/hooks/use-prefers-reduced-motion.dom.test.ts`
- Updates to co-located tests for `swapping-text`, `work-project-card`, `header-mobile-drawer`, `site-header`, `language-switcher`, `hero-section`, `layout`, and `page` + `pnpm run test:coverage`.
