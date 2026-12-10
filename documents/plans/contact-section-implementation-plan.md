# Contact & Footer Section ("Aerospace Telemetry Horizon") Implementation Plan

- **Created at:** `2026-12-10T11:13:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the closing **Contact & Footer Section** (`#contact`) from Figma (`172:31` Desktop as main source of truth, `216:257` Tablet, `218:244` Mobile, and `173:1289` Dev Spec) featuring:

1. **Centered Contact Copy & Single `mailto:` CTA (Desktop `172:31` parity):**
   - Top `1px` lime hairline divider (`bg-accent-subtle`).
   - Centered `DIRECT TRANSMISSION` eyebrow (`TRANSMISSÃO DIRETA` in PT-BR).
   - Two-line display `<h2>` headline (`Have a complex idea?` / `Let’s put it in orbit.`) and centered subtitle.
   - **Single primary CTA pill (`Send a transmission ↗`):** `<a href="mailto:...">` in `#A3E635` with `#090A09` text, `lucide-react` `ArrowUpRight` icon, subtle hover elevation + lime glow, and pre-populated localized `subject` and `body` query parameters using `env.NEXT_PUBLIC_CONTACT_EMAIL`. No secondary email pill button.
2. **Synchronized 42-Star Twinkling Starfield:**
   - Reuses the exact `.hero-star` GPU-composited twinkle keyframes from `src/app/globals.css` with a deterministic 42-star distribution (`1.5px–3.5px` circles in `#f4f4f5` and `#a3e635`, staggered `3s / 4s / 6s / 8s` durations, paused under `prefers-reduced-motion: reduce`).
3. **Aerospace Radar Horizon (GPU-Composited CSS Rotation & Beacon Pulse):**
   - Centered horizon geometry clipped inside the section (`overflow-hidden`) with soft radial lime ambient bloom behind the zenith beacon:
     - **4 concentric rings** (`r=840`, `r=900`, `r=960` dashed, `r=1020` outer solid).
     - **9 faint radial compass rays** spanning `-32°` to `+32°` every `8°`.
     - **Outer Orbit Rig (`r=1020` + compass ticks):** Minor ticks every `1.5°`, major ticks every `9°`, continuous clockwise rotation (`24s` seamless `18°` loop).
     - **Middle Orbit Rig (`r=960` dashed ring + beacons every `36°`):** Continuous counter-clockwise rotation at `2×` speed (`24s` seamless `36°` loop).
     - **Stationary Zenith Beacon (`0°` on `r=900`):** `3s` infinite ease-in-out radar halo pulse (`opacity 0.32 ↔ 0.85`, `scale 0.92 ↔ 1.32`).
     - All animations paused under `@media (prefers-reduced-motion: reduce)`.
4. **Integrated Footer Bar:**
   - Separated by a `1px` lime hairline divider (`bg-accent-subtle`) over the lower horizon rings.
   - Left: `Designed, written, and coded with care. · © 2026 Leonardo Pereira` (localized in PT-BR).
   - Right: `GitHub ↗` (when `env.NEXT_PUBLIC_GITHUB_URL` is configured), `LinkedIn ↗` (when `env.NEXT_PUBLIC_LINKEDIN_URL` is configured), and `env.NEXT_PUBLIC_CONTACT_EMAIL` as a `mailto:` link with the same localized subject and default message.

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions from design alignment:**
> - **Keep centered `DIRECT TRANSMISSION` eyebrow** (`TRANSMISSÃO DIRETA` in PT-BR), matching Desktop `172:31`.
> - **Single CTA button only:** Render only `Send a transmission ↗` (no secondary email pill button), wired to `mailto:${env.NEXT_PUBLIC_CONTACT_EMAIL}` with localized default `subject` and `body`.
> - **Footer links:** `GitHub ↗` and `LinkedIn ↗` open in a new tab when configured in `src/env.ts`; the footer email is a plain `mailto:` link using the same default subject and message.
> - **Starfield & Radar Horizon:** Reuse `.hero-star` twinkle keyframes (42 deterministic stars) and implement the concentric radar rings, compass ticks, counter-rotating rigs, and zenith beacon pulse per Dev Spec `173:1289` with full `prefers-reduced-motion` support.

---

## Proposed Changes

### Plan Record

#### [NEW] `documents/plans/contact-section-implementation-plan.md`
Save this approved plan in `documents/plans/` before starting implementation, per `AGENTS.md`, and update its status to `Implemented` once completed.

---

### CSS Keyframes & Surface Utilities (`src/app/`)

#### [MODIFY] `src/app/globals.css`
Add GPU-composited radar rotation & zenith beacon pulse keyframes, surface/glow utilities, and `prefers-reduced-motion` pause rules.

---

### Internationalization Dictionaries (`src/i18n/dictionaries/`)

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add the complete `contact` namespace in EN and PT-BR.

---

### Modular Contact Section Components (`src/components/contact/`)

- `src/components/contact/contact-data.ts` — Deterministic 42-star array, radar geometry (ticks, rays, beacons), and `buildMailtoHref` helper.
- `src/components/contact/contact-starfield.tsx` — Server Component rendering 42 twinkling `.hero-star` spans.
- `src/components/contact/contact-radar-horizon.tsx` — Server Component rendering the ambient glow and GPU-composited Aerospace Radar Horizon SVG.
- `src/components/contact/contact-footer.tsx` — Server Component rendering the integrated bottom `<footer>` bar.
- `src/components/contact/contact-section.tsx` — Server Component assembling `#contact`.

---

### Home Page Integration

#### [MODIFY] `src/app/[lang]/page.tsx`
Render `<ContactSection dict={dict.contact} />` after `<ApproachSection dict={dict.approach} />` and remove the temporary placeholder section loop.

---

## Verification Plan

### Static, Lint & Existing Test Checks (During Implementation)
- Run `npx --no-install tsc --noEmit`
- Run `pnpm run lint`
- Run `pnpm run test:run`
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, new 1:1 co-located test files for `src/components/contact/*` will be written once you confirm the Contact section is complete and explicitly request the testing phase.
