# Phase 0 — Quality and Repository Baseline

## 1. Phase Status

**Status:** Complete

**Implementation:** P0-M1 through P0-M6 complete

| Baseline Item | Value |
| ------------- | ----- |
| Baseline commit | `60e0375d3922e12cf71ecd82d67fed717747783d` (`docs: add phased development roadmap`) |
| P0-M1 implementation base | `d321c1d` (`docs: add phase 0 quality baseline plan`) |
| P0-M2 implementation base | `8d11202` (`fix(deps): upgrade Next.js security patches`) |
| P0-M3 implementation base | `c3d703e` (`docs: record P0-M2 quality foundation`) |
| P0-M4 implementation base | `b9a88d2` (`docs: mark P0-M3 complete`) |
| P0-M5 implementation base | `8d39376` (`docs: record P0-M4 completion`) |
| P0-M6 implementation base | `e1834d4` (`docs: record P0-M5 completion`) |
| Current implementation branch | `agent/p0-quality-baseline` |
| Plan created from | Repository source, configuration, requirements, audit, roadmap, installed skills, and read-only tooling inspection |

P0-M1 through P0-M6 are complete. P0-M6 rewrites the README around the Sham Arabic RTL prototype, adds maintained development-workflow and testing-strategy documentation, corrects unsupported deployment wording, and records the clean-checkout documentation walkthrough. Phase 0 is complete as a quality and documentation baseline only. It does not claim production commerce, trusted identity, authorization, payment, data isolation, deployment, or Supabase application readiness. Milestone status is verified from repository files, commit history, executed command results, user-provided manual verification, and CI evidence. Documentation or an agent completion statement alone is not evidence of implementation.

## 2. Purpose

Phase 0 establishes a reproducible and trustworthy engineering baseline before adding Supabase application dependencies, database migrations, authentication, server-side authorization, persisted catalog behavior, authoritative checkout, or payment backend logic.

The phase is limited to:

- Reproducible npm installation and an approved Node.js/npm runtime contract.
- Functional deterministic linting and strict standalone type checking.
- Removal of TypeScript build-error suppression after current errors are fixed.
- Trustworthy production build and optimized image delivery.
- Minimal unit and component test infrastructure with representative behavior tests.
- CI checks that fail on installation, lint, typecheck, test, or build failures.
- Accurate developer, test, and current-prototype documentation.
- Preservation of the Arabic RTL interface, current routes, and user-visible behavior.

## 3. Current Baseline

| Area | Current State | Phase 0 Consequence |
| ---- | ------------- | ------------------- |
| Package manager | npm is the sole supported package manager, evidenced by committed `package-lock.json`, `packageManager: npm@11.17.0`, and npm-only README instructions. | Preserve the npm contract in later local and CI workflows; do not introduce Yarn or pnpm lockfiles. |
| Lockfile | `package-lock.json` is tracked at lockfile version 3; its root identity and engine metadata match `package.json`, and disposable `npm ci` produced no lockfile drift. | Continue using `npm ci`; reject unintended lockfile churn and do not run `npm update`. |
| Node/npm versions | `.nvmrc` declares Node `24.18.0`; `engines` supports Node `24.x` with npm `11.x`; `packageManager` records the verified npm `11.17.0` CLI. | Reuse the same contract in future CI and review it before the selected LTS line reaches end of support. |
| Package scripts | `package.json` defines `dev`, `build`, `start`, `lint`, strict `typecheck`, deterministic `test`, and interactive `test:watch`. | Keep quality scripts deterministic; P0-M5 may call `npm test` in CI while watch mode remains local-only. |
| ESLint | ESLint `9.39.5` and `eslint-config-next` `16.2.10` use the official flat `core-web-vitals` plus TypeScript configuration; clean lint reports zero errors and warnings. | Preserve the enforced rule set and extend it only through reviewed evidence. |
| TypeScript | TypeScript `5.7.3` remains strict with `noEmit`; standalone typecheck and the production build both validate types successfully. | Preserve strictness and prohibit source/config suppressions. |
| Current type errors | The four baseline `TS2322` `Empty` caller errors were fixed through the existing compositional API; final standalone typecheck reports zero errors. | Treat future errors as blocking and fix them at source. |
| Build suppression | `typescript.ignoreBuildErrors` is absent; Next.js `16.2.10` completes a typed production build across all 29 routes. | Never restore build-error suppression. |
| Image optimization | The P0-M3 working tree uses Next.js default image optimization with no global or per-image bypass. All discovered application image strings are local; the fallback now uses tracked `/placeholder.jpg` and guards against repeated fallback errors. | Preserve optimization, local-source validation, responsive sizing, and narrow fallback behavior; add no remote host without evidence. |
| Test framework | Vitest `4.1.10`, React Testing Library `16.3.2`, jsdom `29.1.1`, jest-dom `6.9.1`, and User Event `14.6.1` provide five deterministic unit/component tests with explicit cleanup. | Preserve behavior-focused coverage; keep E2E, coverage thresholds, and CI outside P0-M4. |
| CI | `.github/workflows/ci.yml` defines the `Quality` workflow with the `Quality Gate` job for all pull requests and pushes to `main`. It uses least-privilege `contents: read`, concurrency cancellation, a 20-minute timeout, Node `24.18.0` from `.nvmrc`, npm `11.17.0` from `packageManager`, npm cache keyed by `package-lock.json`, `NEXT_TELEMETRY_DISABLED=1`, `persist-credentials: false`, and immutable action SHAs. | Preserve install, lint, typecheck, test, and build as required fail-fast checks; branch-protection configuration remains repository-owner work. |
| README | Documents Node `24.18.0`, npm `11.x`, `npm ci`, development, lint, typecheck, and build commands; the broader prototype/CI documentation remains incomplete. | Preserve the verified commands and finish limitations/CI documentation in P0-M6. |
| Development workflow documentation | `docs/development-workflow.md` and `docs/testing-strategy.md` do not exist. | Create them only after tools and commands are selected and verified. |
| Existing application behavior | Arabic RTL UI is rooted at `app/layout.tsx` with `lang="ar"` and `dir="rtl"`; catalog is static, state/orders/users are browser-local, auth/admin/payment are mock or UI-only. | Preserve presentation and behavior; do not turn quality fixes into backend, auth, commerce, or redesign work. |

## 4. Available Development Tooling

### Supabase MCP

Supabase MCP connectivity was directly observed during plan creation with `codex mcp list`: the project-scoped endpoint for project reference `iphbnzljtyefficqyajq` was `enabled` with `OAuth` authentication. Codex shall not ask the user to reconnect it unless tool access actually fails.

Later approved Supabase phases may use MCP for current documentation lookup, project inspection, SQL validation, database advisors, and explicitly authorized resource changes. Phase 0 shall not execute SQL, apply migrations, change Auth settings, create Storage buckets, alter database configuration, modify Supabase data, or treat connectivity as application integration.

### Supabase Skills

The repository includes:

- `.agents/skills/supabase/SKILL.md` — mandatory for every future Supabase task.
- `.agents/skills/supabase-postgres-best-practices/SKILL.md` — mandatory for future schema, SQL, RLS, index, query, performance, connection, locking, or database-configuration work.

Both skills shall be re-read when a relevant Supabase milestone begins. The general skill requires checking current Supabase documentation and breaking changes before implementation. The PostgreSQL skill routes future database work to topic-specific guidance for queries, connections, RLS/security, schema, locking, access patterns, diagnostics, and advanced features. Their presence does not prove that the Next.js application contains a Supabase client, schema, Auth integration, RLS, Storage integration, or generated database types.

### Other Repository Tooling

| Tool | Current Evidence | Phase 0 Use |
| ---- | ---------------- | ----------- |
| Git | Tracked history and clean baseline on `main`; read-only commands require the per-command safe-directory override in this environment. | Diff/status/history review; focused branches/commits during later implementation. |
| npm | Committed lockfile version 3; npm `11.x` is supported and npm `11.17.0` is the verified package manager recorded in the manifest. | Reproducible `npm ci` for local work and later CI. |
| Next.js | `next` `16.2.10`, App Router, typed production build verified. | Production build and image behavior; P0-M3 still owns image optimization. |
| React | React/React DOM `19.2.7`. | Test-tool compatibility input; no framework change in P0-M2. |
| TypeScript | `5.7.3`, strict configuration, standalone `typecheck` passing. | Blocking local and future CI validation. |
| Tailwind CSS | Tailwind `4.2.0` through `@tailwindcss/postcss`; active CSS is `app/globals.css`. | Preserve styles/RTL; no design-system migration. |
| shadcn/ui-style components | `components.json` selects New York style, RSC, TSX, CSS variables, Lucide, and repository aliases. | Candidate for a small component behavior test; preserve generated primitive conventions. |
| Existing scripts | `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`. | Lint/typecheck/build are verified; test scripts remain P0-M4 work. |
| Existing pure helpers | `lib/currency.ts`, coupon/shipping/total helpers in `lib/data.ts`, and storage parsing helpers. | Candidates for representative unit tests after a test runner is approved. |

> Phase 0 may inspect Supabase MCP connectivity and installed skills for planning context only. It shall not perform any Supabase application, database, Auth, Storage, RLS, project, or environment modification.

## 5. Phase Objectives

1. Establish a reproducible npm and approved runtime contract.
2. Make linting functional and deterministic from a clean checkout.
3. Add strict standalone TypeScript checking.
4. Catalog and fix current type errors without broad refactoring.
5. Remove TypeScript build-error suppression.
6. Restore production image optimization and repair invalid fallbacks.
7. Make the production build a trustworthy quality signal.
8. Introduce minimal compatible unit and component test infrastructure.
9. Add representative behavior-focused tests.
10. Add least-privilege CI quality gates.
11. Update setup, testing, and development workflow documentation from verified commands.
12. Preserve existing Arabic RTL behavior, visual identity, routes, and prototype functionality.

## 6. Entry Criteria

- `AGENTS.md`, `docs/agents-audit.md`, `docs/requirements.md`, and `docs/roadmap.md` exist and are the controlling sources for this phase.
- This Phase 0 plan is reviewed and approved before implementation.
- Supabase implementation is explicitly excluded; MCP/skills are planning context only.
- npm is supported by the committed lockfile; P0-M1 approved Node `24.18.0`/`24.x` and npm `11.x` with npm `11.17.0` as the verified package-manager version.
- The worktree is inspected before every milestone and unrelated user changes are preserved.
- The current prototype limitations and Arabic RTL behavior are documented as baseline behavior.
- ESLint, test-runner, DOM environment, component-testing, and CI choices are reviewed for the actual Next.js/React/Node matrix inside their milestone.
- No milestone starts while its dependency or required tool decision is unresolved.

## 7. Scope

Phase 0 includes only:

- Runtime and npm/package-manager policy.
- Package script changes required for lint, typecheck, tests, and CI.
- Compatible ESLint dependency/configuration setup.
- Standalone typecheck setup and focused remediation of existing TypeScript errors.
- Removal of `typescript.ignoreBuildErrors` after successful typecheck.
- `next.config.mjs` quality changes for production images/build behavior.
- Image source, fallback, `sizes`, and `alt` inspection with narrowly scoped fixes.
- Minimal approved unit/component test tooling and representative tests.
- GitHub Actions quality CI without deployment or external services.
- README, development-workflow, testing-strategy, phase-progress, and completion reporting updates.
- Verification of user-visible Arabic RTL behavior proportional to touched files.

## 8. Explicit Non-Goals

Phase 0 shall not:

- Add Supabase application dependencies for future work.
- Configure Supabase browser or server clients.
- Execute MCP database changes, SQL, migrations, advisors against project data, or resource mutations.
- Create database schemas, migrations, grants, indexes, functions, or RLS policies.
- Implement Supabase Auth or change Auth settings.
- Replace mock login or the client-only admin password gate.
- Move static catalog, coupon, shipping, review, currency, user, or order data to a database.
- Rewrite the cart or checkout, implement authoritative orders, or migrate localStorage data.
- Implement Stripe, another gateway, or manual payment workflows.
- Create Storage buckets or upload behavior.
- Redesign the UI, alter legal/business rules, or introduce new business features.
- Perform broad component refactoring, generated-primitive cleanup, or unrelated formatting.
- Add production deployment automation, monitoring, or environment secrets.

## 9. Requirement and Roadmap Coverage

| Requirement or Roadmap Area | Phase 0 Contribution | Completion Boundary |
| --------------------------- | -------------------- | ------------------- |
| Roadmap Phase 0 / P0-M1–M6 | Converts all six roadmap milestones into focused implementation and evidence steps. | Completes only the quality/repository baseline; Phase 1 remains unstarted. |
| `NFR-MAINT-001` | Enforces strict type checking and discourages suppression/broad refactoring. | Does not create future server/module architecture. |
| `NFR-PERF-001` | Re-enables responsive optimized images and validates current sources/fallbacks. | Does not prove later database-query or production performance targets. |
| `NFR-RTL-001` | Requires preservation checks for `lang="ar"`, `dir="rtl"`, and touched critical UI. | Does not complete full Gate C device/accessibility QA. |
| `TEST-001` / `TEST-002` | Establishes minimal unit/component infrastructure and representative tests. | Does not provide full future business, auth, database, RLS, E2E, or payment coverage. |
| `TEST-010` | Adds local scripts and CI for lint/typecheck/test/build. | Only suites that exist in Phase 0 run; later suites expand CI. |
| `TEST-011` | Removes ignored type errors and production image bypass, then requires a passing build. | Does not prove production readiness beyond this quality subset. |
| `DOC-001` | Documents approved runtime/npm and real setup/commands. | Environment/backend documentation waits for implementation. |
| `DOC-002` / `DOC-003` | Creates development/testing docs only when their content is real and updates phase status from evidence. | No empty architecture/database/API/payment/deployment documents. |
| `OPS-003` | Introduces repository quality CI and corrects unsupported deployment claims. | No deployment/promotion automation or Vercel policy is implemented. |
| Gate A `AC-A-001`, `AC-A-005`, quality portion of `AC-A-006` | Supplies lint/typecheck/build/image/CI/test and documentation evidence. | Supabase, migrations, RLS, Storage, and final credential-removal criteria remain later-phase work. |
| Security baseline | Reviews dependencies, CI permissions, secrets, lockfile, and validation integrity. | Does not claim secure Auth, authorization, data isolation, or payment security. |

Phase 0 enables later requirements but does not satisfy backend, Supabase, Auth, authorization, persistence, commerce, order, inventory, or payment requirements.

## 10. Milestone Overview

| Milestone | Name | Primary Outcome | Depends On | Suggested Change Type |
| --------- | ---- | --------------- | ---------- | --------------------- |
| P0-M1 | Runtime and Package Manager Baseline | Approved Node/npm contract and reproducible `npm ci` | Approved Phase 0 plan | Focused tooling/documentation change |
| P0-M2 | ESLint and TypeScript Foundation | Working lint/typecheck, fixed current errors, suppression removed | P0-M1 | Three focused subchanges/commits |
| P0-M3 | Image and Production Build Foundation | Optimized local images, valid fallback, trustworthy build | P0-M2 | Focused config/asset-reference fix |
| P0-M4 | Test Framework Foundation | Compatible minimal unit/component tests and scripts | P0-M1; P0-M2 tooling stable | Focused development-dependency/test change |
| P0-M5 | CI Quality Gate Foundation | PR/`main` install/lint/typecheck/test/build checks | P0-M2–P0-M4 | Focused CI workflow change |
| P0-M6 | Documentation Foundation | Accurate README/workflow/testing documentation | Verified outputs of P0-M1–P0-M5 | Focused documentation change |

## 11. P0-M1 — Runtime and Package Manager Baseline

**Status:** Complete on 2026-07-16; changes are validated and uncommitted.

### Goal

Establish npm as the supported package manager, approve compatible Node.js/npm versions, and demonstrate a reproducible clean dependency installation from the committed lockfile without unrelated dependency updates.

### Current Evidence

- npm is the sole documented package manager, supported by the committed lockfile and `packageManager: npm@11.17.0`; no pnpm or Yarn lockfile was introduced.
- `.nvmrc` pins Node `24.18.0`, while manifest/lockfile engine metadata supports Node `24.x` and npm `11.x`.
- The private package identity changed from generic `my-project` to npm-safe `v0-arabic-e-commerce-app` in both the manifest and lockfile root metadata.
- A disposable clean snapshot completed `npm ci` with Node `v24.18.0` and npm `11.17.0`; the lockfile SHA-256 remained unchanged before and after installation.
- The install reported two existing audit findings (one moderate and one high), a Recharts deprecation warning, and a pending `sharp` install-script approval warning; no dependency update or audit fix was run because those actions are outside P0-M1.
- `npm run build` compiled successfully but failed while prerendering `/search` because the pre-existing `useSearchParams()` call is not wrapped in Suspense. P0-M1 did not modify application code, so remediation remains later-milestone work.

### Scope

- Approve one supported Node.js version or compatible range and the npm version/package-manager contract.
- Confirm npm from the committed lockfile and make documentation consistent.
- Choose `.nvmrc`, `.node-version`, or both based on contributor/deployment tooling needs.
- Add `packageManager` and/or `engines` only after selected versions are verified with Next.js 16.2.0 and the repository dependencies.
- Verify `npm ci` in a clean/disposable checkout and review the worktree for lockfile churn.
- Decide whether renaming `my-project` is included; propose `sham-e-commerce` or another approved npm-safe private package name without changing it silently.
- Document development prerequisites and unsupported package-manager behavior.

### Expected Files

Provisional until implementation inspection confirms the approved version mechanism:

- Modified: `package.json`, `package-lock.json` only if approved metadata/name requires a synchronized lockfile update, `README.md`.
- Added: `.nvmrc` and/or `.node-version`; possibly `docs/development-workflow.md` if useful content is ready at this milestone.
- Not expected: application code, Supabase files, CI workflow, test configuration, or `next.config.mjs`.

### Implementation Steps

1. Review official Next.js 16 and selected tooling runtime support at implementation time.
2. Compare the repository's dependency compatibility with a current supported Node LTS; do not promote the observed Node 24/npm 11 versions automatically.
3. Record the approved Node and npm versions and the reason for choosing `.nvmrc`, `.node-version`, `engines`, and/or `packageManager`.
4. Update npm metadata atomically; if package name changes, update both manifest and lockfile root metadata only.
5. Test `npm ci` from a clean/disposable checkout using the approved versions.
6. Confirm no dependency range or resolved version changed unintentionally.
7. Update prerequisites and npm-only setup instructions with commands actually verified.

### Verification Commands

Commands are planned validation targets and become authoritative only after runtime decisions are implemented:

```bash
node --version
npm --version
npm ci
git status --short
git diff -- package.json package-lock.json .nvmrc .node-version README.md docs/development-workflow.md
git diff --check
```

Run `npm ci` only in the approved implementation task; do not run `npm update` or use another package manager to regenerate the lockfile.

### Acceptance Criteria

- A supported Node.js and npm/package-manager contract is explicit and internally consistent.
- npm is the sole documented package manager because its lockfile is committed.
- `npm ci` succeeds from a clean checkout using the approved runtime.
- Repeating `npm ci` produces no tracked-file or lockfile changes.
- Manifest/lockfile metadata remains synchronized.
- No dependency is upgraded, added, or removed except an independently approved requirement.
- Project naming is either approved and changed coherently or left unchanged with a recorded decision.
- Prerequisite documentation contains only verified commands.

### Explicit Non-Goals

- Adding lint, test, Supabase, or application dependencies.
- Running `npm update`, replacing the lockfile, or adopting pnpm/Yarn.
- Changing application behavior, CI, build/image settings, or deployment configuration.
- Selecting future Supabase CLI/runtime requirements.

### Risks

- The observed local runtime may not match an approved LTS or deployment runtime.
- Updating package metadata can cause unnecessary lockfile churn if performed with the wrong npm version.
- Supporting multiple runtime-version files can create drift unless one source of truth is declared.
- Renaming the package may be mixed with unrelated dependency changes.

### Rollback Strategy

Keep runtime declarations and package-name metadata in a focused change. Revert those files together if the selected runtime is incompatible. Restore the last committed manifest/lockfile pair rather than regenerating dependencies or running update commands. Preserve all application behavior.

### Completion Report Requirements

Report the approved Node/npm versions, version files/metadata selected, exact clean-install command and exit code, whether the lockfile changed and why, before/after package name, changed files, warnings, diff-check result, and confirmation that no dependency/Supabase/application work occurred.

## 12. P0-M2 — ESLint and TypeScript Foundation

**Status:** Complete on 2026-07-17; changes are validated and uncommitted.

### Goal

Provide a current compatible ESLint configuration, deterministic `lint` and strict `typecheck` scripts, focused remediation of existing errors, and removal of TypeScript build suppression without changing runtime behavior.

### Current Evidence

- The clean baseline had no ESLint executable/configuration, four strict `TS2322` `Empty` errors, skipped build type validation, and the `/search` missing-Suspense prerender failure.
- ESLint `9.39.5` and `eslint-config-next` `16.2.10` are exact development dependencies; the config package resolves compatible `typescript-eslint` `8.64.0` tooling for TypeScript `5.7.3`.
- The official flat Next.js `core-web-vitals` and TypeScript configurations initially reported 14 errors and 23 warnings; source remediation reduced both counts to zero without rule overrides.
- The four `Empty` callers now compose `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, and `EmptyContent`; strict typecheck reports zero errors.
- `/search` is a Server Component shell with a lightweight Arabic Suspense fallback around the existing client search implementation. Production HTTP smoke checks returned `200` with root RTL for `/search` and `/search?q=زيت`.
- `typescript.ignoreBuildErrors` is removed. The final build explicitly ran TypeScript and prerendered all 29 routes successfully while `images.unoptimized: true` remained untouched for P0-M3.
- No `@ts-ignore`, `@ts-nocheck`, broad `any`, relaxed strictness, source exclusion, or lint-rule override was introduced.

### Scope

- Inspect current official Next.js 16 and ESLint compatibility/setup guidance before selecting packages/configuration.
- Add pinned/lockfile-managed development dependencies and an `eslint.config.*` appropriate for this repository.
- Make `npm run lint` deterministic on a clean checkout and define intentional ignores without hiding source problems.
- Add `typecheck: tsc --noEmit` or the repository-appropriate equivalent.
- Establish a clean baseline error count, categorize errors, and remediate in the smallest behavior-preserving changes.
- Resolve the current `Empty` contract/caller mismatch consistently rather than suppressing it.
- Remove `typescript.ignoreBuildErrors` only after standalone typecheck passes.
- Keep lint configuration, type-error remediation, and suppression removal separately reviewable.

### Expected Files

Provisional:

- Modified: `package.json`, `package-lock.json`, `next.config.mjs`.
- Added: `eslint.config.mjs` or the approved equivalent.
- Potentially modified for existing errors: `components/ui/empty.tsx` and/or `app/cart/page.tsx`, `app/checkout/page.tsx`, `app/profile/page.tsx`, `app/wishlist/page.tsx`.
- Documentation updates are finalized in P0-M6, although a narrowly required command note may accompany tooling.

### Implementation Steps

P0-M2 should be split even though the current diagnostic shows only four errors, because configuration/dependencies, behavior fixes, and removal of the safety bypass have different rollback and review boundaries:

1. **P0-M2A — Tooling:** confirm current official compatibility, add ESLint dependencies/config, add `typecheck`, and make lint/typecheck execute deterministically.
2. Record the exact lint/typecheck baseline without modifying rules merely to obtain a passing result.
3. **P0-M2B — Type Error Remediation:** resolve the four known `Empty` errors using the existing component composition contract or an explicitly reviewed compatible API; re-run diagnostics to detect any runtime/version-dependent errors.
4. Fix further errors by coherent category in separate commits if the approved runtime/tooling exposes them.
5. Review every type change for user-visible regressions and prohibit `@ts-ignore`, `@ts-nocheck`, broad `any`, or weakened strictness.
6. **P0-M2C — Remove Build Suppression:** delete `typescript.ignoreBuildErrors` only after lint/typecheck pass.
7. Run production build and confirm its failure semantics now include TypeScript.

### Verification Commands

The implemented verification commands are:

```bash
npm run lint
npm run typecheck
npm run build
git diff -- package.json package-lock.json eslint.config.mjs next.config.mjs app components
git diff --check
```

For diagnosis during implementation, use the installed script rather than an unpinned global executable. Record warning counts as well as exit codes.

### Acceptance Criteria

- ESLint packages/configuration are compatible with the approved Node, Next.js 16.2.10, React 19, and TypeScript setup.
- `npm run lint` succeeds from a clean install with a deterministic exit code.
- `npm run typecheck` exists, uses strict TypeScript without emission, and succeeds.
- All current TypeScript errors are fixed at source; the four known `Empty` call sites are covered by review/testing.
- `typescript.ignoreBuildErrors` is absent.
- `npm run build` succeeds and no longer ignores type errors.
- No new suppression, broad `any`, disabled rule, relaxed strictness, or unrelated refactor is used as a shortcut.
- User-visible Arabic RTL behavior remains unchanged.

### Explicit Non-Goals

- Test framework/CI setup, image configuration, global formatting, Prettier adoption, or broad component modernization.
- Replacing mock auth/admin, changing business logic, or fixing unrelated prototype limitations.
- Adding Supabase packages or invoking MCP resources.

### Risks

- Current Next.js/ESLint integration may differ from older conventions; stale guidance could create an invalid setup.
- The approved runtime or lint rules may reveal more than the four currently observed type errors.
- Changing `Empty` centrally could unintentionally alter four routes; changing all callers could duplicate composition.
- Generated shadcn-style files may have formatting/rule differences that invite unnecessary churn.
- A passing build may conceal UI regressions unless representative routes are reviewed.

### Rollback Strategy

Keep P0-M2A, M2B, and M2C separate. Revert incompatible lint tooling without discarding reviewed type fixes. Revert a problematic component/caller fix independently and repair it forward. Never recover by restoring `ignoreBuildErrors`, weakening `strict`, deleting required lint checks, or adding suppression directives.

### Completion Report Requirements

Report selected ESLint packages/config and official compatibility source, scripts added, initial/final error and warning counts, every remediated file/category, confirmation that suppression is absent, exact lint/typecheck/build commands and exit codes, behavior checks, lockfile reason, changed files, and remaining risks.

## 13. P0-M3 — Image and Production Build Foundation

**Status:** Complete on 2026-07-18; implementation, generated-file cleanup, automated checks, image/fallback review, responsive desktop/mobile review, and the mock admin login-flow review pass.

### Goal

Enable Next.js production image optimization, eliminate invalid tracked image references, and verify meaningful responsive image behavior without redesigning the Arabic storefront.

### Current Evidence

- The application contains 12 `next/image` instances. Every `fill` image has a positioned parent with a fixed size or aspect ratio, and every instance has contextual `alt` text and `sizes`.
- Seventeen unique local content-image paths were traced through literals and `lib/data.ts`; the only invalid source was `/images/placeholder.jpg`.
- `components/product/product-gallery.tsx` and `components/product/product-card.tsx` now use tracked `/placeholder.jpg` for empty or failed sources and do not reapply the same fallback when it fails.
- `next.config.mjs` no longer disables image optimization. No per-image `unoptimized`, `remotePatterns`, `dangerouslyAllowSVG`, remote application image source, or arbitrary user-provided URL was added.
- Product cards, cart images, and admin grids now advertise responsive widths that match their existing Tailwind breakpoints; no layout or visual redesign was made.
- A network-enabled production build completed all 29 routes and explicitly ran TypeScript after the restricted sandbox build failed only while fetching Google Fonts. The production server returned optimized image responses from `/_next/image` for the hero image, `/placeholder.jpg`, and a product image.
- `/`, `/categories`, `/categories/oils`, `/products/1`, `/search?q=زيت`, `/cart`, `/checkout`, `/admin/categories`, and `/admin/products` returned HTTP `200` with root `dir="rtl"` and no `/images/placeholder.jpg` in rendered HTML. User-provided manual verification confirmed that the public storefront, product cards, product gallery main image and thumbnails, cart thumbnails, admin category/product image grids, missing-image fallback, desktop/mobile layouts, and Arabic RTL presentation work as intended.
- The admin mock gate initially exposed blank/non-responsive behavior during review. `app/admin/layout.tsx` now uses direct React client state with post-mount `sessionStorage` initialization. User-provided manual verification confirmed the Arabic invalid-password error, login by submit-button click and Enter with the existing mock password, authenticated `/admin`, `/admin/categories`, and `/admin/products`, refresh persistence while `sessionStorage` is available, and logout back to the login screen. This remains a browser-local prototype and is not production authentication or authorization; no dependency change was required.
- `npm audit` reports two moderate PostCSS advisories through Next.js; the available forced fix is breaking and was not applied.
- `next-env.d.ts` is clean, `tsconfig.tsbuildinfo` was removed, and `.gitignore` now ignores `tsconfig.tsbuildinfo`.
- The README contains an external HTML `<img>` URL, but that documentation image is not a Next.js application image source and does not require `remotePatterns`.

### Scope

- Inventory every `next/image` usage and every literal/dynamic source producer in `app/`, `components/`, and relevant `lib/` data.
- Verify local file existence, case, fallback behavior, `fill` container positioning, responsive `sizes`, meaningful `alt`, and intentional `priority` use.
- Fix the gallery fallback by referencing the tracked asset or adding one approved asset at the intended path; avoid duplicate placeholder sprawl.
- Remove global `images.unoptimized: true` after sources are compatible.
- Add `remotePatterns` only if an approved application host is actually introduced and narrowly scoped; current evidence requires none.
- Run build after P0-M2 and perform representative route/viewport checks while preserving visual identity and RTL.

### Expected Files

Provisional:

- Modified: `next.config.mjs`, likely `components/product/product-gallery.tsx`.
- Potentially modified only if inspection proves an issue: specific current `next/image` call sites.
- Potentially added/reused asset: prefer reusing `public/placeholder.jpg`; add no asset without review.
- Not expected: remote host configuration, upload code, Supabase Storage files, or broad CSS/layout changes.

### Implementation Steps

1. Generate a source-to-file inventory for literal paths and trace dynamic paths through `lib/data.ts` and cart/order models.
2. Exercise the empty-gallery fallback and choose one canonical placeholder path.
3. Review `sizes`, `alt`, aspect/container, `priority`, and responsive layout for each distinct usage pattern rather than editing every instance mechanically.
4. Confirm there are no required remote application hosts; if one appears, obtain explicit host approval and add the narrowest `remotePatterns` entry.
5. Remove the global `unoptimized` setting.
6. Run the now-trustworthy production build.
7. Check home, categories, product detail including fallback, cart, checkout, tracking, about, and admin image views at representative mobile/desktop RTL layouts.

### Verification Commands

```bash
rg -n "from 'next/image'|<Image|src=|alt=|sizes=" app components lib
npm run typecheck
npm run build
git diff -- next.config.mjs components app public
git diff --check
```

Runtime/visual checks shall be recorded with named routes, viewports, and fallback conditions. `npm run typecheck` is valid only after P0-M2 creates it.

### Acceptance Criteria

- Production image optimization is enabled; global `images.unoptimized` is absent.
- Every inspected tracked local image reference exists, including the empty gallery fallback.
- Remote image configuration is absent unless an actually used, approved host requires a minimal pattern.
- Representative image layouts have appropriate `sizes`, meaningful `alt`, and no observed Arabic RTL regression.
- `npm run typecheck` and `npm run build` pass without TypeScript suppression.
- No unrelated UI redesign, Storage integration, asset migration, or broad CSS change is included.

### Explicit Non-Goals

- Supabase Storage, uploads, image processing pipeline, CDN selection, product-media database records, or remote provider migration.
- Performance-budget definition, full Lighthouse program, SEO overhaul, or visual redesign.
- Cleaning the unused stylesheet/theme library unless a concrete Phase 0 blocker is proven.

### Risks

- A dynamic path may escape literal-path checks.
- Optimization can expose incorrect sizing/container assumptions or alter perceived rendering.
- Adding broad remote patterns would expand the allowed source surface unnecessarily.
- Fixing layout symptoms could grow into unrelated UI refactoring.

### Rollback Strategy

Keep fallback/source fixes and configuration removal focused. If an approved host cannot be optimized, revert only that host-specific path or temporarily keep that method unavailable while recording the blocker; do not restore global `images.unoptimized: true`. Revert unrelated visual changes and preserve the last valid local asset path.

### Completion Report Requirements

Report the image inventory method, missing references found/fixed, canonical fallback, remote hosts/patterns (normally none), routes/viewports tested, typecheck/build commands and results, warnings, before/after config, changed files, and confirmation that no Storage/Supabase/design work occurred.

## 14. P0-M4 — Test Framework Foundation

**Status:** Complete on 2026-07-18; deterministic unit/component tests, failure semantics, clean-install reproducibility, lint, strict typecheck, typed production build, and audit review pass.

### Goal

Select a current compatible unit/component testing stack and establish deterministic representative behavior tests without Supabase, E2E scope, or production-backend claims.

### Current Evidence

- Vitest `4.1.10` runs with Vite `8.1.5` and `@vitejs/plugin-react` `6.0.3` on the approved Node `24.18.0` runtime. React Testing Library `16.3.2` supports React/React DOM `19.2.7`; jsdom `29.1.1` supports Node 24; TypeScript remains `5.7.3`.
- The official Next.js Vitest guide, Vitest/Vite engine and configuration documentation, Testing Library React/setup/User Event documentation, jest-dom Vitest setup, jsdom documentation, and current npm registry metadata were reviewed. Vitest was selected for the official Next.js unit/component path and current ESM compatibility; async Server Components are not claimed as covered.
- Vite 8's native `resolve.tsconfigPaths: true` resolves the existing `@/*` aliases. The initially inspected `vite-tsconfig-paths` candidate was removed after Vitest reported it redundant and current Vite documentation confirmed native path support.
- `npm test` uses `vitest run` and exits after one deterministic run; `npm run test:watch` uses interactive `vitest`. The jsdom setup imports jest-dom matchers and performs explicit React Testing Library cleanup after each test without enabling broad globals.
- Three pure unit tests cover zero/below-threshold shipping, exact/above-threshold free shipping, discount rounding, and post-discount shipping. Two Product Gallery tests cover accessible thumbnail selection and a one-way canonical `/placeholder.jpg` fallback using a narrow local `next/image` mock.
- Repeated local runs and a disposable clean-install run each passed two files and five tests without network or Supabase access. A deliberately wrong shipping assertion produced exit code `1`; restoring it returned the suite to exit code `0`.
- The disposable validation ran `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`; all passed, and the build displayed `Running TypeScript` and generated all 29 routes.
- `npm audit` still reports two moderate PostCSS advisories through Next.js. The proposed forced remediation is breaking and was not applied.
- No production source file, Supabase resource, backend, authentication, E2E, coverage, browser binary, CI, or P0-M5/P0-M6 implementation was added.

### Scope

- Compare current compatible releases and official guidance for Vitest, React Testing Library, jsdom, and User Event against the approved Node/Next/React versions.
- Record the decision and pin dependencies through npm/lockfile.
- Configure TypeScript/alias resolution, DOM setup, cleanup, and deterministic scripts only as justified.
- Add `test`, `test:watch`, and/or `test:unit` with a documented distinction; avoid redundant aliases.
- Add at least one pure unit test and, when feasible, one component behavior/accessibility test.
- Prefer stable helper boundaries; do not test mock authentication as real behavior.
- Keep Playwright/E2E out of this milestone unless separately approved.

### Expected Files

Provisional:

- Modified: `package.json`, `package-lock.json`.
- Added: `vitest.config.ts` or approved equivalent, a test setup file, and narrowly organized test files under `tests/` or colocated according to the approved convention.
- Potentially modified: one source file only if a tiny behavior-preserving extraction is required and separately reviewed.
- Not expected: Playwright config, browser binaries, Supabase fixtures, CI workflow, application backend code, or broad test directory scaffolding.

### Implementation Steps

1. Compare current versions, Node requirements, ESM/Next alias behavior, React 19 support, jsdom needs, and maintenance status using primary documentation.
2. Record why the selected tools fit this repository and why rejected alternatives were not chosen.
3. Add the minimal development dependencies and review lockfile changes for only expected packages.
4. Configure deterministic test discovery, aliases, DOM setup, cleanup, and clear exit behavior.
5. Add a pure unit test for stable currency/coupon/shipping behavior, including boundaries rather than snapshots.
6. Add one component interaction/accessibility test where feasible, such as labeled product-gallery navigation or another small stable interactive control.
7. If cart quantity is selected, use a minimal provider harness and assert behavior; do not normalize localStorage/mock commerce as production architecture.
8. Run tests repeatedly and include a controlled proof that a broken assertion causes non-zero exit.

### Verification Commands

Exact scripts depend on the approved configuration:

```bash
npm run test
npm run test:unit
npm run typecheck
npm run lint
git diff -- package.json package-lock.json vitest.config.ts tests
git diff --check
```

Only list `test:unit` as executed if that script is actually created. Watch mode is not a CI validation command.

### Acceptance Criteria

- The selected test stack is demonstrably compatible with the approved runtime, Next.js 16.2.0, React 19, and TypeScript setup.
- Tests run deterministically with a non-zero exit on failure and no network/Supabase requirement.
- At least one pure unit test covers meaningful boundary behavior.
- At least one component behavior test exists when feasible and asserts interaction/accessibility rather than only a snapshot.
- Scripts and discovery conventions are documented and non-duplicative.
- Mock authentication is not tested or described as production identity behavior.
- No application redesign, backend integration, or broad refactor is introduced.

### Explicit Non-Goals

- Playwright/E2E unless separately approved, complete coverage, coverage-percentage targets, visual regression service, Supabase/database tests, auth/payment tests, or snapshot-heavy suites.
- Rewriting Store Context, cart, currency, or data architecture merely to make testing easier.
- Adding CI; that belongs to P0-M5.

### Risks

- A test runner version may not support the approved Node/React/ESM matrix.
- jsdom/component tests can hide browser differences or become coupled to generated primitives.
- Testing localStorage-heavy behavior may encourage treating prototype persistence as target architecture.
- Dependency installation can create large or unexpected lockfile churn.
- Over-abstracting for tests can become an unapproved refactor.

### Rollback Strategy

Keep test dependencies/configuration and representative tests in one focused change, with any source extraction separately reviewable. Revert the test-tool change if incompatible without altering application behavior. Do not remove assertions, mark tests skipped, or weaken behavior merely to pass.

### Completion Report Requirements

Report options compared, compatibility sources, selected versions and rationale, scripts/configuration, test files and behaviors, exact commands/exit codes/test counts, controlled failure result, lockfile review, warnings, changed files, deferred E2E decision, and confirmation that no Supabase or production behavior was tested.

## 15. P0-M5 — CI Quality Gate Foundation

**Status:** Complete on 2026-07-20

### Goal

Add a least-privilege GitHub Actions workflow that reproducibly installs and runs lint, strict typecheck, tests, and production build on pull requests and approved `main` pushes without secrets, deployment, or Supabase access.

### Current Evidence

- `.github/workflows/ci.yml` exists on `agent/p0-quality-baseline` from workflow commit `246ef3b84b7e157919917ac22cc410d889dd10e9`.
- The workflow is named `Quality` and the job/check is named `Quality Gate`.
- It runs on all pull requests and pushes to `main`, uses `contents: read`, cancels superseded runs through concurrency, sets a 20-minute job timeout, sets `NEXT_TELEMETRY_DISABLED=1`, checks out with `persist-credentials: false`, and pins `actions/checkout` and `actions/setup-node` to full immutable commit SHAs with release comments.
- Runtime setup uses Node `24.18.0` from `.nvmrc`, installs/verifies npm `11.17.0` from `packageManager`, and enables npm cache using `package-lock.json`.
- The required command order is `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`, with no `continue-on-error`.
- Post-recovery CI proof on PR #3 demonstrated a green run, a controlled failing `Test` step with non-zero watch exit code, and a restored green run.
- No secret, deployment step, Vercel configuration change, Supabase operation, SQL, database, Auth, Storage, RLS, payment, backend, or P0-M6 work was included.

### Scope

- Create one focused quality workflow for pull requests and pushes to the approved main branch.
- Use the exact Node/npm contract from P0-M1 and npm caching keyed by the committed lockfile.
- Run checkout, setup-node, `npm ci`, lint, typecheck, test, and build in an understandable fail-fast order.
- Set least-privilege workflow permissions and cancel superseded runs safely by branch/PR concurrency group.
- Require no production secret, deployment token, Supabase connection, SQL, or database resource.
- Define clear job/check names suitable for later branch-protection configuration by the repository owner.
- Validate both passing behavior and a controlled failing required check in a test branch/PR.

### Expected Files

Provisional:

- Added: `.github/workflows/ci.yml` or an approved equivalent name.
- Potentially modified: `README.md` or `docs/development-workflow.md` only for verified CI usage; final consolidation occurs in P0-M6.
- Not expected: package/lockfile changes, deployment workflows, environment files, Supabase files, or application code.

### Implementation Steps

1. Confirm the approved trigger policy: pull requests plus pushes to `main`, subject to owner approval in Section 27.
2. Pin maintained action major versions after current official review.
3. Set minimal `contents: read` permissions unless another permission is explicitly justified.
4. Configure concurrency to cancel superseded runs without conflating unrelated branches.
5. Configure setup-node with the exact P0-M1 version and npm cache using `package-lock.json`.
6. Add `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`; do not use continue-on-error for mandatory checks.
7. Confirm no secret, Supabase URL/token, database, deployment, or production environment access exists.
8. Demonstrate a green run and a controlled failing run that blocks the required check.
9. Coordinate branch-protection/required-check changes with the user; do not infer authorization to change repository settings.

### Verification Commands

Local parity commands become valid after prior milestones:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
git diff -- .github/workflows/ci.yml README.md docs/development-workflow.md
git diff --check
```

CI verification additionally records workflow URL/run ID, trigger, commit, job results, and controlled failure evidence.

### Acceptance Criteria

- Workflow runs on pull requests and approved `main` pushes.
- It uses the P0-M1 Node version, npm cache, and `npm ci`.
- Any install, lint, typecheck, test, or build failure fails CI; no mandatory step is ignored or continued.
- Permissions are least privilege and concurrency cancellation is intentional.
- No repository/environment secret is required.
- Workflow does not deploy, access Supabase, execute SQL, or modify any database/resource.
- A passing run and controlled failing run are reviewed.
- Required-check/branch-protection ownership remains with the user unless separately authorized.

### Explicit Non-Goals

- Vercel deployment, preview/production promotion, release artifacts, Supabase/database jobs, migrations, E2E browsers, coverage services, or branch-protection mutations.
- Matrix expansion across multiple Node versions unless explicitly approved.
- Hiding platform differences by skipping Windows-sensitive failures without analysis.

### Risks

- CI runtime drift from P0-M1 can create local/CI disagreement.
- Incorrect cache keys or implicit npm versions can mask reproducibility issues.
- Windows-local behavior may differ from the Linux runner.
- Broad action permissions or third-party actions expand supply-chain risk.
- The existing README deployment claim could be mistaken for a workflow capability.

### Rollback Strategy

Keep the CI workflow independent so it can be reverted without touching application/tool configuration. Correct an incompatible action or trigger in a focused follow-up. Never recover by removing a required check, using `continue-on-error`, skipping tests/build, adding secrets, or introducing deployment/Supabase access.

### Completion Report Requirements

Report workflow path, triggers, runner/Node/npm/cache setup, permissions, concurrency, exact steps, green and controlled-failure run references, required-check ownership, warnings/platform differences, changed files, and explicit confirmation of no secrets, deployment, or Supabase/database access.

## 16. P0-M6 — Documentation Foundation

**Status:** Complete on 2026-07-20

### Goal

Publish accurate project identity, prototype limitations, prerequisites, verified development/quality commands, CI behavior, and future Supabase-tooling context without speculative backend documentation.

### Current Evidence

- README identifies Sham as an Arabic RTL e-commerce prototype, documents npm-only setup, links repository documentation, preserves useful v0 provenance, and removes the unsupported automatic-deployment claim.
- `docs/development-workflow.md` documents the verified Phase 0 setup, quality gate, Git review workflow, generated-file boundaries, CI behavior, PR evidence, ownership/update triggers, and phase boundaries.
- `docs/testing-strategy.md` documents the actual Vitest/React Testing Library/jsdom stack, commands, configuration, current test files, 2-file/5-test coverage, conventions, exclusions, and future expansion boundaries.
- Supabase MCP/skills are documented only as later agent tooling context. No Next.js Supabase application integration, database, Auth, Storage, RLS, or migration capability exists.

### Scope

- Update README with Sham identity, Arabic RTL prototype status, npm-only prerequisites/install/development, verified quality commands, CI description, and known limitations.
- Create `docs/development-workflow.md` when P0-M1/M2/M5 contracts are stable.
- Create `docs/testing-strategy.md` when P0-M4 tools, scripts, conventions, and current coverage are real.
- State that Supabase MCP is available for later approved phases and application integration begins in Phase 1.
- Reference the general Supabase and PostgreSQL best-practices skills and their future trigger conditions.
- Correct or qualify unsupported deployment claims.
- Update roadmap/phase status only from completion evidence and only in the authorized completion change.

### Expected Files

Provisional:

- Modified: `README.md`, `docs/roadmap.md` only when phase status evidence authorizes it, and this phase file for status/evidence.
- Added: `docs/development-workflow.md`, `docs/testing-strategy.md`.
- Not expected: architecture, database, security-model, API, payment, deployment, or admin-guide documents without implemented content.

### Implementation Steps

1. Collect final P0-M1–P0-M5 commands, versions, scripts, workflow names, results, and known limitations.
2. Rewrite README around the actual Sham repository and npm workflow while preserving useful v0 provenance/link context where approved.
3. Document setup and day-to-day branch/review/validation flow in `docs/development-workflow.md`.
4. Document the chosen test stack, commands, locations, representative coverage, exclusions, and incremental future expansion in `docs/testing-strategy.md`.
5. Clearly label static data, localStorage, mock auth/admin, UI-only checkout/payment, missing Supabase application integration, and absence of production readiness.
6. Document MCP/skill availability without presenting them as runtime application functionality.
7. Cross-check every command against `package.json` and clean-checkout/CI evidence.
8. Update phase/roadmap status only after exit-gate review; link stable evidence rather than asserting completion.

### Verification Commands

Use only commands that exist after prior milestones:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
git diff -- README.md docs/development-workflow.md docs/testing-strategy.md docs/roadmap.md docs/phases/phase-00-quality-baseline.md
git diff --check
```

Perform a clean-checkout documentation walkthrough and verify every link, path, command, and current-versus-planned claim.

### Acceptance Criteria

- README identifies Sham and accurately labels the Arabic RTL application as a prototype.
- Supported Node/npm versions, `npm ci`, development, lint, typecheck, test, build, and CI commands match the repository and verified evidence.
- Development and testing documents contain actionable maintained content, not aspirational placeholders.
- Known static/local/mock/UI-only limitations are explicit.
- Supabase MCP and skills are documented as agent tooling; Phase 1 remains the earliest application integration phase.
- Unsupported automatic-deployment claims are removed or qualified from evidence.
- No speculative API/database/Auth/payment behavior is documented as implemented.
- Phase/roadmap status is changed only if all exit criteria are evidenced.

### Explicit Non-Goals

- Creating empty `docs/architecture.md`, `docs/database.md`, `docs/security-model.md`, `docs/api.md`, `docs/payments.md`, `docs/deployment.md`, or `docs/admin-guide.md`.
- Writing production setup for unimplemented Supabase, Auth, payment, deployment, monitoring, or database behavior.
- Changing requirements or business decisions.

### Risks

- Documentation may overstate CI, deployment, Supabase, auth, or payment readiness.
- Commands may drift if documentation is written before preceding milestones settle.
- Duplicating instructions across README/workflow/testing docs can create inconsistent sources.
- Marking Phase 0 complete from prose rather than evidence can unlock Phase 1 prematurely.

### Rollback Strategy

Keep documentation changes focused and source-linked. Revert inaccurate claims without reverting valid implementation. If a command/tool decision changes, update all affected documentation in the same correction. Never preserve a misleading capability claim for convenience.

### Completion Report Requirements

Report documents created/updated, commands and links verified, clean-checkout walkthrough result, current limitations recorded, deployment claim disposition, Supabase MCP/skill wording, phase/roadmap status decision and evidence links, changed files, diff-check result, and confirmation that documentation does not claim future capabilities.

## 17. Cross-Milestone Dependencies

```mermaid
flowchart TD
  PLAN[Approved Phase 0 Plan] --> M1[P0-M1 Runtime and npm]
  M1 --> M2A[P0-M2A Lint/typecheck tooling]
  M2A --> M2B[P0-M2B Type error remediation]
  M2B --> M2C[P0-M2C Remove build suppression]
  M2C --> M3[P0-M3 Images and production build]
  M2A --> M4[P0-M4 Test foundation]
  M2C --> M5[P0-M5 CI]
  M3 --> M5
  M4 --> M5
  M1 -. early verified facts .-> M6[P0-M6 Documentation]
  M2C -. verified commands .-> M6
  M3 -. image/build result .-> M6
  M4 -. test commands .-> M6
  M5 --> M6
```

- The default review sequence is P0-M1 → P0-M2 → P0-M3 → P0-M4 → P0-M5 → P0-M6.
- P0-M3 and P0-M4 may proceed in parallel only after P0-M2A tooling is stable. P0-M3 still waits for P0-M2C before claiming the production build passes without suppression.
- P0-M5 waits for all local commands it invokes to exist and pass; CI shall not be used to discover an unreviewed local toolchain.
- Documentation drafting may start when facts become stable, but P0-M6 acceptance waits for final scripts, versions, workflow behavior, and command results.
- No dependency path leads to Supabase implementation. Phase 1 planning begins only after the Phase 0 exit gate is evidenced and approved.

## 18. Expected Repository Changes

All paths are provisional until the implementation milestone confirms them. This plan does not authorize or create any listed implementation file.

| Milestone | Files Likely Added | Files Likely Modified |
| --------- | ------------------ | --------------------- |
| P0-M1 | `.nvmrc` and/or `.node-version`; possibly an initial `docs/development-workflow.md` | `package.json`, `package-lock.json` only for synchronized approved metadata, `README.md` |
| P0-M2 | `eslint.config.mjs` or approved equivalent | `package.json`, `package-lock.json`, `next.config.mjs`, and only the source/component files required to resolve verified errors |
| P0-M3 | Normally none; an asset only if reuse is impossible and approved | `next.config.mjs`, `components/product/product-gallery.tsx`, and only image call sites proven incorrect |
| P0-M4 | `vitest.config.*` or selected equivalent, setup file, focused `tests/` files | `package.json`, `package-lock.json`; at most a separately reviewed tiny testability extraction |
| P0-M5 | `.github/workflows/ci.yml` or approved equivalent | Documentation only if needed to describe verified CI behavior |
| P0-M6 | `docs/development-workflow.md`, `docs/testing-strategy.md` | `README.md`, this phase file, and `docs/roadmap.md` only when evidence authorizes status updates |
| This planning task | `docs/phases/phase-00-quality-baseline.md` | None |

Supabase configuration, `.env` files, `supabase/`, database migrations, application clients, Auth code, Storage code, RLS, payment code, and deployment workflows are not expected in Phase 0.

## 19. Validation Strategy

### Milestone-Level Validation

Each milestone shall:

1. Confirm the approved runtime and clean worktree scope before commands.
2. Run the smallest checks relevant to its changed behavior.
3. Run broader lint/typecheck/tests/build after those scripts exist and where the milestone can affect them.
4. Review `git status --short`, intended file diff, lockfile changes where applicable, and `git diff --check`.
5. Record exact command, target environment, exit code, result, warnings, test counts where available, and blockers.
6. Never report an unavailable script or unexecuted command as passing.

| Milestone | Minimum Validation Target |
| --------- | ------------------------- |
| P0-M1 | Approved `node --version`, `npm --version`, clean/disposable `npm ci`, manifest/lockfile diff and reproducibility |
| P0-M2 | `npm run lint`, `npm run typecheck`, `npm run build`, no suppression directives/configuration, targeted UI review |
| P0-M3 | Image-source inventory, fallback case, `npm run typecheck`, `npm run build`, named route/viewport image checks |
| P0-M4 | Deterministic unit/component commands, test counts, controlled failing assertion, lint/typecheck |
| P0-M5 | Local parity suite, green CI run, controlled failed required check, permissions/concurrency/secret review |
| P0-M6 | Clean-checkout documentation walkthrough, command/link verification, complete diff/status review |

### Phase-Level Validation Target

After all implementation milestones exist, Phase 0 targets:

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
git diff --check
```

These commands are not all valid today: `typecheck` and `test` do not exist, lint lacks installed/configured tooling, and build currently ignores type errors and disables image optimization. The exit review shall verify scripts/configuration before using this list as a completion suite.

### Reporting Contract

For each command, report:

- Exact command and working directory.
- Runtime/tool versions and environment where relevant.
- Exit code and passed/failed/not-run status.
- Test file/test case counts where the runner reports them.
- Warnings, flaky behavior, ignored paths, or platform differences.
- Exact blocker and resulting risk when a command cannot run.
- Worktree changes produced by the command, including unexpected generated artifacts.

## 20. Security Review

Phase 0 is not an Auth/backend security phase, but every milestone shall confirm:

- No credential, token, `.env` value, real customer data, or production secret is introduced.
- Dependency additions are minimal, current-compatible, lockfile-reviewed, and development-only where appropriate.
- GitHub Actions use maintained actions, least-privilege permissions, no secrets, safe triggers, and no untrusted deployment/resource mutation.
- The manifest and lockfile remain consistent; no install/update script silently changes unrelated dependencies.
- Type, lint, test, and build validation is not disabled, bypassed, continued on error, or weakened for completion.
- No tests are skipped or changed solely to hide a failure; mock authentication is never presented as security coverage.
- Browser storage behavior is not migrated, expanded, or legitimized as production authority.
- Supabase MCP is used only for read-only connectivity context in this plan; no project/resource/data operation occurs.
- No SQL, migration, Auth, Storage, RLS, provider, database, production deployment, or environment configuration is added.
- A passing build/test suite is not described as proof of secure authentication, authorization, data isolation, payment integrity, or production readiness.
- The disclosed mock admin credential remains a documented Phase 3 blocker; Phase 0 shall not expand its use or claim it is secure.

## 21. Risks and Mitigations

| Risk ID | Risk | Impact | Mitigation |
| ------- | ---- | ------ | ---------- |
| P0-R01 | ESLint setup is incompatible with Next.js 16, React 19, the selected Node version, or flat-config expectations. | Lint cannot run reproducibly or produces misleading results. | Review current official compatibility guidance during P0-M2A; pin approved versions; prove clean-checkout execution before rule tuning. |
| P0-R02 | The approved runtime reveals more TypeScript errors than the four observed during planning. | P0-M2 expands or suppression is removed too early. | Capture baseline first; group errors by root cause; split remediation commits; remove suppression last. |
| P0-R03 | Previously hidden build failures appear after `ignoreBuildErrors` is removed. | Production build remains blocked. | Treat failures as evidence, fix root causes in scope, and never restore suppression as a completion shortcut. |
| P0-R04 | An image source or future approved host is incompatible with optimization. | Broken images or pressure to restore global bypass. | Trace dynamic sources, test fallback/representative routes, narrowly configure only approved hosts, and record blockers per host. |
| P0-R05 | Tests become tightly coupled to localStorage and mock auth/order behavior. | Prototype architecture is frozen or misrepresented as production coverage. | Prefer pure helpers and small UI behavior; label prototype tests; defer backend/auth/E2E coverage to relevant phases. |
| P0-R06 | npm metadata/dependency work causes broad lockfile churn. | Review becomes unsafe and unrelated upgrades enter Phase 0. | Use approved npm version, `npm ci`, focused installs, and inspect top-level/resolved diffs; reject unexplained changes. |
| P0-R07 | Dependency version drift occurs between planning and implementation. | Selected lint/test actions no longer fit the stack. | Re-check primary documentation and current releases at milestone start; record exact versions and rationale. |
| P0-R08 | Linux CI behaves differently from Windows development. | Local pass/CI failure or path/case defects. | Use identical runtime/scripts, avoid shell-specific behavior, investigate differences, and retain case-sensitive path tests. |
| P0-R09 | Type/image/test fixes turn into broad component refactoring. | Scope, UI behavior, and reviewability degrade. | Require a direct acceptance link for each source change; isolate refactors; preserve visual/business non-goals. |
| P0-R10 | Supabase work enters Phase 0 because MCP and skills are available. | Phase boundary is violated and unreviewed resources may change. | Treat MCP/skills as context only; require explicit Phase 1 task and re-read skills before any future action. |
| P0-R11 | Documentation claims Supabase, CI deployment, auth, payments, or tests are more complete than evidence. | Stakeholders may treat the prototype as production-ready. | Cross-check every claim against repository and executed results; preserve current/planned labels; remove unsupported deployment claim. |
| P0-R12 | CI permissions/actions introduce supply-chain risk. | Workflow can access more repository capability than necessary. | Use maintained official actions, least permissions, no secrets, reviewed triggers, and no deployment/resource mutation. |
| P0-R13 | Runtime-version files, `engines`, and `packageManager` disagree. | Contributors and CI use different toolchains. | Declare one authoritative version and validate every consumer; avoid committing redundant files without a stated purpose. |
| P0-R14 | Representative tests are mistaken for comprehensive coverage. | Later security/commerce testing is deferred incorrectly. | State exact Phase 0 coverage and omissions in docs/CI; keep later `TEST-*` milestones open. |

## 22. Rollback and Recovery Strategy

- Use one focused branch per milestone or a tightly controlled Phase 0 branch with separate milestone commits.
- Keep runtime metadata, lint tooling, type-error fixes, build suppression removal, image fixes, test tooling, CI, and documentation independently revertible.
- Use no destructive Git command, dependency update, database command, or resource mutation.
- Preserve prior runtime/user-visible behavior; every source change needs a targeted regression check.
- Keep dependency additions and lockfile changes in the same focused commit with their configuration, and revert them together if incompatible.
- If image optimization fails for an approved host, disable or repair that specific source and record the blocker; never globally disable optimization again.
- Never solve type/build failure by restoring `ignoreBuildErrors`, relaxing `strict`, or adding TypeScript suppression.
- Never solve lint/test/CI failure by removing required checks, using `continue-on-error`, skipping tests, or weakening assertions/rules without reviewed justification.
- Correct documentation when implementation changes; do not retain a misleading claim to avoid a documentation revert.
- Phase 0 has no database rollback because it shall not modify Supabase, SQL, migrations, Auth, Storage, RLS, project configuration, or data.
- If an unintended Supabase/resource operation is detected, stop immediately, report the exact action and scope, preserve audit evidence, and request explicit recovery direction rather than improvising.

## 23. Phase Exit Gate

Phase 0 is complete only when all items below are evidenced and reviewed:

- [x] Supported Node.js and npm versions and npm-only package-manager policy are documented.
- [x] `package-lock.json` is committed/current and `npm ci` succeeds from a clean checkout with no unintended tracked changes.
- [x] `npm run lint` exists, uses compatible installed/configured tooling, and succeeds.
- [x] `npm run typecheck` exists, preserves strict TypeScript, and succeeds.
- [x] Current type errors are fixed at source without suppression or broad behavior changes.
- [x] `typescript.ignoreBuildErrors` is absent.
- [x] Production image optimization is enabled and the invalid placeholder fallback is resolved.
- [x] Inspected image paths, responsive behavior, and meaningful `alt` text pass representative checks.
- [x] `npm run test` succeeds deterministically and includes at least one meaningful pure unit test plus one component behavior test when feasible.
- [x] `npm run build` succeeds without ignored type errors or global image bypass.
- [x] CI uses `npm ci` and runs lint, typecheck, tests, and production build on approved triggers.
- [x] Any mandatory CI step failure fails the workflow; no secret, deployment, or Supabase access is required.
- [x] README, development workflow, and testing strategy match actual versions, scripts, behavior, CI, and prototype limitations.
- [x] Arabic `lang="ar"`, `dir="rtl"`, visual identity, responsive behavior, and affected user flows remain intact.
- [x] No Supabase application dependency/client, MCP write, SQL, migration, Auth, Storage, RLS, database, or data change occurred.
- [x] No unrelated feature, business-rule change, broad refactor, redesign, or deployment automation is included.
- [x] Completion evidence, diffs, warnings, risks, and milestone reports are reviewed.

Passing this exit gate satisfies only the Phase 0 quality baseline. It does not complete all requirements Gate A items because Supabase clients, migrations, generated types, RLS, Storage policies, and related tests belong to later phases.

## 24. Completion Evidence

Before the phase status can move from `Planned`/`Not Started` to `Completed`, the completion record shall include:

| Evidence | Required Detail |
| -------- | --------------- |
| Git references | Focused commit hashes and reviewed branch/PR reference for every milestone |
| Changed-file inventory | Per-milestone and full-phase lists, including an explanation for every lockfile/source/config change |
| Runtime contract | Approved Node/npm versions, version files, `engines`/`packageManager` choice, and clean install environment |
| Package scripts | Final `dev`, `lint`, `typecheck`, `test`, `build`, and other approved script definitions |
| Lockfile integrity | Why it changed, top-level dependency changes, unexpected churn review, and repeatable `npm ci` result |
| ESLint evidence | Package versions, config path, relevant ignores/rules, clean-checkout lint output, warning count |
| TypeScript evidence | Initial/final error count, remediation list, passing typecheck, proof that `ignoreBuildErrors`/suppression are absent |
| Image evidence | Source inventory, missing fallback resolution, final Next config, routes/viewports/fallback conditions reviewed |
| Test evidence | Selected tools/config, test files, behaviors, test count, repeated pass, controlled-failure result |
| CI evidence | Workflow file, triggers, permissions, concurrency, Node/cache/install/check steps, green and failing run references |
| Build evidence | Exact production-build command, exit code, warnings, runtime, and confirmation of enforced types/images |
| Documentation | README/workflow/testing updates and successful clean-checkout walkthrough |
| Review findings | Security/supply-chain/RTL/platform/diff findings and how each was resolved or explicitly blocked |
| Supabase exclusion | Explicit confirmation that MCP/resource writes, SQL, migrations, Auth, Storage, RLS, clients, and data were not modified |

This planning task creates none of the implementation evidence above and shall not mark the phase complete.

## 25. Suggested Execution Sequence

1. Review and approve this Phase 0 plan.
2. Commit the plan separately from implementation.
3. Create an approved Phase 0 branch.
4. Plan P0-M1 in detail, resolve the Node/npm/version-file/package-name questions, and identify exact authorized files.
5. Implement P0-M1 only.
6. Verify, review, and record its command/diff evidence.
7. Commit P0-M1 as a focused change.
8. Repeat the plan → implement → verify → review → commit cycle for P0-M2A, P0-M2B, P0-M2C, P0-M3, P0-M4, P0-M5, and P0-M6.
9. Run the complete Phase 0 validation suite from the approved runtime and clean installation.
10. Review the full branch for scope, dependency/lockfile integrity, security, Arabic RTL regressions, and documentation accuracy.
11. Merge only after mandatory CI passes and review approval is recorded.
12. Update roadmap and phase status from repository/CI evidence, not from the plan or agent assertions.
13. Begin Phase 1 planning only after the Phase 0 exit gate is accepted.

Documentation can be drafted alongside stable milestones, but its final verification and status updates remain last.

## 26. Git and Review Strategy

Recommended branch for the coordinated phase:

```text
agent/p0-quality-baseline
```

One branch per milestone or P0-M2 subchange may be preferable when review/rollback independence matters, for example `chore/p0-runtime-baseline`, `chore/p0-lint-tooling`, or `test/p0-test-foundation` under the repository's approved naming policy.

Suggested focused commits:

```text
chore(tooling): define Node and npm versions
chore(lint): configure ESLint and typecheck
fix(types): align empty-state component usage
fix(build): remove TypeScript error suppression
fix(images): enable optimized image delivery
test: add unit and component test foundation
ci: add repository quality gates
docs: document development and test workflow
```

Review rules:

- Do not perform direct feature work on `main`; create no branch until implementation is explicitly requested.
- Stage only inspected intended paths; do not use `git add .` without reviewing status and diff.
- Keep commits narrow and ordered by dependency; do not combine all Phase 0 work into one commit.
- Review manifest and lockfile together and reject unrelated resolution churn.
- Run the milestone checks before commit and mandatory CI before merge.
- Review source/config changes for Arabic RTL and prototype behavior preservation.
- Include documentation with the milestone when a command/contract changes; use P0-M6 for final consolidation.
- Do not rewrite shared history, force push, discard user changes, or stage build/generated artifacts.
- No commit or push is part of this planning task.

## 27. Decisions and Open Questions

| ID | Phase 0 Question | Blocks |
| -- | ---------------- | ------ |
| P0-Q01 | Resolved in P0-M1: Node `24.18.0` LTS is the exact baseline; Node `24.x` and npm `11.x` are supported, with npm `11.17.0` verified and recorded. | Resolved; reuse in later milestones and CI |
| P0-Q02 | Resolved in P0-M1: `.nvmrc` is the exact local/CI selector; `engines` declares supported major lines; `packageManager` identifies the verified npm CLI. No `.node-version` is needed. | Resolved |
| P0-Q03 | Resolved in P0-M1: the private package is named `v0-arabic-e-commerce-app`, matching the repository identity without implying npm publication. | Resolved |
| P0-Q04 | Which current ESLint configuration/packages are approved for Next.js 16.2.0 and this React/TypeScript stack? | P0-M2A |
| P0-Q05 | Should the `Empty` mismatch be resolved by composing existing `Empty*` primitives at the four callers or by adding a reviewed convenience API to `Empty`? | P0-M2B |
| P0-Q06 | Resolved in P0-M4: Vitest with React Testing Library, jsdom, jest-dom, and User Event is the approved unit/component stack. | Resolved |
| P0-Q07 | Resolved for P0-M4: Playwright/E2E remains deferred and requires a separately approved later milestone. | Resolved |
| P0-Q08 | Are any remote application image domains approved/required? Current evidence shows none. | P0-M3 only if a remote source is introduced |
| P0-Q09 | Should the gallery reuse `/placeholder.jpg` (recommended from current assets) or add an approved `/images/placeholder.jpg` asset? | P0-M3 fallback |
| P0-Q10 | Resolved for P0-M5: the required-check candidate is `Quality Gate`; branch-protection and required-check settings remain repository-owner work and were not modified. | Resolved |
| P0-Q11 | Resolved for P0-M5: CI runs on all pull requests and pushes to `main`; it does not run on every branch push. | Resolved |
| P0-Q12 | Should README retain the external v0 project link while removing or qualifying the unsupported automatic-deployment claim? | P0-M6 |

No business, payment, tax, legal, or Supabase schema decision is needed for Phase 0.

## 28. Phase Verification

### Repository and Git Baseline

- Current branch: `main`.
- Current HEAD: `60e0375d3922e12cf71ecd82d67fed717747783d` (`docs: add phased development roadmap`).
- Worktree before creation: clean.
- `docs/phases/phase-00-quality-baseline.md` existed before this task: No.
- Git commands executed: status (including detailed untracked status), branch, 15-entry log, HEAD resolution, tracked-file checks, per-file history, diff/status checks, and read-only searches.

### Files and Areas Inspected

- Required sources: `AGENTS.md`, `docs/agents-audit.md`, `docs/requirements.md`, `docs/roadmap.md`, `README.md`, `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json`, `components.json`, and `postcss.config.mjs`.
- Implementation inventory: all paths under `app/`, `components/`, `lib/`, `hooks/`, `public/`, and `styles/`.
- Detailed quality evidence: package scripts/lockfile roots, local tool executables, TypeScript diagnostics, `components/ui/empty.tsx`, `components/product/product-gallery.tsx`, root RTL/layout/CSS import, image usages/paths, browser storage/mock admin patterns, and absence of test/CI/runtime-version/ESLint files.
- Skills inspected in full: `.agents/skills/supabase/SKILL.md` and `.agents/skills/supabase-postgres-best-practices/SKILL.md`; skill directory inventory was also inspected.

### Tooling Observations

- Supabase MCP connectivity was directly observed, not merely user-provided: `codex mcp list` showed the project-scoped `supabase` server as `enabled` with `OAuth` authentication.
- No Supabase MCP resource/tool was invoked beyond the Codex configuration status check; no project data/resource was read or modified through MCP.
- At plan creation, the observed local Node `v24.18.0` and npm `11.17.0` were unapproved environment observations; P0-M1 subsequently approved and verified that runtime contract.
- Read-only TypeScript diagnostic: exit code `2`, four `TS2322` errors; it ran with `--noEmit --incremental false` and produced no tracked worktree change.
- No install, lint, test, build, CI, browser, SQL, migration, Auth, Storage, RLS, or database command was executed.

### Final Task Verification

- Final task-created changed-file list: `docs/phases/phase-00-quality-baseline.md` only.
- Other application, configuration, dependency, existing documentation, skill, or Supabase files modified: None.
- `git diff --check`: Passed with no whitespace errors; the no-index check also covered this new untracked file.
- Supabase operations executed: None; the MCP status listing was read-only and outside application/project resource mutation.
- Phase 0 implementation performed: None.
- File staged, committed, or pushed: None.

### P0-M1 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `d321c1d` before milestone changes.
- Runtime/package manager: Node `24.18.0` LTS, Node `24.x` engines policy, npm `11.x` policy, and verified `npm@11.17.0` package manager.
- Clean install: disposable-snapshot `npm ci` exited `0`, installed 198 packages, and did not change the lockfile hash.
- Manifest/lockfile consistency: package identity, version, engine metadata, and every root dependency/devDependency specification match; lockfile version remains `3`.
- Build: `npm run build` compiled, then exited `1` on the existing `/search` Suspense requirement; no P0-M1 file caused the failure and no later-milestone fix was included.
- Intended files: `.nvmrc`, `package.json`, `package-lock.json`, `README.md`, and this phase record.
- Application, ESLint, TypeScript, test, CI, image configuration, Supabase, database, Auth, Storage, and RLS changes: None.
- Final `git diff --check`: Passed with no whitespace errors; `.nvmrc` also passed a no-index whitespace check.
- Git staging, commit, and push: None.

### P0-M2 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `8d11202` before milestone changes.
- Clean dependency validation: disposable-checkout `npm ci` installed 499 packages from the updated lockfile and exited `0`.
- ESLint baseline/final: missing executable initially; after configuration, 14 errors and 23 warnings were remediated to zero errors and zero warnings.
- TypeScript baseline/final: four `TS2322` errors became zero; `npm run typecheck` exited `0` with strict/no-emit settings unchanged.
- Build baseline/final: skipped types and failed `/search` prerender initially; final `npm run build` ran TypeScript and completed all 29 routes with exit `0`.
- `/search` smoke checks: `/search` and `/search?q=زيت` returned HTTP `200`, contained the Arabic loading fallback, and retained root `dir="rtl"`. Interactive browser verification was unavailable because no in-app browser backend was exposed in the session.
- Generated file: the incidental `next-env.d.ts` build change was restored and is excluded from the intended diff.
- Audit: `npm audit` reports two moderate PostCSS advisories through Next.js; the suggested forced fix is breaking and was not applied.
- P0-M3 image configuration, tests, CI, Supabase application/project resources, database, Auth, Storage, and RLS changes: None.
- Final repository review: active source/config contains no TypeScript or ESLint suppression, `next-env.d.ts` has no diff, lockfile changes add only the two approved top-level lint dependencies and their transitive packages, and `git diff --check` passes.
- Git staging, commit, and push: None.

### P0-M3 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `c3d703e` before milestone changes.
- Image inventory: 12 `next/image` instances, 17 unique local content-image paths, four local metadata icons, and no remote application image source. All 12 `fill` instances have positioned, dimensioned parents, `sizes`, and contextual `alt` text.
- Source/fallback repair: the single invalid `/images/placeholder.jpg` reference was changed to tracked `/placeholder.jpg`; gallery and shared product-card failures now switch once per failed source and stop retrying when the fallback itself fails.
- Responsive sizing: the shared two-/three-/four-column product-card pattern, cart thumbnail breakpoint, and admin category/product grids now declare widths matching their existing layouts.
- Image configuration: `images.unoptimized` was removed; no per-image bypass, `remotePatterns`, `dangerouslyAllowSVG`, broad host rule, CSP change, remote asset, or arbitrary user-controlled image URL was added.
- Clean dependency validation: final `npm ci` installed 499 packages and exited `0`; `package.json` and `package-lock.json` are unchanged by P0-M3. Existing Recharts deprecation and npm install-script approval warnings remain outside this milestone.
- Quality checks: final `npm run lint` and `npm run typecheck` exited `0`. A post-implementation `npm run build` exited `0`, explicitly ran TypeScript, and generated all 29 routes with default image optimization enabled.
- Closure quality gate on 2026-07-18: `npm run lint`, `npm run typecheck`, and the network-enabled `npm run build` exited `0`; the build output included `Running TypeScript` and generated all 29 routes. `git diff --check` reported no whitespace errors after generated-file cleanup.
- Build environment warning: the restricted sandbox build failed only while fetching Noto Sans Arabic from Google Fonts. A network-enabled final `npm run build` then exited `0`, explicitly ran TypeScript, and generated all 29 routes.
- Audit: `npm audit` reports two moderate PostCSS advisories through Next.js. The available remediation is `npm audit fix --force`, which would install a breaking Next.js version, so no audit fix, forced update, or unrelated dependency change was made.
- Production-server smoke review: `/`, `/categories`, `/categories/oils`, `/products/1`, `/search?q=زيت`, `/cart`, `/checkout`, `/admin/categories`, and `/admin/products` returned HTTP `200` and root `dir="rtl"`. Public home/category/product HTML contained optimized `/_next/image` URLs; direct hero, fallback, and product optimizer requests returned HTTP `200` image responses.
- Manual image and layout review: user-provided verification confirmed public storefront routes, desktop and mobile layouts, Arabic RTL presentation, product cards, gallery main images and thumbnails, cart thumbnails, admin category/product image grids, and the canonical `/placeholder.jpg` fallback behavior.
- Admin gate fix and review: `/admin` previously returned HTTP `200` but could render blank/non-responsive during interactive review. `app/admin/layout.tsx` now uses direct React client state and initializes the existing `sessionStorage` key after mount, while retaining the prototype password `admin123`. User-provided verification confirmed the Arabic invalid-password error, successful login by button and Enter, authenticated `/admin`, `/admin/categories`, and `/admin/products`, refresh persistence while `sessionStorage` is available, and logout back to the login screen. This mechanism remains a browser-local client-side prototype, not production authentication or authorization, and required no dependency change.
- Generated-file cleanup: `next-env.d.ts` is restored and clean after the final build. `tsconfig.tsbuildinfo` was removed from the worktree and `.gitignore` now contains exactly one `tsconfig.tsbuildinfo` rule.
- Intended files: `.gitignore`, `next.config.mjs`, `components/product/product-gallery.tsx`, `components/product/product-card.tsx`, `app/cart/page.tsx`, `app/admin/categories/page.tsx`, `app/admin/products/page.tsx`, `app/admin/layout.tsx`, and this phase record.
- Supabase MCP/resource writes, SQL, migrations, database, Auth, Storage, RLS, uploads, tests, CI, and P0-M4 through P0-M6 work: None.

### P0-M4 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `b9a88d2` after the P0-M3 closure was pushed and the worktree was clean.
- Selected direct development dependencies: `vitest@4.1.10`, `@vitejs/plugin-react@6.0.3`, `jsdom@29.1.1`, `@testing-library/react@16.3.2`, `@testing-library/dom@10.4.1`, `@testing-library/jest-dom@6.9.1`, and `@testing-library/user-event@14.6.1`. Vitest resolves compatible `vite@8.1.5` transitively.
- Compatibility: Node `24.18.0`, npm `11.17.0`, Next.js `16.2.10`, React/React DOM `19.2.7`, and TypeScript `5.7.3` satisfy the selected packages' current engine and peer ranges.
- Configuration: `vitest.config.mts` uses the React plugin, Vite 8 native TypeScript-path resolution, jsdom, explicit setup, deterministic `tests/**/*.test.{ts,tsx}` discovery, and mock clearing/restoration. `tests/setup.ts` imports jest-dom's Vitest matchers and calls React Testing Library cleanup after every test.
- Scripts: `npm test` is the one-shot `vitest run` quality command; `npm run test:watch` is the intentionally interactive local watch command. No redundant `test:unit` alias was added.
- Unit coverage: `tests/unit/order-totals.test.ts` contains three tests for shipping and order-total boundaries, including zero, immediately below, exactly at, and above the free-shipping threshold plus discount rounding and post-discount shipping.
- Component coverage: `tests/components/product-gallery.test.tsx` contains two tests that use `userEvent.setup()` to select an accessibly labeled Arabic thumbnail and verify the visible main image/counter, then verify that an image failure switches to `/placeholder.jpg` and does not leave the fallback on repeated error. The only framework mock is a narrow local `next/image` replacement preserving `src`, `alt`, and `onError`.
- Failure proof: changing the exact-threshold expectation from `0` to `25` made `npm test` fail one of five tests and exit `1`; the correct assertion was restored and subsequent runs exited `0`.
- Repeated runs: final local runs passed two files and five tests repeatedly. Tests require no network, Supabase, browser binary, database, Auth, or backend.
- Clean installation: a disposable temporary copy ran `npm ci` successfully, installed 589 packages, and then passed `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`. The temporary copy was removed after validation.
- Build: the final network-enabled local build and disposable build both exited `0`, displayed `Running TypeScript`, and generated all 29 routes. The restricted local attempt failed only because Google Fonts was unreachable, not because of test changes.
- Audit: `npm audit` exited `1` with two moderate PostCSS advisories through Next.js; `npm audit fix --force` would apply a breaking Next.js change and was not run.
- Generated-file cleanup: incidental `next-env.d.ts` output was restored and `tsconfig.tsbuildinfo` was removed. No generated build output is intended for review.
- Intended files: `package.json`, `package-lock.json`, `vitest.config.mts`, `tests/setup.ts`, `tests/unit/order-totals.test.ts`, `tests/components/product-gallery.test.tsx`, and this phase record. Production source changes: None.
- E2E, Playwright, Cypress, coverage thresholds/services, CI, Supabase, database, Auth, Storage, RLS, payment, backend, P0-M5, and P0-M6 work: None.
- Git staging, commit, and push for P0-M4: None.

### P0-M5 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `8d39376` after P0-M4 was complete and the worktree was clean.
- Workflow file: `.github/workflows/ci.yml`, committed as `246ef3b84b7e157919917ac22cc410d889dd10e9` (`ci: add Phase 0 quality gate`) and pushed to `origin/agent/p0-quality-baseline`.
- Workflow shape: `Quality` workflow, `Quality Gate` job, all pull requests plus pushes to `main`, `permissions: contents: read`, concurrency cancellation, 20-minute timeout, and `NEXT_TELEMETRY_DISABLED=1`.
- Supply-chain/runtime controls: `actions/checkout@9c091bb21b7c1c1d1991bb908d89e4e9dddfe3e0` (`v7.0.0`) with `persist-credentials: false`; `actions/setup-node@820762786026740c76f36085b0efc47a31fe5020` (`v7.0.0`) using `.nvmrc`; Node `v24.18.0` and npm `11.17.0` verified in CI; npm cache uses `package-lock.json`.
- Required CI command order: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`; no `continue-on-error`, secrets, deployment step, Supabase URL/token, database, Auth, Storage, RLS, payment, backend, or external network service dependency was added.
- Local parity validation: a disposable clean copy completed `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`; tests passed `2 files, 5 tests`, the typed production build generated 29 routes, and `git diff --check` passed. Root Windows validation initially encountered a locked Tailwind native binary and later timeout, so those blocked root attempts are not counted as passing evidence. Final root validation on 2026-07-20 completed `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `git diff --check`; tests passed `2 files, 5 tests`, the typed production build generated 29 routes, and the build displayed `Running TypeScript`.
- External incident: the initial GitHub-hosted Actions proof was delayed by a GitHub Actions incident. Outage-era run `29709071173` and retry outage-era run `29709550378` ended before meaningful job execution due to external service degradation; they are not application or workflow quality failures.
- Temporary proof PR: #3, `https://github.com/ahmed-al-hatem/v0-arabic-e-commerce-app/pull/3`, targeted `agent/p0-quality-baseline` from `ci/p0-m5-proof-20260720-030043` and was used only to prove CI behavior.
- Post-recovery green proof: commit `8f34233869e668954676d861e0a0160c17725ced`, run `29733061521`, `https://github.com/ahmed-al-hatem/v0-arabic-e-commerce-app/actions/runs/29733061521`, workflow `Quality`, job `Quality Gate`, conclusion `success`; Checkout, Set up Node, Verify runtime, Install dependencies, Lint, Typecheck, Test, and Build all succeeded.
- Controlled failure proof: commit `3bbc72720d43020158d76f99bf7b925a9eb5f025`, run `29733249307`, `https://github.com/ahmed-al-hatem/v0-arabic-e-commerce-app/actions/runs/29733249307`, conclusion `failure`; Checkout, runtime setup, `npm ci`, lint, and typecheck succeeded, the deliberate `expect(1).toBe(2)` assertion failed in the `Test` step, `Build` was skipped, and `gh run watch --exit-status` returned exit code `1`.
- Restored green proof: commit `0342a6530868f10c298f0a1490bf75d2bc191457`, run `29733406115`, `https://github.com/ahmed-al-hatem/v0-arabic-e-commerce-app/actions/runs/29733406115`, workflow `Quality`, job `Quality Gate`, conclusion `success`; Checkout, Set up Node, Verify runtime, Install dependencies, Lint, Typecheck, Test, and Build all succeeded.
- Proof cleanup: PR #3 was commented with the three proof run URLs and commit SHAs, then closed without merge. The remote proof branch and local proof branch were deleted. `tests/ci/quality-gate-proof.test.ts` is not present on `agent/p0-quality-baseline`.
- Existing Vercel preview checks on the temporary PR came from repository integrations, not from the Phase 0 CI workflow. No Vercel configuration, branch-protection setting, deployment configuration, secret, environment variable, or workflow deployment step was added or modified.
- At P0-M5 completion time, P0-M6 had not started, Phase 0 remained in progress, and nothing had been merged into `main`.

### P0-M6 Completion Evidence

- Implementation branch/base: `agent/p0-quality-baseline` at `e1834d4` after P0-M5 was complete and the worktree was clean.
- Core documentation commit: `716da3f159d5af27a2d6e22d1e902cf8d1774c9c` (`docs: add development and testing guidance`) changed only `README.md`, `docs/development-workflow.md`, and `docs/testing-strategy.md`.
- README evidence: rewritten around the Sham Arabic RTL prototype identity; documents Node `24.18.0`, Node `24.x`, npm `11.x`, `npm@11.17.0`, npm-only setup, `npm ci`, all actual scripts, CI workflow/job behavior, current prototype limitations, Supabase tooling context as non-runtime agent context, and repository-relative documentation links.
- Deployment wording: the unsupported automatic-deployment claim was removed and replaced with accurate wording that the repository `Quality` workflow does not deploy, while external integrations may create distinct preview/deployment checks.
- Development workflow evidence: `docs/development-workflow.md` documents setup, day-to-day development, canonical local quality gate, Git staging/review policy, generated-file boundaries, CI behavior, PR evidence expectations, ownership/update triggers, and Phase 0/Phase 1 boundaries.
- Testing strategy evidence: `docs/testing-strategy.md` documents Vitest `4.1.10`, React Testing Library `16.3.2`, `@testing-library/dom` `10.4.1`, jsdom `29.1.1`, jest-dom `6.9.1`, User Event `14.6.1`, `@vitejs/plugin-react` `6.0.3`, transitive Vite `8.1.5`, `resolve.tsconfigPaths: true`, `vitest.config.mts`, `tests/setup.ts`, current test files, 2 test files, 5 test cases, test conventions, current exclusions, and planned future test categories as non-existing coverage.
- Prototype limitations documented: static/source-controlled catalog and business data, browser-local persistence, mock user/auth flows, client-only admin gate, UI-only checkout and payment choices, local/browser orders, no trustworthy server authorization, no Supabase client/Auth/RLS/Storage/database/migrations, no real payment provider, and no production deployment or operational readiness.
- Supabase scope: no Supabase MCP/resource write, SQL, migration, Auth, Storage, RLS, database, or application integration occurred. The skills are documented only as later tooling context, and Phase 1 remains the earliest approved integration phase.
- Clean-checkout walkthrough: disposable clone `sham-p0-m6-5269bde939134528af6590e9a162f834` checked out core documentation commit `716da3f159d5af27a2d6e22d1e902cf8d1774c9c`; `node --version` returned `v24.18.0`; `npm --version` returned `11.17.0`; `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `git diff --check` passed; tests passed 2 files and 5 tests; the build displayed `Running TypeScript` and generated 29 routes; documented paths were verified; generated `next-env.d.ts` was restored and the disposable worktree was clean before removal.
- Final root validation: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `git diff --check` passed after documentation updates; tests passed 2 files and 5 tests; the build displayed `Running TypeScript` and generated 29 routes; incidental `next-env.d.ts` output was restored and `tsconfig.tsbuildinfo` removed.
- Phase closure files: `docs/roadmap.md` and this phase file were updated after the clean-checkout walkthrough passed. Phase 0 is marked complete, P0-M6 is marked complete, Phase 1 remains not started, and no final PR to `main` was opened.
- Scope exclusions: no application source, dependency, test, CI workflow, Supabase file, environment file, branch-protection setting, deployment configuration, backend, Auth, database, Storage, RLS, payment, E2E, coverage tooling, or Phase 1 work changed.
