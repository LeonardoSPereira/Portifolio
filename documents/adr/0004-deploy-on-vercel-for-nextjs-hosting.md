# ADR-0004: Deploy on Vercel for Zero-Config Next.js Hosting

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The portfolio is a frontend-focused Next.js 16 application using App Router, `src/proxy.ts` locale negotiation, `cacheComponents`, `next/image` optimization, and localized SEO metadata (`VERCEL_PROJECT_PRODUCTION_URL`). We needed a production hosting platform that keeps deployment and ongoing operations proportional to a personal frontend web application, without spending engineering time maintaining infrastructure boilerplate.

## Decision

Host and deploy the application on **Vercel** using its native Next.js platform support (`vercel.json` pinned to `"framework": "nextjs"`).

Key reasons for choosing Vercel:

- **First-class Next.js support:** Vercel is the creator and maintainer of Next.js, providing day-one, zero-config compatibility with Next.js 16 features (`cacheComponents`, `partialPrefetching`, `src/proxy.ts`, `next/image`, and upcoming dynamic Open Graph image generation).
- **No container or server boilerplate:** Eliminates the need to author and maintain `Dockerfile` / `docker-compose.yml` files, reverse proxies (Nginx/Caddy), SSL certificate renewals, process managers, or OS/runtime patching that self-managed infrastructure on AWS or DigitalOcean requires — avoiding excessive infrastructure configuration for a frontend web app.
- **Global CDN, HTTPS, and instant rollbacks:** Provides automatic TLS, edge caching, immutable deployments, and one-click production rollbacks out of the box.
- **Platform synergy:** Supplies `VERCEL_PROJECT_PRODUCTION_URL` automatically for `metadataBase` resolution and integrates cleanly with future milestones (Vercel Web Analytics, Speed Insights, and edge-compatible A/B testing).

## Alternatives Considered

- **AWS (EC2 / ECS / Lightsail) or DigitalOcean (Droplets / App Platform):** Full infrastructure control and flexible pricing at scale, but requires maintaining Dockerfiles, `docker-compose` or container orchestration, reverse-proxy/TLS configuration, CI deploy pipelines, and server monitoring — disproportionate operational overhead for a personal portfolio.
- **Static hosting (GitHub Pages / Cloudflare Pages static export):** Very simple for static HTML, but incompatible with Next.js server features such as `src/proxy.ts` locale negotiation and server-rendered dynamic metadata/OG routes without extra adapter workarounds.

## Consequences

### Positive
- Zero infrastructure configuration: `vercel.json` is only 5 lines, letting engineering effort stay focused on application quality, accessibility, performance, and testing.
- Automatic production URL injection (`VERCEL_PROJECT_PRODUCTION_URL`), HTTPS, global edge distribution, and zero-downtime deployments.

### Trade-offs & Mitigations
- **Platform coupling / vendor lock-in:** Relying on Vercel defaults introduces some platform convenience coupling. Mitigated by sticking to standard Next.js APIs (`next/image`, `src/proxy.ts`, `generateMetadata`, `'use cache'`) and keeping `NEXT_PUBLIC_SITE_URL` as an explicit override in `src/env.ts`, so the app can still be containerized and self-hosted via `next build` + `next start` if hosting requirements ever change.
