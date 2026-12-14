# ADR-0002: Use Custom `[lang]` Routing and `src/proxy.ts` Instead of a Third-Party i18n Library

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The portfolio supports two locales — English (`en-us`) and Brazilian Portuguese (`pt-br`) — with automatic negotiation from a persisted cookie (`NEXT_LOCALE`) or the browser's `Accept-Language` header, lowercase URL canonicalization, localized SEO metadata (`hreflang`, `canonical`, OpenGraph), and full TypeScript safety for translation keys.

## Decision

Implement a lightweight, zero-dependency i18n layer directly on Next.js 16 primitives:

- **Routing & negotiation:** `src/proxy.ts` + `src/i18n/detect-locale.ts` handle cookie lookup, `Accept-Language` quality-weight (`q`) parsing, primary subtag fallback (`en` → `en-us`, `pt` → `pt-br`), and lowercase URL canonicalization.
- **Typed dictionaries:** `src/i18n/get-dictionary.ts` dynamically imports `en-us.json` or `pt-br.json` on the server and infers `Dictionary` from `en-us.json` so TypeScript enforces parity across locales.
- **Scoped prop slicing:** Server Components pass only the relevant section slice (`dict.hero`, `dict.work`, etc.) to Client Components.

## Alternatives Considered

- **`next-intl`:** Mature ecosystem with ICU message formatting, pluralization, and rich formatting helpers, but adds runtime/config surface area that is unnecessary for a 2-locale portfolio with static JSON copy.
- **`i18next` / `react-i18next`:** Introduces client-side i18n providers and larger client bundles that conflict with our goal of keeping client JS minimal.

## Consequences

### Positive
- Zero third-party i18n runtime overhead in the client bundle.
- Full transparency and control over `src/proxy.ts` cookie/header negotiation, Next.js 16 `next/root-params`, and unit/E2E testability.
- Compile-time type checking guarantees missing or mismatched translation keys fail `tsc --noEmit`.

### Trade-offs & Mitigations
- Does not include ICU pluralization or locale-aware number/date formatters out of the box. If complex formatting is ever needed, use native `Intl.*` APIs or migrate to `next-intl` in a superseding ADR.
- Adding a new locale requires updating a small checklist of files documented in [the i18n architecture guide](../guides/i18n-architecture.md).
