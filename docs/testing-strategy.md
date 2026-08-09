# Testing Strategy

## Purpose

This document describes the current deterministic unit/component testing foundation and the boundaries for future test expansion. It documents what exists now; planned suites are not treated as implemented coverage.

Update this document when the runner, DOM environment, setup files, test scripts, test directories, test conventions, CI test execution, or real test layers change.

## Current Stack

Current direct test-related packages:

- Vitest `4.1.10`
- React Testing Library `16.3.2`
- `@testing-library/dom` `10.4.1`
- jsdom `29.1.1`
- `@testing-library/jest-dom` `6.9.1`
- `@testing-library/user-event` `14.6.1`
- `@vitejs/plugin-react` `6.0.3`

Vitest resolves Vite transitively; the lockfile currently resolves Vite `8.1.5`. The repository does not have a direct `vite-tsconfig-paths` dependency. Path aliases are enabled through Vitest/Vite `resolve.tsconfigPaths: true` in [vitest.config.mts](../vitest.config.mts).

## Configuration

Configuration files:

- [vitest.config.mts](../vitest.config.mts)
- [tests/setup.ts](../tests/setup.ts)

The current configuration uses:

- React plugin.
- jsdom test environment.
- TypeScript path alias resolution through `resolve.tsconfigPaths: true`.
- `tests/**/*.test.{ts,tsx}` discovery.
- jest-dom Vitest matchers.
- React Testing Library cleanup after every test.
- mock clearing and restoration.

The current tests require no network, Supabase, database, Auth provider, payment provider, browser binary, or production data. The P1-M2 Supabase tests use fake credentials, mock `@supabase/ssr` and the Next.js cookie boundary, and make no network calls. They validate client construction and source boundaries only; they do not prove database connectivity, Auth, RLS, Storage, migrations, or production security.

## Commands

```bash
npm test
npm run test:watch
```

`npm test` runs `vitest run` and exits deterministically for local and CI quality gates. `npm run test:watch` runs interactive local watch mode and is not the CI command.

There is currently no coverage command.

## Test Locations

Current test files:

- [tests/unit/order-totals.test.ts](../tests/unit/order-totals.test.ts)
- [tests/components/product-gallery.test.tsx](../tests/components/product-gallery.test.tsx)
- [tests/unit/supabase-env.test.ts](../tests/unit/supabase-env.test.ts)
- [tests/unit/supabase-clients.test.ts](../tests/unit/supabase-clients.test.ts)
- [tests/unit/supabase-boundaries.test.ts](../tests/unit/supabase-boundaries.test.ts)
- [tests/unit/server-result.test.ts](../tests/unit/server-result.test.ts)
- [tests/unit/server-errors.test.ts](../tests/unit/server-errors.test.ts)
- [tests/unit/server-logging.test.ts](../tests/unit/server-logging.test.ts)
- [tests/unit/health-validator.test.ts](../tests/unit/health-validator.test.ts)
- [tests/unit/server-boundaries.test.ts](../tests/unit/server-boundaries.test.ts)
- [tests/route-handlers/health.test.ts](../tests/route-handlers/health.test.ts)
- [tests/unit/supabase-workflow.test.ts](../tests/unit/supabase-workflow.test.ts)
- [tests/unit/p2-m1-identity-schema.test.ts](../tests/unit/p2-m1-identity-schema.test.ts)

The deleted temporary P0-M5 CI proof test is not current coverage and is not present on `agent/p0-quality-baseline`.

## Current Coverage

The current suite is representative coverage only:

- `tests/unit/order-totals.test.ts`: 3 tests for shipping boundaries, free-shipping threshold behavior, discount rounding, and post-discount shipping totals.
- `tests/components/product-gallery.test.tsx`: 2 tests for accessible Arabic thumbnail selection, visible main image/counter behavior, and one-time fallback to `/placeholder.jpg` after image error.

The P1-M2 focused result was 3 files and 26 tests. P1-M3 adds 6 focused files and 12 tests for typed results, safe errors, correlation IDs, allowlisted logging, strict health validation, import boundaries, and the health handler. P1-M4 adds `tests/unit/supabase-workflow.test.ts` for five repository/file contracts: the canonical seed entrypoint, rehearsal creation migration, deterministic and idempotent rehearsal seed artifact, forward cleanup migration, and the then-cleaned generated types. These tests are deterministic local contract tests and make no Supabase or network calls.

P2-M1 adds `tests/unit/p2-m1-identity-schema.test.ts`, a deterministic repository contract for the exact forward migration and generated identity types. The P1 workflow contract no longer treats an empty public `Tables` map as a permanent invariant, but continues to reject the temporary P1-M4 rehearsal artifact. Repository contract tests do not prove live access control. P2-M1 grants/RLS evidence is a separate approved MCP operational verification using two non-production anonymous Auth fixtures, with rollback-only profile rows and no fixture ID or token recorded.

The historical P1 completion suite contained 12 test files and 48 tests. P2-M1's final full-suite count is recorded only from the final quality-gate run. Current coverage does not claim broad storefront, admin, application Auth, checkout, order, payment, accessibility, performance, or production-security coverage.

The P1-M3 health-handler tests are local Web `Request`/`Response` tests. They do not connect to Supabase, a database, or any external dependency.

## Test Conventions

Prefer tests that assert user-observable behavior:

- Use accessible roles, labels, names, and visible outcomes.
- Use Arabic accessible names where the component exposes Arabic UI.
- Use `userEvent.setup()` for realistic interaction.
- Await asynchronous user interactions.
- Keep tests isolated and deterministic.
- Restore and reset mocks.
- Mock only the framework boundary required by the selected test.
- Prefer explicit assertions.
- Cover meaningful boundaries.
- Avoid class-name implementation assertions.
- Avoid snapshots as the primary assertion.
- Do not use real network calls.
- Do not use production data or secrets.
- Do not hide failures with skipped tests.

## Next.js Boundaries

Current Vitest coverage is unit/component focused. It does not prove unsupported or untested async Server Component behavior.

Framework boundaries such as `next/image` may be narrowly mocked where needed, as in the current product-gallery component test. Production routing, prerendering, image optimization, and build behavior remain covered by the typed production build and future integration/E2E phases, not by unit tests alone.

## RTL and Accessibility

Arabic RTL behavior must be preserved. Component tests should use Arabic accessible names where the rendered component exposes them.

Passing tests do not replace manual viewport, keyboard, screen-reader, or accessibility review. Full accessibility/device support remains a later production-readiness concern.

## Current Exclusions

Phase 0 does not include:

- E2E/browser automation.
- Playwright.
- Cypress.
- Visual regression.
- Coverage thresholds.
- Repository-contained Supabase integration tests.
- Repository-contained database/RLS tests; P2-M1 instead has narrowly scoped live MCP operational RLS evidence on the approved non-production target.
- Auth integration tests.
- Payment tests.
- Deployment tests.
- Production-security validation.

## Future Expansion

Planned future categories, subject to their phase scope and implementation evidence:

- Phase 1: architecture and tooling boundary tests where applicable.
- Phase 2: later domain migrations, constraints, RLS, database policy, seed, and generated-type checks beyond the implemented P2-M1 identity contract and operational RLS proof.
- Phase 3: Auth, authorization, ownership, admin bootstrap, and denial tests.
- Phase 4: persisted catalog, media, inventory, and admin behavior tests.
- Phase 5: server-authoritative checkout, cart proposal, order integrity, idempotency, and ownership tests.
- Phase 6: payment event, signature, replay, manual review, expiry, and idempotency tests.
- Phase 8: E2E, accessibility, performance, security, production-readiness, deployment, and operations suites.

These are planned categories, not existing test coverage.
