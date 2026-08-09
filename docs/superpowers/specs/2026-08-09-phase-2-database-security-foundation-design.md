# Phase 2 Database and Security Foundation Design

## Status

Approved for planning on 2026-08-09. This document defines the execution architecture for Phase 2 and the detailed design boundary for P2-M1. It does not authorize implementation of later Phase 2 milestones whose open-decision gates remain unresolved.

Phase 1 is complete on `main` at merge commit `294ec6777e4ecb104e0362855addc1867eff70a6`. Phase 2 remains unimplemented until a separate implementation plan is approved and executed milestone by milestone.

## 1. Goals

Phase 2 establishes the database and database-security foundation in narrow, independently reviewable schema slices. Each slice must leave the persistent development project in a valid forward state, produce reproducible generated types, document intentional grants and RLS, and avoid importing prototype browser data as trusted application data.

The phase does not replace mock Auth UI, cut the application over to persisted catalog data, implement checkout, integrate payments, provision production infrastructure, or resolve unrelated business decisions by assumption.

## 2. Approved Environment and Tooling Model

Phase 2 continues the Phase 1 P1-M4 workflow against the existing dedicated non-production Supabase cloud development project:

- Project ref: `iphbnzljtyefficqyajq`
- Region: `eu-west-1`
- Environment class: dedicated non-production cloud development
- Supabase management, database inspection, advisory checks, generated types, and all DDL: project-scoped MCP only. The sole P2-M1 exception is the hosted public Auth settings read and two `signInAnonymously()` calls required to establish the approved non-production RLS fixtures; both use only the project publishable credential and the normal public Auth API.
- Database DDL path: reviewed SQL through MCP `apply_migration`
- Ad-hoc schema DDL through `execute_sql`: prohibited
- Docker/local Supabase stack: out of scope
- Supabase CLI and `supabase/config.toml`: out of scope
- Production project or production data: prohibited while OD-023 remains open

The persistent development migration history is immutable. After a migration is applied, corrections use a new forward migration. No reset, history rewrite, destructive replay, or manual repair of applied migration files is permitted.

## 3. Forward-Only Verification Model

Phase 2 intentionally replaces the roadmap's earlier local/disposable fresh-reset assumption with a forward-only cloud-development verification model.

For every schema slice:

1. Write and review the intended schema/RLS contract before any remote mutation.
2. Verify the exact Supabase project identity and current migration history.
3. Fail closed on unexpected target identity or migration-history drift.
4. Apply the reviewed migration through MCP `apply_migration`.
5. Treat the Supabase-generated remote migration version as authoritative.
6. Immediately record the exact applied SQL locally under `supabase/migrations/<REMOTE_VERSION>_<name>.sql`.
7. Verify tables, constraints, grants, RLS, and data shape using read-only MCP inspection/query operations.
8. Generate `types/database.generated.ts` from the resulting schema and prove reproducibility.
9. Run Supabase security/performance advisors and classify findings.
10. Run repository tests plus lint, typecheck, build, and `git diff --check`.
11. Commit only after the remote and repository states agree.

A fresh-empty replay is not claimed by Phase 2. Clean replay/upgrade evidence must be performed later in an approved disposable or staging environment before production readiness. The absence of fresh-reset evidence must remain explicit in Phase 2 completion records.

## 4. Phase Decomposition

Phase 2 remains decomposed into the roadmap's independently reviewable milestones:

- P2-M1 — Identity and Authorization Schema
- P2-M2 — Catalog Schema
- P2-M3 — Customer and Commerce Schema
- P2-M4 — Inventory, Coupon, Shipping, and Review Schema
- P2-M5 — Payment and Configuration Schema
- P2-M6 — Constraints, Indexes, Grants, RLS, and Storage Policies
- P2-M7 — Seed and Static-Data Migration Plan

P2-M6 is not a license to postpone basic security until the end. Each earlier milestone must ship its minimum required constraints, intentional grants, and RLS with the slice. P2-M6 is the cross-slice hardening and completeness pass.

Later milestones remain blocked whenever an applicable open decision is unresolved. The planning process must defer affected schema instead of inventing business rules.

## 5. P2-M1 Approved Role Model

Core MVP application roles are exactly:

```text
customer
admin
```

The database role value is represented by a Postgres enum named `app_role`.

Rules:

- `customer` is the default application role.
- The browser cannot request, insert, update, or promote an `admin` role.
- The application does not create `roles`, `permissions`, `role_permissions`, `user_roles`, or equivalent dynamic-role tables for Core MVP.
- Fine-grained capabilities remain code-owned in the centralized server capability map required by the architecture and requirements documents.
- Specialized operational roles remain deferred.
- Database RLS remains defense in depth and does not replace server capability checks.

## 6. P2-M1 Profile Schema

P2-M1 creates one minimal public profile table:

```sql
create type public.app_role as enum ('customer', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'customer',
  display_name text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_length
    check (
      display_name is null
      or char_length(btrim(display_name)) between 1 and 120
    )
);
```

Design intent:

- `profiles.id` is the identity boundary and equals the Supabase Auth user primary key.
- Email is not duplicated into `public.profiles`; Auth remains the source of truth for identity email.
- Phone numbers, addresses, shipping details, payment details, preferences, and other PII are excluded from P2-M1.
- `display_name` is optional and deliberately non-authoritative for authentication or authorization.
- No profile row is seeded for a real person.

P2-M1 does not create a signup trigger. Phase 3 owns the actual Auth registration/OAuth provisioning flow and must choose a tested exactly-once profile-provisioning mechanism. This avoids making an unimplemented Auth flow depend on a trigger during the schema-only milestone.

## 7. P2-M1 Grants and RLS

`public.profiles` is RLS-enabled immediately.

Minimum client-facing access in P2-M1:

- `anon`: no table privileges.
- `authenticated`: `SELECT` only.
- `authenticated` users may select only their own profile row where `auth.uid() = id`.
- `authenticated` receives no direct `INSERT`, `UPDATE`, or `DELETE` table privilege in P2-M1.
- No RLS policy grants cross-user reads.
- No policy grants administrator-wide reads yet because administrator bootstrap/lifecycle and server capability enforcement are Phase 3 concerns.

This deliberately prevents a customer from changing `role` without introducing column-level privilege complexity or an early privileged mutation API. Profile mutation may be added later through an approved server boundary with explicit field allowlists and corresponding RLS/grant changes.

The intended policy shape is:

```sql
alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);
```

Any existing default grants observed on the target must be reviewed explicitly rather than assumed.

## 8. Administrator Bootstrap and Audit Boundary

P2-M1 defines the lifecycle contract but does not promote an administrator and does not create a browser or UI path for role management.

Approved constraints:

- No user is automatically made `admin` by migration, seed, email address, metadata, or browser input.
- First-admin assignment occurs only in a later approved privileged server workflow after a concrete authenticated user exists.
- The bootstrap operation must receive an explicit target user identity and a non-empty reason.
- Later admin grant/revoke operations must record actor, target, action, reason, and timestamp.
- Removing the final administrator is prohibited.
- The capability `roles.manage` remains deferred unless separately approved.
- No role-management UI is introduced in P2-M1.

P2-M1 does not create a permanent admin-audit table yet. Audit retention and user-deletion semantics intersect with OD-016 privacy/retention policy, so the execution plan records the required audit contract and defers the persistent audit record shape until the affected lifecycle milestone can satisfy both authorization and retention requirements without inventing policy.

## 9. Generated Types

After every applied Phase 2 migration:

- Generate canonical database types from the current remote schema.
- Store only the final generated state at `types/database.generated.ts`.
- Generate twice from the unchanged remote state and require byte-equivalent output.
- Repository tests must detect stale or structurally inconsistent generated output for the schema slice under implementation.
- Generated database types remain persistence-shape types and are not domain models or runtime validation.

P2-M1 generated types must include `public.profiles` and `public.app_role` and must not contain any unrelated P2-M2+ domain tables.

## 10. Seeds

The canonical seed boundary remains `supabase/seed.sql`.

P2-M1 adds no real user, email, password, phone number, administrator, Auth identity, or other PII to the canonical seed. Because `profiles.id` references `auth.users`, P2-M1 does not fabricate profile rows without corresponding controlled Auth fixtures.

P2-M1's approved identity-specific fixture workflow uses exactly two anonymous Supabase Auth users created through the normal public `signInAnonymously()` Auth API only after Anonymous Sign-Ins are confirmed enabled on the dedicated non-production cloud development project. These identities require no email, phone, password, OAuth identity, or user metadata; they exist solely to establish two real authenticated IDs/sessions for operational own-row/cross-user RLS verification. Use dedicated public clients with `persistSession: false`, `autoRefreshToken: false`, and `detectSessionInUrl: false`; do not use repository browser/SSR factories. Access/refresh tokens and any other session secret stay process-local and must never be committed, logged, or documented. The resulting UUIDs may be passed only as transient, non-secret orchestration/query parameters for the immediate RLS proof; never persist them in a repository file, commit, report, or PR. Before creation, read-only evidence must show zero anonymous users; make at most two ordered calls with no blind retry, then verify exactly two anonymous users. A failed or ambiguous response, unexpected count, or inability to prove two distinct anonymous sessions is a stop-and-reconcile blocker because automatic cleanup is unavailable. The workflow must never directly manipulate `auth.users`, use a service-role/secret key, or touch production. Temporary `public.profiles` rows remain transaction-scoped and rollback-only; the anonymous Auth identities are not canonical seed data and are not an application Auth implementation.

## 11. Testing Strategy

Before remote apply, repository tests should validate the intended migration contract as text/structure where practical. After remote apply, verification combines repository evidence and MCP operational evidence.

P2-M1 must verify at minimum:

- the migration creates only the approved enum/table/security objects;
- `profiles.id` references `auth.users(id)` with the approved delete behavior;
- default role is `customer`;
- role enum rejects values outside `customer`/`admin`;
- display-name constraint rejects empty/whitespace-only and overlong non-null values;
- RLS is enabled;
- `anon` cannot read profiles;
- authenticated user A can read profile A;
- authenticated user A cannot read profile B;
- authenticated clients cannot insert profiles directly;
- authenticated clients cannot update `role` or other profile columns directly;
- authenticated clients cannot delete profiles;
- no administrator is created or promoted by migration/seed;
- final generated types exactly match the remote schema;
- security and performance advisors contain no unclassified material finding;
- full repository lint/typecheck/test/build/diff-check gates pass.

Because the application has not implemented Supabase Auth yet, tests that require real authenticated sessions use the approved two-anonymous-user non-production fixture method above. Before either fixture is created, the hosted Auth settings endpoint must confirm Anonymous Sign-Ins are enabled through a public/publishable credential. If that setting is disabled, or the public Auth API cannot yield two separate anonymous authenticated sessions without PII, the migration may not be declared complete merely from static SQL inspection; the milestone remains blocked until allowed/denied RLS behavior is operationally demonstrated.

## 12. Current Supabase Guidance Review

The 2026-08-09 implementation-time review confirms the design direction:

- application user data that needs API access belongs in an application schema such as `public` and may reference the `auth.users` primary key;
- such tables should be protected with RLS and intentional privileges;
- RLS uses `USING` for existing-row visibility and `WITH CHECK` for accepted new-row state;
- grants and RLS are separate layers of Data API security;
- `anon`, `authenticated`, and `service_role` are database/API roles, not substitutes for application roles such as `customer` and `admin`;
- service-role/secret credentials bypass normal RLS protections and remain server-only;
- signup triggers are supported but can block signup if they fail, reinforcing the decision not to introduce one before the Auth provisioning workflow is designed and tested.

Implementation must recheck current official Supabase guidance immediately before each security-sensitive milestone.

## 13. Documentation Lifecycle

Phase 2 planning/implementation will introduce and maintain:

- `docs/database.md` — current database design, tables, constraints, indexes, migrations, and data classification;
- `docs/security-model.md` — grants, RLS, ownership, capability/database boundary, privileged-access rules, and denial evidence;
- `docs/phases/phase-02-database-security-foundation.md` — phase execution state and milestone evidence;
- `docs/superpowers/plans/...` — milestone implementation plans;
- `docs/roadmap.md` — only status/blocker corrections supported by merged evidence.

Historical design specs remain historical and are not rewritten to pretend decisions existed earlier than they did.

## 14. Milestone Blockers After P2-M1 Planning

This design does not silently resolve unrelated business decisions.

- P2-M2 remains blocked from final catalog schema by the remaining OD-003 price/discount/variant-override semantics; OD-025's variant-only inventory boundary is approved.
- P2-M3 remains blocked by applicable country, currency, tax, and guest-checkout decisions.
- P2-M4 remains blocked by shipping, inventory, coupon, review, and sellable-item decisions as applicable.
- P2-M5 remains blocked by currency/payment/manual-method/provider/expiry decisions.
- P2-M6 follows the included slices and cannot manufacture missing business semantics.
- P2-M7 excludes or flags unapproved claims/content and never imports browser-local users/orders as trusted production data.
- OD-023 remains open and production Supabase provisioning remains prohibited.

The correct behavior for a blocked milestone is to stop that slice and record the blocker, not choose a convenient business rule.

## 15. Recovery and Failure Rules

If a pre-apply contract test fails, fix the unapplied migration draft and retest.

If `apply_migration` fails, capture the exact remote result and inspect history/state before attempting anything else. Do not assume whether the migration was recorded.

If an applied migration succeeds but a design defect is found afterward, never edit the applied migration. Create a reviewed forward correction migration.

If target identity or migration history is unexpected, perform no database mutation.

If RLS or advisor verification reveals a material security issue, the milestone is blocked until a forward fix is applied and reverified.

No destructive reset is used as recovery on the persistent cloud development project.

## 16. P2-M1 Acceptance Boundary

P2-M1 is complete only when all of the following are true:

1. The approved narrow identity migration exists locally with the authoritative remote version.
2. Remote migration history includes it exactly once in the expected position.
3. `public.app_role` contains only `customer` and `admin`.
4. `public.profiles` matches the approved minimal schema.
5. RLS and grants enforce own-profile read and no direct client writes.
6. Allowed/denied behavior is operationally demonstrated against the non-production target.
7. No admin is auto-created or promoted.
8. No role-management UI, dynamic role tables, Auth UI replacement, or later-domain schema is introduced.
9. Canonical generated types are reproducible and current.
10. Seed state contains no real identity or PII.
11. Advisors contain no unresolved material security/performance finding.
12. Repository quality gates pass.
13. Documentation records the exact evidence and preserves all unresolved later-milestone blockers.

Passing P2-M1 authorizes planning/execution of only those subsequent Phase 2 slices whose own dependencies and decisions are satisfied. It does not authorize Phase 3 Auth implementation or production use.
