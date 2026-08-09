# Sham E-Commerce Development Roadmap

## 1. Document Purpose

This roadmap converts the approved targets in `docs/requirements.md` into dependency-ordered phases and independently verifiable milestones. It defines entry criteria, exit gates, evidence expectations, non-goals, and recovery boundaries; it does not prove that any planned capability has been implemented.

The roadmap shall be updated when requirements or approved decisions change and when repository evidence changes a milestone status. It shall be used with `AGENTS.md`, `docs/agents-audit.md`, `docs/requirements.md`, and the applicable architecture, security, database, testing, payment, and deployment documents.

Before implementation begins, each active phase shall receive a focused execution document under `docs/phases/`. Those files are intentionally not created by this roadmap task and shall be added only when the phase has an owner, resolved entry decisions, and reviewable scope.

## 2. Roadmap Principles

- Security and data integrity take precedence over convenience and visual completeness.
- The server is authoritative for identity, authorization, catalog eligibility, prices, discounts, shipping, tax, inventory, orders, and payment state.
- Work shall not jump directly from the prototype checkout UI to payment integration; quality, data, auth, catalog, and order foundations come first.
- Milestones shall be small enough for focused review, verification, and rollback; phase-sized, unrelated change sets are prohibited.
- Versioned migrations precede data-dependent application code, and applied shared migrations are never rewritten.
- RLS and server authorization are complementary controls; neither substitutes for the other.
- Testing starts in Phase 0 and expands with every new boundary and business rule rather than being deferred to Phase 8.
- Implementation and documentation changes travel together and preserve the distinction between current and target behavior.
- Every milestone has explicit non-goals and shall not absorb later-phase work silently.
- Every phase defines rollback or recovery steps before risky changes are merged.
- Prototype behavior and target behavior remain separately documented until cutover evidence exists.
- Arabic RTL behavior and the current visual identity are preserved unless a separate redesign is approved.

## 3. Phase 0 Starting Baseline

The verified baseline is the repository at `b676c7e9c571bb65f68571d0c86d614bfea1693e` on `main`. It is a demonstrable Arabic RTL prototype, not a trusted commerce backend.

This table records the pre-Phase-0 baseline used to plan the quality work. It is historical evidence, not the current state of `agent/p0-quality-baseline` after Phase 0 implementation.

| Area | Current State | Roadmap Consequence |
| ---- | ------------- | ------------------- |
| Build and TypeScript | `strict: true` is set, but `next.config.mjs` ignores TypeScript build errors. | Phase 0 removes suppression and establishes a trustworthy build gate before backend work. |
| Package scripts | Only `dev`, `build`, `start`, and an unverified `lint` script exist; no Node/npm versions are declared. | Runtime, lint, typecheck, test, and reproducible-install contracts are Phase 0 prerequisites. |
| Image optimization | `images.unoptimized: true` is global; a gallery fallback path appears inconsistent with tracked assets. | Phase 0 repairs sources/fallbacks and restores optimized production behavior. |
| Application architecture | Next.js App Router is present, but business behavior is concentrated in Client Components and one broad Store Context. | Phase 1 defines server/client, validator, service, repository, and entry-point boundaries before migrations or feature rewrites. |
| Static data | Products, categories, coupons, reviews, shipping values, and exchange rates are source constants. | Phase 2 plans/imports validated seed data; Phase 4 cuts catalog reads over incrementally. |
| Browser persistence | Cart, wishlist, currency, mock user, addresses, and PII-rich orders use `localStorage`. | Browser data remains non-authoritative; sensitive state is retired through phased cutovers. |
| Authentication | Login accepts any non-empty credentials; signup creates a synthetic local user; Google and reset controls are placeholders. | Phase 3 replaces mock identity with Supabase Auth and server-validated sessions. |
| Admin access | A disclosed hard-coded password and editable `sessionStorage` flag guard all admin pages. | No admin mutation may be added before Phase 3 server authorization and bootstrap controls pass. |
| Database | No database client, Supabase configuration, schema, migrations, seeds, generated types, RLS, or storage policies exist. | Phases 1 and 2 establish the platform and schema in narrow migrations with policy tests. |
| API and Server Actions | No Server Actions, Route Handlers, middleware/proxy authorization, services, or repositories exist. | Phase 1 creates conventions; later phases add only the boundaries required by their use cases. |
| Checkout | Address, coupons, shipping, totals, and order creation execute in `app/checkout/page.tsx` and Store Context. | Phase 5 introduces validated, idempotent, server-authoritative checkout and atomic orders. |
| Payments | Cash, card, and bank choices all create the same browser-local order; no provider, webhook, attempt, or reconciliation model exists. | Unavailable methods remain labeled/disabled until Phase 6 acceptance; one approved electronic and one manual method form Core MVP. |
| Testing | No test framework, tests, scripts, or fixtures were found. | Phase 0 introduces representative tests; each milestone adds behavior and denial coverage. |
| CI/CD | No repository CI workflow or verified promotion policy was found. | Phase 0 creates quality gates; Phase 8 verifies production promotion and rollback ownership. |
| Documentation | `AGENTS.md`, the audit, and requirements exist; README remains generic and implementation documents do not yet exist. | Documents are created only when their subject becomes active and are updated with implementation. |
| Production operations | No environment contract, monitoring, error tracking, health checks, backup/restore evidence, or runbooks exist. | Phase 8 supplies the Gate C operational evidence before real customer or payment use. |

## 4. Target MVP Outcome

The target has two acceptance levels: Core Commerce MVP (requirements §8.1 / Gate B) supports a secure controlled demonstration, while Production Readiness (requirements §8.2 / Gate C) is mandatory before real customers, money, or production personal data.

- A versioned Supabase PostgreSQL system of record, reproducible generated types, intentional grants, RLS, constraints, indexes, and deterministic non-sensitive seeds (`DATA-*`, `MIG-*`).
- Supabase Auth email/password flows, verification, reset, Google OAuth, server-validated sessions, customer profiles, and an approved admin bootstrap process (`FR-AUTH-*`, `FR-RBAC-*`, `FR-ACCT-*`).
- Server-protected customer and admin access using only mandatory Core roles `customer` and `admin`, a central capability map, explicit ownership, RLS, and storage policies (`FR-RBAC-*`, `FR-ADMIN-*`, `FR-SEC-*`).
- Persisted catalog, category/product CRUD and archive behavior, `ON DELETE RESTRICT` for referenced categories, product media, approved product/variant stock, coupons, search, and pagination (`FR-CAT-*` through `FR-COUPON-*`).
- A guest cart and any approved authenticated-cart behavior, with server revalidation, integer money, atomic order creation, immutable order-item snapshots, inventory protection, and persisted customer/admin order access (`FR-CART-*` through `FR-ORDER-*`).
- One approved electronic provider and one approved manual method. Stripe is preferred only if country, account, currency, settlement, legal, and business eligibility decisions approve it; provider initiation and events remain server-controlled (`FR-PAY-*`, OD-008, OD-021).
- Basic order administration, shipping/tracking, core legal pages, automated tests, and CI evidence for Gate B (`FR-SHIP-*`, `FR-LEGAL-*`, `TEST-*`).
- Production monitoring, error tracking, rate limits, security headers/CSP, backups, a successful restore exercise, runbooks, accessibility/security verification, legal approval, and controlled deployment/rollback for Gate C (`NFR-*`, `OPS-*`, acceptance §36).

## 5. Phase and Dependency Overview

| Phase | Name | Primary Outcome | Depends On | Main Gate |
| ----- | ---- | --------------- | ---------- | --------- |
| 0 | Quality and Repository Baseline | Trustworthy build, tests, CI, and documented runtime | Current repository | Gate A quality subset |
| 1 | Architecture and Supabase Foundation | Approved trust boundaries and safe platform/tooling skeleton | Phase 0 | Architecture/platform foundation approved |
| 2 | Database Schema and Security Foundation | Narrow versioned schema slices, constraints, RLS, seeds, and generated types | Phase 1; schema blocker decisions | Fresh migration and policy evidence |
| 3 | Authentication and Authorization | Real identity, profiles, admin bootstrap, server protection, and ownership denial | Phase 2 identity slice | Auth/RBAC acceptance |
| 4 | Catalog, Categories, Media, and Inventory | Persisted public/admin catalog and stock foundation | Phase 2 catalog/security slices; Phase 3 for admin writes | Catalog/inventory acceptance |
| 5 | Cart, Checkout, and Order Foundation | Server-authoritative checkout, atomic orders, ownership, and inventory transaction | Phases 3 and 4; checkout blocker decisions | Order integrity acceptance |
| 6 | Payment Workflows | One approved electronic and one manual workflow with durable attempts/events | Phase 5; payment blocker decisions | Core payment acceptance |
| 7 | Administration and Store Operations | Capability-protected persisted operations across the approved Core scope | Phases 3, 4, 5, and 6 as applicable | Gate B operations acceptance |
| 8 | Testing, Security Hardening, and Production Readiness | Closed Gate C security, accessibility, performance, operations, and legal gaps | Gate B-capable system; launch decisions | Production Launch Gate C |

```mermaid
flowchart LR
  P0[Phase 0: Quality Baseline]
  P1[Phase 1: Architecture and Supabase]
  P2[Phase 2: Database and RLS]
  P3[Phase 3: Auth and Authorization]
  P4[Phase 4: Catalog and Inventory]
  P5[Phase 5: Cart, Checkout, Orders]
  P6[Phase 6: Payments]
  P7[Phase 7: Admin Operations]
  P8[Phase 8: Production Readiness]

  P0 --> P1
  P1 --> P2
  P2 --> P3
  P2 --> P4
  P3 --> P4
  P3 --> P5
  P4 --> P5
  P5 --> P6
  P3 --> P7
  P4 --> P7
  P5 --> P7
  P6 --> P7
  P6 --> P8
  P7 --> P8
```

Phase 3 identity work and non-admin Phase 4 catalog-read preparation may be planned in parallel after their Phase 2 slices are stable. Admin writes still depend on Phase 3 authorization, and Phase 5 waits for both identity/ownership and authoritative catalog/inventory.

## 6. Open-Decision Gates

All decisions are currently `Open`. An unresolved decision never becomes an implicit engineering choice.

| Decision ID | Decision | Blocks Phase/Milestone | Default Action Until Resolved |
| ----------- | -------- | ---------------------- | ----------------------------- |
| OD-001 | Supported sales/shipping countries | P2-M3, P5-M2, P7-M5 | Model a replaceable country boundary; stop before final address/shipping rules. |
| OD-002 | Merchant entity and jurisdiction | P8-M6 / Gate C | Keep content explicitly non-production; stop production data collection and launch approval. |
| OD-003 | Base/accounting currency and rounding | P2-M3, P5-M2, P6-M1 | Proceed only with a currency-agnostic integer-money abstraction; stop schema finalization. |
| OD-004 | Charge/display currencies and rates | P2-M5, P5-M2, P6-M1 | Exclude unapproved transactional conversion; keep prototype rates non-authoritative. |
| OD-005 | Tax/VAT and inclusivity | P5-M2, P5-M3, P8-M6 | Preserve an explicit tax component but do not calculate or claim a tax policy. |
| OD-006 | Guest checkout and secure access | P2-M3, P5-M1, P5-M4 | Guest cart may proceed; stop guest order ownership/token implementation. |
| OD-007 | Core admin capabilities and MFA boundary | P2-M1, P3-M5, P7-M1 | Use the requirements capability vocabulary; do not add specialized roles or a role editor. |
| OD-008 | Merchant-country gateway eligibility | P6-M1 through P6-M4 | Keep electronic payment UI unavailable; stop provider-specific implementation. |
| OD-009 | Shipping zones/providers/rates/SLAs | P2-M4, P5-M2, P7-M3/P7-M5 | Define interfaces only; exclude final rate/claim behavior. |
| OD-010 | Inventory reservation/backorder/expiry | P4-M5, P5-M3, P6-M6 | Permit read/adjustment foundations; stop order inventory mutation design. |
| OD-011 | Returns/cancellation/refund policy | P6-M6, P7-M3/P7-M4, P8-M6 | Implement no customer-facing refund promise; retain auditable state extension points. |
| OD-012 | Single Core manual method and evidence | P6-M2, P6-M5 | Stop manual method activation; persist no invented instructions or evidence rules. |
| OD-013 | Coupon stacking/eligibility/reversal | P4-M6, P5-M2 | Support a validation abstraction; stop final redemption rules. |
| OD-014 | Loyalty inclusion/ledger | Post-MVP only | Exclude loyalty mutation and retire prototype bonus behavior during cutover. |
| OD-015 | Review eligibility/edit/moderation | P4-M6, P7-M5 | Persisted review work remains excluded unless required for approved Gate B scope. |
| OD-016 | Privacy, retention, export/deletion, consent | P2 data retention, P3-M6, P8-M6 / Gate C | Minimize data; stop production PII collection and final deletion automation. |
| OD-017 | Availability, RPO/RTO, backup/restore | P8-M5 / Gate C | Build configurable operations; do not invent targets or pass Gate C. |
| OD-018 | Browser/device matrix and multilingual roadmap | P8-M3 / Gate C | Preserve Arabic RTL and record broad QA results without claiming a formal support window. |
| OD-019 | Claims, statistics, contacts, WhatsApp | P2-M7, P4-M1, P8-M6 | Mark/exclude unapproved content from production migration. |
| OD-020 | Deployment ownership/promotion/rollback | P0-M5, P8-M5 / Gate C | CI may proceed; stop production promotion automation and launch approval. |
| OD-021 | Checkout vs embedded provider integration | P6-M1 through P6-M4 | Keep a provider adapter boundary; do not choose or expose an integration mode. |
| OD-022 | Transactional email provider | P3 auth email production config, P8-M5 | Use approved non-production provider behavior only; stop production deliverability claims. |
| OD-023 | Supabase region/data residency | P1-M2 production project, P8-M5 / Gate C | Local/disposable planning may proceed; stop production project provisioning/data. |
| OD-024 | Administrator bootstrap policy | P2-M1, P3-M2/P3-M4/P3-M5 | Stop admin provisioning; provide no role-management UI or browser promotion path. |
| OD-025 | Product- versus variant-level inventory | P2-M2/P2-M4, P4-M3/P4-M5 | Model an explicit sellable-item abstraction; stop final stock schema/mutations. |
| OD-026 | Manual payment/order expiry and inventory release | P5-M3, P6-M5/P6-M6 | Stop expiry automation and fulfillment eligibility; no temporary deadline is invented. |

## 7. Phase 0 — Quality and Repository Baseline

### Objective

Status: **Complete on 2026-07-20**. Phase 0 established a trustworthy, reproducible engineering baseline before introducing backend dependencies or changing commerce authority.

Completion summary: Node `24.18.0` and npm `11.17.0` are documented as the npm-only runtime contract; `npm ci`, lint, strict typecheck, representative unit/component tests, and the typed production build pass; image optimization is enabled; the `Quality` / `Quality Gate` GitHub Actions workflow runs the required quality commands on pull requests and pushes to `main`; README, development workflow, testing strategy, roadmap, and phase evidence are current. No backend, Supabase application integration, Auth, database, RLS, Storage, payment, deployment automation, or production-readiness capability is claimed.

### Entry Criteria

- Current Git state and prototype behavior are recorded and preserved.
- No backend feature work is combined with this phase.
- Owners approve the runtime and test-tool selection work; OD-020 is not required to build CI but is required for production promotion.

### Requirement Coverage

`NFR-MAINT-001`, `NFR-PERF-001`, `TEST-001`, `TEST-002`, `TEST-010`, `TEST-011`, `DOC-001`, `DOC-003`, Gate A quality criteria, and the quality prerequisites for all later requirements.

### Milestones

#### P0-M1 — Runtime and Package-Manager Baseline

- **Goal:** Make clean-checkout setup reproducible and identify npm as the single supported package manager.
- **Scope:** Approve Node/npm versions; add the approved runtime declaration; align package identity/metadata; verify `npm ci` from the committed lockfile.
- **Dependencies:** Repository baseline and runtime-owner approval.
- **Outputs:** Runtime/package-manager contract and updated setup documentation.
- **Verification:** Clean disposable checkout reports the approved versions and completes `npm ci` without lockfile drift.
- **Acceptance criteria:** One package-manager path is documented; lockfile remains valid; no undeclared production capability is added.
- **Non-goals:** Dependency upgrades, Supabase packages, application refactoring, or deployment changes.

#### P0-M2 — Lint and Typecheck Foundation

- **Goal:** Make lint and strict TypeScript failures visible and blocking.
- **Scope:** Configure the approved ESLint setup; add `typecheck`; fix existing errors; remove `typescript.ignoreBuildErrors`; prohibit suppression shortcuts.
- **Dependencies:** P0-M1.
- **Outputs:** Deterministic lint/typecheck scripts and a production build that enforces types.
- **Verification:** `npm run lint`, `npm run typecheck`, and `npm run build` pass without `@ts-ignore`, `@ts-nocheck`, or ignored build errors.
- **Acceptance criteria:** Errors are fixed at source; scripts work from a clean checkout; CI-ready exit codes are reliable.
- **Non-goals:** Domain rewrites, broad formatting, or test framework setup.

#### P0-M3 — Image and Build Foundation

- **Goal:** Restore optimized, reliable production image behavior.
- **Scope:** Fix missing/fallback paths; remove global `images.unoptimized`; define `remotePatterns` only for approved sources; verify representative routes.
- **Dependencies:** P0-M2; approved image hosts if any.
- **Outputs:** Production image configuration and repaired local fallbacks.
- **Verification:** Production build passes; representative home, catalog, product, cart, checkout, and admin images load through `next/image` without global bypass.
- **Acceptance criteria:** No broken fallback; no unnecessary remote host; responsive image behavior is retained.
- **Non-goals:** Supabase Storage, upload UI, or media migration.

#### P0-M4 — Test Framework Foundation

- **Goal:** Introduce deterministic test tooling with small representative coverage.
- **Scope:** Select unit/component tools; configure environments and fixtures; test one calculation/validator and one interactive component; add stable scripts.
- **Dependencies:** P0-M1 and P0-M2.
- **Outputs:** Test configuration, scripts, and representative behavior-focused tests.
- **Verification:** Tests pass locally and fail when their asserted behavior is intentionally broken in a controlled check.
- **Acceptance criteria:** Tests are deterministic, isolated, RTL-aware where relevant, and do not rely only on snapshots.
- **Non-goals:** Complete feature coverage, E2E infrastructure, or backend integration tests.

#### P0-M5 — CI Baseline

- **Goal:** Prevent merges that fail mandatory engineering checks.
- **Scope:** Add clean install, lint, typecheck, test, and production-build jobs; define required-check ownership and artifact/log retention.
- **Dependencies:** P0-M2 through P0-M4; OD-020 may remain open for production promotion only.
- **Outputs:** Repository CI workflow and documented merge gate.
- **Verification:** A test branch demonstrates both passing checks and a deliberately failing required check that blocks merge.
- **Acceptance criteria:** CI uses npm and a clean checkout; secrets are unnecessary; no production deployment is triggered.
- **Non-goals:** Production promotion, database jobs, or release automation.

#### P0-M6 — Documentation Foundation

- **Goal:** Make setup, current limitations, quality commands, and contribution flow accurate.
- **Scope:** Update README; create testing/development-workflow documents only with real commands; link requirements and roadmap; retain prototype warnings.
- **Dependencies:** P0-M1 through P0-M5 so documented commands are verified.
- **Outputs:** Accurate onboarding and quality documentation.
- **Verification:** A clean-checkout reviewer follows the documented setup/check sequence successfully.
- **Acceptance criteria:** No mock feature is described as secure or persisted; document owners/update triggers are stated.
- **Non-goals:** Empty architecture, database, API, payment, or deployment documents.

### Deliverables

- Reproducible npm/runtime setup, enforced lint/typecheck/build, optimized images, initial test tooling, CI checks, and verified onboarding documentation.

### Expected Repository Areas

`package.json`, `package-lock.json`, runtime/version files, `next.config.mjs`, ESLint/test configuration, focused source fixes, representative tests, `.github/workflows/`, `README.md`, and approved workflow/testing documents.

### Testing and Verification

Exit gate passed with `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `git diff --check`, and changed-file review. P0-M5 captured CI green, controlled-failure, and restored-green evidence. P0-M6 captured a clean-checkout documentation walkthrough and verified repository-relative documentation paths. See [docs/phases/phase-00-quality-baseline.md](phases/phase-00-quality-baseline.md), [docs/development-workflow.md](development-workflow.md), and [docs/testing-strategy.md](testing-strategy.md).

### Security Review

Confirm no credentials enter workflow files, dependency scripts are reviewed, build output exposes no secret, and existing admin credential is documented as a Phase 3 blocker rather than normalized.

### Documentation Updates

Update `README.md`; create `docs/testing-strategy.md` and `docs/development-workflow.md` only when the selected tooling and commands are real; create `docs/phases/phase-0.md` when work is activated.

### Explicit Non-Goals

No Supabase integration, schema, authentication replacement, checkout rewrite, payment provider, or bulk static-data migration.

### Risks

Existing hidden type errors may expand scope; lint configuration may expose generated-style inconsistencies; CI can be mistaken for deployment evidence.

### Rollback or Recovery Strategy

Keep tooling changes in isolated commits. Revert individual configuration milestones if they destabilize development, but never restore type/build suppression as a completion shortcut. Preserve the last verified lockfile.

### Exit Gate

P0-M1 through P0-M6 pass; clean install, lint, strict typecheck, tests, and production build succeed in CI; images are optimized; documentation matches commands; no backend functionality is claimed.

## 8. Phase 1 — Architecture and Supabase Foundation

### Objective

Status: **Complete.** P1-M1 through P1-M4 are complete, including P1-M4 merged through PR #13 at `b3bb615ed978d378164a9509356f788fc4c8aae4`; the Phase 1 completion record merged through PR #14 at `294ec6777e4ecb104e0362855addc1867eff70a6`. Phase 2 is now governed by its separately approved milestones and open-decision blockers. OD-023 remains open and production Supabase provisioning remains blocked. See [Phase 1 — Architecture and Supabase Foundation](phases/phase-01-architecture-supabase-foundation.md).

### Entry Criteria

- Phase 0 exit gate passes.
- Stakeholder approval of `docs/requirements.md` is recorded.
- Supabase remains the approved target in requirements.
- OD-023 is resolved before any production project is provisioned; P1-M4 uses the dedicated non-production cloud project and does not use a local/disposable stack.
- Current official Supabase changelog and documentation are reviewed when implementation begins.

### Requirement Coverage

`API-001`–`API-004`, `API-007`, `DATA-001`, `DATA-004`, `DATA-005`, `FR-SEC-002`, `FR-SEC-004`, `NFR-MAINT-001`, `OPS-001`, `OPS-002`, `OPS-004`, `DOC-001`–`DOC-004`.

### Milestones

#### P1-M1 — Architecture Decisions

- **Goal:** Define module, trust, request, error, and environment boundaries before code depends on them.
- **Scope:** Document Server/Client Components, Server Actions, Route Handlers, validators, permission helpers, services, repositories, typed results, logging, and environment separation.
- **Dependencies:** Phase 0; requirements and audit.
- **Outputs:** Approved `docs/architecture.md` with decision records and dependency rules.
- **Verification:** Review representative auth, catalog mutation, checkout, and webhook flows against the documented boundaries.
- **Acceptance criteria:** Secrets and business authority are server-only; no public REST API is prescribed for every internal action; client imports cannot cross server-only boundaries.
- **Non-goals:** Implementing clients, schema, auth, CRUD, or payment.

#### P1-M2 — Supabase Cloud MCP and Client Foundation

- **Status:** Complete for the approved client-boundary and documentation slice.
- **Merge evidence:** PR #9 merged after all PR checks passed; implementation commit `4c9bd257a328fa9062f2f318d2eaa63dcbc606ac` is present on post-merge `main` at `2f5713941d1885fee8bd969dde9ba82eb7a213c4`. Evidence includes 5 test files / 31 tests, and no Supabase mutation occurred during P1-M2.
- **Goal:** Add a safe, reproducible Supabase development boundary using a dedicated non-production cloud project and project-scoped MCP.
- **Scope:** Pin approved dependencies; define separate browser/server clients; document public versus server-only variables; validate environment values; record the MCP-only workflow.
- **Dependencies:** P1-M1; OD-023 for production provisioning.
- **Outputs:** Pinned client packages, browser/server client utilities, `.env.example` names only, environment validation, focused boundary tests, and MCP-only workflow documentation.
- **Verification:** Read-only project identity/key review when MCP tools are available; browser bundle and source scans contain no privileged key; missing variables fail safely; full repository quality gates pass.
- **Acceptance criteria:** Browser client uses only public credentials with planned RLS; server factory is request-scoped and server-only; no privileged client or application route consumer exists; lockfile is reviewed.
- **Non-goals:** Commerce tables, production data, auth UI replacement, or shared-environment destructive commands.

#### P1-M3 — Server-Side Foundation

- **Status:** Complete; PR #11 merged to `main`. Implementation commit `e962c3755bfea036ebf226ee3a04e5373c79e3f2`; portability fix `d4d583585748c185baec6e3a4da27a08a9e78bda`; merge/post-merge main commit `8e7b205d68421df2b78fe27749ac960d3a0c5249`. Final local result: 11 files / 43 tests passed. All PR checks passed before merge. No Supabase mutation occurred.
- **Goal:** Provide reusable, typed server entry conventions before feature endpoints proliferate.
- **Scope:** Add server-only module enforcement, typed success/error results, Zod boundary conventions, correlation/error handling, and an approved minimal health handler.
- **Dependencies:** P1-M1 and P1-M2.
- **Outputs:** Server utility primitives and one narrow reference path.
- **Verification:** Import-boundary test prevents Client Component use; invalid input returns safe typed errors; health response exposes no secret.
- **Acceptance criteria:** Raw provider/database errors stay internal; logs minimize PII; orchestration and business logic are separated.
- **Non-goals:** Generic framework abstraction, domain services, public API suite, or auth middleware replacement.

#### P1-M4 — Database Type, Migration, and Seed Workflow

- **Status:** Complete; merged via PR #13. Final implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`; merge commit `b3bb615ed978d378164a9509356f788fc4c8aae4`; Quality run #24 successful; fresh implementation suite evidence: 12 files / 48 tests.
- **Goal:** Establish a reviewed MCP-only workflow for versioned migrations, generated types, and deterministic rehearsal seeds without introducing domain schema.
- **Scope:** Use the dedicated non-production cloud target `iphbnzljtyefficqyajq` in `eu-west-1`; apply reviewed migrations through MCP, preserve immutable history, use forward-only cleanup, generate final types twice for exact reproducibility, and retain the canonical/rehearsal seed boundaries.
- **Dependencies:** P1-M2; separately reviewed MCP-only workflow redesign.
- **Outputs:** `supabase/migrations/20260808231823_p1_m4_rehearsal_create.sql`, `supabase/migrations/20260809104416_p1_m4_rehearsal_cleanup.sql`, `supabase/seed.sql`, `supabase/rehearsal/p1-m4-seed.sql`, and `types/database.generated.ts`, plus focused repository contract tests and updated workflow documentation.
- **Verification:** Remote history contains `20260808231823 p1_m4_rehearsal_create` then `20260809104416 p1_m4_rehearsal_cleanup`; seed execution was idempotent; temporary type generation and advisors were reviewed; cleanup left the public schema empty; final type generation twice was exactly identical; local quality gates are run at implementation review.
- **Acceptance criteria:** Applied shared migrations are immutable; corrections use forward migrations; types are reproducible and represent the cleaned state; seeds contain no secrets/PII; target identity is explicit; no domain schema, Auth, domain RLS, Storage, production data, or production project is introduced.
- **Non-goals:** Creating commerce entities, domain RLS, Auth, Storage, production behavior, or resetting the persistent development project.

### Deliverables

- Approved architecture, safe Supabase tooling/client boundaries, server result/validation conventions, and a reproducible migration/type/seed workflow.

### Expected Repository Areas

`docs/architecture.md`, `docs/development-workflow.md`, `lib/server/`, `lib/supabase/`, `lib/validators/`, environment schema/example files, minimal Route Handler where approved, package metadata/lockfile, and initial `supabase/` tooling structure.

### Testing and Verification

Run Phase 0 checks plus environment validation tests, server/client import checks, safe error tests, MCP operational migration/type/seed evidence, focused repository contract tests, and production bundle inspection.

### Security Review

Review public versus secret keys, server-only imports, intentional Data API exposure, environment isolation, logging/PII handling, dependency pinning, and absence of service-role use in browser code.

### Documentation Updates

Create `docs/architecture.md`; update workflow/testing documentation and README environment setup; create `docs/phases/phase-1.md` when activated. Do not create `docs/database.md` before schema design begins.

### Explicit Non-Goals

No complete domain schema, production Supabase project without OD-023, customer auth replacement, catalog migration, checkout, or payment integration.

### Risks

Supabase API/CLI drift, accidental secret exposure, premature generic abstraction, environment confusion, and treating connectivity as application integration.

### Rollback or Recovery Strategy

Keep dependency/tooling, client utilities, and server conventions separable. Revert unused scaffolding if rejected; rotate any accidentally exposed credential immediately; preserve migration history and never repair errors by bypassing RLS.

### Exit Gate

All four milestones pass; current Supabase guidance has been checked; environment/client boundaries and the MCP-only migration workflow are verified; no secret reaches the client; P1-M4 merged through PR #13; and all Phase 1 exit-gate evidence is satisfied. Phase 1 is complete. Phase 2 implementation remains subject to every applicable open-decision blocker, including OD-023. Production Supabase provisioning remains blocked.

## 9. Phase 2 — Database Schema and Security Foundation

### Objective

Status: **In Progress.** P2-M1 is the active identity/authorization-schema slice; its final repository quality, review, and merge gates remain required before it is marked implemented and verified. P2-M2 through P2-M7 remain Not Started. Phase 2 builds the transactional data model in narrow, reviewable migrations with integrity constraints, intentional grants, RLS, storage policies, deterministic seeds, and generated types.

### Entry Criteria

- Phase 1 exit gate passes and `docs/database.md` has an assigned owner.
- OD-003, OD-006, OD-007, OD-010, OD-024, and OD-025 are resolved before their affected schema is finalized; the approved P2-M1 boundary deliberately avoids the unresolved admin-bootstrap and specialized-role actions. OD-001/004/005/009/012/013 may gate individual slices.
- The approved target is the dedicated persistent non-production cloud development project; no production data is used. Each schema slice uses the verified forward-only MCP model, while fresh-empty replay remains a later approved disposable or staging gate.
- The schema plan explicitly avoids one oversized migration.

### Requirement Coverage

`DATA-001`–`DATA-008`, `MIG-001`, `MIG-007`, `MIG-008`, `FR-CATEGORY-004`, foundational `FR-AUTH-*`, `FR-RBAC-*`, `FR-CAT-*`–`FR-PAY-*`, `FR-SEC-003`, `FR-SEC-007`, `TEST-003`–`TEST-005`, `OPS-004`–`OPS-005`.

### Milestones

#### P2-M1 — Identity and Authorization Schema

- **Status:** In Progress; migration/RLS/type evidence is recorded in [Phase 2 — Database and Security Foundation](phases/phase-02-database-security-foundation.md), pending final repository quality, review, PR, and merge gates.
- **Goal:** Persist customer profiles and a trusted Core role vocabulary without introducing unapproved dynamic role administration.
- **Scope:** Profiles keyed to `auth.users`; exact `customer`/`admin` enum; own-row read policy and intentional grants. Admin bootstrap/audit actions remain deferred rather than assumed.
- **Dependencies:** Phase 1; OD-007 and OD-024.
- **Outputs:** Narrow identity migration, generated types, RLS/grants, and bootstrap design evidence.
- **Verification:** Forward migration on the approved cloud target; operational own-row and cross-user denial proof with safe non-production fixtures; repository contract and generated-type checks; advisors; final quality/review gates before completion.
- **Acceptance criteria:** Direct authenticated profile writes are denied; capability map remains code-owned; no Core `roles`, `permissions`, `role_permissions`, `user_roles`, role editor, or automatic bootstrap is required.
- **Non-goals:** Auth UI, Google OAuth, specialized roles, or general role management.

#### P2-M2 — Catalog Schema

- **Goal:** Model persisted categories, products, variants, media metadata, and lifecycle state.
- **Scope:** Slugs, SKUs, publication/archive fields, category relation, approved variant model, image records/order, timestamps, and core constraints/indexes.
- **Dependencies:** Phase 1; OD-003 and OD-025.
- **Outputs:** Catalog migrations, types, schema documentation, and database constraint tests.
- **Verification:** Duplicate slug/SKU and invalid money/state cases fail; published query indexes are justified; fresh migration succeeds.
- **Acceptance criteria:** Integer monetary representation is explicit; category/product history can be preserved; variant design follows approved stock policy.
- **Non-goals:** Public query cutover, CRUD UI, Storage objects, or inventory mutation logic.

#### P2-M3 — Customer and Commerce Schema

- **Goal:** Model addresses, approved cart persistence, orders, immutable items, and status history without implementing checkout.
- **Scope:** Ownership, address snapshots, separate order/payment/fulfillment/shipping state fields, integer totals, unique public identifiers, and idempotency keys.
- **Dependencies:** P2-M1; OD-001, OD-003, OD-005, and OD-006.
- **Outputs:** Small commerce migrations, generated types, ownership policies, and invariant tests.
- **Verification:** Monetary sums/status checks reject invalid data; cross-user reads fail; duplicate idempotency/public IDs fail safely.
- **Acceptance criteria:** Order items support immutable snapshots; guest ownership is omitted until approved; browser-local orders are not imported.
- **Non-goals:** Order service, checkout forms, inventory reservation, or payment calls.

#### P2-M4 — Inventory, Coupon, Shipping, and Review Schema

- **Goal:** Add only approved supporting commerce records with enforceable relationships and lifecycle state.
- **Scope:** Sellable-item inventory/movements, coupon usage, basic shipping zones/methods, and review records if Gate B scope requires them.
- **Dependencies:** P2-M2/P2-M3; OD-009, OD-010, OD-013, OD-015, and OD-025 as applicable.
- **Outputs:** Separate migrations, types, indexes, and ownership/admin policy tests.
- **Verification:** Negative quantity, duplicate redemption, invalid references, and unauthorized reads/writes fail as designed.
- **Acceptance criteria:** Inventory has one authoritative sellable-item link; movement records are append-oriented; optional review work is excluded if unapproved.
- **Non-goals:** Reservation transactions, coupon calculation service, shipping rate engine, or moderation UI.

#### P2-M5 — Payment and Configuration Schema

- **Goal:** Persist Core payment configuration, attempts, provider/manual references, events, and audit correlation before integration code.
- **Scope:** One electronic and one manual method configuration, payment attempts/events, integer amount/currency, unique provider event/reference constraints, and safe store settings.
- **Dependencies:** P2-M3; OD-003, OD-004, OD-008, OD-012, OD-021, and OD-026.
- **Outputs:** Payment/configuration migration, generated types, state/uniqueness tests, and data classification.
- **Verification:** Duplicate event/reference and invalid amount/state cases fail; secret-like fields are absent; customer access is denied unless explicitly needed.
- **Acceptance criteria:** Payment/order/attempt/event correlation is possible; provider secrets cannot be stored in editable settings; future refund reference remains extensible.
- **Non-goals:** Provider SDK, webhook route, manual approval UI, proof upload, refunds, or multiple gateways.

#### P2-M6 — Constraints, Indexes, Grants, RLS, and Storage Policies

- **Goal:** Complete defense-in-depth enforcement for every schema slice before application use.
- **Scope:** Foreign/unique/check/not-null constraints, measured indexes, category `ON DELETE RESTRICT`, intentional Data API grants, owner/admin RLS, update `USING`/`WITH CHECK`, and public/private storage policy design.
- **Dependencies:** P2-M1 through P2-M5 as included.
- **Outputs:** Focused policy/constraint migrations and complete positive/negative database test matrix.
- **Verification:** Anonymous, cross-user, insufficient-capability, reassignment, and direct database deletion tests produce expected denial; authorized cases pass.
- **Acceptance criteria:** Every exposed sensitive table has RLS; views/functions follow approved invoker/privilege rules; policies do not rely only on `authenticated` membership.
- **Non-goals:** Bypassing policy failures with service-role or `SECURITY DEFINER`; application UI.

#### P2-M7 — Seed and Static-Data Migration Plan

- **Goal:** Convert approved prototype data into deterministic non-sensitive development/test seeds and a controlled catalog import plan.
- **Scope:** Reconcile categories/products/coupons/shipping/reviews; flag claims/contact/currency data for approval; document localStorage user/order discard assumption.
- **Dependencies:** Relevant schema milestones; OD-019 and content owners.
- **Outputs:** Deterministic seed/import assets, reconciliation report, and data provenance notes.
- **Verification:** Fresh database seed is repeatable; record counts/references reconcile; no credential, production PII, or unapproved payment data exists.
- **Acceptance criteria:** Prototype-only content is excluded or labeled; localStorage users/orders are not treated as production migration data.
- **Non-goals:** Production import, browser-data upload, or silent approval of claims/rates.

### Deliverables

- Reviewable migrations by domain slice, generated types, database documentation, deterministic seeds, constraints/indexes, intentional grants, RLS/storage policies, and allowed/denied tests.

### Expected Repository Areas

`supabase/migrations/`, `supabase/seed.sql` or approved seed structure, generated database types, database tests, `docs/database.md`, `docs/security-model.md`, and phase documentation.

### Testing and Verification

For each approved slice, run a repository contract before remote mutation; then verify target/history and apply a reviewed forward migration through MCP to the persistent non-production cloud target. Run generated-type reproducibility, constraint/grant/RLS positive and negative evidence, advisors, Phase 0 checks, and `git diff --check`. Fresh-empty replay and upgrade-path evidence remain a later approved disposable or staging gate.

### Security Review

Review ownership on every sensitive row, intentional grants separately from RLS, admin capability resolution, role claim freshness, function/view privileges, service-role isolation, private storage, audit immutability, and PII retention classification.

### Documentation Updates

Create/update `docs/database.md` and `docs/security-model.md`; update architecture, workflow, testing strategy, and `docs/phases/phase-2.md`; record unresolved schema decisions rather than embedding assumptions.

### Explicit Non-Goals

No auth UI replacement, public catalog cutover, checkout/order service, provider integration, dynamic role tables/editor, proof upload, or production migration.

### Risks

Oversized or cyclic migrations, late currency/inventory decisions, policy/server divergence, accidental Data API exposure, mutable historical records, and importing unsupported prototype claims.

### Rollback or Recovery Strategy

Each migration has a reviewed forward-fix/downstream compatibility plan. Test additive expansion before cutover; back up shared data before destructive changes; never edit an applied shared migration. Stop and regenerate types after any schema correction.

### Exit Gate

Included schema slices migrate from empty and upgrade cleanly; types and seeds reproduce; constraint/RLS/storage tests pass; category deletion is restricted; no unresolved blocker remains for Phase 3 identity work or the Phase 4 slice being started.

## 10. Phase 3 — Authentication and Authorization

### Objective

Status: **Not Started**. Replace mock customer/admin identity with Supabase Auth, trusted profiles, server-validated sessions, explicit ownership, centralized Core capabilities, and an auditable administrator bootstrap process.

### Entry Criteria

- Phase 2 identity schema and its RLS tests pass.
- OD-007 and OD-024 are Approved; OD-022 is sufficient for the environment being tested.
- Approved non-production OAuth callback origins exist; production configuration remains Gate C work.
- Mock paths remain clearly labeled until cutover.

### Requirement Coverage

`FR-AUTH-001`–`FR-AUTH-009`, `FR-ACCT-001`–`FR-ACCT-006`, `FR-RBAC-001`–`FR-RBAC-005`, `FR-ADMIN-004`, `FR-SEC-001`–`FR-SEC-005`, `TEST-005`–`TEST-007`, `MIG-002`, `MIG-004`.

### Milestones

#### P3-M1 — Email/Password Authentication

- **Goal:** Implement verified email/password registration, login, logout, reset, and session refresh with safe Arabic UX.
- **Scope:** Server/browser auth clients, forms, verification/reset routes, cookie/session handling, safe errors, and approved redirects.
- **Dependencies:** Phase 2 identity slice; P1 server conventions; email behavior for target environment.
- **Outputs:** Functional non-production email/password lifecycle and tests.
- **Verification:** Valid/invalid registration/login, verification, expired reset, refresh, logout, and direct protected access tests pass.
- **Acceptance criteria:** Password is never handled as application data; no localStorage user object authorizes access; errors avoid account leakage.
- **Non-goals:** Google OAuth, admin provisioning, profile editing, or catalog CRUD.

#### P3-M2 — Profile Provisioning and Admin Bootstrap

- **Goal:** Provision exactly one owned profile per identity and establish the approved first-admin lifecycle safely.
- **Scope:** Idempotent profile creation/reconciliation, default `customer`, privileged admin assignment/removal path, final-admin protection, and audit records.
- **Dependencies:** P3-M1; OD-024; P2-M1.
- **Outputs:** Profile/bootstrap service and operational procedure with tests.
- **Verification:** Retry creates one profile; browser role input is ignored/denied; unauthorized promotion and final-admin removal fail; audited authorized changes succeed.
- **Acceptance criteria:** No general role UI exists; trusted role source is protected; first admin process is repeatable and controlled.
- **Non-goals:** Specialized roles, dynamic permission tables, or `roles.manage` UI.

#### P3-M3 — Google OAuth

- **Goal:** Add Google identity with safe callback, profile reconciliation, and return destinations.
- **Scope:** Supabase provider settings, Google Cloud prerequisites, callback Route Handler, environment-specific redirects, duplicate identity/profile behavior, and accessible errors.
- **Dependencies:** P3-M2; approved non-production provider configuration.
- **Outputs:** Verified Google OAuth flow in the target non-production environment.
- **Verification:** Success, denial, invalid/expired callback, duplicate profile, and open-redirect tests pass.
- **Acceptance criteria:** OAuth secrets remain server-side; callback accepts only approved origins/destinations; one profile represents the identity.
- **Non-goals:** Production OAuth approval or additional social providers.

#### P3-M4 — Server Route and Mutation Protection

- **Goal:** Make customer/admin access enforceable without relying on layouts or browser flags.
- **Scope:** Protect profile/admin pages, Server Actions, Route Handlers, repositories, and storage operations; remove hard-coded password and `admin_authed` from production paths.
- **Dependencies:** P3-M1/P3-M2; P1 server foundation.
- **Outputs:** Server guards and safe unauthorized/forbidden/not-found behavior.
- **Verification:** Direct page/action/handler calls as anonymous, customer, and admin return expected outcomes; client flag manipulation grants nothing.
- **Acceptance criteria:** Every protected boundary authenticates independently; hard-coded admin credential is absent from the production bundle/repository path.
- **Non-goals:** Full admin CRUD or catalog mutation implementation.

#### P3-M5 — Permission Service, Ownership, and RLS Verification

- **Goal:** Centralize Core admin capabilities and prove they do not replace ownership checks.
- **Scope:** Capability map/helpers; customer-owned profile/address/order access; admin capability checks; matching RLS/storage policies; denial matrix.
- **Dependencies:** P3-M4; OD-007; Phase 2 policies.
- **Outputs:** Permission service, policy alignment tests, and capability documentation.
- **Verification:** Customer can access only owned records; admin access requires named capability; ownership alone grants no admin action; insufficient capability fails direct calls.
- **Acceptance criteria:** Pages, actions, handlers, services, repositories, and storage paths use the same declared capability vocabulary; no scattered role-name checks authorize mutations.
- **Non-goals:** Fine-grained future roles, role editor, or broad admin feature implementation.

#### P3-M6 — Auth Migration and Customer UI Integration

- **Goal:** Cut login/signup/profile from mock Store Context to real identity without retaining trusted browser-local state.
- **Scope:** Incremental UI wiring, customer profile/address operations, safe retirement of `sham_user`, order display only when server order work exists, and local data privacy cleanup.
- **Dependencies:** P3-M1 through P3-M5; OD-016 for production retention behavior.
- **Outputs:** Real auth/customer UI and a documented mock-auth cutover.
- **Verification:** Refresh/device session behavior, address ownership, logout cleanup, accessibility, and regression tests pass; old localStorage cannot impersonate a user.
- **Acceptance criteria:** Mock login/register and browser auth truth are absent from production paths; cart preferences remain non-sensitive and non-authoritative.
- **Non-goals:** Importing mock users/orders, checkout rewrite, catalog CRUD, or loyalty migration.

### Deliverables

- Email/password and Google auth, profiles, approved admin bootstrap, server route/mutation protection, capability/ownership enforcement, policy tests, and mock-auth retirement.

### Expected Repository Areas

Auth routes/callbacks and forms, protected layouts/pages, `lib/supabase/`, `lib/server/`, `lib/services/`, `lib/repositories/`, `lib/permissions/`, validators, auth/authorization tests, migrations only if narrowly required, and security documentation.

### Testing and Verification

Run Phase 0 checks plus full auth lifecycle, callback/redirect, session refresh/logout, profile retry, admin bootstrap, direct-route/action, cross-user ownership, capability, RLS, storage, accessibility, and E2E protection tests.

### Security Review

Review cookies, redirect allowlists, account-enumeration behavior, user-editable metadata, claim freshness, session revocation expectations, admin lockout prevention, rate limits, service-role usage, audit logs, and PII in browser/logs.

### Documentation Updates

Update architecture, database, security model, testing strategy, environment docs, README, and `docs/phases/phase-3.md`. Record provider configuration without secrets.

### Explicit Non-Goals

No product/category CRUD, order creation, payment, specialized roles, general role editor, production OAuth approval, or migration of demo identities/orders.

### Risks

Redirect/cookie misconfiguration, duplicate profile races, stale role claims, accidental browser role trust, admin bootstrap lockout, and mixing auth cutover with unrelated domain rewrites.

### Rollback or Recovery Strategy

Use a controlled auth cutover with mock UI clearly disabled rather than dual authority. Preserve profile data and migration history; revert UI routing independently if necessary; revoke affected sessions and rotate secrets after any auth exposure.

### Exit Gate

Email/password and Google flows pass in the approved environment; profiles/bootstrap are idempotent and audited; hard-coded admin/sessionStorage authorization is removed; customer/admin direct-access denial, capability, ownership, and RLS tests pass.

## 11. Phase 4 — Catalog, Categories, Media, and Inventory

### Objective

Status: **Not Started**. Replace static catalog authority with persisted, paginated public reads and capability-protected category/product/media/inventory operations while preserving Arabic RTL presentation.

### Entry Criteria

- Phase 2 catalog/inventory schema and policies pass; Phase 3 admin authorization passes before write operations.
- OD-003, OD-007, and OD-025 are Approved; OD-013 and OD-015 gate coupon/review scope.
- Approved seed/import content exists; unapproved claims remain excluded.
- Product media access model is documented.

### Requirement Coverage

`FR-CAT-001`–`FR-CAT-005`, `FR-CATEGORY-001`–`FR-CATEGORY-005`, `FR-PROD-001`–`FR-PROD-006`, `FR-SEARCH-001`–`FR-SEARCH-005`, `FR-INV-001`–`FR-INV-006`, `FR-COUPON-001`–`FR-COUPON-006`, approved `FR-REV-*`, `DATA-007`, `MIG-001`, `MIG-007`.

### Milestones

#### P4-M1 — Read-Only Persisted Catalog

- **Goal:** Serve published products/categories from PostgreSQL without static production authority.
- **Scope:** Server-side repository/service reads, pagination, filters, deterministic sorting, Arabic search, slugs, metadata, and loading/error/empty/not-found states.
- **Dependencies:** P2-M2/P2-M6/P2-M7; Phase 3 session boundary where personalized data appears.
- **Outputs:** Persisted public catalog/search/category/product read paths and cutover evidence.
- **Verification:** Draft/archive exclusion, pagination boundaries, Arabic queries, invalid slug, unavailable database, metadata, and responsive RTL tests pass.
- **Acceptance criteria:** Production reads no longer depend on `lib/data.ts`; queries are bounded/indexed; no unsupported claim enters public content.
- **Non-goals:** Admin mutations, uploads, inventory reservations, checkout, or payments.

#### P4-M2 — Category Administration

- **Goal:** Provide persisted, authorized category create/update/order/archive and safe deletion behavior.
- **Scope:** Validated Server Actions/services, unique slugs, active/order fields, audit records, reassignment/archive UX, and referenced-category restriction.
- **Dependencies:** P4-M1; Phase 3 admin capabilities; P2 constraints.
- **Outputs:** Category management workflow with persisted outcomes and safe errors.
- **Verification:** Authorized CRUD/archive succeeds; duplicate/invalid input fails; direct unauthorized calls fail; referenced deletion fails in UI, service, and database.
- **Acceptance criteria:** `ON DELETE RESTRICT` is evidenced; success appears only after commit; archive/reassignment preserves history.
- **Non-goals:** Product mutation, bulk taxonomy redesign, or hard-deleting referenced records.

#### P4-M3 — Product Administration

- **Goal:** Provide validated, capability-protected product and approved variant lifecycle operations.
- **Scope:** Create/update/publish/unpublish/archive, SKU/slug/money validation, category relation, variant ordering/state, pagination/filtering, and audit records.
- **Dependencies:** P4-M2; OD-025; approved capability map.
- **Outputs:** Persisted product/variant management and server-safe result states.
- **Verification:** Duplicate SKU/slug, invalid money, unauthorized mutation, archived reference, and publish visibility tests pass.
- **Acceptance criteria:** Browser values are validated server-side; product history is preserved; stock authority follows the approved sellable-item model.
- **Non-goals:** Product media objects, inventory movements, payment, or enterprise bulk import.

#### P4-M4 — Product Media

- **Goal:** Manage public product/category media through Supabase Storage with safe record/object consistency.
- **Scope:** MIME/signature/extension/size validation, authorized upload, primary/order metadata, public delivery, safe replacement/deletion, and fallback images.
- **Dependencies:** P4-M2/P4-M3; P2 storage policies; approved media limits.
- **Outputs:** Media upload/replace/delete workflows and storage policy tests.
- **Verification:** Valid upload/render succeeds; oversized/disallowed/unauthorized cases fail; replacement removes no referenced object; orphan reconciliation is tested.
- **Acceptance criteria:** Service-role credentials never reach client; public catalog media is separated from future private evidence; optimized delivery works.
- **Non-goals:** Customer avatars, payment proof, general file manager, or image redesign.

#### P4-M5 — Basic Inventory

- **Goal:** Establish authoritative stock, movement history, low-stock state, and safe administrative adjustments.
- **Scope:** Product/variant stock per OD-025, movement service, adjustment reasons, low-stock threshold, availability reads, and concurrency foundation.
- **Dependencies:** P4-M3; OD-010 and OD-025.
- **Outputs:** Inventory read/adjustment workflows, movement audit, and concurrency tests that prepare Phase 5.
- **Verification:** Negative/unapproved adjustment, duplicate request, unauthorized access, availability, and concurrent last-unit scenarios behave as designed.
- **Acceptance criteria:** Current quantity reconciles to movements; no UI-only stock mutation; reservation/order effects wait for Phase 5 policy implementation.
- **Non-goals:** Multiple warehouses, procurement, forecasting, or unapproved backorders.

#### P4-M6 — Coupons and Reviews

- **Goal:** Persist Core coupon rules and only the review behavior approved for Gate B.
- **Scope:** Coupon lifecycle/scope/limits and server validation foundation; review persistence/moderation only if OD-015 and launch scope require it.
- **Dependencies:** P4-M1/P4-M3; OD-013 and OD-015.
- **Outputs:** Coupon administration/validation with usage model; optional review slice explicitly included or deferred.
- **Verification:** Date/minimum/scope/limit/concurrency/authorization tests pass; review ownership/moderation tests run only if implemented.
- **Acceptance criteria:** Client discount is never authoritative; unapproved stacking/reversal is blocked; deferred review controls are not shown as functional.
- **Non-goals:** Final checkout redemption transaction, loyalty, advanced abuse scoring, or mandatory review moderation if excluded from Core.

### Deliverables

- Persisted catalog/search, category/product/variant administration, safe media, basic inventory movements/availability, Core coupons, and explicitly approved review scope.

### Expected Repository Areas

Catalog/admin routes and components, repositories/services/actions/validators/permissions, Supabase Storage utilities, targeted migrations/types, database/component/integration/E2E tests, and catalog/database/security documents.

### Testing and Verification

Run Phase 0 checks plus database query/constraint/RLS tests, public/admin integration tests, upload abuse tests, category restriction tests, Arabic search/pagination tests, inventory adjustment/concurrency tests, and representative RTL/responsive E2E flows.

### Security Review

Review draft/archive data exposure, mass assignment, capabilities, media validation/storage policy, customer-visible content approval, query bounds, inventory race behavior, and audit event integrity.

### Documentation Updates

Update architecture, database, security model, testing strategy, admin/API docs for real actions, media/import procedures, and `docs/phases/phase-4.md`.

### Explicit Non-Goals

No checkout/order transaction, payment provider, refund, multiple warehouses, advanced search service, loyalty, or unapproved review workflow.

### Risks

Static-to-relational content mismatch, variant/inventory ambiguity, media orphaning, preserving client-side query assumptions, oversized product CRUD changes, and enabling placeholder controls prematurely.

### Rollback or Recovery Strategy

Cut over reads by route/feature with one authority at a time. Preserve static data as a reviewed recovery fixture until persisted reads pass, but never allow simultaneous conflicting writes. Archive records rather than destructive rollback; reconcile storage objects before reverting UI.

### Exit Gate

Public catalog/search uses persisted bounded reads; authorized category/product operations and category deletion restriction pass; media policies pass; inventory is authoritative and movement-backed; included coupon/review scope is explicit; no payment behavior is introduced.

## 12. Phase 5 — Cart, Checkout, and Order Foundation

### Objective

Status: **Not Started**. Replace browser-authoritative commerce with validated cart proposals, server-calculated checkout, atomic orders, immutable line snapshots, customer ownership, and transaction-safe inventory handling.

### Entry Criteria

- Phase 3 ownership/authorization and Phase 4 catalog/inventory exit gates pass.
- OD-001, OD-003, OD-005, OD-006, OD-009, OD-010, OD-013, OD-025, and relevant OD-026 behavior are Approved before affected implementation.
- Payment methods remain unavailable except for an internal non-paid placeholder state.
- Order and inventory transaction design is reviewed in `docs/database.md`.

### Requirement Coverage

`FR-CART-001`–`FR-CART-006`, `FR-CHECK-001`–`FR-CHECK-007`, `FR-ORDER-001`–`FR-ORDER-007`, `FR-INV-003`–`FR-INV-006`, `FR-SHIP-001`–`FR-SHIP-004`, `FR-COUPON-004`–`FR-COUPON-006`, `MIG-003`, `MIG-005`, `NFR-RELIAB-001`.

### Milestones

#### P5-M1 — Cart Domain

- **Goal:** Make browser carts versioned, non-sensitive proposals and implement approved authenticated-cart/merge behavior.
- **Scope:** Store only identifiers/quantity and non-authoritative display hints; validate positive quantities/variants; define merge, stale, and corruption behavior.
- **Dependencies:** Phase 4 catalog; OD-006 for authenticated/guest boundaries.
- **Outputs:** Cart domain/validators, incremental Store Context decomposition, and migration/cleanup behavior.
- **Verification:** Refresh, corruption, stale product/variant, duplicate line, login merge, and local tampering tests pass.
- **Acceptance criteria:** Cart contains no PII, role, trusted price, or payment state; server reload remains mandatory before order.
- **Non-goals:** Final totals, order creation, payment, or importing legacy user/order data.

#### P5-M2 — Checkout Validation and Pricing

- **Goal:** Produce one authoritative server checkout calculation from validated customer proposals.
- **Scope:** Contact/address validation, catalog/variant reload, integer price, coupon, shipping, tax decision, inventory availability, legal consent, typed change/error response, and duplicate-submit key.
- **Dependencies:** P5-M1; approved country/currency/tax/shipping/coupon decisions.
- **Outputs:** Shared checkout validator/service and updated UI confirmation states.
- **Verification:** Tampered price/discount/shipping/tax/stock/currency, stale items, invalid address/consent, and duplicate request tests pass.
- **Acceptance criteria:** Stored/displayed components reconcile exactly; client totals are ignored; changed values require explicit safe handling.
- **Non-goals:** Committing orders, reserving stock, provider calls, or final paid status.

#### P5-M3 — Atomic Order and Inventory Transaction

- **Goal:** Commit one durable order, immutable items, status history, and inventory effect atomically/idempotently.
- **Scope:** Server-generated IDs, snapshots, separate states, reservation/deduction/release per OD-010/026, coupon usage, and failure compensation.
- **Dependencies:** P5-M2; OD-010 and OD-026; Phase 2 schema.
- **Outputs:** Order transaction service/repository and comprehensive integrity tests.
- **Verification:** Concurrent last-unit, duplicate submission, transaction failure, coupon limit race, retry/replay, and inventory release tests preserve invariants.
- **Acceptance criteria:** At most one intended order per idempotency key; no partial unexplained records; snapshots and integer totals are immutable/reconcilable.
- **Non-goals:** Electronic payment initiation, webhook effects, refunds, or fulfillment operations beyond foundation states.

#### P5-M4 — Customer and Guest Order Access

- **Goal:** Replace browser-local profile/tracking data with authorized persisted order views.
- **Scope:** Customer list/details/history/tracking; secure guest token access only if approved; pagination; safe not-found/denial; durable result pages.
- **Dependencies:** P5-M3; Phase 3 sessions; OD-006.
- **Outputs:** Server-backed profile and tracking routes with ownership enforcement.
- **Verification:** Owner succeeds; anonymous/cross-user/token-guessing fail without leakage; refresh/deep link retains durable state; query prefill behaves correctly.
- **Acceptance criteria:** `sham_orders` is not production authority; contact string comparison alone is not authorization; public IDs are enumeration-safe/rate-limited.
- **Non-goals:** Customer support tooling, returns, or payment status beyond persisted foundation.

#### P5-M5 — Admin Order Read and State Foundations

- **Goal:** Give authorized admins persisted order visibility and only approved foundational transitions.
- **Scope:** Paginated/filterable order list/detail, declared `orders.read`/`orders.update_status`, safe state transition service, notes separation, and audit history.
- **Dependencies:** P5-M3; Phase 3 capability service.
- **Outputs:** Admin order read/state foundation backed by server records.
- **Verification:** Capability denial, invalid transition, pagination/filtering, customer-visible event, internal note, and audit tests pass.
- **Acceptance criteria:** Browser-local orders/static analytics are not authority; every transition is server-validated and audited; electronic payment remains unavailable.
- **Non-goals:** Full fulfillment, refunds, payment review, or enterprise operations.

### Deliverables

- Versioned non-sensitive cart, authoritative checkout calculation, atomic/idempotent orders and inventory effects, persisted customer/guest access as approved, and foundational admin order views.

### Expected Repository Areas

Cart/checkout/profile/tracking/admin order routes and components, server actions, validators, services, repositories, permissions, targeted migrations/types, transaction and E2E tests, and commerce documentation.

### Testing and Verification

Run Phase 0 checks plus unit money/coupon/shipping/state tests, database transaction/concurrency tests, API/action validation/idempotency tests, RLS ownership tests, browse-to-order E2E, durable refresh, and direct admin denial tests.

### Security Review

Review price/quantity/coupon/currency tampering, PII minimization, guest tokens/enumeration/rate limits, CSRF/request pattern, idempotency, transaction isolation, inventory release, safe errors/logs, and legal consent evidence.

### Documentation Updates

Update architecture, database, security model, API contracts, testing strategy, legal-flow notes, migration/cutover plan, and `docs/phases/phase-5.md`.

### Explicit Non-Goals

No active electronic provider, webhook, paid-from-redirect behavior, refund workflow, advanced fulfillment, proof upload, or multiple manual methods.

### Risks

Duplicated old/new calculation paths, order/inventory race conditions, guest-order enumeration, mixed local/server authorities, stale carts, and prematurely exposing payment choices.

### Rollback or Recovery Strategy

Use feature-gated route cutover and one authoritative order path. Before real orders, rollback may disable new checkout and preserve test data for diagnosis. After durable orders exist, prefer forward fixes/compensation; never discard commercial history or restore browser-created authority.

### Exit Gate

Server revalidation and integer totals pass tampering tests; atomic/idempotent orders and immutable snapshots pass failure/concurrency tests; inventory cannot oversell; customer/guest/admin access is authorized; no electronic method is presented as operational.

## 13. Phase 6 — Payment Workflows

### Objective

Status: **Not Started**. Implement one approved electronic provider and one approved manual method using authoritative orders, durable attempts/events, verified idempotent transitions, exact integer amounts, and auditable reconciliation.

### Entry Criteria

- Phase 5 exit gate passes and payment/order state foundations are stable.
- OD-003, OD-004, OD-008, OD-012, OD-021, and OD-026 are Approved; OD-011 gates refund/cancellation scope.
- Stripe may be selected only after merchant-country, account, currency, settlement, legal, and business eligibility is evidenced.
- `docs/payments.md` has an owner and provider test credentials are isolated from production.

### Requirement Coverage

`FR-PAY-001`–`FR-PAY-012` according to Core/Future priority, `FR-CHECK-005`–`FR-CHECK-007`, `FR-SEC-004`, `FR-SEC-011`, `API-005`–`API-007`, `TEST-009`, `MIG-006`, and payment portions of `NFR-AVAIL-001`/`NFR-RELIAB-001`.

### Milestones

#### P6-M1 — Payment Architecture and Decision Closure

- **Goal:** Approve provider/integration mode, state machine, money/correlation rules, and operational boundaries before SDK code.
- **Scope:** Resolve OD-008/021; document Checkout versus embedded tradeoffs if Stripe qualifies; define attempts/events/manual states, exact amounts, idempotency, failure, reconciliation, and deferred refund behavior.
- **Dependencies:** Phase 5; all Core payment blocker decisions.
- **Outputs:** Approved `docs/payments.md`, threat/state diagrams, and provider acceptance checklist.
- **Verification:** Walk success, failure, cancellation, timeout, duplicate/out-of-order event, redirect, manual expiry, and reconciliation scenarios.
- **Acceptance criteria:** One provider and one manual method are named/approved; browser redirect never means paid; unresolved advanced methods remain excluded.
- **Non-goals:** SDK installation, live credentials, provider calls, multiple gateways, or final refund implementation.

#### P6-M2 — Core Payment-Method Configuration

- **Goal:** Persist and safely expose only the approved Core electronic and manual choices.
- **Scope:** Server-controlled enable/order/instructions/eligibility, safe admin controls, environment readiness checks, and unavailable UI behavior.
- **Dependencies:** P6-M1; P2-M5.
- **Outputs:** Payment-method service/admin configuration and customer eligibility read.
- **Verification:** Disabled/ineligible methods are absent; direct unauthorized configuration fails; secret-like values cannot be stored; audit event is recorded.
- **Acceptance criteria:** No method is enabled before its later milestone gate; only one electronic and one manual method are Core-required.
- **Non-goals:** Regional fee engine, complex currency rules, multiple manual methods, or secret management UI.

#### P6-M3 — Electronic Provider Server Integration

- **Goal:** Create the approved provider request from a committed authoritative order/payment attempt.
- **Scope:** Server-only SDK/client, test mode, exact amount/currency, idempotency, persisted provider reference, safe handoff, retry and unavailable-provider behavior.
- **Dependencies:** P6-M1/P6-M2; Phase 5 orders; provider test environment.
- **Outputs:** Provider initiation service/action and test-mode customer flow.
- **Verification:** Correct amount/reference, tampered input, duplicate request, provider timeout/error, missing secret, and client-bundle inspection tests pass.
- **Acceptance criteria:** Provider request uses persisted integer totals; secrets stay server-only; failure creates no false paid/success state.
- **Non-goals:** Webhook completion, live charges, additional gateways, or embedded experience beyond approved OD-021.

#### P6-M4 — Electronic Provider Webhooks

- **Goal:** Make verified provider events the authoritative electronic payment transition source.
- **Scope:** Route Handler raw-body/signature validation, event persistence, idempotent/out-of-order handling, state transition service, correlation IDs, and safe responses/logs.
- **Dependencies:** P6-M3; provider webhook test tooling.
- **Outputs:** Verified webhook route, event processor, and durable transition/audit trail.
- **Verification:** Valid, invalid-signature, duplicate, replayed, unknown, out-of-order, delayed, and handler-retry fixtures pass without duplicate financial effects.
- **Acceptance criteria:** Event ID is persisted/unique; paid status cannot be set by browser return; order/payment/fulfillment states remain separate.
- **Non-goals:** Production endpoint activation, refund webhook scope not approved, or broad event ingestion.

#### P6-M5 — Single Manual Payment Workflow

- **Goal:** Implement the one approved manual method with persisted review, deadline, expiry, and inventory/order behavior.
- **Scope:** Customer instructions/status, pending/review/approved/rejected/expired/cancelled transitions, `payments.review`, reviewer reason, notifications, evidence only if Core policy requires it, and audit.
- **Dependencies:** P6-M1/P6-M2; OD-012 and OD-026; Phase 5 inventory policy.
- **Outputs:** Manual customer/admin workflow and expiry/release job or process as approved.
- **Verification:** Approval/rejection authority, final state, duplicate review, expiry, cancellation, inventory release, notification deduplication, and direct denial tests pass.
- **Acceptance criteria:** Fulfillment eligibility follows persisted state; no invented deadline/instructions; proof upload remains excluded unless explicitly approved.
- **Non-goals:** Multiple manual methods, public proof files, unapproved finance roles, or cash/bank/invoice all at once.

#### P6-M6 — Failure, Reconciliation, and Approved Refund Foundations

- **Goal:** Prove every Core payment can be traced and recovered without duplicate effects.
- **Scope:** Reconciliation query/report foundation linking order, attempt, reference, event, audit, and refund if later approved; safe failure/cancellation; orphan/inconsistency handling; inventory/order compensation.
- **Dependencies:** P6-M4/P6-M5; OD-011 for any refund behavior.
- **Outputs:** Core reconciliation evidence, recovery procedure, and conditional refund extension points/tests.
- **Verification:** Simulated timeout/orphan/mismatch/retry and manual/provider discrepancy cases are detected and resolved; exact amounts reconcile.
- **Acceptance criteria:** Core flows are supportable and auditable; refunds/proof/multiple methods stay Production Readiness or Future unless approved.
- **Non-goals:** Advanced reconciliation dashboard, partial refund mandate, chargebacks, multiple providers, or accounting ledger.

### Deliverables

- Approved payment architecture, safe Core configuration, one test-mode electronic flow, verified/idempotent events, one manual flow with expiry behavior, and traceable recovery/reconciliation evidence.

### Expected Repository Areas

Payment services/repositories/validators/actions, webhook Route Handler, admin/customer payment UI, targeted schema/types, provider fixtures, payment/integration/E2E tests, `docs/payments.md`, `docs/api.md`, and security/operations documents.

### Testing and Verification

Run Phase 0 checks plus unit money/state tests, provider fixture integration, signature/replay/out-of-order tests, initiation idempotency, manual authority/expiry/release tests, reconciliation tests, failure injection, E2E success/pending/failure, and secret/bundle scans.

### Security Review

Review server-only secrets, authoritative amount/currency, webhook raw body/signatures, event/reference uniqueness, replay/idempotency, SSRF/redirect surfaces, rate limits, PII/payment logging, admin permission, evidence privacy, and UI availability claims.

### Documentation Updates

Create/update `docs/payments.md` and `docs/api.md`; update architecture, database, security, testing, environment/operations, legal disclosures, and `docs/phases/phase-6.md`.

### Explicit Non-Goals

No live money before Gate C, multiple gateways/manual methods, advanced regional fees, complex currency rules, proof upload, mandatory partial refunds, chargebacks, subscriptions, or accounting system.

### Risks

Provider ineligibility, amount/currency mismatch, duplicate/out-of-order events, false success from redirect, inventory release drift, manual review fraud, secret leakage, and premature UI activation.

### Rollback or Recovery Strategy

Use server-controlled method flags and test-mode rollout. Disable initiation without deleting attempts/events; continue webhook processing for existing attempts during rollback. Preserve all financial/audit records and use compensating/forward fixes after any real transaction.

### Exit Gate

One approved electronic test-mode flow and one approved manual flow pass all Core scenarios; webhooks are verified/idempotent; exact integer amounts reconcile; failures are safe; no UI method is operational beyond its passed acceptance scope.

## 14. Phase 7 — Administration and Store Operations

### Objective

Status: **Not Started**. Complete capability-protected, persisted Core administration and basic store operations while keeping advanced roles, refunds, reconciliation dashboards, and moderation conditional on Production Readiness scope.

### Entry Criteria

- Phase 3 authorization, Phase 4 catalog/inventory, Phase 5 orders, and relevant Phase 6 payment gates pass.
- Required capabilities and admin bootstrap remain Approved.
- Each operation has a server service, validation, audit expectation, and safe nonfunctional-control policy.
- Advanced operational scope is explicitly included or deferred.

### Requirement Coverage

`FR-ADMIN-001`–`FR-ADMIN-008` according to priority/scope, `FR-ORDER-006`–`FR-ORDER-007`, `FR-SHIP-*`, approved `FR-REV-*`, `FR-NOTIFY-*`, payment review requirements, `FR-CORE-002`–`FR-CORE-004`, and `FR-SEC-012`.

### Milestones

#### P7-M1 — Admin Navigation and Capability Matrix

- **Goal:** Make every admin route/control declare the same named capability enforced by server code.
- **Scope:** Route/action registry, navigation visibility, server checks, direct denial, placeholder removal/labels, and `customer`/`admin` Core mapping.
- **Dependencies:** Phase 3 capability service; OD-007.
- **Outputs:** Capability matrix, protected navigation, and denial test coverage.
- **Verification:** Anonymous/customer/admin direct route/action matrix passes; hiding a control alone does not satisfy any case.
- **Acceptance criteria:** No dynamic role editor or `roles.manage` Core UI; every operation maps to a justified capability.
- **Non-goals:** Specialized roles, MFA expansion, or new domain operations.

#### P7-M2 — Catalog, Inventory, and Coupon Operations Completion

- **Goal:** Close persistence, pagination, filtering, confirmation, and error-state gaps in approved catalog operations.
- **Scope:** Review P4 workflows, add justified bulk operations, inventory adjustments, coupon lifecycle, audit views, and accessible persisted feedback.
- **Dependencies:** P7-M1; Phase 4.
- **Outputs:** Operationally complete Core catalog/inventory/coupon administration.
- **Verification:** Direct authorization, pagination, validation, destructive confirmation, audit, failure, and concurrency tests pass.
- **Acceptance criteria:** No false success; large lists are server-bounded; destructive actions preserve references/history.
- **Non-goals:** Enterprise bulk import, warehouse management, or marketing automation.

#### P7-M3 — Order, Fulfillment, and Shipping Operations

- **Goal:** Support approved order processing, shipment tracking, cancellation, and history safely.
- **Scope:** Valid transitions, carrier/tracking fields, customer/internal notes, cancellation and inventory effects, basic shipping configuration, notifications, and audit.
- **Dependencies:** P7-M1; Phase 5; OD-009/010/011/026.
- **Outputs:** Persisted order/fulfillment/shipping admin workflows.
- **Verification:** Invalid/duplicate/unauthorized transitions, cancellation inventory effects, notification deduplication, and customer visibility tests pass.
- **Acceptance criteria:** Order/payment/fulfillment/shipping states stay separate; returns remain foundation-only unless approved.
- **Non-goals:** Carrier APIs, automatic labels, advanced returns portal, or unapproved refund execution.

#### P7-M4 — Payment Operations

- **Goal:** Provide authorized operational review and reconciliation for implemented payment scope.
- **Scope:** Manual review queue, provider attempt/event visibility, discrepancy handling, audit, and refund controls only if Gate C scope/OD-011 approves them.
- **Dependencies:** P7-M1; Phase 6.
- **Outputs:** Core payment operations UI and support-safe reconciliation views/procedures.
- **Verification:** Permission separation, duplicate manual action, exact amount/reference correlation, safe PII display, audit, and failure tests pass.
- **Acceptance criteria:** Secrets/full card data never appear; advanced dashboard and partial refunds are excluded unless separately accepted.
- **Non-goals:** Accounting ledger, chargebacks, multiple gateways, or general finance role specialization.

#### P7-M5 — Customers, Reviews, Shipping, and Settings

- **Goal:** Replace remaining approved admin placeholders with persisted, least-privilege operations or remove them from operational presentation.
- **Scope:** Customer task-limited read, review moderation if included, shipping settings, store settings, and explicit exclusion of sample messages/nonfunctional controls.
- **Dependencies:** P7-M1; P4/P5; OD-009/015/016.
- **Outputs:** Approved persisted workflows and a documented deferred-control list.
- **Verification:** Field minimization, capability denial, persisted success/failure, audit, moderation (if included), and configuration propagation tests pass.
- **Acceptance criteria:** Sample/static data is not presented as live; customer PII is need-to-know; deferred controls are absent or clearly disabled.
- **Non-goals:** CRM, support platform, advanced notification console, or mandatory review scope when deferred.

#### P7-M6 — Core Metrics and Audit Access

- **Goal:** Replace browser-derived dashboard metrics with defined database-backed Core metrics and authorized audit history.
- **Scope:** Named metric definitions/date boundaries, bounded queries, order/payment/inventory work queues, audit filters, and report capability.
- **Dependencies:** P7-M2 through P7-M5 data sources.
- **Outputs:** Core operational dashboard/reports and audit viewer.
- **Verification:** Metrics reconcile to source queries for fixtures; timezone/status inclusion is documented; unauthorized access and large-range bounds are tested.
- **Acceptance criteria:** No fabricated analytics; audit records are immutable and access-controlled; enterprise BI remains excluded.
- **Non-goals:** Predictive analytics, warehouse, arbitrary query builder, or advanced operational dashboard beyond approved Core needs.

### Deliverables

- Consistent capability-aware admin navigation, complete approved CRUD/operations, basic fulfillment/shipping/payment review, least-privilege customer/settings behavior, Core metrics, and audit access.

### Expected Repository Areas

`app/admin/`, domain components, actions/services/repositories/validators/permissions, audit/notification utilities, targeted queries/indexes, admin component/integration/E2E tests, and admin/API/security documentation.

### Testing and Verification

Run Phase 0 checks plus complete admin route/action capability matrix, CRUD/state/payment-review integration, pagination/filtering, audit, notification, metrics reconciliation, accessibility/RTL, and multi-role E2E tests using only Core customer/admin roles.

### Security Review

Review least-privilege fields, capability declarations, mass assignment, destructive confirmation, financial/manual review separation, audit immutability, export/query bounds, PII logs, sample controls, and direct-call bypass.

### Documentation Updates

Create/update `docs/admin-guide.md`; update architecture, API, security, database, testing, payment, operations, and `docs/phases/phase-7.md`.

### Explicit Non-Goals

No fine-grained role editor, enterprise analytics, CRM/support integration, multiple warehouses, multiple payment gateways/manual methods, or advanced refunds unless explicitly included in Gate C scope.

### Risks

UI capability drift from server enforcement, excessive PII exposure, read-only placeholders mistaken as operations, inconsistent state transitions, misleading metrics, and oversized admin rewrites.

### Rollback or Recovery Strategy

Roll out operations by domain and capability. Disable individual mutations through server controls while preserving read/audit access. Never delete committed business/audit history; use reverse transitions only when domain rules allow, otherwise apply forward fixes.

### Exit Gate

All approved Core admin operations persist and enforce capabilities; direct denial and audit tests pass; basic order/payment operations are supportable; placeholders are removed/disabled; Gate B evidence is complete except items explicitly assigned to Phase 8 validation.

## 15. Phase 8 — Testing, Security Hardening, and Production Readiness

### Objective

Status: **Not Started**. Close remaining Gate C testing, security, accessibility, performance, observability, recovery, legal, and launch-control gaps; earlier tests remain mandatory and are not replaced by this phase.

### Entry Criteria

- Gate B-capable functionality from Phases 0–7 passes its local gates.
- All launch-relevant Blocker decisions are Approved; High decisions required for launch have owners/disposition.
- Production-like staging uses isolated configuration and representative non-production data.
- No payment method or production PII is enabled before the relevant Gate C evidence.

### Requirement Coverage

`TEST-001`–`TEST-011`, `FR-SEC-007`–`FR-SEC-013`, `NFR-*`, `OPS-001`–`OPS-009`, `FR-LEGAL-*`, `FR-NOTIFY-*`, `DATA-008`, Production Readiness §8.2, and Gate C §36.

### Milestones

#### P8-M1 — Test Coverage Completion

- **Goal:** Close critical unit, component, integration, database/RLS, auth, API, E2E, and payment coverage gaps.
- **Scope:** Trace mandatory requirements to tests; add fault/concurrency/denial cases; stabilize fixtures; enforce required suites in CI.
- **Dependencies:** Phases 0–7 implemented scope.
- **Outputs:** Traceable automated suite and coverage/gap report.
- **Verification:** All required CI suites pass repeatedly from clean checkout and isolated environments; flaky tests are resolved, not muted.
- **Acceptance criteria:** Critical commerce/security behavior has positive and negative assertions; no requirement is marked verified by documentation alone.
- **Non-goals:** Arbitrary percentage target, snapshot inflation, or tests for deferred features.

#### P8-M2 — Security Hardening

- **Goal:** Verify production controls and close all Critical/High findings.
- **Scope:** Endpoint rate limits, CSP/security headers/CSRF, upload hardening, redirects, dependencies, session/privilege/service-role review, secret scan, PII-safe logs, and abuse cases.
- **Dependencies:** P8-M1; complete reachable surface inventory.
- **Outputs:** Security test evidence, resolved findings, and approved residual-risk register.
- **Verification:** Header/rate/CSRF/upload/open-redirect/BOLA/escalation/replay/secret tests pass; independent review finds no open Critical/High issue.
- **Acceptance criteria:** Compensating controls have owner/risk/expiry/authority; no client trust or RLS bypass remains.
- **Non-goals:** Unsupported compliance certification or invented security assurance.

#### P8-M3 — Accessibility, RTL, and Responsive QA

- **Goal:** Verify critical customer/admin journeys against approved accessibility and device criteria while preserving Arabic RTL.
- **Scope:** Automated checks, keyboard, labels, focus, announcements, contrast, zoom, screen-reader sampling, logical layout, and approved browser/device matrix.
- **Dependencies:** Stable Gate B UI; OD-018.
- **Outputs:** Recorded accessibility/RTL/device results and fixes.
- **Verification:** Named critical flows pass automated critical checks and documented manual keyboard/screen-reader/mobile/desktop review.
- **Acceptance criteria:** No critical accessibility blocker; `lang="ar"`/`dir="rtl"` remain correct; LTR values are isolated.
- **Non-goals:** Full multilingual/LTR product or unsupported conformance claims.

#### P8-M4 — Performance and SEO

- **Goal:** Verify bounded, optimized public/admin behavior and accurate discoverability.
- **Scope:** Responsive images, bundle/loading review, paginated query plans/advisors, metadata/canonical/sitemap/robots/structured data, and approved performance budget.
- **Dependencies:** Stable catalog/admin data paths; approved targets where required.
- **Outputs:** Performance/SEO measurements, query evidence, and resolved critical regressions.
- **Verification:** Representative production-like routes meet approved thresholds; draft/private/admin content is not indexed; critical queries use justified indexes.
- **Acceptance criteria:** No entire catalog/admin dataset loads to browser; image optimization remains enabled; claims/metadata match persisted public data.
- **Non-goals:** Invented traffic/SLA targets, analytics warehouse, or broad redesign.

#### P8-M5 — Operational Readiness

- **Goal:** Prove safe environment promotion, monitoring, incident response, backup/restore, and rollback/forward-fix operation.
- **Scope:** Environment separation, secret/config validation, CI/CD promotion, migrations, health, structured logs, error tracking, alerts, dashboards, runbooks, backups, restore exercise, and deployment ownership.
- **Dependencies:** OD-017, OD-020, OD-022, OD-023; stable staging release.
- **Outputs:** `docs/deployment.md`, operational dashboards/runbooks, successful restore and release rehearsal records.
- **Verification:** Staging promotion/migration/health/alert/incident/rollback-or-forward-fix and backup restore exercises succeed with recorded owners/results.
- **Acceptance criteria:** Production data/secrets are isolated; recovery targets are approved; rollback limitations after orders/payments are explicit.
- **Non-goals:** Unverified automatic deployment claim or production launch before P8-M6.

#### P8-M6 — Legal, Content, and Launch Review

- **Goal:** Confirm production behavior, policies, claims, providers, support, and release evidence are approved and non-misleading.
- **Scope:** Merchant/jurisdiction, privacy/retention/consent, terms, returns/refunds, shipping/payment disclosures, contact/claims, production OAuth/email/provider/webhook configuration, launch checklist, and support handoff.
- **Dependencies:** OD-001/002/005/008/009/011/016/019/021/022 and completed P8-M1–P8-M5.
- **Outputs:** Approved production content/configuration, launch evidence, owners, and exception register.
- **Verification:** Cross-check every customer-visible claim/control against actual behavior; provider callbacks/webhooks/email use production-approved configuration; release authority signs Gate C.
- **Acceptance criteria:** All required Blockers are Approved; no placeholder is operational-looking; exceptions include owner, risk, expiry, compensating control, and authority.
- **Non-goals:** Engineering legal advice, invented jurisdiction rules, or future-feature launch claims.

### Deliverables

- Complete traceable test evidence, closed high-severity security gaps, accessibility/RTL and performance/SEO results, monitored/recoverable operations, approved production content/configuration, and Gate C release record.

### Expected Repository Areas

All test suites/fixtures, CI/CD, `next.config.mjs` and deployment configuration, observability/health/rate-limit/security utilities, legal pages, `docs/deployment.md`, runbooks, testing/security documents, and `docs/phases/phase-8.md`.

### Testing and Verification

Run every required CI suite, production build, security scan/tests, RLS/auth/payment E2E, accessibility/manual QA, performance/query checks, production-like smoke tests, alert/incident rehearsal, restore exercise, and promotion/rollback-or-forward-fix rehearsal.

### Security Review

Perform final threat/control review across identity, authorization, RLS, storage, browser data, rate limits, headers/CSRF, uploads, secrets, logs, payments, dependencies, operations, and unresolved findings.

### Documentation Updates

Finalize README, architecture, database, security model, testing strategy, workflow, API, payments, deployment, admin guide, legal content, traceability, and `docs/phases/phase-8.md` with actual evidence.

### Explicit Non-Goals

No certification claim, future marketplace/warehouse/loyalty/CRM features, additional gateways, or calendar/SLA promises without approval.

### Risks

Late legal/provider decisions, environment drift, untested recovery, hidden high-severity findings, flaky end-to-end tests, misleading production controls, and treating Gate B as launch authorization.

### Rollback or Recovery Strategy

Use controlled promotion with explicit go/no-go and rollback/forward-fix authority. Disable affected features/providers while preserving records and webhook processing. Restore only from verified backups and reconcile orders/payments after recovery; never roll back financial history blindly.

### Exit Gate

All mandatory Gate C criteria have evidence; relevant Blockers are Approved; no open Critical/High security finding remains; production config, monitoring, alerts, backups/restore, runbooks, accessibility/security/payment tests, legal content, and release ownership are approved.

## 16. Cross-Cutting Workstreams

| Workstream | Begins | Phases | Recurring Deliverables | Final Completion Gate |
| ---------- | ------ | ------ | ---------------------- | --------------------- |
| Security | P0 repository baseline | P0–P8 | Threat review, server-only boundaries, denial tests, secret scans, RLS/capability alignment, finding register | P8-M2 and Gate C have no open Critical/High finding |
| Testing | P0-M4 | P0–P8 | Tests with each behavior, stable fixtures, CI evidence, regression/failure cases | P8-M1 traceability and all required suites pass |
| Documentation | Current planning baseline | P0–P8 | Current/target distinction, phase docs, implementation contracts, decisions, completion evidence | P8-M6 documentation matches released behavior |
| Accessibility and RTL | P0 representative tests | P0, P3–P8 | Arabic messages, labels, focus/announcements, responsive RTL checks, device evidence | P8-M3 has no critical launch blocker |
| Observability | P1 server error convention | P1, P5–P8 | Correlation IDs, PII-safe logs, health, metrics, alerts, runbooks | P8-M5 alert/incident rehearsal passes |
| Data migration | P2-M7 | P2–P5, P8 | Provenance, seed/import reconciliation, cutover plan, legacy browser-key retirement | Production sources are server-managed and migration evidence reconciles |
| Performance | P0 image baseline | P0, P4–P8 | Optimized images, bounded queries, query/index review, loading/bundle evidence | P8-M4 meets approved performance thresholds |
| Legal and privacy | Requirements baseline | P2–P8 | Data inventory/minimization, consent/retention decisions, content/provider review | P8-M6 business/legal launch approval |
| Requirement traceability | This roadmap | Every phase | Requirement-to-milestone links, test/evidence locations, exception records | Sections 21/24 and requirements Gate C are fully evidenced |

Cross-cutting work does not create permission to expand a milestone. A newly discovered issue is handled inside the active milestone only when necessary for its acceptance; otherwise it is recorded and prioritized under Section 25.

## 17. Documentation Roadmap

Documents shall be created when their underlying decisions or implementation exist, not as empty aspirational placeholders.

| Document | Earliest Useful Phase | Creation Trigger | Required Later Updates |
| -------- | --------------------- | ---------------- | ---------------------- |
| `README.md` | P0 | Verified runtime/setup/quality commands and current limitation statement | Environment, auth, database, test, and deployment links as they become real |
| `docs/architecture.md` | P1 | Approval of server/client/module/trust boundaries | Every phase that changes boundaries, data flow, or topology |
| `docs/database.md` | P2 | First approved schema slice | Every migration, constraint/index, RLS, seed, retention, or generated-type change |
| `docs/security-model.md` | P2 | Ownership, role/capability, RLS, storage, and threat design begins | Auth, catalog, order, payment, rate-limit, audit, and launch controls |
| `docs/testing-strategy.md` | P0 | Test tools/scripts and fixture policy are selected | New suites/environments, security/payment scenarios, CI and launch evidence |
| `docs/development-workflow.md` | P0 | Runtime, npm, branch, review, and checks are verified | Supabase targets, migrations, type generation, environment and release workflow |
| `docs/api.md` | P3 or P5 | First externally reachable callback/Route Handler or stable action contract | Auth, checkout, webhook, rate-limit, idempotency, error, and endpoint changes |
| `docs/payments.md` | P6-M1 | Provider/manual decisions and state machine are approved | Every method, event, refund, reconciliation, configuration, and runbook change |
| `docs/deployment.md` | P8-M5 | Environment/promotion/monitoring/recovery design is actionable | Every deployment, variable, migration order, alert, backup, restore, or rollback change |
| `docs/admin-guide.md` | P7 | Persisted capability-protected admin workflows exist | New capabilities, transitions, settings, payment, audit, and support operations |
| `docs/phases/` | Immediately before each phase | Owner, entry decisions, milestone scope, and acceptance evidence plan exist | During review; close with actual commits/tests/evidence and final status |

`docs/requirements.md` and this roadmap are updated through approved change control, not silently rewritten during a milestone. Completion reports link evidence; they do not substitute for it.

## 18. Testing Roadmap

Testing is incremental. Phase 8 closes gaps and runs production-readiness scenarios; it does not introduce all testing at the end.

| Test Type | Introduced In | Expanded In | Critical Coverage |
| --------- | ------------- | ----------- | ----------------- |
| Unit tests | P0-M4 | Every phase | Money/rounding, validators, coupons, shipping, states, inventory rules, permission map |
| Component tests | P0-M4 | P3–P8 | Auth/forms, loading/empty/error/success, cart/admin controls, confirmation, accessible RTL feedback |
| Integration tests | P1-M3 | P2–P8 | Repositories/services/actions, typed errors, atomic orders, idempotency, provider/manual flows |
| Database tests | P2 | P4–P8 | Fresh/upgrade migrations, constraints, category restriction, indexes, functions/triggers |
| RLS tests | P2 | P3–P8 | Anonymous/owner/cross-user/admin/insufficient-capability CRUD and storage denial |
| Auth tests | P3-M1 | P3–P8 | Registration, verification, login, Google callback, refresh/logout/reset, redirects, retries |
| Authorization tests | P3-M4 | P3–P8 | Direct pages/actions/handlers/repositories, capability and ownership separation, bootstrap |
| API/Server Action tests | P1-M3 | P3–P8 | Validation, `401`/`403`, typed safe errors, rate limits, CSRF pattern, idempotency |
| E2E tests | P3 protection slice | P4–P8 | Auth, persisted catalog, browse/cart/checkout/order/tracking, admin separation, durable state |
| Payment/webhook tests | P6 | P6–P8 | Initiation, exact amounts, signatures, replay/duplicates/out-of-order, redirect, failure, manual expiry |
| Accessibility checks | P0 representative | P3–P8 | Labels, keyboard, focus, announcements, contrast, Arabic RTL critical journeys |
| Production smoke tests | P8-M5 | Each release after Gate C | Health, auth, catalog, approved checkout/payment in safe mode, callbacks, monitoring |

Every milestone records the commands, environment, fixture/data scope, result, and evidence location. A missing suite is reported as missing; it is never reported as passing.

## 19. Migration and Rollback Strategy

| Concern | Migration Strategy | Rollback or Recovery Boundary |
| ------- | ------------------ | ----------------------------- |
| Static catalog | Validate/import approved source data through deterministic seeds or controlled import; reconcile identifiers/counts/content before route cutover. | Retain reviewed source fixture until persisted reads pass; revert route reads before writes begin, otherwise forward-fix data. |
| Browser-local users | Treat `sham_user` as demo data; create real Supabase identities only through approved auth flows. | Do not import identity claims; disable mock auth and clear/ignore legacy keys after cutover. |
| Browser-local orders | Treat `sham_orders` as demo data unless requirements explicitly change. | Never merge them with production history; after server orders exist, preserve records and forward-fix. |
| Mock authentication | Replace by flow (email, profile, OAuth, protection), then remove mock authorization truth. | Use an explicit non-production maintenance/disabled state; never restore mock identity as production fallback. |
| Admin gate | Bootstrap approved admin, prove server/RLS denial, then remove hard-coded password/session flag. | Preserve server-protected read-only access where safe; never re-enable browser password/flag. |
| Product images | Import approved assets, create database references, verify optimized delivery/object reconciliation, then cut over. | Keep prior approved asset reference until replacement succeeds; reconcile orphaned objects before rollback. |
| Database migrations | Use small expand/migrate/contract steps, immutable applied files, generated types, staging rehearsal, and pre-change backup for destructive work. | Prefer forward fix after shared application; use reviewed rollback only when data-safe and tested. |
| RLS rollout | Add policy/grant tests before application reads/writes; cut over by table/domain. | Fail closed; correct policy instead of bypassing with service-role or definer functions. |
| Cart/checkout authority | Version non-sensitive cart data; introduce one server calculation/order path; retire duplicate client calculation as authority. | Disable checkout rather than fall back to browser totals/orders. |
| Payment rollout | Keep server-controlled method flags off until full initiation/event/manual acceptance passes; start in provider test mode. | Disable new initiation, continue receiving existing events, preserve attempts/audits, and reconcile before recovery. |
| Feature flags | Use server-controlled flags only for bounded cutovers with owner/removal date; never for bypassing auth/RLS. | Turn off affected entry path while retaining durable records and background processing required for in-flight work. |
| Backups | Back up shared data/storage before destructive changes and verify restoration before production launch. | Recovery follows approved RPO/RTO and reconciliation procedure; restored financial/order data is checked before reopening. |

After real orders or payments exist, rollback is constrained by immutable commercial history and external provider state. Recovery shall favor compatible forward fixes and compensating actions, never database history deletion or browser authority.

## 20. Suggested Branch and Commit Strategy

- Use one branch per milestone or a tightly related milestone group; do not implement a full phase in one branch.
- Keep feature work off `main`; require review and green mandatory CI before merge.
- Rebase/merge according to the approved repository policy without rewriting shared history.
- Keep migrations, generated types, affected code, tests, and directly affected documentation together when they form one coherent outcome.
- Split unrelated cleanup, dependency upgrades, and design changes from domain work.
- Review `git diff`, generated artifacts, secrets, and target environment before every commit.

Suggested names:

```text
agent/p0-quality-baseline
agent/p1-supabase-foundation
feat/p3-google-oauth
feat/p4-product-crud
feat/p5-order-transaction
feat/p6-provider-webhooks
```

Conventional Commit examples:

```text
chore(tooling): enforce strict typecheck
test(ci): add baseline quality workflow
feat(db): add catalog schema and RLS
feat(auth): add Google OAuth callback
feat(checkout): create orders atomically
feat(payments): verify provider webhooks
docs(deployment): document restore procedure
```

## 21. MVP Completion Gate

Core Commerce MVP is complete only when requirements Gate B is evidenced. This permits a controlled demonstration, not production. Production launch additionally requires Phase 8 and Gate C.

### Core Commerce MVP — Gate B

- Every applicable **Must** requirement and Section 8.1 outcome is traced to repository and test evidence.
- Lint, strict typecheck, required tests, and production build pass without ignored errors; image optimization is enabled.
- Supabase schema, versioned migrations, deterministic seeds, generated types, intentional grants, and RLS exist and pass fresh/denial tests.
- Email/password auth, verification/reset, Google OAuth, profiles, customer ownership, approved admin bootstrap, and server-protected admin access work.
- Persisted catalog/category/product operations, product media, referenced-category deletion restriction, approved inventory model, and oversell protection pass.
- Cart is a non-authoritative proposal; checkout recalculates server-side; orders/items are atomic, idempotent, immutable, persisted, and ownership-protected.
- One approved electronic test-mode workflow and one approved manual workflow pass; provider events are verified/idempotent and redirect does not determine payment.
- Basic order administration/tracking, core legal pages, audit evidence, and essential automated suites pass.
- All Blocker decisions required for Gate B have `Status = Approved`; exceptions meet requirements §36.

### Production Launch — Gate C

- All Production Readiness outcomes in requirements §8.2 and Gate C criteria have evidence.
- Merchant/legal/privacy/tax/payment/shipping/returns/content approvals match actual behavior.
- Production OAuth, email, provider, webhook, domain, redirect, secret, and environment configuration is verified.
- Required rate limiting, CSP/security headers, monitoring, error tracking, structured logs, health, alerts, and runbooks are active.
- Backup/retention schedules exist, a restore exercise has succeeded, and promotion plus rollback/forward-fix procedures are tested with owners.
- Full required E2E, authorization, RLS, payment, accessibility, security, performance, and production smoke tests pass.
- No open Critical/High security finding remains; placeholder/nonfunctional controls are not presented as operational.
- Privileged and financial audit records, support/reconciliation procedures, documentation, and release authority are complete.
- All launch-relevant Blocker decisions have `Status = Approved` and the production launch review is signed.

## 22. Deferred and Future Work

The following requirements §37 themes remain outside Core milestones unless an approved change explicitly promotes them:

| Future Theme | Earliest Dependency Before Reconsideration |
| ------------ | ------------------------------------------ |
| Additional languages and full LTR layouts | Stable Arabic RTL Gate C baseline and OD-018 roadmap approval |
| Native mobile applications | Stable documented server contracts and production operations |
| Advanced analytics/warehouse | Reliable transactional data definitions, retention approval, and real reporting need |
| AI recommendations/personalization | Consent/data-governance approval and measured product need |
| Advanced loyalty ledger | OD-014 rules, immutable ledger/reversal design, and abuse controls |
| Multiple warehouses | Stable single-stock invariants and approved allocation/fulfillment model |
| Carrier rating/label/pickup APIs | Stable shipping states, approved carriers/countries, and operational ownership |
| Additional gateways/wallets/manual methods | Stable Core reconciliation, eligibility, settlement, support, and test model |
| Tax automation/invoicing services | Approved jurisdiction/tax policy and authoritative order calculations |
| CRM/support integrations | Privacy/retention/consent and least-privilege integration approval |
| Subscriptions/recurring billing | Stable one-time payments, cancellation/refund policy, and provider approval |
| Marketing automation | Consent, preference, retention, provider, and content approval |
| Fine-grained roles and privileged MFA | Stable Core capability map, staffing need, OD-007 update, and safe role administration design |

Future work shall preserve Core ownership, authorization, audit, idempotency, money, and data-integrity invariants.

## 23. Roadmap Risks

| Risk ID | Risk | Probability | Impact | Affected Phase | Mitigation |
| ------- | ---- | ----------- | ------ | -------------- | ---------- |
| R-001 | Blocker decisions remain Open | High | High | P2–P8 | Enforce Section 6 stop points; assign owner/date outside this document; do not encode assumptions. |
| R-002 | Schema is delivered as one oversized migration | Medium | High | P2 | Split by domain and dependency; fresh/upgrade test each migration; require generated-type review. |
| R-003 | Auth and catalog rewrites are mixed | Medium | High | P3–P4 | Keep milestones/branches separate; require Phase 3 protection before admin writes. |
| R-004 | Browser business logic survives as hidden authority | High | Critical | P4–P6 | Tampering tests; one server service per rule; retire duplicate calculation/order paths during cutover. |
| R-005 | RLS and server authorization diverge | Medium | Critical | P2–P8 | Shared access matrix; positive/negative tests at both layers; review every protected boundary. |
| R-006 | Payment UI is enabled before backend completion | Medium | Critical | P5–P6 | Server-controlled method flags; acceptance checklist; UI unavailable until full method gate passes. |
| R-007 | No eligible Stripe/provider account exists | Medium | High | P6 | Resolve OD-008/021 before SDK work; retain provider-neutral boundary and no operational claim. |
| R-008 | Currency/tax policy changes after schema/orders | High | High | P2/P5/P6 | Resolve OD-003/004/005 early; integer money and explicit components; migration impact review. |
| R-009 | Static data cannot map cleanly to normalized records | Medium | Medium | P2/P4 | Provenance/reconciliation report; exclude unsupported claims; deterministic seed rehearsal. |
| R-010 | Current Arabic design regresses during server migration | Medium | High | P3–P8 | Route-by-route cutover, component/E2E RTL checks, preserve visual non-goals. |
| R-011 | Test tooling is delayed until final hardening | Medium | Critical | P0–P8 | P0 gate blocks P1; every milestone requires verification before exit. |
| R-012 | Supabase environments or regions are confused | Medium | Critical | P1/P2/P8 | Explicit target validation, OD-023, separate variables/projects, no shared destructive commands. |
| R-013 | Secrets enter client bundles or Git | Medium | Critical | P1/P3/P6/P8 | Server-only modules, env schema, bundle/secret scans, rotation procedure, narrow privileged client. |
| R-014 | Production migration lacks recovery planning | Medium | Critical | P2/P5/P8 | Expand/contract steps, staging rehearsal, backup/restore, tested forward-fix/rollback ownership. |
| R-015 | Inventory reservation and manual expiry rules conflict | High | High | P5/P6 | Resolve OD-010/026 together; test timeout/retry/release and reconciliation invariants. |
| R-016 | Legal/content/provider approval arrives late | High | High | P4/P6/P8 | Exclude unapproved content/methods; track Gate C blockers; never infer legal conclusions. |
| R-017 | Admin surface exposes excessive PII or capability | Medium | Critical | P3/P7 | Need-to-know views, named capabilities, audit, direct-call denial, field-level review. |

## 24. Requirement Traceability

Evidence below is required later; none is claimed to exist merely because it is listed.

| Requirement Area or IDs | Phase | Milestone(s) | Verification Evidence |
| ----------------------- | ----- | ------------ | --------------------- |
| Core (`FR-CORE-*`) | P0–P8 | All relevant | Typed persisted outcomes, state/error UI tests, prototype-label review |
| Roles/permissions (`FR-RBAC-*`) | P2–P3/P7 | P2-M1, P3-M2/M4/M5, P7-M1 | Bootstrap audit, capability matrix, direct denial, RLS/ownership tests |
| Authentication (`FR-AUTH-*`) | P3 | P3-M1–M3/M6 | Auth lifecycle, callback/redirect, session and accessibility tests |
| Customer accounts (`FR-ACCT-*`) | P3/P5 | P3-M6, P5-M4 | Profile/address ownership and persisted order access tests |
| Catalog (`FR-CAT-*`) | P2/P4 | P2-M2, P4-M1 | Published-only bounded queries, pagination/search/metadata evidence |
| Categories (`FR-CATEGORY-*`) | P2/P4 | P2-M2/M6, P4-M2 | CRUD/capability/audit tests and database `ON DELETE RESTRICT` denial |
| Products (`FR-PROD-*`) | P2/P4 | P2-M2, P4-M3/M4 | Validation, SKU/slug, publish/archive, media/storage tests |
| Search (`FR-SEARCH-*`) | P4 | P4-M1 | Arabic query, filter/sort/page URL and bounded query tests |
| Cart (`FR-CART-*`) | P5 | P5-M1/P5-M2 | Version/corruption/merge/tampering and server reload tests |
| Checkout (`FR-CHECK-*`) | P5/P6 | P5-M2/M3, P6-M3/M4 | Server totals, validation, consent, duplicate, durable result tests |
| Orders (`FR-ORDER-*`) | P2/P5/P7 | P2-M3, P5-M3–M5, P7-M3 | Atomicity, snapshot, states, ownership, transition/audit evidence |
| Inventory (`FR-INV-*`) | P2/P4/P5 | P2-M4, P4-M5, P5-M3 | Movement reconciliation, concurrent oversell, release/restock tests |
| Coupons (`FR-COUPON-*`) | P2/P4/P5 | P2-M4, P4-M6, P5-M2/M3 | Rule/limit/concurrency/server redemption and audit tests |
| Payments (`FR-PAY-*`) | P2/P6/P7 | P2-M5, P6-M1–M6, P7-M4 | Exact amounts, initiation, signature/replay, manual expiry, reconciliation evidence |
| Shipping (`FR-SHIP-*`) | P2/P5/P7 | P2-M4, P5-M2, P7-M3/M5 | Eligibility/cost/state/tracking/configuration tests |
| Reviews (`FR-REV-*`) | P2/P4/P7 | P2-M4, P4-M6, P7-M5 | Approved-scope ownership/eligibility/moderation/aggregate tests or deferral record |
| Admin (`FR-ADMIN-*`) | P3/P4/P5/P7 | P3-M4/M5, P4-M2–M6, P5-M5, P7-M1–M6 | Capability matrix, persisted CRUD/state, audit, pagination, PII tests |
| Notifications (`FR-NOTIFY-*`) | P3/P6/P7/P8 | P3-M1/M3, P6-M5, P7-M3, P8-M5 | Trigger/deduplication/retry/delivery observability evidence |
| Legal/privacy (`FR-LEGAL-*`) | P5/P8 | P5-M2, P8-M6 | Approved content/consent/data inventory/retention and UI cross-check |
| Data (`DATA-*`) | P1/P2/P8 | P1-M4, P2-M1–M7, P8-M5 | Fresh migrations, types, seeds, constraints, RLS/storage, restore evidence |
| API/server (`API-*`) | P1/P3/P5/P6 | P1-M3, P3-M4, P5-M2/M3, P6-M3/M4 | Boundary/validation/auth/error/rate/idempotency/API documentation tests |
| Security (`FR-SEC-*`) | P1–P8 | Security review in every phase; P8-M2 | Secret scan, BOLA/escalation, headers/rate/upload/replay and finding report |
| Non-functional (`NFR-*`) | P0/P5/P8 | P0-M2/M3, P5-M3, P8-M2–M5 | Build, fault, performance, accessibility, RTL, observability, recovery evidence |
| Testing (`TEST-*`) | P0–P8 | P0-M4/M5 and each milestone; P8-M1 | CI logs and named suite results from clean/isolated environments |
| Documentation (`DOC-*`) | P0–P8 | P0-M6 and documentation updates per phase | Current documents, verified commands, completion links, no empty placeholders |
| Deployment (`OPS-*`) | P0/P1/P8 | P0-M5, P1-M2/M4, P8-M5 | Environment/promotion/migration/alert/restore/rollback rehearsal records |
| Migration (`MIG-*`) | P2–P6 | P2-M7, P3-M6, P4-M1/M4, P5-M1/M3/M4, P6-M2–M5 | Data reconciliation, single-authority cutover, legacy-key retirement, payment gating |
| Acceptance (`AC-A/B/C-*`) | P0–P8 | Phase exit gates and Section 21 | Signed evidence checklist with approved decisions and documented exceptions |

## 25. Roadmap Maintenance Rules

- The engineering lead or designated roadmap owner updates milestone status from repository and environment evidence; agents may propose updates but their claims are not evidence.
- Allowed statuses are `Not Started`, `Planned`, `Blocked`, `In Progress`, `In Review`, `Completed`, `Partially Completed`, `Deferred`, and `Cancelled`.
- Implementation phases and milestones require explicit evidence before status changes. P1-M2 is marked complete only for its documented client/environment boundary; later capabilities remain `Not Started`.
- A phase may change only after an approved requirement/decision, discovered dependency, security finding, or verified implementation constraint is recorded with rationale and affected traceability.
- Approved requirements changes update `docs/requirements.md` first, then this roadmap, affected phase files, acceptance criteria, and traceability.
- Open decisions retain their requirements IDs/status; implementation stops at the default action in Section 6 until approval evidence exists.
- A milestone becomes `Completed` only when its outputs, tests, security review, documentation, diff review, and acceptance criteria are evidenced. A merged commit alone is insufficient.
- `Partially Completed` lists exact completed and missing criteria; it never unlocks a dependent phase unless the dependency is explicitly proven independent and approved.
- Technical debt discovered during a phase is fixed within scope when it blocks safety/acceptance; otherwise it receives an owner, risk, affected requirement, and planned milestone.
- Completion reports update Section 24 with stable evidence locations and update the active phase file. They do not rewrite history or mark unrelated work complete.
- Cancelled/deferred milestones retain rationale and requirement impact; mandatory requirements require an approved requirement change or exception rather than silent deferral.
- Repository state, migrations, tests, configuration, and target-environment results are authoritative. Documentation and agent reports must be reconciled to them.

## 26. Roadmap Verification

### Inspected Sources

- `AGENTS.md`, `docs/agents-audit.md`, `docs/requirements.md`, `README.md`, `package.json`, `package-lock.json`, `next.config.mjs`, and `tsconfig.json`.
- Route and component inventory under `app/` and `components/`, including login, signup, cart, checkout, profile, tracking, and every admin area.
- All `lib/` files, with detailed review of `lib/data.ts`, `lib/types.ts`, `lib/storage.ts`, `lib/store-context.tsx`, and `lib/currency.ts`.

### Git and Repository Checks

- Commands inspected: `git status --short --untracked-files=all`, `git branch --show-current`, `git log --oneline -15`, `git rev-parse HEAD`, repository file inventories, and targeted code searches.
- Current branch at creation: `main`.
- Current HEAD at creation: `b676c7e9c571bb65f68571d0c86d614bfea1693e` (`docs: refine requirements scope and acceptance gates`).
- `docs/roadmap.md` previously existed: No.
- Final task-created changed-file list: `docs/roadmap.md` only.
- Application or configuration files changed by this task: No.
- `git diff --check`: Passed with no reported whitespace errors; the no-index check also covered the new untracked file.

### Limitations

- This was non-destructive source/document inspection only. No dependency install, build, lint, test, browser, Supabase, database, provider, network, or deployment command was run.
- Runtime behavior and external provider eligibility were not verified; the roadmap therefore keeps all target capabilities planned and all requirements Open Decisions unresolved.
- Git required the per-command `safe.directory` override for read-only inspection; repository configuration was not changed.
