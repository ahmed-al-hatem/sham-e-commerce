# Sham Application Architecture

## 1. Document Status

| Item | Value |
| --- | --- |
| Status | Approved architecture baseline amended by P1-M2, P1-M3, and P1-M4 implementation evidence |
| Milestone | P1-M1 complete; P1-M2 complete; P1-M3 complete; P1-M4 complete |
| P1-M4 merge evidence | PR #13; implementation `c0b4f778dcce705962fa3a41d5141b67d5552359`; merge `b3bb615ed978d378164a9509356f788fc4c8aae4`; Quality run #24 successful |
| P1-M3 merge evidence | PR #11; implementation `e962c3755bfea036ebf226ee3a04e5373c79e3f2`; portability fix `d4d583585748c185baec6e3a4da27a08a9e78bda`; merge `8e7b205d68421df2b78fe27749ac960d3a0c5249` |
| Baseline main commit | `2279446b9581d73ebb4af48c2776aaa36abeb5d2` |
| Approval / last-review date | 2026-07-20 |
| Owners | Project owner/stakeholder and engineering reviewer |
| Update triggers | New entry-point category, changed client/server boundary, changed authentication or Supabase key/session guidance, new provider/integration, caching contract change, result/error contract change, generated-type location change, resolved open decision, or approved exception request |

This document records the verified P1-M2 client boundary, P1-M3 server-foundation primitives, P1-M4 migration/type/seed workflow evidence, and P2-M1 database schema/RLS/type evidence. It does not create application Auth, Storage, or production behavior. Further Phase 2 milestones and production readiness remain unimplemented.

## 2. Current Architecture

Repository evidence at `cab0a5f8f90a21fc59b0870d73b7b4a305a76523` shows a quality-gated Arabic RTL prototype:

- The app uses Next.js App Router. `app/layout.tsx` sets `lang="ar"` and `dir="rtl"` and mounts the Client Component provider boundary in `app/providers.tsx`.
- `rg -n "use client" app components hooks lib` found 74 Client Component files across app routes, shared components, UI primitives, hooks, and `lib/store-context.tsx`.
- Static business data lives in `lib/data.ts` and `lib/currency.ts`: categories, products, reviews, coupons, shipping helpers, search helpers, and exchange-rate display helpers.
- `lib/store-context.tsx` is the broad browser Store Context for cart, wishlist, currency, mock user data, addresses, orders, mock login/registration, and order creation.
- `lib/storage.ts` reads and writes browser `localStorage`; cart, wishlist, currency, user, and orders are device-local and user-editable.
- `app/admin/layout.tsx` is a Client Component that checks a hard-coded development password and stores `admin_authed` in `sessionStorage`. It is not authorization.
- Login and registration synthesize browser-local users. They do not validate a trusted server session.
- Checkout and order creation run in the browser through `app/checkout/page.tsx` and `lib/store-context.tsx`; totals, discounts, shipping, payment method, order identifier, and loyalty points are not server-authoritative.
- The only application Route Handler is `app/api/health/route.ts`; it is a minimal queryless reference endpoint and does not import Supabase or domain modules. No middleware/proxy file, `use server` directive, domain database schema, domain RLS policy, Storage integration, service layer, repository layer, or permission helper exists. P1-M4 now provides reviewed migration artifacts, a canonical seed boundary, a historical rehearsal seed, and final-state generated database types.
- Phase 0 quality gates exist and are current: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and the `Quality Gate` GitHub Actions workflow.

Stale pre-Phase-0 limitations about missing lint, tests, CI, strict typecheck, image optimization, or typed builds are historical and are not the current baseline.

## 3. Architecture Principles

- Server authority owns trusted identity, authorization, pricing, inventory, orders, payments, persisted state, and privileged integration behavior.
- Server Components are the default for pages and layouts. Client Components are used only for browser APIs, local UI state, effects, event handlers, and interactive libraries.
- `"use client"` boundaries stay as narrow as practical. Server authority must not be moved into Client Components.
- Every untrusted boundary is runtime-validated. TypeScript types help developers but do not validate runtime input.
- Authentication and authorization are separate. Capability checks and resource ownership checks are also separate.
- Entry points stay thin. Server Actions and Route Handlers orchestrate validation, identity, permission, services, repositories, and safe responses.
- Services own use-case rules, transaction intent, idempotency, and business decisions. Repositories own persistence access and record mapping.
- Raw database, provider, and framework errors are never exposed to users.
- Logs use structured allowlisted fields and minimize PII and secrets.
- Generated database types are not domain models, validated input types, DTOs, or client view models.
- Arabic RTL behavior, current route intent, and visual identity are preserved unless a separate milestone approves a change.
- Later milestones must not bypass these boundaries to preserve prototype behavior.

## 4. Approved Dependency Direction

```mermaid
flowchart TD
  UI[UI and view components] --> Entry[Server Action or Route Handler]
  Entry --> Validator[Runtime validator]
  Validator --> Authn[Authentication]
  Authn --> Authz[Capability and ownership check]
  Authz --> Service[Service / use case]
  Service --> Repo[Repository]
  Repo --> Provider[Data provider / Supabase client / database]

  SC[Server Component read path] --> DTO[Server DTO / view-model mapper]
  DTO --> AuthRead[Optional auth and permission read boundary]
  AuthRead --> Service
```

Allowed read paths:

- Public Server Component reads may call a safe server DTO/read service when the data is public, published, cache-safe, and stripped to view-model fields.
- Authenticated or capability-dependent Server Component reads must validate the current identity and permission before returning DTOs.
- Client Components receive view models and safe action results, not records containing secrets, internal fields, or privileged provider data.

Prohibited imports:

- Client Components importing server-only modules, privileged clients, repositories, or secret configuration.
- UI importing repositories or database/provider clients directly.
- Route Handlers duplicating business logic that belongs in services.
- Services importing React, UI components, browser storage, or route modules.
- Repositories owning capability policy or presentation decisions.
- Browser modules importing secret, privileged, payment, database, or server environment configuration.
- Shared modules importing environment-specific clients accidentally.

## 5. Server Components and Client Components

Server Components are the default. Use Client Components only for state, event handlers, effects, browser APIs such as `localStorage` and `window`, custom hooks that require the browser, and interactive third-party libraries.

The `"use client"` directive declares a client module graph; everything imported by that graph can enter the browser bundle. Future migrations must place the directive on the smallest practical component. Existing client-heavy files remain until the owning domain milestone migrates them; P1-M1 does not broadly refactor UI or state.

Server-only authority, secret access, database access, pricing authority, payment authority, inventory authority, and authorization logic cannot be moved into Client Components.

## 6. Server Actions and Route Handlers

Use Server Actions for:

- Internal application mutations initiated by the UI.
- Trusted form/action orchestration.
- Operations that are not public HTTP contracts.

Use Route Handlers for:

- Public or externally invoked endpoints.
- Webhooks.
- OAuth and payment callbacks.
- Health checks.
- Third-party integrations.
- Endpoints requiring explicit HTTP methods, status codes, headers, body parsing, or signature handling.

Neither entry type owns duplicated business logic. Both call the same validators, identity helpers, permission helpers, services, repositories, and result/error mapping.

## 7. Runtime Validation

All untrusted input is parsed at the server boundary before it reaches services or repositories. This includes IDs, slugs, quantities, money, statuses, URLs, upload metadata, redirects, integration payloads, cookies, headers, search parameters, and form fields when those surfaces are introduced.

Validators produce structured failures with stable machine-readable codes and safe field-level details. Domain validators live outside React components and do not depend on browser state. P1-M3 implements only the strict empty-query health validator; domain validators remain future milestone work.

## 8. Authentication Boundary

Browser state is never trusted as identity. `localStorage`, `sessionStorage`, hidden fields, redirects, UI state, and client context are not authentication.

Protected server work must validate a current server-compatible identity before sensitive reads or mutations. Unvalidated session data is insufficient for customer, admin, order, payment, or privileged work. Supabase Auth client setup, cookies, middleware/proxy strategy if any, and provider flows belong to later milestones. Mock browser authentication remains prototype behavior until Phase 3 cutover.

## 9. Authorization Boundary

Authentication answers who the actor is. Capabilities answer what the actor may do. Ownership answers which resource the actor may access.

UI hiding is presentation only. Permissions are server controlled and checked before services perform protected work. Database RLS is mandatory defense in depth for exposed customer- and administration-sensitive data, but it does not replace server authorization. Repositories must not silently bypass authorization by using privileged clients; any privileged boundary requires a narrow approved use case and a compensating server permission check.

The current Core role vocabulary remains `customer` and `admin`. Open decisions such as OD-007, OD-020, OD-023, OD-024, OD-003, OD-006, OD-010, OD-021, and related payment/inventory decisions remain open and are not resolved by this architecture baseline.

## 10. Services and Repositories

Services:

- Implement use cases and business rules.
- Own orchestration, transaction intent, idempotency, and state transitions.
- Remain provider-independent where practical.
- Return typed results.
- Do not import UI or browser modules.

Repositories:

- Encapsulate persistence access.
- Map persisted records into persistence/domain-facing shapes.
- Avoid UI and presentation concerns.
- Prevent raw provider errors from escaping.
- Do not decide capabilities, ownership, Arabic labels, or user-facing messages.

Transaction ownership is a service/use-case concern executed through the appropriate repository/database boundary. A repository can expose transaction primitives or callbacks, but the service decides the atomic business operation.

## 11. Typed Result and Error Contract

Approved shape: discriminated union. This is the Phase 1 baseline because it forces exhaustive handling of success and failure states.

Illustrative only, not an implemented API:

```ts
type AppResult<T> =
  | { ok: true; data: T; correlationId: string }
  | {
      ok: false
      error: {
        kind:
          | 'validation'
          | 'unauthenticated'
          | 'forbidden'
          | 'not_found'
          | 'conflict'
          | 'unavailable'
          | 'internal'
        code: string
        retryable: boolean
        fieldErrors?: Record<string, string[]>
        correlationId: string
      }
    }
```

Required error categories:

| Kind | Meaning |
| --- | --- |
| `validation` | Input failed runtime validation. |
| `unauthenticated` | No valid server-compatible identity exists. |
| `forbidden` | Actor lacks capability or ownership. |
| `not_found` | Resource is absent or intentionally hidden. |
| `conflict` | State changed, duplicate exists, or invariant prevents completion. |
| `unavailable` | Dependency or retryable service failure. |
| `internal` | Unexpected server failure. |

Stable machine-readable codes are owned by server contracts. Arabic user-safe message mapping belongs at the presentation boundary. Raw causes, provider payloads, stack traces, and SQL errors remain server-only. Expected errors are returned as typed failures; unexpected errors are logged with a safe correlation reference. The UI must never report success after failed persistence.

## 12. Logging and Correlation

Every server entry point should create or propagate a correlation/request identifier. Logs are structured and use an explicit field allowlist.

Allowed log concepts include event name, route/action name, safe actor identifier, resource type and opaque identifier when needed, status, stable error code, duration, and correlation id.

Prohibited log content includes tokens, passwords, API keys, secret keys, full payment data, full provider payloads, raw database URLs, connection strings, raw request bodies containing PII, stack traces in client responses, and excessive customer data.

The client receives only a safe reference/code. Production monitoring, alerting, retention, and dashboards remain Phase 8 work.

## 13. Environment Architecture

Environment classes:

- `dedicated non-production cloud`: the P1-M2 Supabase Cloud project `iphbnzljtyefficqyajq`, reserved for isolated development and containing no real customer, payment, or sensitive production data.
- `local/disposable`: not selected for P1-M4; no Docker, local Supabase stack, or Supabase CLI is used.
- `shared non-production`: preview/staging-like targets with controlled secrets, non-production data, and non-destructive default commands.
- `production`: real customer/payment/data environment. Blocked for Supabase provisioning by OD-023 and later deployment/security approvals.

Variable classes:

- Browser-exposed: values intentionally bundled for public clients. Public prefixes expose values to the browser.
- Server-only: secrets, OAuth, payment, database, webhook, and operational values. They never use public prefixes.
- Privileged: service-role or secret-key-compatible values. They are server-only, narrowly scoped, and never used to bypass authorization or RLS design failures.
- Build metadata: safe commit/version/timestamp values only when useful and non-sensitive.

P1-M2 validates `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; `.env.example` contains names only and real local values belong in `.env.local`. OD-023 blocks production Supabase project provisioning. OD-020 remains open for deployment promotion and rollback ownership.

## 13A. P1-M2 Supabase Client and Tooling Boundary

Supabase MCP is external, project-scoped development tooling. It is not an application runtime dependency and its credentials/OAuth state remain outside Git. The P1-M2 target is the dedicated non-production cloud project above; no production target is selected.

The pinned packages are `@supabase/supabase-js` `2.110.7` and `@supabase/ssr` `0.12.3`. `lib/supabase/client.ts` creates a browser client with only the validated public URL and publishable key. `lib/supabase/server.ts` is marked `server-only`, awaits `cookies()`, uses the same public values, and creates a new request-scoped client with bulk `getAll`/`setAll` cookie methods. No privileged or service-role client exists.

The factories are not imported by `app/`, `components/`, or `hooks/`, so no application route consumes them. They do not establish Supabase Auth, session refresh, authorization, RLS, Storage, schema, or persisted application data. No Proxy or middleware exists. P1-M2 and P1-M3 did not include database mutation or migration operations; P1-M4 separately establishes the reviewed MCP-only migration/type/seed workflow.

## 13B. P1-M3 Server-Side Foundation

P1-M3 implements the approved discriminated `AppResult<T>` union in `lib/server/result.ts` with the error kinds `validation`, `unauthenticated`, `forbidden`, `not_found`, `conflict`, `unavailable`, and `internal`. The reference health path uses only `health.invalid_query` and `health.internal`.

`lib/server/errors.ts` maps health validation and unexpected failures to safe results without serializing causes, stacks, provider payloads, secrets, environment values, or PII. `lib/server/correlation.ts` generates opaque IDs, and `lib/server/logging.ts` accepts only the typed allowlist for event, operation, status, code, duration, and correlation ID.

`app/api/health/route.ts` accepts no query parameters and returns `AppResult<{ status: 'ok' }>` on success. It performs no Supabase, database, network, dependency, Auth, permission, middleware, or rate-limit work. Invalid query parameters return `health.invalid_query`; unexpected failures return `health.internal`.

## 13C. P1-M4 Migration, Type, and Seed Boundary

P1-M4 is complete and merged through PR #13. It was operationally verified against the dedicated non-production cloud development project `iphbnzljtyefficqyajq` in region `eu-west-1` through Supabase MCP only. The workflow requires explicit project identity verification before any database-changing call, uses reviewed versioned migration artifacts under `supabase/migrations/`, and treats applied migration history as immutable. Corrections and cleanup use new forward migrations; the persistent development project is never reset. Docker, a local Supabase stack, the Supabase CLI, `supabase/config.toml`, production projects/data, and CI Supabase credentials are outside this workflow.

The rehearsal created and removed only the narrow non-domain fixture `public.p1_m4_rehearsal`. Remote migration history remains `20260808231823_p1_m4_rehearsal_create` followed by `20260809104416_p1_m4_rehearsal_cleanup`; the final public schema is empty. The canonical seed entrypoint is `supabase/seed.sql` and intentionally contains no persistent domain data. The deterministic historical rehearsal seed is `supabase/rehearsal/p1-m4-seed.sql`.

The canonical generated database type artifact is `types/database.generated.ts`. P1-M4 generated it twice from the cleaned historical state with identical output and excluded the rehearsal fixture. The current canonical artifact includes the P2-M1 `app_role` enum and `profiles` table rather than an empty public `Tables` map. Generated types describe persistence shape only; they remain separate from domain models, validated inputs, services, DTOs, API/action contracts, and client view models. No commerce schema, other domain tables, application Auth, Storage, or application persistence was introduced; the P2-M1 `app_role` enum and `profiles` table remain acknowledged.

## 14. Caching and Revalidation

Public reads may use explicit caching when correctness permits and only for published, non-sensitive data. Authenticated, capability-dependent, user-owned, order, payment, inventory, pricing, and permission-sensitive reads must not be accidentally shared through static or public cache state.

Mutation paths must explicitly invalidate or revalidate affected reads. Pricing, stock, order status, payment status, coupon validity, and authorization decisions cannot rely on stale browser state or unsafe shared cache state. Exact cache tags, paths, private cache use, and revalidation calls belong to the implementing milestone.

## 15. Type Boundaries

Keep these type layers separate:

- Generated database types.
- Persistence records.
- Domain models.
- Validated input types.
- Service command/result types.
- Server DTOs.
- API/handler/action response types.
- Client view models.

Generated DB types describe database shape and should not become the universal application model. Domain models express business concepts; DTOs and view models expose only the fields a boundary needs.

## 16. Health Endpoint Boundary

A health endpoint is implemented at `GET /api/health` as a minimal Route Handler returning only the safe status result and correlation ID. It accepts no query parameters.

It must not expose secrets, environment values, connection strings, database URLs, table names, stack traces, customer data, provider payloads, internal dependency topology, or privileged details. P1-M3 creates only this minimal handler; no dependency diagnostics are included.

## 17. Testing Boundaries

- Unit tests: pure calculations, validators, permission maps, result mappers, and business rules.
- Architecture/import-boundary tests: client modules cannot import server-only or privileged modules.
- Validator tests: accepted and rejected runtime inputs with structured failures.
- Service tests: use-case success/failure, idempotency, transaction intent, and no false success.
- Repository integration tests: persistence mapping, constraints, query bounds, and provider error mapping on approved non-production targets.
- Handler/action tests: HTTP/action status, validation, auth, authorization, typed results, safe errors, and logging boundary.
- Database/RLS tests: positive and negative access, grants, RLS, ownership, and capability policies.
- Component tests: user-observable Arabic RTL states and action-result rendering.
- E2E tests: registration, login, protected routes, product discovery, cart, checkout, order access, admin denial/allowance, and payment flows once implemented.

P1-M1 adds no test framework or test files. P1-M3 owns server primitive tests. P1-M4 owns migration/type/seed rehearsal and the deterministic repository contract in `tests/unit/supabase-workflow.test.ts`. Phase 2 owns domain database/RLS tests.

## 18. Representative Flow Reviews

| Flow | Entry point | Validation | Identity | Permission / ownership | Service | Repository / provider | Result and logging | Owning phase |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Authentication/session validation | Future Auth form action and protected Server Component read boundary | Credentials, callback params, redirect target, and session/cookie shape | Server-compatible Supabase identity validation; browser state ignored | Customer profile ownership where applicable | Auth/profile service | Supabase Auth and profile repository later | Typed result; safe auth error; correlation id; no tokens in logs | Phase 3 |
| Admin catalog mutation | Server Action from admin UI | Product/category command, IDs, media references, statuses | Current server-validated admin actor | Required catalog capability plus resource constraints | Catalog service | Catalog repository/database later | No success before commit; raw DB errors hidden; audit/correlation planned | Phase 4 after Phase 3 protection |
| Checkout/order creation | Server Action or Route Handler selected by P5 | Cart proposal, address, coupon, shipping/tax inputs, idempotency key | Authenticated user or approved guest token policy | Customer ownership or approved guest access | Checkout/order service | Catalog, coupon, inventory, order, payment-attempt repositories later | Atomic typed outcome; conflict for stock/state; safe error and correlation | Phase 5 |
| Payment webhook | Route Handler | Signature, timestamp, event id, provider payload shape | Provider signature, not browser user | Provider event authority and order/payment relation | Payment service | Payment/order repositories and provider SDK later | Idempotent response; no raw payload to client; replay/failure logged safely | Phase 6 |
| Health request | Route Handler | HTTP method and strict empty query object | None | No customer/admin data access | Inline minimal check | None | Minimal status; no secrets, tables, URLs, stacks, or customer data | P1-M3 |

## 19. Decision Register

| ID | Decision | Status | Rationale | Consequences | Review trigger |
| --- | --- | --- | --- | --- | --- |
| ARCH-001 | Server Components are default; Client Components stay narrow. | Approved for Phase 1 baseline | Matches Next.js App Router and reduces browser authority. | Existing client-heavy files migrate only by domain milestone. | New client boundary or broad UI migration. |
| ARCH-002 | Server Actions handle internal mutations; Route Handlers handle public HTTP, callbacks, webhooks, and health. | Approved for Phase 1 baseline | Keeps internal actions distinct from public contracts. | No duplicated business logic in entry points. | New endpoint category. |
| ARCH-003 | Runtime validation is mandatory at server boundaries. | Approved for Phase 1 baseline | TypeScript does not validate runtime input. | Validators live outside React; exact implementation comes later. | New input surface or validator package change. |
| ARCH-004 | Server-compatible identity validation is required for protected work. | Approved for Phase 1 baseline | Browser storage cannot prove identity. | Mock auth remains prototype until Phase 3. | Supabase Auth/session guidance changes. |
| ARCH-005 | Capability and ownership checks are separate from authentication. | Approved for Phase 1 baseline | Prevents role-only and UI-only enforcement. | Server checks plus RLS defense in depth later. | OD-007/OD-024 resolution or permission model change. |
| ARCH-006 | Services own use cases; repositories own persistence. | Approved for Phase 1 baseline | Keeps business policy out of UI and persistence adapters. | Domain phases introduce services/repositories incrementally. | New domain service or repository pattern. |
| ARCH-007 | Transaction intent belongs to services/use cases. | Approved for Phase 1 baseline | Commerce operations need atomic business outcomes. | Repositories may expose transaction mechanics but not choose business transitions. | Order, payment, inventory, or coupon implementation. |
| ARCH-008 | Typed results use a discriminated union. | Approved for Phase 1 baseline | Encourages exhaustive handling and avoids ambiguous optional fields. | P1-M3 should implement or refine this shape. | Result contract exception. |
| ARCH-009 | Error codes are stable and user messages map at presentation. | Approved for Phase 1 baseline | Prevents raw internals and supports Arabic UI mapping. | Services return codes, not final Arabic copy. | New public error family. |
| ARCH-010 | Logging uses correlation ids and allowlisted structured fields. | Approved for Phase 1 baseline | Supports support/debugging without leaking PII/secrets. | P1-M3 defines primitives; Phase 8 adds monitoring. | Logging platform or retention decision. |
| ARCH-011 | Environment classes include a dedicated non-production cloud target; local/disposable is not selected for P1-M2. | Approved for P1-M2 | Prevents wrong-target Supabase/database actions. | OD-023 blocks production provisioning; future local rehearsal requires separate approval. | Environment or release policy change. |
| ARCH-012 | Browser-exposed, server-only, privileged, and build metadata variables are separate. | Approved for P1-M2 | Public prefixes expose values to the browser. | P1-M2 validates only public URL and publishable key; no privileged client exists. | Supabase key guidance or provider secret change. |
| ARCH-013 | Public caching must be explicit; protected reads must avoid shared leakage. | Approved for Phase 1 baseline | Prevents stale or cross-user data exposure. | Mutation milestones must revalidate affected reads. | New caching or revalidation strategy. |
| ARCH-014 | Health endpoint returns only minimal safe status. | Approved for Phase 1 baseline | Health must not become an information leak. | Handler not created in P1-M1. | Health endpoint implementation. |
| ARCH-015 | Generated DB types are separate from domain, DTO, input, and view-model types. | Approved for Phase 1 baseline | Database shape is not the whole application model. | P1-M4/Phase 2 choose path and generation checks. | Generated type location or schema workflow change. |
| ARCH-016 | Testing expands by boundary and domain risk. | Approved for P1-M2 | Security and commerce need targeted denial/failure evidence. | P1-M2 adds environment, factory, and source-boundary tests; later milestones own database/Auth tests. | New boundary or domain implementation. |
| ARCH-017 | Dependency direction prohibits client-to-server-only and UI-to-repository imports. | Approved for P1-M2 | Keeps trust boundaries auditable. | P1-M2 verifies no application imports the factories. | Module layout or exception request. |

Open product and operations decisions remain Open. Architecture approval does not approve OD-007, OD-020, OD-023, OD-024, currency, guest checkout, inventory, payment, legal, or production launch decisions.

## 20. Security Review

| Threat | Boundary | Architecture response |
| --- | --- | --- |
| Browser secret exposure | Environment and client bundle | Public prefixes only for browser-exposed values; secret/privileged variables are server-only. |
| Client importing privileged modules | Module graph | Prohibit client imports of server-only modules, repositories, privileged clients, and secret config; add import tests later. |
| Trusting browser identity | Auth boundary | Server-compatible identity validation required for protected work; browser state ignored. |
| Missing authorization | Permission boundary | Capabilities and ownership checked server-side before protected services. |
| Cross-user access | Ownership boundary | Customer-owned resources require explicit ownership checks and later RLS denial tests. |
| Raw error exposure | Result/error boundary | Stable safe errors leave server; raw causes stay in server logs only. |
| PII logging | Logging boundary | Structured allowlist and redaction; no tokens, passwords, keys, full payment data, or raw provider payloads. |
| Unsafe shared caching | Cache boundary | Protected reads must not use shared public cache; mutations revalidate affected reads. |
| Wrong environment targeting | Environment boundary | Explicit environment classes; dedicated non-production cloud target for P1-M2; OD-023 blocks production provisioning. |
| Service-role misuse | Privileged client boundary | Privileged clients are narrow, server-only, and never a workaround for missing auth/RLS design. |
| Duplicated business logic | Entry/service boundary | Server Actions and Route Handlers call shared services; no duplicated commerce policy. |
| Open decisions silently assumed | Decision boundary | Open decisions remain open and stop implementation at their documented default actions. |

## 21. Non-Goals

P1-M2 excludes Supabase CLI/configuration, Docker/local Supabase, schema, migrations, generated DB types, seeds, Auth, RLS, Storage, services/repositories implementation, validators implementation, permissions implementation, Server Actions, Route Handlers, health endpoint, catalog/checkout/order/payment code, broad Client Component refactor, Phase 2 work, and production-readiness claims. P1-M4 adds only the narrow reviewed rehearsal artifacts and final cleaned-state generated types; it does not add domain schema, Auth, Storage, domain RLS, or production behavior.

## 22. Implementation Consequences

- P1-M2 follows the dedicated non-production cloud target, current Supabase key terminology, project-scoped MCP review, browser/server client separation, and no-production-provisioning rule while OD-023 is open.
- P1-M3 must implement any server primitives according to the approved result union, validation/auth/permission sequence, logging/correlation policy, server-only import boundary, and health-output limits.
- P1-M4 follows immutable migration history, explicit target selection, generated-type separation, deterministic non-sensitive seed rules, and Supabase/Postgres security guidance. It is complete through PR #13 at merge `b3bb615ed978d378164a9509356f788fc4c8aae4`; no active P1-M4 implementation branch remains.
- Later domain phases must introduce services, repositories, validators, permission helpers, and tests only for their approved scope.

P1-M1 through P1-M4 are complete, and all Phase 1 exit-gate evidence is satisfied. Phase 1 closed with completion-record PR #14 at `294ec6777e4ecb104e0362855addc1867eff70a6`. Phase 2 is In Progress only for its narrowly approved P2-M1 database-security slice; application Auth, application persistence, later Phase 2 milestones, and production operations remain unimplemented.

## 23. Review and Update Triggers

Review this architecture when:

- A new entry-point category is added.
- Client/server boundaries change.
- Authentication guidance changes.
- Supabase key/session guidance changes.
- A new provider or third-party integration is introduced.
- Caching or revalidation rules change.
- Result/error contracts change.
- Generated database type location or schema workflow changes.
- An open decision is resolved.
- A later milestone needs an exception.

## Official Guidance Reviewed

Reviewed on 2026-07-20:

- Next.js official docs for Server and Client Components, updating data / Server Actions, Route Handlers, cookies, caching, error handling, data security, environment variables, and production behavior.
- Supabase official docs for Next.js SSR client separation, API keys, sessions, Data API security, local development workflow, and breaking-change changelog.
- Supabase changelog items relevant to architecture: publishable/secret API-key transition, Data API/GraphQL exposure requiring explicit grants, OpenAPI anon-key access removal, OAuth token endpoint status-code change, pg_graphql default changes, and self-hosted Postgres/Studio changes.
- Repository skills: `.agents/skills/supabase/SKILL.md` and `.agents/skills/supabase-postgres-best-practices/SKILL.md`.

P1-M2/P1-M3 documentation evidence did not include database operations. P1-M4 operational evidence separately records project-scoped MCP migration, seed, type-generation, and advisor verification against the dedicated non-production project; no production resource was touched.

Completion-time Supabase guidance was reviewed on 2026-08-09. It reconfirmed that MCP is project-scoped development tooling; reviewed schema SQL uses `apply_migration`, not `execute_sql`; remote migration versions are authoritative; applied history is immutable and fixes use forward migrations; generated types come from database schema; and `supabase/seed.sql` is the canonical seed boundary. The guidance/changelog does not invalidate the approved MCP-only workflow, and generic CLI examples do not override it.
