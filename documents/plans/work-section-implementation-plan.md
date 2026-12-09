# Selected Work Section ("Architecture") Implementation Plan

- **Created at:** `2026-12-09T11:42:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the **Selected Work Section** (`#work`) from Figma (`120:2` Desktop as main source of truth, `215:612` Tablet, `217:460` Mobile, `121:2` Dev Spec, and `121:64` Dataset) featuring:

1. **Interactive 5-project split stage with click-to-select & exact-ms pauseable auto-cycle:** Clicking any project card in the left-side list immediately selects that project and resets the cycle timer. Auto-advances every `4.6s` across all 5 projects (`01 → 02 → 03 → 04 → 05 → 01`) with a `4px` left-edge glowing lime progress bar (`4.25s` linear fill gliding between rows via Motion `layoutId`). Hovering any project selection card OR the active blueprint viewport card (or focusing inside via keyboard) pauses both the timer and progress bar at the exact elapsed millisecond; leaving resumes seamlessly.
2. **Protected Architecture Blueprint Viewport with sequential dot-by-dot cascade:** All 5 projects display the `PROTECTED` pill badge with a `lucide-react` `Lock` icon (no `NDA` prefix, no walkthrough CTA button). Switching projects cleanly replays the full cascade via `AnimatePresence mode="wait"`:
   - `01 // ENTRY` (`0.08–0.36s`) → 9 straight flow dots one-by-one (`0.36–0.82s`) → `02 // CORE RUNTIME` + orbital halo (`0.80–1.14s`) → both 11-dot curved branches in parallel (`1.14–1.62s`) → `03` & `04` branch cards opening together (`1.60–1.92s`), plus the 3-column Telemetry Footer.
3. **Full 4-node visibility on Mobile (`< md`):** On Tablet (`md..lg`), the full horizontal 4-node blueprint stacks above the 5 project cards; on Mobile (`< md`), all 4 architecture nodes stack vertically (`01 → 02 → 03 & 04`) with animated vertical dot connectors and the Telemetry Footer so mobile visitors see every highlight bullet from Desktop (`120:2`) without horizontal overflow.
4. **Top cosmic transition band with individual twinkling stars:** Reuses `.hero-star` GPU-composited twinkle keyframes from `src/app/globals.css` with a deterministic 24-star band, subtle top-right lime atmosphere glow, and faint orbital transition arc.
5. **Full EN / PT-BR localization (all 5 projects anonymized & protected):** Translates every user-facing string—including section heading, project titles, summaries, category labels, HUD prefixes/slugs, `PROTECTED` (`PROTEGIDO`), architecture node tags/titles/highlights, and telemetry labels/values—while keeping technology names (`Next.js`, `React Native`, `Expo`, `SQLite`, `WebRTC`, `WebSocket`, `MVVM`, `Jest`, `Maestro`, `i18next`, `TypeScript`, `React Query`, `Playwright`, `Orval OpenAPI + MSW`, `Vitest`, `nuqs`) in English. Project 05 is anonymized like Projects 01–04 (`AI Avatar Commerce Platform` / `Plataforma de Avatares IA`, slug `05_AI_AVATAR_COMMERCE` / `05_AVATARES_IA`).
6. **Accessibility & WCAG AA contrast compliance:** Implements WAI-ARIA `tablist` / `tab` / `tabpanel` with arrow-key navigation, `focus-within` pause, `prefers-reduced-motion` auto-cycle disable (rendering all blueprint nodes immediately without stagger), sequential heading hierarchy (`<h2>` section title, `<h3>` project titles, `<h4>` architecture node titles), and WCAG AA compliant text contrast (`text-secondary`/`text-primary`/`text-accent` on dark surfaces).

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions from design alignment:**
> - **Desktop (`120:2`) visual parity:** Omit both the section eyebrow above the heading and the hover-to-pause status hint text; keep hover-to-pause and `focus-within` pause active silently.
> - **All 5 projects anonymized & marked `PROTECTED`:** Every project—including Project 05 (anonymized as `AI Avatar Commerce Platform` / `Plataforma de Avatares IA` with slug `05_AI_AVATAR_COMMERCE` / `05_AVATARES_IA`)—displays the `PROTECTED` / `PROTEGIDO` badge with a lock icon (no `NDA` prefix, no walkthrough CTA button).
> - **Interactive selection & hover-to-pause:** Clicking any project card in the left list switches to that project and resets the cycle timer; hovering any project selection card OR the active blueprint viewport card (or `focus-within`) pauses the auto-cycle and progress bar at the exact elapsed millisecond.
> - **Mobile (`< md`) viewport:** Render all 4 architecture nodes stacked vertically (`01 → 02 → 03 & 04`) with animated dot connectors and the telemetry footer so mobile users see the full Desktop (`120:2`) architecture details.
> - **Graphics approach:** Export the static, non-animated blueprint dotted background as an SVG asset (`public/work-blueprint-grid.svg`, statically imported via `@assets/work-blueprint-grid.svg` into `next/image`). Use inline SVG + CSS for the animated orbital halo, 31 sequential flow dots, and twinkling stars (matching Hero's pattern), plus `lucide-react`'s `Lock` icon for the `PROTECTED` badge.
> - **PT-BR localization:** Translate everything—including HUD slugs (`01_FROTA_OFFLINE`, `02_TELEMEDICINA_VIDEO`, `03_GOVERNANCA_DADOS`, `04_AGRO_COMERCIO`, `05_AVATARES_IA`)—except technology names (`Next.js`, `WebRTC`, etc.).

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/work-section-implementation-plan.md`
Save this approved plan in `documents/plans/` before starting implementation, per `AGENTS.md`, and update its status to `Implemented` once the work is completed.

---

### Pauseable Auto-Cycle Hook (`src/hooks/`)

#### [NEW] `src/hooks/use-auto-cycle.ts`
Custom client hook managing exact-millisecond pause/resume cycling with zero per-frame React re-renders (`requestAnimationFrame` + `useMotionValue(0)`).

---

### Static Blueprint Grid Asset (`public/`)

#### [NEW] `public/work-blueprint-grid.svg`
Static, non-animated SVG (`940×624`, 28px × 28px subtle lime-tinted dot matrix matching Figma `120:130` Blueprint Dot Grid). Statically imported as `WorkBlueprintGridSVG` from `@assets/work-blueprint-grid.svg` and rendered inside `WorkBlueprintViewport` via Next.js `Image`.

---

### Internationalization Dictionaries (`src/i18n/dictionaries/`)

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add the complete `work` namespace with all 5 anonymized, protected projects in EN and PT-BR.

---

### Modular Work Section Components (`src/components/work/`)

- `src/components/work/work-data.ts` — Deterministic stars, timing constants, and 9 + 11 + 11 flow-dot coordinates.
- `src/components/work/work-starfield.tsx` — Ambient cosmic transition glow, hairline divider, subtle arc, and 24 twinkling `.hero-star` stars.
- `src/components/work/work-project-card.tsx` — Clickable `role="tab"` card with gliding `4px` left-edge progress bar (`layoutId` + `scaleY`).
- `src/components/work/work-blueprint-node.tsx` — Reusable animated architecture node (`01`, `02` featured, `03`, `04`).
- `src/components/work/work-blueprint-dots.tsx` — Sequential SVG flow-dot cascade for Desktop/Tablet (`md+`) and vertical dot connector for Mobile (`< md`).
- `src/components/work/work-blueprint-viewport.tsx` — `role="tabpanel"` with static `WorkBlueprintGridSVG` background, HUD (`PROTECTED`/`PROTEGIDO`), `AnimatePresence mode="wait"` cascade, and 3-column Telemetry Footer.
- `src/components/work/work-showcase.tsx` — Split stage orchestrating `useAutoCycle`, click selection, hover-to-pause on both project cards and active blueprint card, and keyboard `tablist` navigation.
- `src/components/work/work-section.tsx` — Server Component assembling `#work`.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
Render `<WorkSection dict={dict.work} />` after `<AboutSection dict={dict.about} />` and update `PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(3)`.

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `pnpm run lint`
- Run `pnpm run test:run`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 co-located test files for `src/hooks/use-auto-cycle.ts` and `src/components/work/*` will be written once you confirm the Work section is complete and explicitly request the testing phase.
