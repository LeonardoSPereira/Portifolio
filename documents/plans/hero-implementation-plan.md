# Hero Section ("Eclipse Horizon & Orbital Stack") Implementation Plan

- **Created at:** `2026-12-08T14:52:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the **Hero Section** (`#home`) from Figma (`92:2` Desktop as source of truth, `215:56` Tablet, `217:48` Mobile Starfield, and `95:2` Dev Spec) featuring:

1. **Exact full-viewport height with the sticky header:** Standardize `SiteHeader` to `--header-height` (`4rem` / `64px` on `< lg`, `4.5rem` / `72px` on `lg+`) and size the Hero section to `min-h-[calc(100svh-var(--header-height))]` so Header + Hero fill the viewport cleanly without mobile URL-bar jumpiness.
2. **Pure inline SVG + GPU-composited CSS animations (zero extra libraries):** No Three.js/WebGL overhead, instant SSR/LCP paint, 60fps across Desktop, Tablet, and Mobile, and automatic `prefers-reduced-motion` pause support.
3. **Desktop as visual source of truth across all viewports:** Include the planet's clipped 3D-projected latitude/longitude meridian lines + dotted clusters rotating smoothly left → right on **Desktop, Tablet, and Mobile** (not omitted on tablet/mobile).
4. **Equally distributed Keplerian orbits with seamless visible-arc wrap:** Distribute the 5 tech satellites evenly across each orbit's visible arc so they never bunch on the right side; as each satellite reaches the right edge of the screen, it fades softly past the horizon and seamlessly re-enters on the left side of the same orbit while counter-rotating to keep labels 100% horizontal.
5. **Independent twinkling starfield & breathing corona:** ~48 deterministic stars independently cycling brightness and subtle scale, plus a gentle breathing lime atmosphere bloom and luminous eclipse crescent rim.
6. **Purely ambient visual stage:** No hover pause or pointer parallax (`pointer-events-none`, `aria-hidden="true"`), paired with semantic accessible hero copy and a screen-reader-accessible tech stack list.

---

## User Review Required

> [!IMPORTANT]
> **Approved architectural decisions reflected in this plan:**
> - **Rendering engine:** Pure inline SVG + GPU-composited CSS `@keyframes` (`transform` & `opacity` only) — zero extra dependencies.
> - **Orbital looping:** Seamless visible-arc wrap with equal negative-delay phase distribution per orbit (Inner: `React`, `TypeScript` at `0.0` / `0.5`; Middle: `Next.js`, `Expo` at `0.25` / `0.75`; Outer: `React Native` at `0.5`) and synchronized counter-rotation (billboarding) so pills stay upright.
> - **Ambient motion:** Purely passive ambient animations (no hover pause or mouse parallax), automatically paused under `@media (prefers-reduced-motion: reduce)`.
> - **Planet meridian lines:** Present on Desktop, Tablet, and Mobile (Desktop used as source of truth).

---

## Visual Layer Stack & Motion Architecture

```mermaid
flowchart TB
    L1["1. Deep Space BG + Starfield\nRadial gradient + 48 deterministic stars\nIndependent CSS opacity & scale twinkle"]
    L2["2. Atmosphere Bloom + Eclipse Corona\nBreathing lime bloom (0.22 -> 0.31 -> 0.22, 8s)\nLuminous crescent rim (#d9ff70 -> #a3e635)"]
    L3["3. Planet Limb + Rotating 3D Meridian Surface\nPitch-black circle clipped overflow-hidden\nSeamless looping SVG lat/lon grid + dotted clusters + GND // -23.55°S\nRendered on Desktop, Tablet & Mobile"]
    L4["4. 3 Concentric Orbital Tracks + 5 Tech Satellites\nInner solid (32s) · Middle dashed (44s) · Outer solid+ticks (58s)\nEvenly spaced via negative phase delays + upright counter-rotation\nSeamless fade-wrap from right edge back to left edge"]
    L5["5. Foreground Hero Copy Column (z-10)\nLive status badge · H1 display headline · Subtitle · Explore selected work CTA"]
    L1 --> L2 --> L3 --> L4 --> L5
```

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/hero-implementation-plan.md`
Save this approved plan into `documents/plans/` before starting implementation, per `AGENTS.md`.

---

### CSS Tokens & GPU-Composited Keyframes

#### [MODIFY] `src/app/globals.css`
- Add responsive `--header-height` custom property on `:root` (`4rem` / `64px` base; `4.5rem` / `72px` at `@media (min-width: 64rem)` / `lg`).
- Add GPU-composited `@keyframes` (only animating `transform` and `opacity`):
  - `hero-star-twinkle`: independent brightness & subtle scale pulse per star using `--star-min`, `--star-max`.
  - `hero-bloom-breathe`: atmosphere bloom opacity `0.22 → 0.31 → 0.22` (`8s ease-in-out infinite`).
  - `hero-planet-rotate`: seamless horizontal meridian translation `translate3d(-50%, 0, 0) → translate3d(0%, 0, 0)` (`48s linear infinite`).
  - `hero-orbit-desktop` / `hero-orbit-counter-desktop`: clockwise arc sweep (`-168deg → -58deg`) + exact counter-rotation (`168deg → 58deg`) so pills stay horizontal.
  - `hero-orbit-mobile` / `hero-orbit-counter-mobile`: clockwise dome arc sweep (`-155deg → -25deg`) + exact counter-rotation (`155deg → 25deg`).
  - `hero-orbit-fade`: smooth edge opacity (`0` at `0%`, `1` from `6%` to `94%`, `0` at `100%`) so wrapping from right back to left is completely seamless.
  - `hero-live-pulse`: subtle pulsing beacon on the `AVAILABLE FOR SELECT PROJECTS` dot.
- Add `@media (prefers-reduced-motion: reduce)` rule pausing all hero ambient animations (`animation-play-state: paused`) and holding satellites at static balanced rest positions.

#### [MODIFY] `src/components/header/site-header.tsx`
- Standardize inner container height to `h-16 lg:h-18` (removing vertical padding variance) so the header height always equals `--header-height` (`64px` mobile/tablet, `72px` desktop) to the exact pixel.

---

### Internationalization Dictionaries

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add a `hero` namespace:
- `statusBadge`: `"AVAILABLE FOR SELECT PROJECTS"` / `"DISPONÍVEL PARA PROJETOS SELECIONADOS"`
- `headline`: `["Complex ideas.", "Intuitive", "interfaces."]` / `["Ideias complexas.", "Interfaces", "intuitivas."]`
- `subtitle`: `"React, Next.js, React Native, and Expo — with a sharp eye for the moment where product thinking meets a well-made screen."` / `"React, Next.js, React Native e Expo — com olhar apurado para o momento em que visão de produto encontra uma interface bem construída."`
- `cta`: `"Explore selected work"` / `"Explorar projetos selecionados"`
- `srTechStackLabel`: `"Core technologies"` / `"Tecnologias principais"`

---

### Modular Hero Components (`src/components/hero/`)

#### [NEW] `src/components/hero/hero-data.ts`
Deterministic data module (zero `Math.random()` for 100% SSR/hydration parity):
- `HERO_STARS`: 48 stars with percentage `x`/`y`, `size` (`1.5px`–`2.6px`), `duration` (`2.8s`–`7.2s`), negative `delay`, `minOpacity` (`0.14`–`0.24`), `maxOpacity` (`0.72`–`1`), and `accent` tint flag (mostly crisp white with subtle lime stars).
- `ORBIT_TRACKS`: 3 concentric tracks (`inner`, `middle`, `outer`) with desktop and mobile/tablet radii, dash styles, and Keplerian durations (`32s`, `44s`, `58s`).
- `ORBIT_SATELLITES`: 5 equally-distributed satellites:
  - Inner (`32s`): `React` (`ORB-01`, phase `0.15`), `TypeScript` (`ORB-03`, phase `0.65`)
  - Middle (`44s`): `Next.js` (`ORB-02`, phase `0.35`), `Expo` (`ORB-05`, phase `0.85`)
  - Outer (`58s`): `React Native` (`ORB-04`, phase `0.50`)

#### [NEW] `src/components/hero/hero-starfield.tsx`
Ambient starfield layer (`aria-hidden="true"`, `pointer-events-none`) rendering `HERO_STARS` with per-star CSS variables (`--star-min`, `--star-max`, `animationDuration`, `animationDelay`) so every star independently brightens and dims on the GPU.

#### [NEW] `src/components/hero/hero-planet.tsx`
Ambient Eclipse Horizon planet layer (`aria-hidden="true"`, `pointer-events-none`):
- Positioned at bottom-center on Mobile/Tablet (`< lg`) and bottom-right on Desktop (`lg+`).
- Renders Atmosphere Bloom (breathing lime radial glow), Eclipse Corona Crescent (luminous lime/glow outer rim), Pitch-Black Planet Limb (`bg-void` circle with top-left lime rim stroke), and **clipped 3D-projected lat/lon meridian SVG** (two seamlessly tiled panels translating left → right via `hero-planet-rotate`, plus subtle dotted clusters and `GND // -23.55°S` label) across **all viewports** (Mobile, Tablet, and Desktop).

#### [NEW] `src/components/hero/hero-orbits.tsx`
Ambient orbital rings & satellites layer (`aria-hidden="true"`, `pointer-events-none`):
- Renders the 3 concentric SVG orbital tracks (inner solid, middle dashed `4 6`, outer solid with 4° radial ticks) centered on the exact same planet origin as `HeroPlanet`.
- Renders the 5 `ORBIT_SATELLITES` with beacon dot, dark-glass pill (`bg-glass border-accent-subtle rounded-full shadow-lg`), bold tech name, and `ORB-XX` code (hidden on `< sm` mobile for compact pills per `95:2`), driven by synchronized arc-wrap + counter-rotation CSS animations.

#### [NEW] `src/components/hero/hero-section.tsx`
Server Component rendering `<section id="home">` (`relative flex min-h-[calc(100svh-var(--header-height))] w-full scroll-mt-16 flex-col overflow-hidden lg:scroll-mt-18`):
- Deep-space radial background gradient + top header dissolve + bottom space dissolve gradient.
- Composes `HeroStarfield`, `HeroPlanet`, and `HeroOrbits` inside the `aria-hidden="true"` background stage.
- Foreground copy column (`relative z-10`, stacked top-left on Mobile/Tablet, vertically centered on Desktop left rail `px-5 md:px-8 lg:px-16 xl:px-40`):
  - Status badge with pulsing lime live dot + `dict.statusBadge`.
  - Semantic `<h1>` (`type-heading-h1 sm:type-display-section lg:type-display-hero`) rendering the 3-line headline.
  - Subtitle (`type-body-base sm:type-body-lead text-secondary`).
  - Accessible `<a href="#work">` CTA (`Explore selected work` + `ArrowDown` icon + lime `h-px` underline, with `focus-visible` outline and subtle hover arrow nudge).
  - Visually hidden (`sr-only`) `<ul>` exposing the 5 core technologies for screen readers and SEO crawlers.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
- Render `<HeroSection dict={dict.hero} />` as the `#home` section, followed by the remaining 5 anchored placeholder sections (`#about`, `#work`, `#stack`, `#approach`, `#contact`).
- Update `src/app/[lang]/page.test.tsx` only if needed to keep existing tests passing with the new Hero markup (deferring brand-new Hero component unit/E2E tests until you confirm the Hero feature is complete and request the testing phase per `AGENTS.md`).

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `npx --no-install eslint`
- Run `npx --no-install vitest run` (to ensure existing tests remain green; note new Hero files' 1:1 unit tests will be added once you confirm the feature and request the testing phase)
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Manual Verification
1. Run `pnpm dev` and inspect `http://localhost:3000/en-us` and `/pt-br` at:
   - **Mobile (375×812):** Header + Hero fills 100svh, copy stacked at top, planet dome + 3D meridian lines + orbital rings centered at bottom, compact tech pills without `ORB-XX` wrapping smoothly left-to-right, stars twinkling independently.
   - **Tablet (768×1024):** Header + Hero fills 100svh, copy at top, planet dome + 3D meridian lines + orbital rings centered at bottom with full pills.
   - **Desktop (1440×900 & 1920×1080):** Header + Hero fills 100svh, copy on left rail (`px-40`), planet & 3 concentric orbits rising from bottom-right with smooth 3D meridian rotation and equally distributed pills wrapping seamlessly.
2. Click `Explore selected work ↓` → smoothly scrolls to `#work` and updates the header's active nav pill.
3. Toggle `prefers-reduced-motion: reduce` in DevTools → verify orbital, planet, bloom, and star twinkle animations pause cleanly.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 test files for `src/components/hero/*` will be written once you confirm the Hero section is complete and explicitly request the testing phase.

- **1:1 Vitest tests:** `hero-data.test.ts`, `hero-starfield.test.tsx`, `hero-planet.test.tsx`, `hero-orbits.test.tsx`, `hero-section.test.tsx` (verifying deterministic star/orbit distribution, localized copy, `#work` CTA link, `aria-hidden` decorative stage, and `sr-only` tech stack list).
- **Playwright E2E (`e2e/hero.e2e.test.ts`):** Verifies full-viewport hero height calculation (`header + hero ≈ viewport height`), `#work` CTA scroll navigation, localized EN/PT hero copy, and reduced-motion behavior.
