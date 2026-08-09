# Phase 1 — Architecture and Supabase Foundation

## 1. Phase Status

- **Status:** All Phase 1 milestone evidence and exit-gate criteria are satisfied; Phase 1 closes when this completion record merges.
- **Implementation:** P1-M1 architecture documentation, P1-M2 client/environment boundary, P1-M3 server foundation, and P1-M4 migration/type/seed workflow are implemented; Auth, domain schema, domain RLS, Storage, and domain implementation remain unimplemented.
- **Milestone status:** P1-M1 Complete; P1-M2 Complete; P1-M3 Complete; P1-M4 Complete. No active implementation milestone remains; merging this completion record is the remaining administrative closure step.
- **P1-M4 merge evidence:** PR #13; final implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`; merge commit `b3bb615ed978d378164a9509356f788fc4c8aae4`; Quality run #24 successful.
- **Planning PR:** merged to `main` in commit `932cbed827de9a0c5a687c3de085a4d79b0f9acb`
- **P1-M1 PR:** merged to `main` in commit `bf6ae7dd2e8975368fee2831bd20901b68337d1a`
- **Baseline commit:** `932cbed827de9a0c5a687c3de085a4d79b0f9acb`
- **Dependency:** Phase 0 — Quality and Repository Baseline is complete.
- **Current blockers:** OD-023 (Supabase region and data residency) is open and blocks production project provisioning.
- **Requirements approval:** the project owner and stakeholder approved the `docs/requirements.md` version on `main` at commit `932cbed827de9a0c5a687c3de085a4d79b0f9acb` on 2026-07-20 as the baseline for Phase 1 planning and implementation. This approval does not mean production readiness and does not resolve any open decision.

P1-M1 through P1-M4 are complete. P1-M2 added pinned client packages, environment validation, narrowly separated factories, and documentation. P1-M3 added the server-side foundation and minimal health path. P1-M4 adds only a narrow non-domain migration/type/seed rehearsal and does not create a commerce schema, Auth, domain RLS, Storage, or domain behavior. Phase 2 remains Not Started; Phase 1 closure makes only Phase 2 planning eligible under its own approvals and blockers.

## 2. Purpose

Phase 1 will establish the trust boundaries, server/client module boundaries, environment separation, Supabase tooling conventions, server entry-point conventions, and migration/type/seed workflow needed before domain work begins. It creates an auditable foundation for later phases; it does not create the complete commerce backend, trusted production identity, domain schema, catalog persistence, checkout, orders, or payments.

## 3. Current Baseline

Repository evidence at the baseline commit shows:

- Next.js App Router `16.2.10`, React and React DOM `19.2.7`, and strict TypeScript `5.7.3`.
- Node `24.18.0` is pinned in `.nvmrc`; `package.json` declares Node `24.x`, npm `11.x`, and `npm@11.17.0`. `package-lock.json` is authoritative.
- Phase 0 quality gates exist: `npm ci`, ESLint, strict `tsc --noEmit`, Vitest, and a typed Next.js production build.
- `.github/workflows/ci.yml` runs those gates with read-only contents permission, immutable action SHAs, runtime verification, npm caching, concurrency, and no repository secrets.
- The deterministic test baseline is two files and five test cases.
- Inspection found 74 files marked as Client Components across `app/`, `components/`, `hooks/`, and `lib/`; this is evidence of current client concentration, not a Phase 1 refactor target.
- `lib/store-context.tsx` is the central browser Store Context. Products, categories, coupons, reviews, shipping values, and exchange rates are static source data.
- Cart, wishlist, selected currency, mock user data, addresses, and orders use `localStorage`; the development-only admin gate uses `sessionStorage`.
- Login and registration synthesize a browser user. They do not create or validate a trusted server session.
- There are no Server Actions, Route Handlers, shared server services, repositories, server permission helpers, or backend health endpoint.
- There is no application Supabase runtime integration, domain schema, domain migration history, domain seed data, domain RLS policy, Storage integration, or trusted server session. P1-M4 repository evidence now includes two reviewed rehearsal migrations, the canonical and historical rehearsal seed artifacts, and final cleaned-state generated database types.

The repository is therefore a quality-gated Arabic RTL prototype. Phase 0 corrected earlier quality limitations, so stale pre-Phase-0 statements about missing lint, tests, CI, strict typecheck, image optimization, or typed builds are not part of this baseline.

## 4. Target Boundary

The intended request boundary is:

```text
UI
→ Server Action or Route Handler
→ runtime validator
→ authentication/permission boundary
→ service
→ repository
→ Supabase client/database
```

- UI modules render trusted view models and gather input; they do not decide identity, privileges, prices, stock, payment, or order state.
- Validators parse every untrusted boundary input and return structured failures.
- Authentication establishes a current server-validated identity. Permission helpers separately enforce capabilities and resource ownership.
- Services own use-case orchestration, transactions, and business rules.
- Repositories own persistence queries and map database records without duplicating business policy.
- Server Actions and Route Handlers stay thin and call the same validators, permission helpers, services, and repositories.
- Browser modules cannot import server-only modules. Secrets, privileged clients, database access, and commercial authority remain server-only.
- Raw provider/database errors and stacks never reach users. Logs use correlation context and an explicit allowlist that minimizes PII and secrets.

This boundary is a planned constraint. P1-M1 must approve it before code depends on it.

## 5. Requirement Coverage

| Requirement | Phase 1 contribution | Not completed by Phase 1 | Later completion |
| --- | --- | --- | --- |
| `API-001` | Decide and document when internal mutations use Server Actions and when public/integration/health requests use Route Handlers. | No domain mutation, webhook, callback, or public API is delivered. | Phases 3–6 implement Auth, catalog, checkout/order, and payment entry points. |
| `API-002` | Establish thin-entry-point and shared validator/permission/service/repository dependency rules. | No complete domain service path exists. | Phases 3–7 implement and verify domain paths. |
| `API-003` | Define runtime-validation and typed user-safe result conventions; add only a narrow reference path in P1-M3 if approved. | Domain inputs and all public outcomes are not covered. | Each domain phase adds its validators and behavior tests. |
| `API-004` | Define authentication, capability, and ownership boundaries without treating redirects or UI state as enforcement. | Auth, permissions, ownership, `401`/`403`, and cross-user denial are not implemented. | Phase 3 establishes identity/authorization; later domain phases enforce it. |
| `API-007` | Define correlation identifiers, safe error mapping, and PII/secret-minimizing logs. | Production monitoring, retention, and all domain instrumentation remain absent. | Domain phases apply the convention; Phase 8 completes operational evidence. |
| `DATA-001` | Establish versioned migration and target-selection conventions. | No production entity or complete commerce schema is created. | Phase 2 creates and verifies the domain schema. |
| `DATA-004` | Define a reproducible generated-type command, canonical path, and stale-type check. | No domain database types exist yet. | Phase 2 generates types for the approved schema and CI verifies them. |
| `DATA-005` | Define deterministic, non-sensitive seed policy and rehearsal. | No commerce seed data or production import exists. | Phase 2 adds approved domain seeds; later import work remains separate. |
| `FR-SEC-002` | Select the current server-compatible Supabase session-validation boundary and test strategy. | Supabase Auth and protected routes are not implemented. | Phase 3 replaces mock identity and proves server validation. |
| `FR-SEC-004` | Classify browser-exposed and server-only environment values and enforce import/bundle checks. | No production secret lifecycle or payment secret is configured. | Phases 3–8 apply and operationally verify secret controls. |
| `NFR-MAINT-001` | Approve dependency direction and separation among UI, validators, permissions, services, repositories, and entry points. | Existing client-heavy UI is not broadly refactored. | Each later phase applies the boundary to its domain. |
| `OPS-001` | Define environment classes and explicit target verification. | Deployment ownership, production promotion, and Supabase region are unresolved. | Phase 8 completes environment/release operations after OD-020 and OD-023. |
| `OPS-002` | Plan environment validation and safe missing/invalid-variable behavior. | No complete production environment inventory is configured. | Each integration phase adds variables; Phase 8 validates deployment environments. |
| `OPS-004` | Approve versioned migration, immutable-history, review, and forward-fix conventions. | No staging/production migration is executed. | Phase 2 applies domain migrations; Phase 8 verifies release operations. |
| `DOC-001` | P1-M2 updates setup/workflow documentation only after real commands exist. | Current docs do not yet document a runnable Supabase setup. | P1-M2 and later environment changes keep the commands current. |
| `DOC-002` | P1-M1 creates maintained `docs/architecture.md`; later documents activate only with implemented subjects. | Database, security, API, payment, deployment, and admin documents are not created here. | Phases 2–8 create and maintain them when their subjects become real. |
| `DOC-003` | Require each milestone to update directly affected documentation with verified evidence. | No later-phase documentation is pre-declared complete. | Every implementation milestone owns its documentation updates. |
| `DOC-004` | Define variable-name, purpose, scope, and environment documentation without values. | No `.env.example` or real variable contract is created during planning. | P1-M2 creates it after implementation-time terminology review. |

Phase 1 enables these requirements but does not satisfy database, Auth, RLS, catalog, checkout, order, inventory, or payment acceptance.

## 6. Entry Criteria

Implementation may begin only when:

- Phase 0 remains complete and its quality gate passes.
- This planning document is reviewed, approved, and merged.
- Stakeholder approval of `docs/requirements.md` is recorded for the version on `main` at commit `932cbed827de9a0c5a687c3de085a4d79b0f9acb`.
- Current official Supabase changelog and relevant Supabase and Next.js documentation are rechecked at milestone start.
- OD-023 is respected: local/disposable planning may proceed, but production project provisioning remains blocked.
- The dedicated non-production cloud development project is identified before connectivity or migration rehearsal.
- No production database or production project is used for rehearsal; the persistent development migration history is treated as durable.
- The worktree is clean and the target branch/baseline are confirmed.
- `.agents/skills/supabase/SKILL.md` and `.agents/skills/supabase-postgres-best-practices/SKILL.md` are re-read, with applicable topic references selected before database work.

## 7. Explicit Non-Goals

Phase 1 excludes a complete commerce schema, production Supabase project, production data or secrets, Auth UI replacement, Google OAuth, customer-session rollout, admin-authorization rollout, catalog migration, product/category CRUD, checkout, orders, inventory transactions, coupons, payments, webhooks, Storage uploads, domain RLS policies, browser-state cutover, deployment automation, monitoring platform, Phase 2 domain migrations, and broad React refactoring.

## 8. P1-M1 — Architecture Decisions

**Status:** Complete

**Historical implementation branch:** `agent/p1-m1-architecture-decisions`

**Output:** `docs/architecture.md`

**Merged PR:** #7

**Implementation commit:** `1c2ee8dabf623c4ae25d6a99760edfc74b8cbbab`

**Merge commit:** `bf6ae7dd2e8975368fee2831bd20901b68337d1a`

### Goal

Define module, trust, request, error, logging, caching, testing, and environment boundaries before code depends on them.

### Entry Criteria

- Phase 0 is complete; this plan and stakeholder requirements are approved; open-decision status is reviewed; the global Section 6 gates remain satisfied; worktree is clean.
- Current Next.js `16.2.10` guidance for Server/Client Components, Server Functions/Actions, Route Handlers, environment variables, cookies, caching, errors, and data security is reviewed.

### Exact Scope and Implementation Steps

Create reviewed decision records in `docs/architecture.md` for:

1. Server Components versus Client Components and the narrow placement of `use client`.
2. Server Actions for internal application mutations versus Route Handlers for public endpoints, webhooks, callbacks, and health checks.
3. Runtime validation at every untrusted boundary.
4. Server-compatible authentication and session validation.
5. Capability and ownership authorization as a separate check.
6. Services versus repositories and transaction ownership.
7. Typed success/error results, including whether to use a discriminated union or optional-field interface.
8. Stable error-code taxonomy and user-safe messages.
9. Correlation identifiers and request context.
10. Structured logging with PII/secret redaction and allowlists.
11. Local/disposable, shared non-production, and production environment classes.
12. Browser-safe versus server-only modules and environment variables.
13. Caching rules for public reads, authenticated reads, and mutation revalidation.
14. Minimal health-endpoint responsibility.
15. Generated database types versus domain models, validated inputs, DTOs, and client view models.
16. Unit, boundary, handler, integration, database, RLS, and E2E testing boundaries.
17. Dependency direction and prohibited imports.

### Representative Flow Reviews

- **Authentication:** future Auth UI supplies credentials/OAuth intent to an approved server/provider flow; the server validates the resulting current session before protected work; identity is never inferred from browser storage. Final Auth UI and provider setup remain Phase 3.
- **Catalog administration:** `Admin UI → Server Action → validator → server authentication → capability check → catalog service → repository → database`. P1-M1 reviews this path only; Phase 4 implements catalog CRUD.
- **Checkout/order creation:** UI sends a cart proposal and customer inputs to a server entry point; validation, identity/guest policy, pricing, coupon, shipping, inventory, idempotency, transaction, and persisted order happen under server authority. Open currency, guest, inventory, and payment decisions remain unresolved; Phase 5 implements the flow.
- **Payment webhook:** `Provider → Route Handler → signature/replay validation → payment service → repository/transaction → safe response`. It is a Route Handler because it is an externally initiated HTTP callback, not an internal UI mutation. Provider selection and integration remain Phase 6.
- **Health endpoint:** a Route Handler may return only minimal service status and a safe build/version identifier or timestamp when useful. It must not expose keys, environment values, database URLs, stacks, user data, table names, or privileged connectivity details.

### Expected Files

- `docs/architecture.md` (created during P1-M1, not during this planning task).
- Potential narrow updates to `docs/development-workflow.md` and `docs/testing-strategy.md` if an approved decision changes their contracts.

### Verification Commands and Review

Use the existing Phase 0 quality commands. Review the architecture checklist, dependency direction, all representative flows, secret/business-authority placement, client import prohibitions, cache behavior for authenticated reads, and the absence of unnecessary REST endpoints. Any future architecture-specific validation command must first be added and documented by its implementation milestone.

P1-M1 implementation recorded the following review evidence in `docs/architecture.md`:

- Current official Next.js guidance for Server and Client Components, updating data / Server Actions, Route Handlers, cookies, caching, error handling, data security, environment variables, and production behavior was reviewed on 2026-07-20.
- Current official Supabase guidance for Next.js SSR client separation, API keys, sessions, Data API security, local development workflow, and the breaking-change changelog was reviewed on 2026-07-20.
- Relevant changelog topics reviewed include the publishable/secret API-key transition, Data API/GraphQL exposure requiring explicit grants, OpenAPI anon-key access removal, OAuth token endpoint status-code change, pg_graphql default changes, and self-hosted Postgres/Studio changes.
- Representative future flows reviewed: authentication/session validation, admin catalog mutation, checkout/order creation, payment webhook, and health request.
- Quality Gate and Vercel checks passed on reviewed head `1c2ee8dabf623c4ae25d6a99760edfc74b8cbbab` before merge.
- PR #7 was marked ready for review, merged with a normal merge commit, and synchronized to `main` at `bf6ae7dd2e8975368fee2831bd20901b68337d1a` on 2026-07-20.
- P1-M1 created architecture documentation only; no application implementation code, Supabase package, client, configuration, project provisioning, SQL, migration, schema, Auth, RLS, Storage, Server Action, Route Handler, service, repository, validator, permission helper, or health endpoint was created.

### Acceptance Criteria

- All 17 decisions are explicit and reviewable.
- Trust, identity, permission, environment, cache, and error boundaries are unambiguous.
- Client modules cannot import server-only modules.
- Server Actions and Route Handlers have distinct use cases and call shared logic.
- Business logic is not duplicated across entry points.
- Error and logging policies expose no raw internals and minimize PII/secrets.
- No implementation begins before P1-M1 approval.

### Security Review

Trace every secret, identity claim, permission check, commercial authority, and provider/database error through the representative flows. Reject any design that trusts browser identity or imports privileged code into the client graph.

### Non-Goals, Risks, and Rollback

No clients, schema, Auth, CRUD, checkout, payment, or health code. Risks are premature abstraction, accidental client expansion, and unresolved business decisions leaking into architecture. The document may be revised before implementation; planning creates no compatibility promise. Revert or amend the decision record rather than preserving an unsafe design.

### Completion Report

Report decisions approved, flows reviewed, prohibited imports, cache/auth/error conclusions, files changed, validation results, unresolved decisions, and confirmation that no Supabase/application implementation occurred.

## 9. P1-M2 — Supabase Cloud MCP and Client Foundation

**Status:** Complete for the approved client-boundary and documentation slice.

**Depends on:** P1-M1

### Goal and Entry Criteria

Add a reproducible Supabase development boundary using the dedicated non-production cloud project `iphbnzljtyefficqyajq` and project-scoped MCP. OD-023 continues to block production project provisioning.

### Exact Scope and Implementation Steps

At implementation time:

1. Recheck current Supabase breaking changes, JavaScript client, Next.js SSR, Auth/session, key, MCP, and security guidance.
2. Inspect current npm metadata and compatibility with Next.js `16.2.10`, React `19.2.7`, Node `24.18.0`, and the committed lockfile before selecting exact pinned dependencies.
3. Evaluate and add the approved JavaScript client and current Next.js SSR integration.
4. Create narrowly separated browser and server client utilities. No privileged client is justified or added.
5. Add environment validation, names-only `.env.example`, safe missing-variable behavior, dedicated cloud target classification, and accurate setup/testing documentation.
6. Review every package and lockfile change; no unrelated upgrade is permitted.

### Environment Classification

- **Browser-exposed:** only current, officially approved public/publishable values that must be bundled. Implementation must verify current terminology; legacy names are not assumed.
- **Server-only:** secret, privileged, service-role-compatible, database, OAuth, provider, or operational values. They never use a public prefix and never enter browser code or logs.
- **Dedicated non-production cloud:** project `iphbnzljtyefficqyajq`, isolated development target with no real customer, payment, or sensitive production data.
- **Local/disposable:** not selected; no Docker or local Supabase stack exists for P1-M2.
- **Shared/non-production:** requires explicit target verification, authorization, isolated secrets/data, and non-destructive commands.
- **Production:** blocked by OD-023 plus later deployment/security approvals. No region or data-residency assumption is allowed.

### Provisional Expected Files

`lib/supabase/`, `lib/env/`, `.env.example`, `package.json`, `package-lock.json`, `README.md`, `docs/development-workflow.md`, `docs/testing-strategy.md`, and focused tests. No `supabase/config.toml` is a P1-M2 deliverable.

### Verification

- Missing-variable and, where appropriate, invalid URL/key-shape tests.
- Browser-bundle secret scan and client/server import-boundary test.
- Read-only project-scoped MCP identity/key verification without shared-data mutation. The project
  identity was successfully revalidated for `iphbnzljtyefficqyajq` at
  `https://iphbnzljtyefficqyajq.supabase.co`. A previous successful read-only key response for
  this same project established that an active modern publishable key and a legacy anon key
  exist. The final metadata-only key re-check failed with the non-mutating MCP error
  `Failed to retrieve project information.`
- Lockfile/dependency and official-documentation compatibility review.
- Existing `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `git diff --check` gates.
- No Supabase CLI was selected. Only the approved read-only MCP identity/key tools are in scope; no mutation occurred.

### Acceptance Criteria and Security Review

The browser uses only approved public credentials; the server factory is `server-only` and request-scoped; no privileged client exists; missing values fail safely; target selection is explicit; no secret appears in Git, logs, or bundles; read-only MCP verification is recorded; dependencies and lockfile are reviewed; documentation matches executed commands.

### Blockers and Non-Goals

OD-023 blocks production provisioning. P1-M4's previous local/CLI assumptions require a separately reviewed MCP-only migration/type/seed workflow redesign. No tables, domain schema, Auth replacement, production data, shared destructive command, Storage bucket, or domain RLS policy is included.

### Risks and Rollback

Risks include key terminology drift, cookie/session API drift, environment confusion, secret leakage, and dependency incompatibility. Recovery removes unused scaffolding/dependencies through a reviewed forward change, restores the prior lockfile only when it belongs solely to this milestone, revokes any exposed credential immediately, and never resets a shared environment.

### Completion Report

Report official sources/dates, package decisions, the no-CLI decision, environment categories and variable names (never values), exact target class, files and lockfile changes, read-only MCP tools used, bundle/import/validation results, security review, and all blockers.

### P1-M2 Completion Evidence

- **Historical implementation branch:** `agent/p1-m2-supabase-mcp-foundation`
- **Merged PR:** #9
- **Implementation commit:** `4c9bd257a328fa9062f2f318d2eaa63dcbc606ac`
- **Merge/post-merge `main` commit:** `2f5713941d1885fee8bd969dde9ba82eb7a213c4`
- **PR checks:** All checks passed before merge.
- **Tests:** 5 files / 31 tests.
- **Supabase mutation:** None; no Supabase mutation occurred during P1-M2.

- **Project identity:** Verified. `get_project_url` returned
  `https://iphbnzljtyefficqyajq.supabase.co`, confirming project ref `iphbnzljtyefficqyajq`.
- **Publishable-key presence:** Previously verified by a successful read-only
  `get_publishable_keys` response for the same project; it included an active modern publishable
  key and a legacy anon key. No credential value is recorded here.
- **Final metadata re-check:** Failed with the MCP retrieval error `Failed to retrieve project
  information.` This is a tooling/metadata retrieval failure, not an application implementation
  failure, and does not invalidate the environment contract or client implementation.
- **Mutation status:** No SQL, migration, project, Auth, Storage, settings, or data mutation was
  performed.
- **Acceptance re-evaluation:** The P1-M2 client-boundary acceptance criteria remain satisfied by
  the implemented factories, environment validation, source/import boundary checks, recorded
  bundle and secret review, dependency/lockfile review, complete local quality evidence, and the
  read-only project evidence above. The failed final key metadata re-check is recorded as a
  remaining external MCP retrieval issue only.

## 10. P1-M3 — Server-Side Foundation

**Status:** Complete; merged to `main`

**Completion evidence:**

- Historical implementation branch: `agent/p1-m3-server-foundation`
- Merged PR: #11
- Implementation commit: `e962c3755bfea036ebf226ee3a04e5373c79e3f2`
- Portability-fix commit: `d4d583585748c185baec6e3a4da27a08a9e78bda`
- Merge/post-merge main commit: `8e7b205d68421df2b78fe27749ac960d3a0c5249`
- Final local test result: 11 files / 43 tests passed
- PR checks: all successful before merge
- Supabase mutation: none

**Depends on:** P1-M1 and P1-M2

### Goal and Entry Criteria

After architecture and client/environment conventions are approved, add only the minimal reusable server primitives needed to prove the boundary. The global Section 6 gates, including stakeholder requirements approval, remain mandatory. Reconfirm current Next.js guidance and keep the worktree/target clean.

### Exact Scope and Implementation Steps

- Enforce server-only modules and dependency direction.
- Implement the approved discriminated `AppResult<T>` union.
- Preserve the approved error kinds and define only `health.invalid_query` and `health.internal` for this milestone.
- Establish strict empty-query runtime validation, opaque correlation IDs, and a typed allowlisted logger.
- Add the approved minimal `GET /api/health` Route Handler.
- Add focused tests proving client/server boundaries and safe outcomes.

The result-shape decision was already approved in `docs/architecture.md`; P1-M3 implements it without reopening the decision.

### Health Boundary

A health response contains only the minimum safe status result and correlation ID. It accepts no query parameters and never performs dependency diagnostics. It must not include keys, environment values, project identifiers, database URLs, table names, stack traces, user data, or privileged connectivity details.

### Provisional Expected Files

Narrow areas under `lib/server/`, `lib/validators/`, `lib/permissions/`, focused tests, and possibly `app/api/health/route.ts`; exact paths follow P1-M1. No domain service/repository suite is created.

### Verification

- Client import fails for a server-only module.
- Invalid input produces the approved typed error.
- Unexpected errors return a safe result while retaining a server-only correlation reference.
- Logging tests prove PII/secret redaction.
- Health output passes a secret/internal-detail scan.
- Existing Phase 0 suite and production build pass; inspect the production bundle boundary.

### Acceptance Criteria and Security Review

The result/error contract is explicit, privileged modules cannot enter the client graph, the strict empty health query is validated, unexpected failures are safe, logs accept only the typed allowlist, and the reference path contains no domain business logic. Review imports, serialized results, logs, and health output.

### Non-Goals, Risks, and Rollback

No generic framework abstraction, complete service layer, domain repositories, Auth middleware replacement, public API suite, or commerce logic. Risks include leaky abstractions, over-broad error details, unstable code taxonomy, and correlation values containing PII. Remove unused primitives or revise them before domain adoption; never weaken server-only enforcement to recover a build.

### Completion Report

Report the chosen result/error/logging contracts, reference path, files, exact tests and build results, bundle/secret review, known limitations, and confirmation that no domain implementation was added.

## 11. P1-M4 — Migration, Type, and Seed Workflow

**Status:** Complete; merged to main.

**Merge evidence:** PR #13; final implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`; merge commit `b3bb615ed978d378164a9509356f788fc4c8aae4`; Quality run #24 successful; fresh implementation suite evidence: 12 files / 48 tests.

**Depends on:** P1-M2

### Goal and Entry Criteria

P1-M4 establishes a reviewable, reproducible migration, generated-type, and deterministic seed workflow against the explicitly verified dedicated non-production cloud development project `iphbnzljtyefficqyajq` in `eu-west-1`. It uses Supabase MCP only. No Supabase CLI, Docker, local Supabase stack, `supabase/config.toml`, production target/data, or CI Supabase credentials are used.

### Workflow Decision

The selected workflow is imperative, project-scoped, reviewed migrations applied through MCP `apply_migration`, with generated types produced from the intended final remote state. P1-M2's read-only limitation was milestone-specific; P1-M4 is the approved database-changing migration milestone. The exact target was verified before the rehearsal and no new schema mutation is performed by this documentation update.

### Migration Principles

- Shared applied migrations are immutable; schema changes are versioned and reviewed under `supabase/migrations/`.
- Remote history is persistent and durable: `20260808231823 p1_m4_rehearsal_create`, followed by `20260809104416 p1_m4_rehearsal_cleanup`.
- Corrections and cleanup use new reviewed forward migrations; no reset, rewrite, deletion, or reordering is used.
- The rehearsal created and removed only `public.p1_m4_rehearsal`, with no commerce/domain schema.
- The final public schema is empty and OD-023 remains open, blocking production Supabase provisioning.

### Generated Types

The canonical tracked generated artifact is `types/database.generated.ts`. Final type generation was run twice after cleanup without intervening database changes; complete outputs were identical, excluded `p1_m4_rehearsal`, and represented an empty public `Tables` map. Generated database types remain separate from domain models, validated inputs, server DTOs, API/action results, and client view models.

### Seeds

The canonical entrypoint is `supabase/seed.sql`, which intentionally contains no persistent domain data because no approved domain milestone exists. The historical rehearsal artifact is `supabase/rehearsal/p1-m4-seed.sql`; it uses synthetic deterministic data and was executed twice through MCP with the same verified result: one row, `seed_key = workflow`, `seed_value = verified`.

### Rehearsal Evidence and Files

The executed sequence was: verify target → apply creation migration `20260808231823_p1_m4_rehearsal_create` → execute the rehearsal seed twice → verify the fixture → generate temporary fixture-state types → review advisors → apply forward cleanup migration `20260809104416_p1_m4_rehearsal_cleanup` → verify the fixture is absent → generate final types twice. The deterministic rehearsal seed produced one synthetic row, `seed_key = workflow`, `seed_value = verified`, on both executions. Repository artifacts are the two reviewed migration files, canonical seed, historical rehearsal seed, and canonical generated types. No `supabase/config.toml` or local/CLI workflow is introduced.

### Verification and Acceptance Criteria

- Remote migration history contains exactly the two P1-M4 entries above in order.
- `public.p1_m4_rehearsal` is absent and the public schema is empty after cleanup.
- The temporary fixture's security advisor evidence contained only the expected INFO finding `RLS Enabled No Policy`; privileges were revoked from `public`, `anon`, and `authenticated`. Final current advisor evidence after cleanup is 0 security findings and 0 performance findings.
- Final generated types are reproducible, exclude the temporary fixture, and are tracked at the canonical path.
- Local repository contract tests and the full quality gate pass without Supabase/network calls.
- No Auth, domain RLS policy, Storage, commerce seed, production data, production project, or Phase 2 schema was introduced.

### Security Review, Non-Goals, Risks, and Rollback

The temporary fixture's single security-advisor INFO finding was expected and non-material because it was deliberately policy-free, non-domain, and inaccessible to the public API roles through revoked privileges. No production or shared customer data was involved. Applied history remains intact; any future correction must use a reviewed forward migration. Phase 2 domain schema, Auth, domain RLS, Storage, and application persistence remain non-goals.

### Completion Report

P1-M4 is complete and merged. Evidence records the dedicated non-production target, MCP-only tool boundary, exact migration versions, deterministic rehearsal seed, temporary fixture-state type-generation proof, forward cleanup, final empty public schema, reproducible canonical generated types, advisor results, and the successful 12-file / 48-test implementation suite. It introduced no production provisioning, domain schema, Auth, domain RLS, Storage, or Phase 2 scope.

## 12. Cross-Milestone Dependencies

```mermaid
flowchart TD
  P0[Phase 0 Complete] --> M1[P1-M1 Architecture Decisions]
  M1 --> M2[P1-M2 Supabase Project and Local Tooling]
  M2 --> M3[P1-M3 Server-Side Foundation]
  M2 --> M4[P1-M4 Migration, Type, and Seed Workflow]
  M1 --> EXIT[Phase 1 Exit Gate]
  M2 --> EXIT
  M3 --> EXIT
  M4 --> EXIT
  EXIT --> P2[Phase 2 Planning]
```

P1-M2 cannot finalize client structure before P1-M1 approval. P1-M3 cannot implement primitives before client/environment conventions exist. P1-M4 may be planned alongside P1-M3 after P1-M2, but its acceptance is independent. Phase 2 schema work cannot start until all four milestones and the exit gate pass.

## 13. Security Threat Review

These are required planned mitigations, not implemented controls.

| Threat | Boundary | Required mitigation |
| --- | --- | --- |
| Secret key bundled to browser | Environment/client modules | Server-only variables and production bundle inspection |
| Client imports privileged module | Module graph | `server-only` boundary and import test |
| Unvalidated session trusted | Server entry point | Current supported server validation before protected work |
| Raw DB/provider error exposed | Typed result/error boundary | Safe mapping plus internal-only cause/correlation logging |
| PII written to logs | Logging | Structured allowlist and redaction tests |
| Wrong Supabase environment targeted | MCP/environment | Explicit target class and identity verification |
| Shared database reset | Migration workflow | Destructive-command authorization gate and disposable-only rehearsal |
| Migration history rewritten | Schema workflow | Immutable applied migrations and forward fixes |
| Data API exposure assumed | Grants/RLS | Separate explicit grants, exposed-schema, and RLS review |
| Service role used as permission workaround | Server/database | Narrow approved use; never bypass authorization or RLS design failure |
| Requirements/open decisions silently assumed | Planning | Stop gates and maintained decision register |

## 14. Testing Strategy

Each milestone plans the smallest applicable unit tests plus import-boundary, environment-validation, typed-error, safe-logging, and health-handler tests. P1-M2 adds read-only project-scoped MCP verification; P1-M4 requires a separately reviewed MCP-only migration/type/seed rehearsal. Production bundle inspection and the full Phase 0 quality suite remain mandatory for every implementation milestone.

Test responsibilities by milestone:

| Milestone | Planned evidence |
| --- | --- |
| P1-M1 | Architecture checklist, dependency graph review, representative flow reviews, and test-boundary decisions under review in `docs/architecture.md` |
| P1-M2 | Environment validation, browser-secret scan, client/server import test, dependency/lockfile review, read-only project-scoped MCP verification |
| P1-M3 | Typed error cases, import failure, safe unexpected error, redaction, health response scan, production bundle |
| P1-M4 | Target selection, migration replay/listing, seed determinism, generated-type reproducibility/staleness, clean output |

Phase 2—not Phase 1 planning—owns database constraints, positive/negative RLS CRUD, domain migration tests, and schema performance/index validation.

## 15. Planned Documentation Changes

- **P1-M1:** create `docs/architecture.md` after architecture approval work begins.
- **P1-M2:** update `README.md`, `docs/architecture.md`, `docs/development-workflow.md`, `docs/testing-strategy.md`, and this phase document with commands, environment contracts, and MCP boundaries that were actually implemented and executed.
- **P1-M4:** document the selected, verified migration/type/seed workflow and its safe target rules.
- **Not yet created:** `docs/database.md`, `docs/security-model.md`, `docs/api.md`, `docs/payments.md`, `docs/deployment.md`, and `docs/admin-guide.md` remain absent until their subjects are implemented and the roadmap activates them. Empty aspirational placeholders are prohibited.

## 16. Provisional Expected Files by Milestone

Every path below is provisional and requires milestone inspection/approval.

| Milestone | Provisional paths |
| --- | --- |
| P1-M1 | `docs/architecture.md`, possibly focused workflow/testing documentation |
| P1-M2 | `lib/supabase/`, `lib/env/`, `.env.example`, `package.json`, `package-lock.json`, `README.md`, workflow/testing docs, focused tests |
| P1-M3 | `lib/server/`, `lib/validators/`, `lib/permissions/`, possibly `app/api/health/route.ts`, focused tests |
| P1-M4 | `supabase/schemas/` or `supabase/migrations/`, `supabase/seed.sql`, generated `types/`, scripts, workflow/testing docs, focused tests |
| Later domains | `lib/services/`, `lib/repositories/`, domain validators/permissions and broader `app/` entry points belong to later approved work |

Only this Phase 1 plan and the narrow roadmap update are created by the planning task.

## 17. Milestone Validation and Reporting Contract

Every implementation milestone must restate and verify:

1. Entry criteria and open-decision/requirements gates.
2. Exact scope and non-goals.
3. Expected files after repository inspection.
4. Ordered implementation steps and dependency boundaries.
5. Existing commands plus any newly implemented tests/tools.
6. Acceptance criteria and evidence, including failures/blockers.
7. Security review covering secrets, target identity, imports, errors/logs, and data exposure.
8. Risks and rollback/recovery that preserve shared migration history and data.
9. Completion report with files, environment/database impact, security impact, validation, documentation, remaining work, risks, and assumptions.

Verified current repository commands are:

```powershell
npm ci
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
```

No Supabase CLI command is selected or supported by P1-M2. Read-only project-scoped MCP identity/key verification is the approved P1-M2 connectivity evidence. P1-M4 must separately approve its MCP-only migration/type/seed workflow before any database-changing operation.

## 18. Phase 1 Exit Gate

All Phase 1 exit-gate evidence is satisfied. This checklist records the evidence and its limits; it does not claim production readiness or start Phase 2.

1. **P1-M1 through P1-M4 are complete with recorded evidence.** Repository evidence: P1-M1 merged through PR #7 at `bf6ae7dd2e8975368fee2831bd20901b68337d1a`; P1-M2 merged through PR #9 at `2f5713941d1885fee8bd969dde9ba82eb7a213c4`; P1-M3 merged through PR #11 at `8e7b205d68421df2b78fe27749ac960d3a0c5249`; P1-M4 merged through PR #13 at `b3bb615ed978d378164a9509356f788fc4c8aae4` from implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`.
2. **Architecture and dependency rules are approved.** Repository evidence: `docs/architecture.md` records the approved dependency direction, server/client boundary, result/error, logging, environment, and generated-type decisions; P1-M1 PR #7 recorded the representative-flow review.
3. **Current Supabase changelog and implementation guidance were reviewed.** Completion-time operational/documentation evidence: the 2026-08-09 review reconfirmed project-scoped MCP-only tooling; reviewed schema SQL uses `apply_migration`, not `execute_sql`; Supabase-generated remote migration versions are authoritative; applied history is immutable and fixes use forward migrations; generated TypeScript types come from the database schema; `supabase/seed.sql` is the canonical seed boundary; and current guidance/changelog does not invalidate this approved MCP-only workflow. Generic CLI examples do not override the repository's approved design.
4. **Browser/server clients and environment validation are verified.** Repository evidence: `lib/env/supabase.ts`, `lib/supabase/client.ts`, `lib/supabase/server.ts`, and `tests/unit/supabase-env.test.ts`, `tests/unit/supabase-clients.test.ts`, and `tests/unit/supabase-boundaries.test.ts`. These prove factory and source-boundary behavior only, not Auth, database connectivity, or application persistence.
5. **No secret enters the browser bundle, logs, or Git.** Repository evidence: names-only `.env.example`, public-value validation only, no privileged client, P1-M2 source/bundle review, and the P1-M3 safe logging boundary. This is not a claim that later provider secrets or production secret management exist.
6. **Server-only imports, typed safe errors, and PII-minimizing logs are verified.** Repository evidence: `server-only` P1-M3 modules; `tests/unit/server-boundaries.test.ts`, `tests/unit/server-result.test.ts`, `tests/unit/server-errors.test.ts`, `tests/unit/server-logging.test.ts`, and `tests/route-handlers/health.test.ts`. The scope is the minimal health reference path, not domain authorization or payment logging.
7. **Dedicated non-production cloud connectivity and the MCP-only migration workflow were rehearsed safely.** Supabase MCP operational evidence: the dedicated development project `iphbnzljtyefficqyajq` in `eu-west-1` was verified before writes; reviewed SQL created then removed only `public.p1_m4_rehearsal`; remote history records `20260808231823_p1_m4_rehearsal_create` then `20260809104416_p1_m4_rehearsal_cleanup`; no reset or production resource was used.
8. **Generated types are reproducible and stale output is detected.** Supabase MCP operational evidence: temporary fixture-state generation proved schema observation; final `types/database.generated.ts` was generated twice from the cleaned state with identical output. Repository evidence: `tests/unit/supabase-workflow.test.ts` rejects the temporary fixture and requires the cleaned empty `Tables` map. This is a developer/review gate, not a CI job with Supabase credentials.
9. **Seed policy is deterministic and non-sensitive.** Repository and MCP operational evidence: `supabase/seed.sql` is valid and intentionally empty for the cleaned state; `supabase/rehearsal/p1-m4-seed.sql` is synthetic, deterministic, and idempotent, with the two-run `workflow` / `verified` result. No credentials, production data, payment data, or prototype local-storage data were seeded.
10. **Existing Phase 0 gates pass.** Repository evidence: `docs/phases/phase-00-quality-baseline.md`, current scripts in `package.json`, CI `Quality Gate`, and the fresh P1-M4 implementation suite result of 12 files / 48 tests. The fresh completion-record local quality run is recorded separately by this branch.
11. **No full domain schema exists and no production project was provisioned while OD-023 remains open.** Repository and Supabase MCP operational evidence: final public schema is empty; canonical types contain an empty public `Tables` map; only the non-domain rehearsal history remains; no Auth, domain RLS, Storage, or domain schema exists. OD-023 remains Open and production Supabase provisioning remains blocked.
12. **Phase 2 remains separately governed and has not started.** Repository evidence: `docs/roadmap.md` retains Phase 2 as Not Started and its open-decision entry criteria. Phase 1 closure only makes Phase 2 planning eligible under its own approvals and blocker process; it does not authorize Phase 2 implementation.

Phase 1 closes when this completion record merges. Passing this gate does not make the application production ready.

## 19. Open Decisions and Implementation Gates

| Decision or gate | Status | Phase 1 consequence |
| --- | --- | --- |
| Requirements stakeholder approval | Approved on 2026-07-20 for `docs/requirements.md` on `main` at commit `932cbed827de9a0c5a687c3de085a4d79b0f9acb` | Phase 1 implementation may begin when the other entry criteria remain satisfied; approval does not imply production readiness or resolve open decisions. |
| OD-020 — deployment ownership, promotion, release approval, rollback | Open | Environment classes must remain compatible; Phase 1 does not invent a release owner or production promotion policy. |
| OD-023 — Supabase region/data residency | Open blocker | Local/disposable architecture/tooling planning may proceed; no production region is assumed and no production project is provisioned. |
| Identity/session and Core capabilities (`OD-007`) | Open | P1 defines boundaries only; Phase 3 cannot finalize authorization policy until approved. |
| Administrator bootstrap (`OD-024`) | Open blocker | No admin provisioning or role-management behavior is inferred. |
| Currency/rounding (`OD-003`, `OD-004`) | Open blockers | Architecture preserves money/domain separation; no monetary schema or calculation rule is selected. |
| Guest checkout (`OD-006`) | Open blocker | Future order boundary supports an approved guest/authenticated choice without deciding it here. |
| Inventory (`OD-010`, `OD-025`) | Open blockers | No reservation, oversell, stock level, or variant model is implied. |
| Payments (`OD-008`, `OD-012`, `OD-021`, `OD-026`) | Open blockers | Webhook and manual-payment boundaries remain provider/policy-neutral; no provider or state machine is chosen. |

## 20. Official Guidance Reviewed for Planning

Reviewed on 2026-07-20. These sources inform the plan and must be rechecked at implementation time:

### Supabase

- [Breaking-change changelog](https://supabase.com/changelog?tags=breaking-change), including the [API-key transition](https://supabase.com/changelog/29260-upcoming-changes-to-supabase-api-keys), the [2026 Data API grant/default-exposure change](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically), and the OpenAPI enumeration restriction. These reinforce implementation-time terminology review and separate grants from RLS.
- [Understanding API keys](https://supabase.com/docs/guides/getting-started/api-keys): current publishable versus secret/server-only boundaries; legacy terminology must not be assumed for new work.
- [JavaScript client initialization](https://supabase.com/docs/reference/javascript/initializing) and [Next.js SSR client creation](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs): browser/server client and cookie-session boundaries.
- [Local development workflow](https://supabase.com/docs/guides/local-development/cli-workflows), [schema migrations](https://supabase.com/docs/guides/local-development/overview), [declarative schemas](https://supabase.com/docs/guides/local-development/declarative-database-schemas), and [seeding](https://supabase.com/docs/guides/local-development/seeding-your-database): explicit targets, versioned migrations, schema-workflow choice, seeds, and generated types.
- [Securing the Data API](https://supabase.com/docs/guides/api/securing-your-api): grants/exposure and RLS are separate decisions.
- [CLI reference](https://supabase.com/docs/reference/cli/usage): implementation must discover version-specific commands through `--help`.
- [Supabase MCP](https://supabase.com/docs/guides/ai-tools/mcp): prefer project-scoped/read-only development use and avoid production data.

No Supabase CLI was selected and no CLI package is a repository dependency. P1-M4 implementation evidence records project-scoped MCP migration, seed, type-generation, and advisor operations against the dedicated non-production project; no production project or data was touched.

### Completion-Time Supabase Guidance Review

Reviewed on 2026-08-09 for completion. MCP remains explicitly project-scoped development tooling, and this project intentionally uses the approved MCP-only workflow. Reviewed migration SQL is applied through `apply_migration`; `execute_sql` is not the DDL-management path. Supabase-generated remote migration versions are authoritative, applied migration history is immutable, and corrections use new forward migrations. Generated TypeScript types come from the database schema, and `supabase/seed.sql` remains the canonical seed boundary. The current guidance/changelog does not invalidate P1-M4; generic CLI examples do not override this repository's approved MCP-only design.

### Next.js

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components): Server Components are the default; Client Components are for state, effects, browser APIs, and interaction; `server-only` prevents environment poisoning.
- [Updating data](https://nextjs.org/docs/app/getting-started/updating-data): Server Functions/Actions are server mutations and can be invoked from client UI through approved boundaries.
- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers): custom HTTP handlers live in `app/**/route.ts`; current GET caching is opt-in and request/runtime data changes rendering behavior.
- [Cookies](https://nextjs.org/docs/app/api-reference/functions/cookies): current API is asynchronous and writes are limited to Server Functions or Route Handlers.
- [Environment variables](https://nextjs.org/docs/app/guides/environment-variables) and [data security](https://nextjs.org/docs/app/guides/data-security): only explicitly public-prefixed values enter client bundles; secret/server modules require enforced boundaries.
- [Error handling](https://nextjs.org/docs/app/getting-started/error-handling), [fetching data](https://nextjs.org/docs/app/getting-started/fetching-data), and [production checklist](https://nextjs.org/docs/app/guides/production-checklist): expected errors need explicit safe outcomes, server data access stays out of client bundles, and caching/error/environment behavior requires production review.

## 21. Planning Risks and Rollback Strategy

| Risk | Planning response |
| --- | --- |
| Framework/Supabase guidance changes | Recheck official sources and changelog at every milestone; do not freeze dependency versions in this plan. |
| Requirements or open decisions treated as approved | Maintain explicit stop gates and cite approval evidence in milestone entry review. |
| Planning language mistaken for implementation | Keep statuses explicit, verify repository evidence, and prohibit production-readiness claims. |
| Secret or production target introduced early | Use names/categories only; block production provisioning under OD-023; inspect Git and bundles during implementation. |
| Client-heavy prototype drives unsafe boundaries | P1-M1 approves dependency direction before clients/primitives; later refactoring stays incremental. |
| Migration rehearsal harms shared data | Require explicit dedicated non-production target verification, forward-only cleanup, and no reset; never use production data. |
| Over-scoped Phase 1 becomes domain work | Keep complete schema, Auth rollout, catalog, checkout, orders, payments, RLS domain policies, and Storage in later phases. |

Planning rollback is limited to reverting or amending this document and the narrow roadmap status. Future implementation rollback must be milestone-specific, preserve applied migration history, prefer forward fixes, revoke exposed credentials immediately, and never erase a shared environment to simplify recovery.

## 22. Planning-Task Scope Confirmation

- Application source, server-foundation tests, and focused documentation changed only for P1-M3; dependencies and lockfile are unchanged.
- `.env` files, Supabase configuration, services, repositories, permissions, Server Actions, and domain modules remain absent. P1-M3 created only the approved server utilities, health validator, minimal health Route Handler, focused tests, and API documentation.
- P1-M4 remote evidence: the dedicated non-production project has the two recorded rehearsal migrations, an empty public schema after forward cleanup, and no production resource was touched.
- P1-M4 artifacts: two reviewed migrations, `supabase/seed.sql`, `supabase/rehearsal/p1-m4-seed.sql`, and `types/database.generated.ts`; no domain schema, Auth, domain RLS, Storage, commerce seed, or production data.
- P1-M1: Complete.
- P1-M2: Complete for the client-boundary and documentation slice; project identity is revalidated,
  publishable-key presence is supported by prior same-project read-only evidence, and the final
  metadata re-check failed only because of an MCP retrieval error.
- P1-M3: Complete; PR #11 merged server primitives, strict health validation, the minimal health Route Handler, focused tests, and current documentation.
- P1-M4: Complete; PR #13 merged the MCP-only migration/type/seed workflow at `b3bb615ed978d378164a9509356f788fc4c8aae4` from implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`.
- Phase 2: Not Started.
- OD-023: Open and still blocks production Supabase provisioning.
- P1-M2 client factories, environment validation, tests, and documentation are implemented; no database operation has occurred.
- P1-M3 made no Supabase, database, network, Auth, permission, middleware, or dependency-diagnostic operation.
- P1-M4's MCP-only migration/type/seed workflow is complete; all Phase 1 exit-gate evidence is satisfied; Phase 1 closes when this completion record merges; OD-023 remains open.
