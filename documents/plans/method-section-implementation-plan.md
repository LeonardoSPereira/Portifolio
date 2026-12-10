# Method Section ("How I Work") Implementation Plan

- **Created at:** `2026-12-10T10:50:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the **Method Section** (`#approach`) from Figma (`144:2` Desktop as main source of truth, `216:31` Tablet, and `218:31` Mobile) featuring:

1. **Desktop-first section header (no `04 / THE METHOD` eyebrow):**
   - Top `1px` lime hairline divider (`bg-accent-subtle`).
   - `<h2>` heading (`Right analysis first. Verified continuously.`) and subtitle (`Every build starts by understanding the problem with the team, choosing the right approach from those constraints, and validating continuously with QA and users.`) visible across all breakpoints.
2. **Animated & Interactive "Trajectory & Continuous Verification Loop" card:**
   - Rounded container (`rounded-2xl border border-accent-faint`) with Figma's subtle radial lime-tinted dark surface gradient (`.method-trajectory-surface`).
   - **Scroll-triggered curve draw (`motion/react`):** When scrolled into view, the flight-path trajectory curve smoothly draws left-to-right (`pathLength: 0 → 1`) with arrowhead reveal and sequential waypoint entrance, automatically rendered immediately when `prefers-reduced-motion` is enabled.
   - **Bidirectional hover/click sync:**
     - **Resting state:** Waypoint `03 · BUILD & VALIDATE` is featured by default (larger glowing lime halo + lime collaborator tag), matching Desktop Figma `144:2`.
     - **Hover or click any waypoint on the trajectory OR any of the 4 step columns below:** Clicking pins/toggles that step (`aria-pressed="true"`, clicking again or pressing `Escape` restores default); hovering previews without requiring a click. The active waypoint receives the featured glowing halo and lime collaborator tag, while the matching step column subtly highlights and inactive steps stay readable with gentle dimming.
   - **Progressive responsive detail (matching Figma `144:2`, `216:31`, `218:31`):**
     - **Desktop (`lg+`):** Full curve + arrowhead, 4 interactive waypoints, `01..04` mono labels above, vertical dotted drop lines, `+ COLLABORATORS` mono tags below, and the bottom tick-mark ruler.
     - **Tablet (`md` to `lg`):** Curve + arrowhead, 4 interactive waypoints, and `01..04` mono labels above.
     - **Mobile (`< md`):** Clean curve + arrowhead and 4 tappable waypoints.
3. **4-Step Workflow Grid below the Trajectory Card:**
   - Responsive `grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8` (Mobile 1-col, Tablet 2×2, Desktop 4-col).
   - Uses Desktop `144:2` full descriptions and pill labels across all breakpoints:
     - `01 // DISCOVER` — **Clarify the intent** (`Clear scope`, `User & client goals`)
     - `02 // ANALYZE & ARCHITECT` — **Analyze how to build it** (`Solution analysis`, `Tradeoff clarity`)
     - `03 // BUILD` — **Build & validate early** (`Vertical slices`, `User validation`)
     - `04 // VERIFY` — **Verify & ship sharp** (`Continuous QA`, `Client validation`)
4. **Full EN / PT-BR localization & WCAG AA accessibility:**
   - Translates heading, subtitle, trajectory labels, collaborator tags, step eyebrows, titles, descriptions, pill labels, and `a11y` status strings in `pt-br.json`.
   - Sequential heading hierarchy (`<h2>` section heading, `<h3>` step titles), keyboard-focusable waypoints & step buttons (`focus-visible` lime ring), `aria-pressed` state, `Escape` reset, and `aria-live="polite"` status announcements.

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions from design alignment:**
> - **Omit `04 / THE METHOD` eyebrow** across all breakpoints (matching Desktop `144:2`).
> - **Animated + interactive inline SVG trajectory:** Smooth `pathLength` draw on scroll (`prefers-reduced-motion` compliant) + bidirectional hover/click sync between the 4 trajectory waypoints and the 4 step columns below.
> - **Resting state & responsive detail:** Waypoint `03` featured at rest (matching Figma `144:2`); progressive responsive detail across Desktop (full telemetry + collaborators + ticks), Tablet (curve + dots + step labels), and Mobile (curve + 4 tappable dots).
> - **Navigation slot:** Section uses `id="approach"` to connect directly with the existing `#approach` header link and active-section observer.

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/method-section-implementation-plan.md`
Save this approved plan in `documents/plans/` before starting implementation, per `AGENTS.md`, and update its status to `Implemented` once completed.

---

### Styling Surface Utility (`src/app/`)

#### [MODIFY] `src/app/globals.css`
Add `.method-trajectory-surface` matching the Figma `144:12` radial lime-tinted dark gradient.

---

### Internationalization Dictionaries (`src/i18n/dictionaries/`)

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add the complete `approach` namespace in EN and PT-BR.

---

### Modular Method Section Components (`src/components/approach/`)

- `src/components/approach/approach-data.ts` — Typed step IDs, `DEFAULT_FEATURED_STEP_ID`, deterministic SVG trajectory geometry (curve, arrowhead, 4 waypoints, drop lines, bottom ruler ticks), and animation timing constants.
- `src/components/approach/approach-trajectory-waypoint.tsx` — Interactive waypoint node on the trajectory with accessible button controls, glowing halo, dotted drop line, and responsive labels.
- `src/components/approach/approach-trajectory.tsx` — Full-width trajectory card with scroll-triggered `pathLength` curve animation, bottom tick ruler, and 4 synced waypoints.
- `src/components/approach/approach-step-card.tsx` — Interactive workflow step card with eyebrow, `<h3>` title, description, and 2 pill badges.
- `src/components/approach/approach-stage.tsx` — Client Component orchestrating hover/pin sync between trajectory and step grid, `Escape` reset, `aria-live="polite"` status, and `useReducedMotion()`.
- `src/components/approach/approach-section.tsx` — Server Component assembling `#approach`.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
Render `<ApproachSection dict={dict.approach} />` after `<StackSection dict={dict.stack} />` and update `PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(5)` with `formatSectionIndex(index + 5)`.

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `pnpm run lint`
- Run `pnpm run test:run`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 co-located test files for `src/components/approach/*` will be written once you confirm the Method section is complete and explicitly request the testing phase.
