<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->


# Repository workflow rules

## Before implementation

- Always read this `AGENTS.md` file before starting a new implementation.
- Every plan created in plan mode and approved, always save it in `documents/plans/` before implementation begins.
- Do not create a new plan for every chat interaction. Instead, update the existing plan with new information and save it again, if exists.
- Every saved plan must include an ISO 8601 creation timestamp and an explicit implementation status (`Not implemented` or `Implemented`). Update the status to `Implemented` when the approved work is completed.
- Treat plans as stable records of approved scope, architecture, and acceptance criteria, not as implementation logs. Do not update an implemented plan for routine file changes, test additions, test counts, or measured coverage unless the approved plan itself changes.
- Never run `next build` or the project's Next.js build script during an active chat. When a production build is needed, ask the developer to run it separately.

## Automated testing

- Implement or extend automated tests only after the user explicitly confirms that the feature is complete and requests the testing phase. During feature development, propose test scenarios in the implementation plan, but do not write them or infer authorization from progress. This timing rule does not prohibit manual validation, lint/type checks, or running existing tests; keep coverage thresholds and CI requirements unchanged.

- Follow `documents/automated-testing-implementation.md` for the implemented test structure, commands, mocking conventions, coverage scope, and CI behavior.
- Keep `documents/plans/automated-testing-foundation-plan.md` focused on the approved automated-testing implementation plan. Do not add current test inventories, test counts, measured coverage, or routine test-change notes to it.
- Update the testing implementation guide only when test infrastructure, configuration, commands, CI behavior, or contributor conventions materially change. Routine additions or edits to test cases do not require documentation changes.
- Maintain global and per-file Vitest coverage thresholds of at least 80% for statements, branches, functions, and lines. Do not exclude frontend-authored modules merely to satisfy the thresholds.
- Co-locate tests with source where practical. A single test file may cover multiple small sibling modules when they form one cohesive boundary and share setup, as in `src/http/routes/auth/session-routes.test.ts`.
- Use the Node Vitest project for `*.test.ts`, the jsdom project for `*.test.tsx`, and `*.dom.test.ts` for non-React TypeScript that requires DOM APIs.
- Name all Playwright test files `*.e2e.test.ts`; use `*.setup.e2e.test.ts` for setup-project tests and keep them excluded from browser scenario projects.
- Use the shared MSW server and Orval-generated response factories for HTTP tests. Override behavior per test with `server.use()`, reject unhandled requests, and never call production or homologation services.
- Never manually edit or directly test `src/http/generated/**`; generated clients and mocks remain excluded from test discovery and coverage.
- Before completing test changes, run the relevant focused tests, `npm run test:coverage`, `npm run lint`, and `npx tsc --noEmit`. Run the relevant Playwright command when browser behavior, routing, authentication, network fixtures, or E2E configuration changes.

## Components and Next.js boundaries

- Always look for and prioritize reusable components from `src/components/` before creating new UI or duplicating existing behavior.
- Prefer named exports for components, hooks, utilities, constants, and types. Reserve default exports for cases where a framework or tool requires them, such as Next.js page and layout entrypoints or configuration files.
- Next.js page files must remain Server Components. Put stateful, interactive, or browser-only behavior in a separate Client Component file and render that component from the page.
- Avoid defining component helper components above the main component in the same file. Prefer extracting each helper component into its own file.
- Extract distinct view states and conditional UI sections (such as loading skeletons, empty states, and error states) into separate component files instead of rendering large inline JSX blocks inside early-return branches of a parent view component.
- Before adding semantic structural elements such as `main`, `header`, `footer`, `nav`, or `aside`, inspect parent layouts and the related shared components. Reuse the existing document landmarks and use a non-landmark wrapper when the surrounding route already provides that semantic region; do not duplicate page-level landmarks.

## Component and hook organization

Within components and hooks, keep declarations in this order:

1. Hooks: library hooks, React hooks, and project hooks.
2. Refs.
3. State declarations.
4. GET requests, when needed.
5. React Hook Form's `useForm`, when needed.
6. Constants and derived values.
7. Functions.
8. Effects.

- Do not declare functions inside `useEffect`. Declare effect-specific functions in the component or hook scope immediately before the effect and use them only from that effect, unless an inline function is strictly necessary.
- Do not create event-handler functions inline in JSX props such as `onClick`, or inside render loops such as `map`. Declare named handlers once in the component scope before the component's return statement, pass only the handler reference to the prop, and pass required domain values such as item IDs through component props instead of recovering them from DOM events. Framework render props such as React Hook Form's `FormField.render` may remain inline when extracting them would make the form harder to maintain.
- Prefer guard clauses and early returns over `else` branches when the preceding condition can finish the current control-flow path. Keep `else` only when it is required for a clearer mutually exclusive branch.
- Never use the `void` operator to discard a promise. Mark the calling function as `async` and explicitly `await` asynchronous operations.
- Use `nuqs` query state as the single source of truth for URL-backed filters, pagination, sorting, and similar controls. Do not mirror the same value in React `useState`; select an appropriate parser and default in `useQueryState` or `useQueryStates`. Pagination query values must be one-based and default to page `1`; translate them to zero-based indexes only at component or API boundaries that require it.

## Forms and validation

- Define each form's Zod schema and its inferred form-data type in the same file as the form component. This is an explicit exception to the rule that generally prefers one component or declaration per file.
- Import the configured `z` instance from `src/lib/zod.ts` for all Zod schemas. Never import `z` directly from the `zod` package because the project instance configures Brazilian Portuguese localization.
- Provide an explicit, user-facing validation message for every Zod form-schema constraint, including required values, formats, minimums, maximums, enums, regexes, and refinements. Never rely on Zod's default error messages for forms.

## Styling

- Before using or styling an existing component, inspect its implementation, variants, size props, default classes, and usage patterns. Reuse those defaults and add only the styles required by the consuming context; do not repeat or override styles the component already provides.
- Avoid Tailwind CSS arbitrary or manually specified values. Prefer built-in utility classes unless a manual value is necessary to match a requirement that built-in classes cannot express.
- Use the `cn` function from `src/lib/utils.ts` whenever composing, merging, or conditionally applying `className` values. Do not use template-string interpolation for class names.
- Always apply Tailwind ESLint canonical-class suggestions and fix Tailwind class-order or class-name lint findings.
- Size loading skeletons to match the dimensions and responsive layout of the content they replace so loading does not cause layout shifts.

## Images and assets

- Statically import local image assets through the configured `@assets/*` alias and pass the imported value to the Next.js `Image` component. Do not pass hardcoded public-path strings such as `/assets/logo-icon.svg` to `Image` from source components.
- Use a descriptive PascalCase import name that identifies the asset type, such as `LogoIconSVG`, and continue to provide appropriate `alt`, `width`, and `height` properties when rendering it.

## Library and utility placement

- Use `src/lib/` only for configuration and initialization of installed libraries.
- Put application-facing third-party integrations under `src/adapters/`.
- Put general-purpose helper functions in `src/utils/`, not `src/lib/`.
- Before keeping a pure helper inside a component, evaluate whether it is independent of that component and reusable elsewhere. Move general formatting, parsing, and conversion helpers to a focused module under `src/utils/`; keep only feature-specific presentation and domain mapping helpers near the component.

## Generated code and avatar SDK

- Server Actions that return results must always include `success`, nullable `data`, and nullable `error`. Success returns populated data with `error: null`; failure returns `data: null` with a serializable error message. Use a discriminated union to keep these states consistent.
- Put every HTTP request behind a named exported function under `src/http/`. Components, hooks, and other application code must call that function instead of calling `fetch` or an HTTP client directly. Generated API functions already satisfy this rule; do not wrap them solely to relocate the request.
- Never manually edit files under `src/http/generated/`. Consume generated imperative API functions directly when a React Query hook is not appropriate.
- Pass generated API response objects directly to consumers when their contract already provides the required data. Do not add mapper functions solely to flatten, rename, or default fields that the consuming component can read safely from the generated type.
- In components, prefer generated React Query mutation hooks over generated imperative API functions. Pass the expected application error type, such as `AppError`, as the hook's error generic.
- Configure mutation lifecycle behavior through the generated hook's `mutation` options: put success notifications and navigation in `onSuccess`, and handle typed application errors plus a generic fallback in `onError`.
- Obtain the React Query client with `useQueryClient()` in the component or hook and use that captured instance for cache operations. Do not extract the query client from mutation lifecycle callback arguments, and declare callback parameters only when their values are actually needed.
- Destructure and alias the mutation executor with a domain-specific name, such as `mutateAsync: signUp`, and destructure `isPending` for loading and disabled UI states.
- Keep form submit handlers focused on mapping validated form data to the generated API request payload and invoking the aliased mutation executor. Do not duplicate mutation success or error side effects in the submit handler.
- Access avatar SDKs only through the adapter boundary documented in `documents/avatar-agent-sdk-abstraction.md`; do not import provider SDKs from components, hooks, or general utilities.

## SEO and accessibility

- Every feature must prioritize SEO and user accessibility best practices from the start.
- Provide accurate localized metadata (`title`, `description`, `alternates.canonical`, `alternates.languages` with `x-default`, and OpenGraph metadata), semantic HTML landmarks, and proper heading hierarchy (`h1`–`h6`) on every route.
- Ensure interactive controls are keyboard accessible, include visible focus states (`focus-visible`), use appropriate ARIA attributes (`aria-label`, `aria-current`, `hrefLang`, `lang` where relevant), and meet WCAG contrast guidelines in both dark and light modes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->