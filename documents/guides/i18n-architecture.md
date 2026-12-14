# Internationalization (i18n) Architecture Guide

## Purpose

This guide documents how localization, locale negotiation, static route generation, and dictionary typing work across the portfolio, and how contributors should add new copy or locales.

## Supported Locales & Constants (`src/i18n/config.ts`)

| Constant | Value / Behavior |
| --- | --- |
| `LOCALES` | `['en-us', 'pt-br'] as const` |
| `DEFAULT_LOCALE` | `'en-us'` |
| `LOCALE_COOKIE_NAME` | `'NEXT_LOCALE'` |
| `LOCALE_COOKIE_MAX_AGE` | `31536000` seconds (1 year) |
| `LOCALE_HTML_LANG` | Maps `'en-us'` → `'en-US'`, `'pt-br'` → `'pt-BR'` for `<html lang>` |
| `LOCALE_OG_LOCALE` | Maps `'en-us'` → `'en_US'`, `'pt-br'` → `'pt_BR'` for OpenGraph metadata |

All route URLs use lowercase BCP 47 segments (`/en-us`, `/pt-br`).

## Request Lifecycle & Locale Negotiation (`src/proxy.ts`)

Next.js 16 routes incoming requests through `src/proxy.ts` (excluding `api`, `_next/static`, `_next/image`, `favicon.ico`, `robots.txt`, `sitemap.xml`, and static asset extensions via `config.matcher`):

1. **Locale segment present in pathname:**
   - If the segment has mixed/uppercase casing (e.g., `/EN-US` or `/pt-BR`), the proxy redirects to the lowercase canonical path (`/en-us`, `/pt-br`) and persists `NEXT_LOCALE`.
   - If already canonical, the request proceeds (`NextResponse.next()`) and syncs the `NEXT_LOCALE` cookie (`path: '/'`, `sameSite: 'lax'`) whenever it differs from the URL locale.
2. **No locale segment in pathname (e.g., `/`):**
   - `resolveLocale()` in `src/i18n/detect-locale.ts` resolves the target locale in priority order:
     1. Valid `NEXT_LOCALE` cookie (case-insensitive).
     2. `Accept-Language` header parsed by `parseAcceptLanguage()`, sorted by quality weight (`q`), matching exact tags first (`pt-br`, `en-us`) and then primary subtags (`en` → `en-us`, `pt` → `pt-br`).
     3. `DEFAULT_LOCALE` (`en-us`).
   - Redirects to `/${resolvedLocale}` (or `/${resolvedLocale}${pathname}`) and sets the `NEXT_LOCALE` cookie.

## Typed Dictionaries (`src/i18n/get-dictionary.ts`)

- Translation files live in `src/i18n/dictionaries/en-us.json` and `src/i18n/dictionaries/pt-br.json`.
- `Dictionary` is inferred directly from `en-us.json` (`typeof enUsDictionary`), so TypeScript enforces structural parity across both dictionaries at compile time.
- `getDictionary(locale)` dynamically imports only the requested JSON dictionary on the server.
- `getCurrentDictionary()` reads the current locale via Next.js 16's `lang()` from `next/root-params` and triggers `notFound()` if invalid.
- Dictionaries are passed as scoped slices (`dict.hero`, `dict.about`, `dict.work`, etc.) from Server Components to Client Components so no client component loads full translation files.

## Static Generation & Localized SEO (`src/app/[lang]/layout.tsx`)

- `generateStaticParams()` pre-generates all `LOCALES` (`en-us`, `pt-br`).
- `generateMetadata()` emits localized `title`, `description`, `alternates.canonical` (`/${resolvedLang}`), `alternates.languages` (`en-US`, `pt-BR`, and `x-default`), and OpenGraph `locale` / `alternateLocale`.
- `LanguageSwitcher` (`src/components/language-switcher.tsx`) switches between `/en-us` and `/pt-br` while preserving the active section hash (e.g., `#work`).

## How to Extend

### Adding a New Translation Key
1. Add the key to both `src/i18n/dictionaries/en-us.json` and `src/i18n/dictionaries/pt-br.json`.
2. Pass only the required section slice to any Client Component consuming the new key.
3. Run `npx tsc --noEmit` to confirm both dictionaries satisfy the `Dictionary` type.

### Adding a New Locale
1. Add the lowercase locale code to `LOCALES`, `LOCALE_HTML_LANG`, and `LOCALE_OG_LOCALE` in `src/i18n/config.ts`.
2. Add its primary subtag mapping to `PRIMARY_SUBTAG_MAP` in `src/i18n/detect-locale.ts`.
3. Create `src/i18n/dictionaries/<locale>.json` and register its dynamic import in `src/i18n/get-dictionary.ts`.
4. Add the new `hreflang` entry to `alternates.languages` in `src/app/[lang]/layout.tsx` and update `LanguageSwitcher`.
5. Update co-located unit tests (`src/i18n/*.test.ts`, `src/proxy.test.ts`, `src/app/[lang]/layout.test.tsx`) and `e2e/i18n.e2e.test.ts`.
