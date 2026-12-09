# About Section ("The Person") Implementation Plan

- **Created at:** `2026-12-09T10:42:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the **About Section** (`#about`) from Figma (`163:2` Desktop, `216:95` Tablet, `218:86` Mobile, `163:73` Dev Spec, and `163:122` TypeScript Dataset) featuring:

1. **Reusable `SwappingText` UI primitive (`src/components/ui/swapping-text.tsx`):** Wraps `@animate-ui/react/primitives/texts/swapping` with project defaults (`direction="up"`, `stagger={0.05}`, `duration={2000}`), zero-layout-shift inline-grid sizing (`col-start-1 row-start-1` with invisible phrase copies), and `prefers-reduced-motion` pause-on-first-phrase behavior.
2. **Zero-duplication responsive Intro layout:** Uses CSS Grid to place the portrait cleanly **between** the headline and intro copy on Mobile (`< md`), and side-by-side on the right on Tablet (`md..lg`) and Desktop (`xl+`), without duplicating DOM nodes.
3. **Env-configured remote portrait (`NEXT_PUBLIC_PROFILE_PHOTO_URL`):** Loads the profile photo from an environment variable (hosted on Google Drive) via `next/image` (`fill` + `object-cover object-top`) with `images.remotePatterns` configured in `next.config.ts`, a subtle dark-theme edge vignette so it blends naturally with `#090a09`, and a graceful dark silhouette fallback matching the Figma Portrait Slot when the env var is not set.
4. **Chronological 4-stage Career Trajectory timeline:** Single column on Mobile, 2×2 grid on Tablet (`md`), and 4-column horizontal row on Desktop (`lg+`), with the rightmost active stage (`2023 — NOW` / `2023 — ATUAL`) highlighted in `#a3e635` (`bg-accent` top rule + `text-accent` year).
5. **Bilingual EN / PT-BR support (`en-us.json` & `pt-br.json`):** Full dataset translated to Brazilian Portuguese, including the agreed swapping headline (`"Parte engenheiro,"` / `"parte "` + `["piloto.", "gamer.", "entusiasta espacial.", "fã de automobilismo."]`), full timeline copy across all viewports, and compact mobile/tablet Fact labels so the 3-column Facts strip stays on a single row at 375px.
6. **Accessibility & SEO compliance:** Preserves the page's heading hierarchy (1 `<h1>` in Hero, 1 `<h2>` in About with a static `sr-only` full heading while marking the animated headline `aria-hidden="true"`, and `<h3>` for timeline milestones), semantic `<dl>` for Facts, and `<ol>` for the chronological timeline.

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions from design alignment:**
> - **Portrait photo (`NEXT_PUBLIC_PROFILE_PHOTO_URL`):** Hosted on Google Drive and provided via the optional `NEXT_PUBLIC_PROFILE_PHOTO_URL` environment variable in `src/env.ts` (with Google Drive hosts whitelisted in `next.config.ts` `images.remotePatterns`, URL normalization for Google Drive share links, and a dark Figma-style placeholder fallback when unset). Framed with `next/image` (`fill`, `object-cover object-top`) and a subtle dark-theme border/vignette. `public/profile-photo.png` will not be imported in source code.
> - **Eyebrow & top divider:** Match the 3 visual Figma frames — omit the eyebrow above the headline and include a subtle top divider (`h-px bg-accent-subtle`) separating About from Hero.
> - **Responsive copy:** Keep the full timeline descriptions from `163:122` across all viewports; use compact Facts values on mobile (`Anápolis · BR`, `Full-Stack`, `PT · EN`) and compact Languages on tablet (`PT · EN`) so the 3-column Facts row fits cleanly on 375px screens.
> - **PT-BR swapping headline:** `"Parte engenheiro,"` / `"parte "` + `["piloto.", "gamer.", "entusiasta espacial.", "fã de automobilismo."]`, with responsive mobile font scaling so the longest phrase never clips on 375px viewports.
> - **Reusable `SwappingText` (`src/components/ui/swapping-text.tsx`):** Wraps `@animate-ui/react/primitives/texts/swapping` with defaults (`direction="up"`, `stagger={0.05}`, `duration={2000}`), zero-layout-shift inline-grid sizing, and pauses on the first phrase when `prefers-reduced-motion` is enabled.

---

## Component & Responsive Layout Architecture

```mermaid
flowchart TB
    Page["src/app/[lang]/page.tsx (Server Component)"]
    About["AboutSection (#about, Server Component)"]
    Divider["Top Section Divider (h-px bg-accent-subtle)"]
    Intro["Intro CSS Grid\nMobile: 1-col (Headline → Portrait → Copy/Facts)\nTablet/Desktop: 2-col split (Copy Left | Portrait Right)"]
    Headline["AboutHeadline\nh2 (sr-only full text) + aria-hidden visual\nStatic line + fixed prefix + SwappingText (Client)"]
    Portrait["AboutPortrait\nNEXT_PUBLIC_PROFILE_PHOTO_URL → next/image fill + object-cover object-top\nSubtle dark vignette + border-subtle-14 (fallback silhouette when unset)"]
    Facts["AboutFacts (<dl>)\n3-col horizontal strip with responsive compact values"]
    Timeline["AboutTimeline (<ol>)\nMobile: 1-col | Tablet: 2×2 | Desktop: 4-col\nActive stage highlighted with bg-accent rule & text-accent year"]

    Page --> About
    About --> Divider
    About --> Intro
    About --> Timeline
    Intro --> Headline
    Intro --> Portrait
    Intro --> Facts
```

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/about-section-implementation-plan.md`
Save this approved plan in `documents/plans/` before starting implementation, per `AGENTS.md`, and mark its status `Implemented` once the work is completed.

---

### Environment & Image Configuration

#### [MODIFY] `src/env.ts`
- Add `NEXT_PUBLIC_PROFILE_PHOTO_URL: z.url().optional()` to both `client` and `experimental__runtimeEnv` so the Google Drive photo URL is type-safe and validated, while remaining optional so local dev/CI/tests work even before the variable is populated.

#### [MODIFY] `.env.example`
- Document `NEXT_PUBLIC_PROFILE_PHOTO_URL` with a comment explaining that either a Google Drive share link or a direct `lh3.googleusercontent.com/d/<FILE_ID>` URL can be provided.

#### [MODIFY] `next.config.ts`
- Add `images.remotePatterns` allowing HTTPS images from Google Drive hosts:
  - `drive.google.com`
  - `lh3.googleusercontent.com`
  - `drive.usercontent.google.com`

#### [NEW] `src/utils/resolve-image-url.ts`
- Pure helper `resolveImageUrl(url: string | undefined): string | undefined` that normalizes standard Google Drive share links (`https://drive.google.com/file/d/<ID>/view...` or `https://drive.google.com/open?id=<ID>`) into a direct image URL (`https://lh3.googleusercontent.com/d/<ID>`) while returning any other valid image URL unchanged.

---

### Reusable UI Primitive (`src/components/ui/`)

#### [NEW] `src/components/ui/swapping-text.tsx`
Client Component wrapping `SwappingText` from `@animate-ui/react/primitives/texts/swapping`:
- **Default props:** `direction = 'up'`, `stagger = 0.05`, `duration = 2000`.
- **Zero-layout-shift grid (`lockSize = true` by default):** Renders an `inline-grid` container where every phrase in `text` is rendered invisibly (`invisible pointer-events-none select-none col-start-1 row-start-1`) alongside the live animated layer (`col-start-1 row-start-1`). This locks width and height to the largest phrase so surrounding text never jumps during swaps.
- **Reduced motion (`useReducedMotion()` from `motion/react`):** When `prefers-reduced-motion: reduce` is enabled, pauses cycling by rendering the first phrase statically (`phrases[0]`) instead of cycling every 2 seconds.
- **Exports:** Named export `SwappingText` and `type SwappingTextProps`.

---

### Internationalization Dictionaries (`src/i18n/dictionaries/`)

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add the `about` namespace matching Figma `163:122` and `216:95`/`218:86` compact Facts, translated to Brazilian Portuguese (`"Parte engenheiro,"` / `"parte "` + `["piloto.", "gamer.", "entusiasta espacial.", "fã de automobilismo."]`, `"onde comecei minha jornada para me tornar piloto"`).

---

### Modular About Components (`src/components/about/`)

- `src/components/about/about-headline.tsx` — Semantic `<h2 id="about-heading">` with static `sr-only` text and `aria-hidden` animated visual headline using `SwappingText`.
- `src/components/about/about-portrait.tsx` — Env-configured portrait with `next/image` (`fill`, `object-cover object-top`), subtle dark vignette, and dark silhouette fallback when `NEXT_PUBLIC_PROFILE_PHOTO_URL` is unset.
- `src/components/about/about-facts.tsx` — Semantic `<dl>` strip with compact mobile/tablet values and full desktop values.
- `src/components/about/about-timeline.tsx` — Semantic `<ol>` 4-stage chronological timeline (1-col mobile, 2×2 tablet, 4-col desktop) with lime highlight on the active stage.
- `src/components/about/about-section.tsx` — Server Component assembling the `#about` section with CSS Grid intro ordering and top divider.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
- Render `<AboutSection dict={dict.about} />` directly after `<HeroSection dict={dict.hero} />`.
- Update `PLACEHOLDER_SECTION_IDS = NAV_SECTION_IDS.slice(2)` and index offset `index + 2`.

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `pnpm run lint`
- Run `pnpm run test:run`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Manual Verification
1. Run `pnpm dev` and inspect `/en-us` and `/pt-br` across Mobile (375×812), Tablet (768×1024), and Desktop (1440×900 & 1920×1080).
2. Verify `SwappingText` cycles every `2000ms` with upward character stagger (`0.05s`) and zero layout shift in both EN and PT-BR.
3. Toggle `prefers-reduced-motion: reduce` in DevTools → verify `SwappingText` pauses cleanly on the first phrase.
4. Verify clicking `About` / `Sobre` in the sticky header scrolls smoothly to `#about` without being clipped under the sticky header and highlights the `About` nav pill.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 co-located test files for `src/components/about/*` and `src/utils/resolve-image-url.ts` will be written once you confirm the About section is complete and explicitly request the testing phase.

- **1:1 Vitest tests:** `resolve-image-url.test.ts`, `env.test.ts` (extended), `about-headline.test.tsx`, `about-portrait.test.tsx`, `about-facts.test.tsx`, `about-timeline.test.tsx`, `about-section.test.tsx`.
- **Playwright E2E (`e2e/about.e2e.test.ts`):** `#about` anchor navigation, responsive layout geometry (no horizontal overflow at 375px in `pt-br`), image load completeness, and `prefers-reduced-motion: reduce`.
