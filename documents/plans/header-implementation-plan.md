# Responsive Header & Brand Assets Implementation Plan

- **Created at:** `2026-12-08T10:35:00-03:00`
- **Status:** `Implemented`

## Goal Description

Implement the responsive, mobile-first **Header** and **Mobile Sidebar** from Figma (`1:512` Desktop, `215:32` Tablet, `217:32` Mobile, `221:60` Mobile Sidebar) along with the **Ascent Horizon** SVG brand assets (`178:37`), dark-mode-only styling (omitting the theme toggle), `motion` animations for active-section tracking and drawer transitions, and `@t3-oss/env-nextjs`-validated environment variables for social/contact links.

---

## User Review Required

> [!IMPORTANT]
> **Approved decisions & revisions reflected in this plan:**
> - **Navigation:** 6 single-page anchor sections in order — `home` (`01`), `about` (`02`), `work` (`03`), `stack` (`04`), `approach` (`05`), `contact` (`06`) — with `IntersectionObserver` scroll-spy and a `motion` `layoutId` sliding active pill.
> - **Mobile Sidebar:** shadcn `Sheet` (Base UI Dialog for focus trap, `Esc` key, scroll lock, and dialog semantics) enhanced with `motion` slide/stagger animations.
> - **Dark mode only:** Theme toggle button is omitted from Desktop, Tablet, Mobile headers, and Mobile Sidebar Preferences.
> - **Brand SVGs:** All 4 SVG sizes saved to `public/` (`logo.svg`, `logo-64.svg`, `logo-32.svg`, `logo-16.svg`), `logo.svg` copied to `src/app/icon.svg` for Next.js automatic favicon, and `@assets/*` fixed in `tsconfig.json`.
> - **Environment & Social/CTA links:** Validated in `src/env.ts` (alongside `src/proxy.ts`) via `@t3-oss/env-nextjs` + `src/lib/zod.ts`, loaded from `.env` (documented in `.env.example`). `NEXT_PUBLIC_GITHUB_URL` and `NEXT_PUBLIC_LINKEDIN_URL` are optional and rendered conditionally; `NEXT_PUBLIC_CONTACT_EMAIL` powers the `mailto:` CTA on the `Send a transmission ↗` button (using the updated shadcn `Button` `default` variant), and is removed from the bottom social row.

---

## Responsive Layout Breakdown (Mobile-First)

```mermaid
flowchart LR
    M["Mobile (< md / < 768px)\nBrand + Compact EN/PT + Menu Btn\nOpens Sheet Drawer (01–06, Expanded EN/PT, Mailto CTA, Optional Socials)"] --> T["Tablet (md: 768px–1023px)\nBrand + Compact Nav Pill + Compact EN/PT"]
    T --> D["Desktop (lg+: 1024px+ / xl: px-40)\nBrand + Spacious Nav Pill + Expanded EN/PT\nFrosted-glass top gradient"]
```

---

## Proposed Changes

### Plan Record & Dependencies

#### [NEW] `documents/plans/header-implementation-plan.md`
Save this approved plan into `documents/plans/` before starting implementation, per `AGENTS.md`.

#### [MODIFY] `package.json`
Install runtime dependencies and shadcn `Sheet`:
- `pnpm add @t3-oss/env-nextjs zod`
- `pnpm dlx shadcn@latest add sheet` (generates `src/components/ui/sheet.tsx` using `@base-ui/react/dialog`)

---

### Environment Validation (`@t3-oss/env-nextjs` + `zod`)

#### [NEW] `src/lib/zod.ts`
Centralized Zod export per `AGENTS.md` (re-exporting `z` from `zod` so all schemas import from `@/lib/zod`).

#### [NEW] `src/env.ts`
Placed at the root of `src/` alongside `src/proxy.ts`. Uses `createEnv` from `@t3-oss/env-nextjs` with `experimental__runtimeEnv` and `emptyStringAsUndefined: true`:
- `NEXT_PUBLIC_GITHUB_URL`: `z.url().optional()`
- `NEXT_PUBLIC_LINKEDIN_URL`: `z.url().optional()`
- `NEXT_PUBLIC_CONTACT_EMAIL`: `z.email()`

#### [NEW] `.env.example` & `.env`
Document and populate default development values:
```dotenv
NEXT_PUBLIC_GITHUB_URL=https://github.com/leonardospereira
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/leonardospereira
NEXT_PUBLIC_CONTACT_EMAIL=hello@leonardopereira.dev
```

---

### Brand Assets & TypeScript Path Alias

#### [NEW] `public/logo.svg`, `public/logo-64.svg`, `public/logo-32.svg`, `public/logo-16.svg`
Download all four exported Ascent Horizon SVG sizes directly from Figma node `178:37` using `curl -L`:
- `public/logo.svg` (128px master vector)
- `public/logo-64.svg` (64×64)
- `public/logo-32.svg` (32×32)
- `public/logo-16.svg` (16×16)

#### [NEW] `src/app/icon.svg`
Copy `public/logo.svg` to `src/app/icon.svg` so Next.js App Router automatically serves the brand SVG favicon (also preventing `/favicon.ico` 404s).

#### [MODIFY] `tsconfig.json`
Fix the `@assets` alias from `"@assets": ["./public/*"]` to `"@assets/*": ["./public/*"]` so components can statically import `LogoSVG` from `@assets/logo.svg` and pass it to Next.js `<Image>` per `AGENTS.md`.

---

### Internationalization Dictionaries

#### [MODIFY] `src/i18n/dictionaries/en-us.json` & `src/i18n/dictionaries/pt-br.json`
Add a `header` namespace with full English and Brazilian Portuguese translations:
- `brandAriaLabel`: `"Leonardo Pereira — Home"` / `"Leonardo Pereira — Início"`
- `navAriaLabel`: `"Primary navigation"` / `"Navegação principal"`
- `mobileNavEyebrow`: `"NAVIGATION // SECTIONS"` / `"NAVEGAÇÃO // SEÇÕES"`
- `openMenu`: `"Open navigation menu"` / `"Abrir menu de navegação"`
- `closeMenu`: `"Close navigation menu"` / `"Fechar menu de navegação"`
- `preferences`: `"PREFERENCES"` / `"PREFERÊNCIAS"`
- `cta`: `"Send a transmission"` / `"Enviar uma transmissão"`
- `sections` (in exact order `01`–`06`):
  - `home`: `"Home"` / `"Início"` (mobile: `"Home"` / `"Início"`)
  - `about`: `"About"` / `"Sobre"` (mobile: `"About"` / `"Sobre"`)
  - `work`: `"Work"` / `"Projetos"` (mobile: `"Selected Work"` / `"Projetos Selecionados"`)
  - `stack`: `"Stack"` / `"Stack"` (mobile: `"The Stack"` / `"A Stack"`)
  - `approach`: `"Approach"` / `"Método"` (mobile: `"The Method"` / `"O Método"`)
  - `contact`: `"Contact"` / `"Contato"` (mobile: `"Contact"` / `"Contato"`)

---

### UI Primitives, Responsive Header, Scroll-Spy & Mobile Drawer

#### [MODIFY] `src/components/ui/button.tsx`
Update the `default` variant (and align `size.default` + Prettier formatting) to match the Figma Primary CTA pill style (`Send a transmission ↗`):
- `variant.default`: `rounded-full bg-accent text-on-accent font-semibold hover:bg-accent-glow`
- `size.default`: `h-11 gap-2 px-5 py-3`
- Keeps Base UI's `render` prop support so the Mobile Sidebar CTA renders as `<Button nativeButton={false} render={<a href={...} />} className="w-full">` with proper link semantics.

#### [NEW] `src/components/header/nav-items.ts`
Defines `NAV_SECTION_IDS = ['home', 'about', 'work', 'stack', 'approach', 'contact'] as const`, `NavSectionId` type, and index formatting (`01`–`06`).

#### [NEW] `src/hooks/use-active-section.ts`
Client hook tracking the active anchor section (`NavSectionId`, defaulting to `'home'`):
- Uses `IntersectionObserver` across all present `[id]` section elements (`rootMargin: '-25% 0px -60% 0px'`) and listens to `hashchange` so clicking an anchor immediately updates the active pill.
- Follows `AGENTS.md` hook declaration order (no inline functions inside `useEffect`).

#### [MODIFY] `src/components/language-switcher.tsx`
Extend `LanguageSwitcher` with `variant?: 'compact' | 'expanded'`:
- **`compact`** (Mobile & Tablet headers per Figma): Circular glass `<Link>` (`size-9 rounded-full border border-accent-faint bg-glass type-mono-micro font-bold text-accent`) displaying the current locale (`EN` / `PT`) and linking directly to the alternate locale with `hrefLang`, `lang`, and descriptive `aria-label`.
- **`expanded`** (Desktop header & Mobile Sidebar Preferences): Glass pill (`rounded-full border border-accent-faint bg-glass p-1`) with `EN` / `PT` `<Link>` items and a `motion.span` `layoutId` active pill background (`bg-foreground/10` / `text-primary` active, `text-muted` inactive — matching Figma `220:11`).

#### [NEW] `src/components/header/header-brand.tsx`
Reusable Brand `<Link href={`/${locale}`}>` using statically imported `LogoSVG` from `@assets/logo.svg` rendered via Next.js `<Image>` (`size-7 lg:size-8`) + `Leonardo Pereira` in `font-display font-bold tracking-tight text-primary`.

#### [NEW] `src/components/header/header-nav-item.tsx`
Individual navigation anchor item rendered inside the Tablet/Desktop pill `<nav>`:
- Renders an anchor (`#${id}`) with a shared `motion.span` (`layoutId="header-active-nav"`, spring transition) styled with `bg-accent-subtle rounded-full` when active and `text-accent` vs `text-secondary hover:text-primary`, plus `aria-current="location"` and `focus-visible` ring.

#### [NEW] `src/components/header/header-mobile-drawer.tsx`
Mobile-only (`md:hidden`) navigation drawer using shadcn `Sheet` + `motion`:
- Trigger: circular glass button (`size-9 rounded-full border border-accent-faint bg-glass`) with menu icon and `aria-label={dict.openMenu}`.
- Sheet content: full-height right-side drawer (`w-full max-w-sm bg-canvas border-l border-accent-faint p-0`) with `motion` animated container and staggered section links:
  - **Top bar:** `HeaderBrand` + circular Close button (`X` icon, `aria-label={dict.closeMenu}`).
  - **Navigation Links:** `NAVIGATION // SECTIONS` eyebrow + 6 numbered anchor links (`01`–`06`, Space Grotesk Bold `type-heading-h3`, `↗` icon); active link styled with `bg-accent-subtle border-accent-subtle text-accent rounded-lg` and closes drawer on click.
  - **Bottom section:** hairline divider (`bg-accent-subtle h-px`), `PREFERENCES` row with `LanguageSwitcher` (`variant="expanded"`, no theme toggle), full-width shadcn `<Button>` (`variant="default"`) rendering `<a href={mailto}>Send a transmission ↗</a>` using `env.NEXT_PUBLIC_CONTACT_EMAIL`, and conditional social row rendering `GitHub ↗` (only when `env.NEXT_PUBLIC_GITHUB_URL` is set) and `LinkedIn ↗` (only when `env.NEXT_PUBLIC_LINKEDIN_URL` is set) — no email in the bottom row.

#### [NEW] `src/components/header/site-header.tsx`
Main Client Component (`'use client'`) wrapped in `<MotionConfig reducedMotion="user">` rendering a single semantic `<header>` landmark (`sticky top-0 z-50 w-full`):
- **Mobile-first classes:**
  - Base (`< md`): `border-b border-accent-faint bg-canvas/90 px-5 py-3.5 backdrop-blur-md`
  - Tablet (`md:`): `md:px-8`
  - Desktop (`lg:` / `xl:`): `lg:border-b-0 lg:bg-linear-to-b lg:from-void/90 lg:via-canvas/70 lg:to-canvas/15 lg:px-16 lg:py-4 xl:px-40`
- Composes `HeaderBrand`, centered pill `<nav>` with `HeaderNavItem` (`hidden md:flex`), and right controls (`LanguageSwitcher` compact on `< lg`, expanded on `lg+`, plus `HeaderMobileDrawer` on `< md`).

---

### Layout & Verification Page Integration

#### [MODIFY] `src/app/[lang]/layout.tsx`
- Load localized dictionary and render `<SiteHeader locale={resolvedLang} dict={dict.header} languageSwitcherLabels={dict.languageSwitcher} />` inside `<body>` above `{children}`.

#### [MODIFY] `src/app/[lang]/page.tsx`
- Replace the temporary standalone `LanguageSwitcher` verification block with minimal anchored `<section>` placeholders (`#home`, `#about`, `#work`, `#stack`, `#approach`, `#contact`, with `scroll-mt-20`) so scroll-spy, `motion` `layoutId` active pill transitions, mobile drawer open/close, and `mailto:` CTA can be immediately verified.

---

## Verification Plan

### Static & Lint Checks (During Implementation)
- Run `npx --no-install next typegen`
- Run `npx --no-install tsc --noEmit`
- Run `npx --no-install eslint` (also formatting newly generated `src/components/ui/sheet.tsx` and updated `src/components/ui/button.tsx` so lint is 100% green)
- Per `AGENTS.md`, `next build` will **not** be run during the active chat.

### Manual Verification
1. Start `pnpm dev` and test at three viewports in DevTools:
   - **Mobile (375px):** Brand + compact `EN`/`PT` toggle + Menu button (no theme toggle). Click Menu → Sheet opens with animated links (`01`–`06`), expanded `EN`/`PT` under `PREFERENCES`, full-width lime `Button` (`Send a transmission ↗` opening `mailto:`), and optional `GitHub ↗` / `LinkedIn ↗` links from `.env`.
   - **Tablet (768px):** Brand + compact centered Nav Pill (`Home`, `About`, `Work`, `Stack`, `Approach`, `Contact`) + compact `EN`/`PT` toggle (no menu button, no theme toggle).
   - **Desktop (1440px):** Brand + spacious centered Nav Pill + expanded `EN`/`PT` pill + frosted-glass gradient header (`px-40`).
2. Scroll through `#home` → `#contact` and verify the `motion` active pill glides smoothly between items, and respects `prefers-reduced-motion: reduce`.
3. Verify the Ascent Horizon SVG logo renders cleanly in the header and as the browser tab favicon (`src/app/icon.svg`), and switching between `en-us` and `pt-br` translates all header and drawer labels.

### Proposed Automated Test Scenarios (Deferred Until Testing Phase)
> [!NOTE]
> Per `AGENTS.md`, automated tests will **not** be written until you confirm the feature is complete and explicitly request the testing phase.

- **Unit tests (`src/hooks/use-active-section.dom.test.ts`):** Verifies `IntersectionObserver` section selection, `hashchange` updates, and default `'home'` fallback.
- **Component tests (`src/components/header/site-header.test.tsx`, `src/components/language-switcher.test.tsx`):** Verifies localized labels, conditional GitHub/LinkedIn rendering, `mailto:` CTA, `aria-current`, `hrefLang`, compact vs expanded switcher variants, and mobile drawer open/close interactions.
- **E2E tests (`header.e2e.test.ts`):** Verifies mobile drawer navigation, tablet/desktop nav pill rendering, language switching, and scroll-spy active state across viewports.
