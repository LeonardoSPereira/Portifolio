# Performance & Accessibility Audit Report

- **Date:** `2026-12-10T11:57:22-03:00`
- **Status:** `Open`
- **Previous Baseline:** [performance-and-accessibility-audit-2026-12-09.md](file:///Users/leonardospereira/Documents/programming/portifolio/documents/reports/performance-and-accessibility-audit-2026-12-09.md)
- **Targets:** `http://localhost:3000/en-us` (Desktop `1512×772` & Mobile `375×812` unthrottled + throttled `Slow 4G` / `4× CPU` + `prefers-reduced-motion: reduce`) and `http://localhost:3000/pt-br` (Mobile `375×812` unthrottled + throttled `Slow 4G` / `4× CPU`)
- **Environment:** Next.js dev server (`next dev` / Turbopack on `localhost:3000`), Chrome DevTools MCP (`performance_start_trace`, `performance_analyze_insight`, `lighthouse_audit`, `emulate`, Performance API)

> [!NOTE]
> **Measurement Notes:**
> 1. Dev-mode (`next dev`) serves unminified chunks plus HMR/DevTools runtime (`~1.51 MB` cold transfer / `8.10 MB` decoded JS). Production transfer sizes and TBT should be re-verified against `pnpm build && pnpm start`.
> 2. Chrome DevTools MCP's `lighthouse_audit` excludes the Lighthouse Performance category by design (it covers Accessibility, Best Practices, SEO, and Agentic Browsing). All Core Web Vitals, LCP subparts, Long Tasks, TBT, and frame-jank metrics below were captured directly via Chrome DevTools Performance Traces and the browser Performance API.

---

## Executive Delta vs. 2026-12-09 Baseline

| Area | 2026-12-09 Baseline | 2026-12-10 Rerun (Amplified Mobile) | Status / Delta |
| --- | --- | --- | --- |
| **Sections Audited** | `#home`, `#about` (others placeholders) | Full page: `#home`, `#about`, `#work`, `#stack`, `#approach`, `#contact`, `<footer>` | Expanded coverage |
| **Desktop A11y (Lighthouse)** | `96` (`54` passed, `1` failed — `7` nodes) | **`97`** (`61` passed, `1` failed — **`15` nodes**) | Score `+1`, but **+8 new contrast failures** in `#work` inactive tabs |
| **Mobile A11y (Lighthouse)** | `97` (`55` passed, `1` failed — `7` nodes) | **`97`** (`60` passed, `1` failed — **`15` nodes**) | Identical 15 contrast nodes on both `/en-us` and `/pt-br` |
| **Desktop LCP (unthrottled)** | `350 ms` (`73 ms` TTFB + `277 ms` render) | `399 ms` (`125 ms` TTFB + `274 ms` render) | Stable (`< 2.5 s` Good) |
| **Mobile LCP (unthrottled)** | *Not measured* | **`384 ms`** (`105 ms` TTFB + `279 ms` render) | New baseline (LCP shifts from `<h1>` to Hero `<p>`) |
| **Mobile LCP (`Slow 4G` + `4× CPU`)** | *Not measured* | **`2,039 ms`** (`/en-us`) / **`2,090 ms`** (`/pt-br`) | Good (`< 2.5 s`), but **`72–73%` Element Render Delay** (`1.48–1.53 s`) |
| **Mobile Cold-Load TBT (`Slow 4G` + `4× CPU`)** | *Not measured* | **`459 ms`** (`6` Long Tasks, `759 ms` total, `167 ms` max) | **Needs Improvement** (`> 200 ms` Good threshold) |
| **Mobile `#about` `SwappingText` (`4× CPU`)** | *Not measured* | `0.00` CLS, **`1` Long Task (`102 ms` / `52 ms` TBT)**, **`1` janky frame (`109 ms`)** | No layout shift, minor CPU spike on swap |
| **`prefers-reduced-motion: reduce`** | *Not tested* | Hero: **PASS** (`0` running) / About `SwappingText`: **FAIL** (still swaps) | **New regression / gap found** |
| **Mobile Drawer (`HeaderMobileDrawer`)** | *Not tested* | Focus trap & `Escape` restore **PASS**; social links **`16 px` tall** | **New WCAG 2.2 AA tap-target failure** (`< 24 px`) |
| **Client Bundle (`zod` v4)** | `1.42 MB` decoded | `1.45 MB` decoded (`173.5 kB` encoded) | Still present in client bundle |

---

## Test Matrix (Expanded)

| Pass | URL | Viewport & Conditions | Focus |
| --- | --- | --- | --- |
| **1** | `http://localhost:3000/en-us` | Desktop (`1512×772`), unthrottled | Console/Network inventory, Reload Trace, `#about` CLS, Lighthouse, A11y Tree, Contrast, Keyboard Tab, Tap Targets |
| **2** | `http://localhost:3000/en-us` | Mobile (`375×812`, DPR 3, touch), unthrottled | Mobile Reload Trace, `#about` CLS, Mobile Lighthouse, Overflow, Tap Targets, `HeaderMobileDrawer` interaction |
| **3** | `http://localhost:3000/en-us` | Mobile (`375×812`, touch), **`Slow 4G` + `4× CPU`**, `ignoreCache: true` + `prefers-reduced-motion: reduce` | Cold-load CWV & LCP 4-subpart breakdown, Long Tasks / TBT, Render-blocking critical path, `#about` `4× CPU` jank, Reduced-motion compliance |
| **4** | `http://localhost:3000/pt-br` | Mobile (`375×812`, touch), unthrottled Lighthouse + **`Slow 4G` + `4× CPU`** cold trace | Localized Mobile Lighthouse, Throttled CWV/LCP, `html[lang="pt-BR"]`, Localized ARIA, Overflow & PT-BR CTA sizing |

---

## Lighthouse Summary

| Category | Desktop (`/en-us`) | Mobile (`/en-us`) | Mobile (`/pt-br`) |
| --- | ---: | ---: | ---: |
| **Accessibility** | **97** (`61` passed, `1` failed) | **97** (`60` passed, `1` failed) | **97** (`60` passed, `1` failed) |
| **Best Practices** | **100** | **100** | **100** |
| **SEO** | **100** | **100** | **100** |
| **Agentic Browsing** | **100** | **100** | **100** |

---

## 1. Performance Audit (Desktop & Amplified Mobile)

### Console & Network Health (`/en-us`)
- **Console Errors / Warnings / Browser Issues:** `0` errors, `0` warnings, `0` browser issues (only benign dev `[HMR] connected` logs).
- **Network Requests:** `37` localhost requests (`100%` HTTP `200`/`304`, **0 failed requests**).
- **Cold-Load Transfer (`Slow 4G`, `ignoreCache: true`):** `1,506,656 B` (**1.51 MB**).
- **Fonts (`.woff2`):** `4` app fonts (`22.3 kB`, `9.6 kB`, `9.5 kB`, `37.0 kB`) + `1` dev-only Next.js devtools font (`geist-latin.woff2`, `28.4 kB`).
- **Images:**
  - `logo.svg`: `547 B` encoded / `1.1 kB` decoded.
  - `/_next/image?url=...&w=640&q=75` (About portrait): `27.5 kB` encoded / `27.8 kB` transferred (`815.8 ms` initial fetch).
- **CSS:** `1` render-blocking stylesheet — **`13.7 kB` encoded / `90.0 kB` decoded** (up from `28.4 kB` decoded on 2026-12-09).
- **JS Chunks (dev mode, unminified):** `28` chunks totaling **`1.37 MB` encoded / `8.10 MB` decoded**. Largest non-framework client chunks:
  - **`zod` v4 (3 chunks combined):** **`173.5 kB` encoded / `1,452.5 kB` decoded** (`core` `666.4 kB` + `locales` `468.6 kB` + `classic` `317.5 kB`)
  - **`motion-dom`:** **`101.5 kB` encoded / `666.3 kB` decoded** (+ `framer-motion`: `24.5 kB` encoded / `208.1 kB` decoded)
  - **`@base-ui/react`:** **`71.9 kB` encoded / `713.2 kB` decoded**

### Core Web Vitals & Mobile Stress-Test Matrix

| Metric | Desktop `/en-us` (Unthrottled) | Mobile `/en-us` (Unthrottled) | Mobile `/en-us` (`Slow 4G` + `4× CPU`, Cold) | Mobile `/pt-br` (`Slow 4G` + `4× CPU`, Cold) | Threshold (Good) |
| --- | ---: | ---: | ---: | ---: | --- |
| **TTFB** | `125 ms` | `105 ms` | `564 ms` | `564 ms` | `≤ 800 ms` |
| **FCP** | `400 ms` | `384 ms` | `2,040 ms` | `2,092 ms` | `≤ 1,800 ms` |
| **LCP** | `399 ms` | `384 ms` | **`2,039 ms`** | **`2,090 ms`** | `≤ 2,500 ms` |
| **LCP Element** | Hero `<h1>` `<span class="block">` | Hero lead `<p>` | Hero lead `<p>` | Hero lead `<p>` | — |
| **LCP: TTFB Share** | `125 ms` (`31.3%`) | `105 ms` (`27.3%`) | `564 ms` (`27.7%`) | `564 ms` (`27.0%`) | `~40%` |
| **LCP: Element Render Delay** | `274 ms` (`68.7%`) | `279 ms` (`72.7%`) | **`1,475 ms` (`72.3%`)** | **`1,526 ms` (`73.0%`)** | `< 10%` |
| **CLS (Initial Load)** | `0.00` | `0.00` | `0.00` | `0.00` | `≤ 0.10` |
| **CLS (`#about` 3.7s `SwappingText`)** | `0.0003` (`11` micro-shifts) | `0.00` | `0.00` | — | `≤ 0.10` |
| **Cold-Load Long Tasks** | — | — | **`6` tasks (`759 ms` total, `167 ms` max)** | — | `0` |
| **Cold-Load TBT** | — | — | **`459 ms`** | — | `≤ 200 ms` |
| **`#about` `SwappingText` Main-Thread** | `0` Long Tasks | `0` Long Tasks | **`1` Long Task (`102 ms` / `52 ms` TBT), `1` janky frame (`109 ms`)** | — | `0` janky frames |

### Mobile Performance Bottleneck Analysis (`Slow 4G` + `4× CPU`)
1. **Element Render Delay dominates Mobile LCP (`72–73%`, `1.48–1.53 s`):**
   - Because the LCP element is text (Hero lead `<p>` on mobile), there is no image resource load delay; instead, rendering waits on the **render-blocking stylesheet** (`647 ms` total duration: queued at `1,263 ms`, completed at `1,910 ms`), producing a **`1,909 ms` critical-path latency** (`NetworkDependencyTree`) and pushing FCP (`2.04–2.09 s`) slightly past the `1.8 s` Good threshold.
2. **High Cold-Load Total Blocking Time (`459 ms` TBT):**
   - `6` Long Tasks fired during cold load (`109 ms`, `153 ms`, `58 ms`, `167 ms`, `165 ms`, `107 ms`), driven by hydrating and parsing heavy client-side JS bundles (`zod` v4 + `motion-dom` / `framer-motion` + `@base-ui/react`, plus dev-mode unminified overhead).
3. **`SwappingText` CPU Spike Under `4× CPU` Throttling:**
   - While layout stability is excellent on mobile (`0.00` CLS), the character-split transition triggered `1` Long Task (`102 ms`) and `1` dropped/janky rAF frame (`109 ms` > `33.4 ms`).
4. **Trace Insights:**
   - `RenderBlocking`: `[root-of-the-server]__...css` (`647 ms` on Slow 4G + 4× CPU; `145 ms` unthrottled).
   - `LegacyJavaScript`: `14.6 kB` (`8.7 kB` on mobile throttled) wasted bytes in Next.js polyfills (`Array.prototype.at/flat/flatMap`, `Object.fromEntries/hasOwn`, `String.prototype.trimStart/trimEnd`).
   - `CLSCulprits`: `0.0000` micro-cluster from dev-only `geist-latin.woff2` (not present in production).

---

## 2. Accessibility & Mobile Ergonomics Audit

### Passing Checks
- **Document & i18n:** `<html lang="en-US">` / `<html lang="pt-BR">` and localized `<title>` (`Leonardo Pereira — Portfolio` / `Leonardo Pereira — Portfólio`) verified.
- **Landmarks:** `<header>` (`banner`), `<nav>` (`Primary navigation` / `Navegação principal`), `<main>`, `5 × <section>` regions (`#about`, `#work`, `#stack`, `#approach`, `#contact` via `aria-labelledby`), `<footer>` (`contentinfo`) + footer `<nav>` (`Social and contact links` / `Links sociais e de contato`).
  - *Minor gap:* `<section id="home">` has no `aria-label` or `aria-labelledby` (not exposed as a named `region`).
- **Heading Hierarchy:** Clean `h1` → `h2` → `h3` → `h4` with zero skipped levels.
- **Keyboard Navigation & Focus:** Logical `Tab` order across header, Hero CTA, and `#work` roving-tabindex tabs (`tabIndex=0` on active tab, `-1` on inactive tabs). Visible `:focus-visible` outlines (`2px solid #f4f4f5`, `4px` offset on logo).
- **Mobile Drawer (`HeaderMobileDrawer`) Focus Management:** Opening moves focus inside the dialog (`insideDialog: true`); pressing `Escape` dismisses the drawer and restores focus to the trigger button.
- **Mobile Horizontal Overflow (`375×812`):** `0` overflow on both `/en-us` and `/pt-br` (`scrollWidth === innerWidth === 375`).

### Reduced-Motion Check (`prefers-reduced-motion: reduce`, Mobile `375×812`)
- **Hero Ambient Animations:** **PASS** — All `66` Hero animations (`hero-star-twinkle`, etc.) paused (`0` running animations on page).
- **About `SwappingText`:** **FAIL** — Did **not** remain static; continued swapping `pilot.` → `gamer.` over `3.6 s` despite `matchMedia('(prefers-reduced-motion: reduce)').matches === true`.

### Color Contrast (WCAG AA — 15 Failing Nodes)

| Token / Element | Computed Pair | Ratio | WCAG AA (`4.5:1`) |
| --- | --- | ---: | --- |
| **`--color-text-muted` on canvas** | `#71717a` on `#090a09` | **4.10:1** | **FAIL** (`7` nodes in `#about`) |
| **Inactive `#work` tab index (`span.text-accent` dimmed)** | `#5f8422` on `#0b0c0b` | **4.48:1** | **FAIL** (`02`, `03` tabs) |
| **Inactive `#work` tab description (`p.type-body-small` dimmed)** | `#5e5e62` on `#0b0c0b` | **3.03:1** | **FAIL** (`#work` inactive tabs) |
| `--color-text-secondary` on canvas | `#a1a1aa` on `#090a09` | 7.74:1 | Pass (AAA) |
| `--color-text-primary` on canvas | `#f4f4f5` on `#090a09` | 18.04:1 | Pass (AAA) |
| `--color-text-accent` on canvas | `#a3e635` on `#090a09` | 13.15:1 | Pass (AAA) |
| `--color-text-on-accent` on accent | `#090a09` on `#a3e635` | 13.15:1 | Pass (AAA) |

#### All Failing Lighthouse `color-contrast` Groups (Both `/en-us` and `/pt-br`)
1. `#about` facts labels (`dt.text-muted`: `BASED IN` / `BASEADO EM`, `FOCUS` / `FOCO`, `LANGUAGES` / `IDIOMAS`) — `4.10:1`
2. `#about` telemetry heading (`p.type-mono-telemetry`: `TIMELINE // CAREER TRAJECTORY` / `LINHA DO TEMPO // TRAJETÓRIA PROFISSIONAL`) — `4.10:1`
3. `#about` timeline years (`ol.grid > li.flex > p.font-mono`: `2017 – 2021`, `2021`, `2023`) — `4.10:1`
4. `#work` inactive tab numbers (`button#work-tab-telehealth-video`, `button#work-tab-data-governance` → `span.text-accent`) — `4.48:1`
5. `#work` inactive tab descriptions (`button#work-tab-telehealth-video > p.type-body-small`, etc.) — `3.03:1`

### Tap Targets (Desktop & Mobile `375×812`)

| Control | Context | Measured Size (`W × H`) | WCAG 2.2 AA (`24×24`) | Mobile Guideline (`44×44`) |
| --- | --- | ---: | --- | --- |
| **Drawer Social Links (`GitHub`, `LinkedIn`)** | Mobile Drawer | **`66.1 × 16 px` / `82.8 × 16 px`** | **FAIL (`< 24 px`)** | **FAIL** |
| Language Switcher (`EN`, `PT`) | Desktop & Mobile Drawer | `36.7 × 24 px` | Pass (minimum) | Below 44px |
| Header Logo | Mobile | `146.6 × 28 px` | Pass | Below 44px |
| Hero CTA (`Explore selected work` / `Explorar projetos selecionados`) | Desktop & Mobile | `173.2 × 29 px` / `231.6 × 29 px` | Pass | Below 44px |
| Mobile Header Language Toggle & Menu Button | Mobile Header | `36 × 36 px` | Pass | Below 44px |
| Mobile Drawer Close Button | Mobile Drawer | `36 × 36 px` | Pass | Below 44px |
| Mobile Drawer Nav Links (`01`–`06`) | Mobile Drawer | `240.3 × 54 px` | Pass | **PASS** |
| Mobile Drawer CTA (`Send a transmission`) | Mobile Drawer | `240.3 × 44 px` | Pass | **PASS** |

---

## 3. Prioritized Follow-Up Action Items

- [ ] **[High — Accessibility / WCAG AA Contrast]** Lighten `--color-text-muted` in `src/app/globals.css` from `#71717a` (`4.10:1`) to `#82828c` (~`5.1:1` on `#090a09`) and raise the contrast of inactive `#work` tab numbers (`4.48:1`) and descriptions (`3.03:1`) instead of dimming them via low opacity. Fixes all **15** Lighthouse `color-contrast` failures to reach **100/100** Accessibility.
- [ ] **[High — Accessibility / Reduced Motion]** Honor `prefers-reduced-motion: reduce` inside `#about`'s `SwappingText` component so it stops cycling words and renders statically on the first phrase (matching Hero ambient animations).
- [ ] **[High — Accessibility / WCAG 2.2 AA Tap Targets]** Add vertical padding to `HeaderMobileDrawer` social links (`GitHub`, `LinkedIn`) so their height increases from `16 px` to at least `36–44 px` (clearing the `24 px` WCAG 2.2 AA minimum).
- [ ] **[High — Mobile Performance / TBT & Client Bundle]** Keep `src/env.ts` (`zod` v4: `173.5 kB` encoded / `1.45 MB` decoded in dev) out of `'use client'` modules by passing public social/contact URLs as props from a Server Component, and audit whether `@base-ui/react` and `framer-motion` / `motion-dom` usage can be narrowed or dynamically imported for below-the-fold sections to bring mobile `Slow 4G + 4× CPU` TBT (`459 ms`) below `200 ms`.
- [ ] **[Medium — Mobile Performance / Production Verification]** Run `pnpm build && pnpm start` separately and re-run the `Slow 4G + 4× CPU` mobile trace + Lighthouse Performance pass to establish true minified production numbers for FCP (`2.04–2.09 s` dev), LCP (`2.04–2.09 s` dev), TBT (`459 ms` dev), and CSS critical-path latency (`1.91 s` dev).
- [ ] **[Medium — Accessibility]** Add a localized `.sr-only focus:not-sr-only` **"Skip to main content"** link in the layout targeting `<main id="main">` as the first focusable element, and add an accessible label (`aria-labelledby`) to `<section id="home">`.
- [ ] **[Low — Mobile Ergonomics]** Expand mobile touch targets for the header language toggle, menu button, and drawer close button (`36×36 px` → `44×44 px`), and add vertical padding to the Hero CTA (`29 px` → `40–44 px`) and `EN`/`PT` switcher (`24 px` → `28–32 px`).
