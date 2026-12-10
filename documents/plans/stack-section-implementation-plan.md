# Stack Section ("The Toolkit") Implementation Plan

- **Created at:** `2026-12-10T10:31:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the **Stack Section** (`#stack`) from Figma (`130:2` Desktop as main source of truth, `215:1013` Tablet, and `217:645` Mobile) featuring:

1. **Desktop-first 3-card Bento layout (without the `03 / THE TOOLKIT` eyebrow):**
   - **Section Header:** Top `1px` lime hairline divider (`bg-accent-subtle`), `<h2>` heading (`Tools I reach for when the idea gets real.`), and updated subtitle reflecting web, mobile, and backend (`A focused toolkit for shipping thoughtful, resilient products across web, mobile, and backend.`).
   - **Card 01 (`01 // CORE DAILY STACK`):** Wide left Bento card (`6/14` width on `lg+`, full width on `md`, stacked on mobile) with Figma's subtle lime-tinted radial dark surface gradient and 6 numbered tiles (`01`–`06`) in a `2×3` mobile / `3×2` tablet & desktop grid (`React`, `Next.js`, `React Native`, `Expo`, `TypeScript`, `Tailwind CSS`).
   - **Card 02 (`02 // DATA & BACKEND` — `Connectivity & Backend`):** `4/14` width on `lg+`, 8 balanced rows incorporating the requested backend stack:
     - `WebRTC` — `VIDEO / AUDIO`
     - `WebSockets` — `REALTIME`
     - `SQLite Sync` — `OFFLINE-FIRST`
     - `React Query` — `CACHE / SYNC`
     - `Orval / OpenAPI` — `TYPED CLIENTS`
     - `Node.js` — `FASTIFY / NESTJS`
     - `PostgreSQL` — `RELATIONAL DB`
     - `Docker` — `CONTAINERS`
   - **Card 03 (`03 // SYSTEMS & QUALITY` — `Craft & Confidence`):** `4/14` width on `lg+`, 8 balanced rows incorporating CI/CD:
     - `Design Systems` — `TOKENS & UI`
     - `Motion` — `SPRING PHYSICS`
     - `Vitest & Jest` — `UNIT / MSW`
     - `Playwright` — `WEB E2E`
     - `Maestro` — `MOBILE E2E`
     - `MVVM Modules` — `ARCHITECTURE`
     - `i18next` — `MULTI-LOCALE`
     - `GitHub Actions` — `CI / CD`
2. **Interactive Core tile cross-highlighting + subtle scroll-reveal entrance:**
   - **At rest:** 100% visually faithful to Figma `130:2` — all 3 cards and rows at full opacity.
   - **On hover or click of any Core tile (`01`–`06`):** Clicking toggles/pins the tile (`aria-pressed="true"`, `Escape` or second click clears); hovering previews the highlight without requiring a click. The active Core tile gains a lime border/surface accent, related rows in Cards 02 and 03 illuminate (lime right-hand mono tag + subtle surface tint), and unrelated rows gently dim (`opacity-35`).
   - **Scroll-reveal:** Subtle `motion/react` `whileInView` entrance stagger on the 3 Bento cards, automatically disabled when `prefers-reduced-motion` is enabled.
3. **Full EN / PT-BR localization:**
   - Translates section heading, subtitle, card eyebrows and titles, Core tile roles, right-hand mono tags, and accessible labels in `pt-br.json`, while keeping technology names (`React`, `Next.js`, `React Native`, `Expo`, `TypeScript`, `Tailwind CSS`, `WebRTC`, `WebSockets`, `SQLite Sync`, `React Query`, `Orval / OpenAPI`, `Node.js`, `PostgreSQL`, `Docker`, `Fastify`, `NestJS`, `Motion`, `Vitest & Jest`, `Playwright`, `Maestro`, `MVVM`, `i18next`, `GitHub Actions`) in English.
4. **Accessibility & WCAG AA compliance:**
   - Sequential heading hierarchy (`<h2>` section heading, `<h3>` card titles, semantic button labels for Core tiles).
   - Keyboard-accessible Core tile buttons (`type="button"`, `aria-pressed`, `focus-visible` lime ring, `Escape` to clear pinned selection, and `aria-live="polite"` status announcement for screen readers when a Core tile filter is pinned).
   - Right-hand mono tags use `type-mono-micro` (`12px`) with `text-secondary` (`#a1a1aa`) at rest and `text-accent` (`#a3e635`) when highlighted for WCAG AA contrast on `#0d0f0d`.

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions from design alignment:**
> - **Omit `03 / THE TOOLKIT` eyebrow** across all breakpoints (matching Desktop `130:2`).
> - **3-card Bento layout preserved** with balanced **8 rows** in Card 02 (`02 // DATA & BACKEND` — `Connectivity & Backend`, adding `Node.js` → `FASTIFY / NESTJS`, `PostgreSQL`, and `Docker`) and **8 rows** in Card 03 (`03 // SYSTEMS & QUALITY` — `Craft & Confidence`, adding `GitHub Actions` → `CI / CD`).
> - **Interactive Core tile cross-highlighting + subtle scroll-reveal:** Hovering or clicking any Core tile illuminates related tools across Cards 02 and 03 and dims unrelated rows; respects `prefers-reduced-motion`.
> - **Subtitle & PT-BR localization:** Subtitle broadened to cover web, mobile, and backend; all headings, eyebrows, tile roles, and right-hand mono tags localized to PT-BR while keeping technology names in English.

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/stack-section-implementation-plan.md`
Save this approved plan in `documents/plans/` before starting implementation, per `AGENTS.md`, and update its status to `Implemented` once the work is completed.

---

### Styling Token Utility (`src/app/`)

#### [MODIFY] `src/app/globals.css`
Add `.stack-core-surface` matching the Figma `130:12` radial lime-tinted dark gradient (`radial-gradient(ellipse at 39% 39%, #141e0d 0%, #0a0b0b 100%)`).

---

### Internationalization Dictionaries (`src/i18n/dictionaries/`)

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add the complete `stack` namespace in EN and PT-BR.

---

### Modular Stack Section Components (`src/components/stack/`)

- `src/components/stack/stack-data.ts` — Typed Core/Secondary IDs, `CORE_STACK_RELATIONS` map, helper `isRelatedStackItem`, and reveal transition constants.
- `src/components/stack/stack-core-tile.tsx` — Interactive Core tile button (`aria-pressed`) with named click/hover handlers.
- `src/components/stack/stack-core-card.tsx` — Card 01 (`01 // CORE DAILY STACK`) with `.stack-core-surface`, responsive `2×3` / `3×2` grid, and `whileInView` reveal.
- `src/components/stack/stack-list-row.tsx` — Tool row (`<li>`) supporting default, highlighted, and dimmed states.
- `src/components/stack/stack-category-card.tsx` — Reusable card for Card 02 (`Connectivity & Backend`) and Card 03 (`Craft & Confidence`).
- `src/components/stack/stack-bento.tsx` — Responsive 3-card Bento grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-14`) orchestrating hover/pin cross-highlighting, `Escape` reset, `aria-live="polite"` status, and `useReducedMotion()`.
- `src/components/stack/stack-section.tsx` — Server Component assembling `#stack`.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
Render `<StackSection dict={dict.stack} />` after `<WorkSection dict={dict.work} />` and update `PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(4)` with `formatSectionIndex(index + 4)`.

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `pnpm run lint`
- Run `pnpm run test:run`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 co-located test files for `src/components/stack/*` will be written once you confirm the Stack section is complete and explicitly request the testing phase.
