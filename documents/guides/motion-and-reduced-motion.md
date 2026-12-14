# Motion, Animations & Reduced-Motion Guide

## Purpose

This guide explains how animations are layered across the portfolio, how reduced-motion preferences are respected consistently across SSR and the browser, and what rules to follow when adding new motion.

## Two-Layer Motion Architecture

The project splits motion into two distinct layers so decorative ambience stays off the main JavaScript thread while interactive transitions remain responsive and accessible:

| Layer | Technology | Used For | Reduced-Motion Mechanism |
| --- | --- | --- | --- |
| **Ambient & Decorative** | CSS `@keyframes` in `src/app/globals.css` | Hero starfield, bloom, planetary meridian, live dot, orbital badges; Contact starfield and radar horizon | `@media (prefers-reduced-motion: reduce)` pauses all ambient classes via `animation-play-state: paused !important` |
| **Interactive & State-Driven** | `motion/react` + `@animate-ui/react` | Work showcase card transitions (`layoutId`), Stack Bento reveals (`whileInView`), Approach trajectory (`pathLength`), About `SwappingText`, mobile drawer entrance | `usePrefersReducedMotion()` in `src/hooks/use-prefers-reduced-motion.ts` |

All ambient CSS animations only animate GPU-composited properties (`transform`, `opacity`) and declare `will-change` only where necessary.

## SSR-Safe Reduced Motion (`src/hooks/use-prefers-reduced-motion.ts`)

Interactive Client Components use the project's custom `usePrefersReducedMotion()` hook instead of `motion/react`'s `useReducedMotion()`:

- Built on React 19's `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)`.
- **`getServerSnapshot()`** deterministically returns `false` on the server, avoiding SSR/hydration mismatches.
- **`getSnapshot()`** and **`subscribe()`** safely guard against missing `window` or `window.matchMedia`, and listen to live `(prefers-reduced-motion: reduce)` media query changes.
- Automatically cleans up its `change` listener on unmount.

### Current Consumers

- `src/components/ui/swapping-text.tsx` — renders the first phrase statically (`data-slot="swapping-text-static"`) when reduced motion is enabled or when off-screen.
- `src/components/work/work-showcase.tsx` — disables auto-cycling and transitions when reduced motion is enabled.
- `src/components/stack/stack-bento.tsx` — skips entrance motion on Bento cards when reduced motion is enabled.
- `src/components/approach/approach-stage.tsx` — renders the flight-path trajectory immediately without scroll-driven draw animation.

## Viewport Gating & Layout Stability

To protect mobile CPU/battery and prevent Cumulative Layout Shift (CLS):

- **Viewport-gate continuous JS animations:** `SwappingText` uses `useInView(wrapperRef, { amount: 0.1 })` so off-screen phrase cycling does not run timers or layout work while the user is in another section.
- **Lock animated text dimensions:** `SwappingText` defaults to `lockSize = true`, rendering invisible `aria-hidden="true"` copies of every phrase in a shared CSS grid cell (`col-start-1 row-start-1`) so the container reserves the exact width and height of the longest phrase with zero layout shift.
- **Keep CSS ambient layers lightweight:** Prefer pure CSS keyframes over `requestAnimationFrame` or `motion` loops for continuous background visuals (stars, orbits, radar ticks).

## Checklist for Adding New Animations

1. **Choose the right layer:** Use CSS keyframes in `src/app/globals.css` for continuous ambient loops; use `motion/react` only for state-driven, scroll-linked, or layout-shared transitions.
2. **Animate composited properties only:** Stick to `transform`, `opacity`, and SVG `pathLength`. Avoid animating `width`, `height`, `top`, `left`, or `box-shadow`.
3. **Wire reduced motion in both layers:**
   - For any new CSS animation class in `src/app/globals.css`, add its selector to the `@media (prefers-reduced-motion: reduce)` pause block.
   - For any new `motion` Client Component, call `usePrefersReducedMotion()` from `@/hooks/use-prefers-reduced-motion` and provide an immediate, legible static fallback.
4. **Gate off-screen work:** Use `useInView` (or `whileInView` with `viewport={{ once: true }}`) so off-screen components do not consume main-thread time on mobile.
5. **Test both modes:** Cover reduced-motion behavior in co-located Vitest tests (`*.test.tsx`) and verify there is no hydration warning or layout shift.
