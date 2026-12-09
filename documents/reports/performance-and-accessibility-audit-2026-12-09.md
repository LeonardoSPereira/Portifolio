# Performance & Accessibility Audit Report

- **Date:** `2026-12-09T11:19:34-03:00`
- **Status:** `Open`
- **Targets:** `http://localhost:3000/en-us` (desktop `1512×772` & mobile `375×812`) and `http://localhost:3000/pt-br` (mobile `375×812`)
- **Environment:** Next.js dev server (`localhost:3000`), Chrome DevTools + Lighthouse + Performance Trace

---

## How This Audit Was Conducted (Reproducible Methodology)

Use the steps below to repeat this exact baseline audit or expand it as new sections and optimizations are added.

### Prerequisites
1. Start the local Next.js app on `http://localhost:3000` (`pnpm dev` for development baselines, or `pnpm build && pnpm start` for production performance baselines).
2. Open Google Chrome and ensure remote debugging is enabled at `chrome://inspect/#remote-debugging` so Chrome DevTools MCP / the browser agent can attach via `DevToolsActivePort`.
3. Use a clean tab and clear/preserve console & network logs before each navigation pass.

### Test Matrix
| Pass | URL | Viewport | Focus |
| --- | --- | --- | --- |
| 1 | `http://localhost:3000/en-us` | Desktop (`1512×772`) | Lighthouse, Performance Trace, Network/Console, A11y Tree, Contrast, Keyboard Tab order, Desktop tap targets |
| 2 | `http://localhost:3000/en-us` | Mobile (`375×812`) | Mobile tap targets, horizontal overflow (`scrollWidth <= innerWidth`), responsive layout |
| 3 | `http://localhost:3000/pt-br` | Mobile (`375×812`) | Mobile Lighthouse, `html[lang="pt-BR"]`, localized landmarks/ARIA, horizontal overflow on longer PT-BR copy (`"parte fã de automobilismo."`) |

### Step-by-Step Procedure

#### A. Performance Checks
1. **Console & Browser Issues:** Inspect all console messages with `includePreservedMessages: true`, checking for runtime errors, warnings, and native Chrome browser issues (`types: ["issue"]`).
2. **Network Inventory:** Inspect all app network requests after full page load, verifying HTTP status codes (0 `4xx`/`5xx`), font files (`.woff2`), image formats/dimensions, CSS payload, and largest JS chunks.
3. **Core Web Vitals & Performance Trace:**
   - Record a Chrome DevTools performance trace on navigation (`reload`) to capture `TTFB`, `FCP`, `LCP` (element + breakdown), `Long Tasks`, and Trace Insights (`LegacyJavaScript`, `RenderBlocking`).
   - Capture initial-load `CLS` via `PerformanceObserver` (`layout-shift`), then scroll to `#about` and observe for ~`3.6 s` while `SwappingText` cycles (`pilot.` → `gamer.`) to measure animation-induced layout shifts.
4. **Lighthouse Audit:** Run Lighthouse in `navigation` mode on both Desktop (`/en-us`) and Mobile (`/pt-br`) to capture scores and failing audit selectors.

#### B. Accessibility Checks
1. **Automated Baseline:** Extract failing Lighthouse accessibility audits (selectors, snippets, and contrast ratios) from the JSON report.
2. **Accessibility Tree & Landmarks:** Capture the full accessibility snapshot (`take_snapshot`) and verify:
   - Document attributes (`<html lang>`, localized `<title>`).
   - Landmark roles (`banner`, `navigation` with localized `aria-label`, `main`, `region` with `aria-labelledby`).
   - Sequential heading hierarchy (`h1` → `h2` → `h3`, zero skipped levels).
   - Decorative elements (`aria-hidden="true"`), zero unlabeled SVGs, Hero `.sr-only` tech list, and About `.sr-only` full `h2` + `<dl>` facts + `<ol>` timeline.
3. **Computed Color Contrast:** Evaluate computed foreground/background RGB values via `evaluate_script` for all semantic text tokens (`--color-text-muted`, `--color-text-secondary`, `--color-text-primary`, `--color-text-accent`, `--color-text-on-accent`) against `--color-bg-canvas` (`#090a09`) and `--color-bg-accent` (`#a3e635`), checking WCAG AA thresholds (`4.5:1` normal text, `3:1` large text).
4. **Keyboard Navigation & Focus Visibility:** Press `Tab` sequentially across all focusable elements, verifying logical DOM order (`tabIndex: 0`), absence of keyboard traps, and visible `:focus-visible` outlines.
5. **Tap Targets & Mobile Overflow:** Measure `getBoundingClientRect()` (`width × height`) of every visible link and button at Desktop and Mobile (`375×812`), and assert `document.documentElement.scrollWidth === window.innerWidth` on both `/en-us` and `/pt-br`.

### Ideas for Expanding the Next Audit
- **Production build pass:** Run against `pnpm build && pnpm start` (instead of `pnpm dev`) to measure minified production JS transfer sizes, real-world LCP/TBT, and verify whether `zod` is tree-shaken or eliminated from client chunks.
- **Throttled mobile pass:** Emulate `Slow 4G` network + `4× CPU` slowdown to stress-test Hero SVG/CSS animations, font loading, and `next/image` portrait loading (`NEXT_PUBLIC_PROFILE_PHOTO_URL`).
- **Reduced-motion pass:** Emulate `prefers-reduced-motion: reduce` in DevTools and verify Hero ambient animations pause and About `SwappingText` stays static on the first phrase.
- **Interactive state pass:** Open the mobile navigation drawer (`HeaderMobileDrawer`) via keyboard, verify focus trapping, `Escape` key dismissal, focus restoration, and tap targets inside the drawer; test language switching (`/en-us` ↔ `/pt-br`).
- **New sections coverage:** Extend checks to `#work`, `#stack`, `#approach`, `#contact`, and `<footer>` as they replace placeholders.

---

## Lighthouse Summary

| Category | Desktop (`/en-us`) | Mobile (`/pt-br`) |
| --- | ---: | ---: |
| **Accessibility** | **96** (`54` passed, `1` failed) | **97** (`55` passed, `1` failed) |
| **Best Practices** | **100** | **100** |
| **SEO** | **100** | **100** |
| **Agentic Browsing** | **100** | **100** |

---

## 1. Performance Audit

### Console & Network Health
- **Console Errors / Warnings / Issues:** `0` errors, `0` warnings, `0` browser issues (including preserved messages).
- **Network Requests (`/en-us`):** `36` app requests, **100% HTTP 200**, **0 failed requests**.
  - **Fonts:** 4 local Next.js `.woff2` files.
  - **Images:** 1 SVG logo (`128×128`).
  - **CSS:** 1 stylesheet (`28.4 KB` decoded).
  - **JS (dev mode, unminified):** 26 chunks (`7.74 MB` decoded). Largest non-framework client chunks:
    - `@base-ui/react`: `696.5 KB`
    - `motion-dom`: `650.7 KB`
    - **`zod` v4** (`core` `650.8 KB` + `locales` `457.6 KB` + `classic` `310.0 KB` ≈ `1.42 MB` decoded)

### Core Web Vitals & Load Timings (`/en-us`, unthrottled)

| Metric | Value | Notes |
| --- | --- | --- |
| **TTFB** | `71.8 ms` (Trace: `73 ms`) | Good |
| **FCP / FP** | `352 ms` | Good |
| **LCP** | `352 ms` (Trace: `350 ms`) | Element: Hero `<h1>` `<span class="block">Complex ideas.</span>` (`73 ms` TTFB + `277 ms` render delay) |
| **DOMContentLoaded / Load** | `290.2 ms` / `599.2 ms` | Good |
| **CLS (initial load)** | `0.0000` | Good |
| **CLS (`#about` scroll + 3.6s `SwappingText`)** | `0.0007` | 2 micro-shifts during `pilot.` → `gamer.` swap (well below `0.1` Good threshold) |
| **Long Tasks** | `1` task (`54 ms` total) | Minimal main-thread blocking |

### Trace Insights
- `LegacyJavaScript`: ~`14.6 kB` estimated wasted bytes in polyfills.
- `RenderBlocking`: `0 ms` estimated savings.

---

## 2. Accessibility Audit

### Passing Checks
- **Document & i18n:** `<html lang="en-US">` on `/en-us`, `<html lang="pt-BR">` on `/pt-br`, localized `<title>` (`Leonardo Pereira — Portfolio` / `Leonardo Pereira — Portfólio`).
- **Landmarks:** `<header>` (`banner`), `<nav>` with localized `aria-label` (`Primary navigation` / `Navegação principal`), `<main>`, `<section id="about" aria-labelledby="about-heading">` (`region`).
- **Heading Hierarchy:** Sequential with no skipped levels (`1 × H1`, `5 × H2`, `4 × H3` under `#about`).
- **Hero ARIA:** Ambient stage layers and decorative `<svg>`s use `aria-hidden="true"` (`0` unlabeled SVGs); `<ul class="sr-only">` exposes the 5 core technologies; logo `<img>` has `alt=""` inside labeled `<a>`.
- **About ARIA:** `section#about` uses `aria-labelledby="about-heading"`; `h2#about-heading` exposes the full static sentence via `.sr-only` while marking animated `SwappingText` `aria-hidden="true"`; Facts use `<dl>` (`3 dt / 3 dd`); Timeline uses `<ol>` (`4 li`).
- **Keyboard Focus:** 10 visible desktop focusable elements in logical DOM order (`tabIndex: 0`) with strong `:focus-visible` outlines (`2px solid #f4f4f5` with `4px` offset on logo; `2px solid #a3e635` with `2px` offset on nav links).
- **Mobile Horizontal Overflow (`375×812`):** `0` overflow on both `/en-us` and `/pt-br` (`scrollWidth === innerWidth === 375`).

### Color Contrast (WCAG AA)

| Token / Pair | Ratio | WCAG AA Normal (`4.5:1`) | WCAG AA Large (`3:1`) |
| --- | ---: | --- | --- |
| **muted `#71717a` on `#090a09`** | **4.10:1** | **FAIL** | Pass |
| secondary `#a1a1aa` on `#090a09` | 7.74:1 | Pass (AAA) | Pass |
| primary `#f4f4f5` on `#090a09` | 18.04:1 | Pass (AAA) | Pass |
| accent `#a3e635` on `#090a09` | 13.15:1 | Pass (AAA) | Pass |
| `#090a09` on accent `#a3e635` | 13.15:1 | Pass (AAA) | Pass |

#### Failing Nodes (7 flagged by Lighthouse on both `en-us` and `pt-br`)
1. `div.flex > dl.flex > div.flex > dt.font-mono` — `BASED IN`, `FOCUS`, `LANGUAGES` (`12px` bold, `#71717a` on `#090a09`)
2. `section#about > div.mx-auto > div.flex > p.type-mono-telemetry` — `TIMELINE // CAREER TRAJECTORY` (`12px` normal, `#71717a` on `#090a09`)
3. `div.flex > ol.grid > li.flex > p.font-mono` — `2017 – 2021`, `2021`, `2023` (`12px` bold, `#71717a` on `#090a09`)

### Tap Targets
- **Desktop:**
  - `EN` / `PT` links: `36.7 × 24 px` (meets WCAG 2.2 AA `24×24` minimum, tight vertically)
  - `Explore selected work`: `173.2 × 29 px`
  - Logo link: `152.6 × 32 px`
  - Nav links: `66.2–97 × 36 px`
- **Mobile (`375×812`):**
  - Logo: `146.6 × 28 px`
  - Language toggle: `36 × 36 px`
  - Menu button: `36 × 36 px`
  - Hero CTA: `173.2 × 29 px` (`en-us`) / `231.6 × 29 px` (`pt-br`)

---

## 3. Prioritized Follow-Up Action Items

- [ ] **[High — Accessibility / WCAG AA]** Lighten `--color-text-muted` in `src/app/globals.css` from `#71717a` (`4.10:1`) to `#82828c` (~`5.1:1` on `#090a09`) to fix all 7 Lighthouse `color-contrast` failures and reach **100/100** Accessibility.
- [ ] **[Medium — Accessibility]** Add a localized `.sr-only focus:not-sr-only` **"Skip to main content"** link in the layout targeting `<main id="main">` as the first focusable element.
- [ ] **[Low — Mobile Ergonomics]** Expand mobile touch targets for the header language toggle and menu button from `36×36 px` to `44×44 px`, and add vertical padding to the Hero CTA (`29px` → `40–44px`) and desktop `EN`/`PT` switcher (`24px` → `28–32px`).
- [ ] **[Low — Client Bundle Hygiene]** Keep `src/env.ts` (and therefore `zod` v4, ~`1.42 MB` decoded in dev) out of `'use client'` modules by passing public social/contact URLs as props from a Server Component.
