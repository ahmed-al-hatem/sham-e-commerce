# P2-M1 Identity and Authorization Schema Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish the minimal `customer`/`admin` identity persistence boundary with own-profile RLS, no direct client writes, reproducible generated types, and forward-only Supabase MCP evidence.

**Architecture:** P2-M1 adds only `public.app_role` and `public.profiles`. The persistent non-production Supabase cloud project remains the only database target; schema DDL is applied through MCP `apply_migration`, the remote migration version is authoritative, and applied history is immutable. The milestone deliberately does not implement Auth UI/provisioning, admin promotion, dynamic roles, later commerce schema, or production infrastructure.

**Tech Stack:** PostgreSQL 17 on Supabase, Supabase MCP, Supabase Auth identity FK, Postgres RLS/grants, generated Supabase TypeScript types, Vitest, strict TypeScript, Next.js repository quality gates.

## Global Constraints

- Target project ref is exactly `iphbnzljtyefficqyajq` in `eu-west-1`; it is dedicated non-production development only.
- Supabase management, database inspection, advisory checks, generated types, and all DDL are project-scoped MCP only. The sole P2-M1 exception is the hosted public Auth settings read and two `signInAnonymously()` calls required to establish approved non-production RLS fixtures; both use only the publishable credential and normal public Auth API.
- All schema DDL uses MCP `apply_migration`; never use `execute_sql` for DDL.
- Never edit an applied migration; corrections use new forward migrations.
- Never reset the persistent cloud development project.
- The authoritative migration version comes from the successful remote apply; never invent a timestamp/version beforehand.
- No Supabase CLI, Docker/local stack, `supabase/config.toml`, CI Supabase secrets, or production project/data.
- Core application roles are exactly `customer` and `admin`; `customer` is the default.
- Do not create `roles`, `permissions`, `role_permissions`, `user_roles`, role editor, or specialized-role schema.
- `profiles` contains only `id`, `role`, optional `display_name`, `created_at`, and `updated_at`.
- Do not duplicate Auth email or add phone/address/payment/other PII to P2-M1.
- Do not create a signup trigger in P2-M1.
- `anon` has no profile access; `authenticated` can only `SELECT` its own row and receives no direct profile write privilege.
- No admin is automatically created or promoted.
- Canonical generated types stay at `types/database.generated.ts` and must be generated twice identically after the final remote state.
- `supabase/seed.sql` remains free of real/synthetic Auth users and identity PII for this milestone.
- Phase 2 uses forward-only cloud-dev verification; do not claim fresh-empty replay evidence.
- OD-023 remains open; production provisioning remains blocked.
- Preserve unrelated work and the existing stash; fail closed on unexpected Git or Supabase state.

---

## File Structure

**Create during implementation:**

- `tests/unit/p2-m1-identity-schema.test.ts` — repository contract for the exact P2-M1 migration boundary, generated types, and no-scope-creep rules.
- `supabase/migrations/<REMOTE_VERSION>_p2_m1_identity_profiles.sql` — exact SQL successfully applied remotely; the filename is created only after MCP returns the authoritative version.
- `docs/database.md` — current database design/evidence for P2-M1 and forward-only environment limitations.
- `docs/security-model.md` — grants/RLS/ownership/role boundaries and operational denial evidence.
- `docs/phases/phase-02-database-security-foundation.md` — Phase 2 execution status, P2-M1 evidence, blockers, and non-goals.

**Modify during implementation:**

- `types/database.generated.ts` — final generated remote schema types.
- `docs/roadmap.md` — record Phase 1 closed and Phase 2/P2-M1 implementation state only when supported by evidence.
- `docs/development-workflow.md` — replace stale Phase 2 disposable-reset wording with the approved forward-only MCP rule if still present.
- `docs/testing-strategy.md` — document the P2 database/RLS verification split between repository contract tests and MCP operational evidence.

**Must remain unchanged unless a verified implementation need proves otherwise:**

- `package.json`
- `package-lock.json`
- application UI/runtime code
- existing P1-M4 migration files
- `supabase/rehearsal/p1-m4-seed.sql`

---

### Task 1: Local Git and Worktree Preflight

**Files:**
- Read: `AGENTS.md`
- Read: `docs/superpowers/specs/2026-08-09-phase-2-database-security-foundation-design.md`
- Read: `docs/roadmap.md`
- Read: `docs/architecture.md`
- Read: `docs/development-workflow.md`
- Read: `docs/testing-strategy.md`

**Interfaces:**
- Consumes: merged Phase 1 `main` state and the approved Phase 2 design.
- Produces: verified local execution baseline and isolated implementation worktree; no Supabase interaction or database mutation.

- [ ] **Step 1: Verify repository state before creating an implementation worktree/branch**

Run the repository's normal safe Git inspection commands:

```bash
git fetch origin
git status --short
git stash list
git rev-parse origin/main
```

Expected baseline before the design/planning PR is merged: `origin/main` is at least `294ec6777e4ecb104e0362855addc1867eff70a6`. At execution time, use the then-current merged `main`; do not hard-reset or rewrite user work.

- [ ] **Step 2: Create an isolated P2-M1 implementation worktree using the repository's approved worktree workflow**

Use branch:

```text
agent/p2-m1-identity-authorization-schema
```

Base it on the current merged `main` that contains this spec and plan. Do not reuse the design branch as the implementation branch.

- [ ] **Step 3: Record local preflight result without committing**

Report exact Git head, worktree path/branch, and stash preservation. Do not inspect, query, or mutate Supabase until the RED repository contract in Task 2 has failed for the intended reason and is committed.

---

### Task 2: Add the RED Repository Contract Test

**Files:**
- Create: `tests/unit/p2-m1-identity-schema.test.ts`
- Read: `tests/unit/supabase-workflow.test.ts`
- Read: `tests/unit/supabase-boundaries.test.ts`

**Interfaces:**
- Consumes: existing Vitest and Supabase workflow-test conventions.
- Produces: a failing contract that accepts exactly one P2-M1 migration only after it is recorded locally.

- [ ] **Step 1: Write the failing test file**

Create `tests/unit/p2-m1-identity-schema.test.ts` with tests that locate exactly one file matching:

```ts
/_p2_m1_identity_profiles\.sql$/
```

The test must read that migration and assert required fragments/semantics for:

```sql
create type public.app_role as enum ('customer', 'admin')
create table public.profiles
id uuid primary key references auth.users(id) on delete cascade
role public.app_role not null default 'customer'
display_name text null
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
alter table public.profiles enable row level security
revoke all on table public.profiles from anon, authenticated
grant select on table public.profiles to authenticated
create policy "profiles_select_own"
using ((select auth.uid()) = id)
```

Also assert that the migration does **not** contain schema objects named:

```text
roles
permissions
role_permissions
user_roles
```

and does not contain:

```text
create trigger
email
phone
address
payment
```

Use token/object-aware regular expressions so comments or the migration name do not create false positives.

- [ ] **Step 2: Add generated-type boundary assertions**

In the same test file, read `types/database.generated.ts`. Before remote apply it should still represent the Phase 1 cleaned public schema, so add assertions structured to become green only after P2-M1 type generation:

```ts
expect(types).toContain('profiles')
expect(types).toContain('app_role')
expect(types).toContain('"customer" | "admin"')
```

Also reject later-domain table names such as `products`, `orders`, `payments`, `inventory`, and `coupons` using precise generated-type structure matching.

- [ ] **Step 3: Run only the new test and prove RED**

Run:

```bash
npx vitest run tests/unit/p2-m1-identity-schema.test.ts
```

Expected: FAIL because no P2-M1 migration exists and generated types do not yet include `profiles`/`app_role`.

A syntax/config/environment failure is not an acceptable RED signal; fix only test-harness mistakes before continuing.

- [ ] **Step 4: Commit the RED contract test**

```bash
git add tests/unit/p2-m1-identity-schema.test.ts
git diff --cached --check
git commit -m "test(db): define P2-M1 identity schema contract"
```

---

### Task 3: Fail-Closed Supabase Operational Preflight

**Files:**
- Read: `types/database.generated.ts`

**Interfaces:**
- Consumes: committed RED repository contract from Task 2 and the isolated worktree from Task 1.
- Produces: verified non-production operational baseline; no repository or database mutation.

- [ ] **Step 1: Verify Supabase target and existing migration history read-only**

Through project-scoped Supabase MCP, require:

```text
project ref = iphbnzljtyefficqyajq
region = eu-west-1
```

Require migration history to contain the existing P1-M4 entries in order and no unexpected unrecorded schema work:

```text
20260808231823 p1_m4_rehearsal_create
20260809104416 p1_m4_rehearsal_cleanup
```

If target identity/history differs, STOP before any mutation.

- [ ] **Step 2: Verify the current public schema and advisors read-only**

Require the pre-P2 public schema to match merged Phase 1 evidence (empty public domain schema). Record any advisor finding without changing the database.

If unexpected public domain objects exist, STOP.

- [ ] **Step 3: Establish the approved non-production anonymous Auth fixtures without exposing session secrets**

Use the hosted Auth settings endpoint through the project publishable credential and require Anonymous Sign-Ins to be enabled before creating fixtures. First use a read-only query to require zero existing anonymous Auth users. Use two dedicated public `createClient` instances configured with `persistSession: false`, `autoRefreshToken: false`, and `detectSessionInUrl: false`; do not use repository browser/SSR factories. Make at most two ordered `signInAnonymously()` calls with empty user metadata and separate in-memory session state. Do not blind-retry either call. After both successful responses, require exactly two anonymous Auth users, two distinct UUIDs, `is_anonymous = true`, an authenticated session for each, and the authenticated Postgres role.

Retain access/refresh tokens only in process memory; never print, commit, write, or document tokens, passwords, publishable credentials, emails, phones, or user metadata. Pass the resulting UUIDs only as transient non-secret parameters to the immediate operational RLS proof; never persist them in repository files, commits, reports, or PRs. Record only non-secret aggregate evidence that two distinct non-production anonymous IDs and authenticated sessions existed. These identities exist solely for operational RLS verification and are not seed data or Phase 3 Auth implementation. Do not insert, update, delete, or otherwise manipulate `auth.users` directly; do not add a repository/service-role secret. If a call fails or is ambiguous, a user count is unexpected, Anonymous Sign-Ins are disabled, or the public Auth API cannot create both safe sessions, STOP before applying P2-M1 and reconcile with the project owner because automatic cleanup is unavailable.

- [ ] **Step 4: Record operational preflight result without committing**

Report exact target ref, region, migration history, empty public-schema evidence, advisor state, and whether two safe fixture IDs exist. Do not apply a migration unless every operational gate passed after Task 2's confirmed RED signal.

---

### Task 4: Review and Apply the Minimal P2-M1 Migration

**Files:**
- Create after remote apply: `supabase/migrations/<REMOTE_VERSION>_p2_m1_identity_profiles.sql`
- Test: `tests/unit/p2-m1-identity-schema.test.ts`

**Interfaces:**
- Consumes: exact approved SQL below and successful Task 3 operational preflight.
- Produces: one remote forward migration plus an identical local canonical migration file.

- [ ] **Step 1: Review this exact migration SQL before mutation**

Use this SQL as the approved baseline; only make a pre-apply correction if the current PostgreSQL/Supabase target proves a concrete syntax/compatibility issue, and document that correction before applying:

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

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);
```

Do not add trigger functions, admin helpers, dynamic role tables, or later-domain schema.

- [ ] **Step 2: Re-verify target identity/history immediately before apply**

Repeat project-ref and migration-history checks. If anything changed since Task 3, STOP.

- [ ] **Step 3: Apply through MCP `apply_migration`**

Migration name:

```text
p2_m1_identity_profiles
```

Apply the reviewed SQL exactly once. Capture the authoritative version returned/recorded by Supabase.

If apply fails, inspect remote history/state before any retry. Never guess whether the migration was recorded.

- [ ] **Step 4: Record the exact successful SQL locally under the remote version**

Create exactly:

```text
supabase/migrations/<REMOTE_VERSION>_p2_m1_identity_profiles.sql
```

The contents must match the successfully applied SQL, including any documented pre-apply correction.

- [ ] **Step 5: Run the migration-contract portion of the RED test**

Run:

```bash
npx vitest run tests/unit/p2-m1-identity-schema.test.ts
```

Expected at this point: migration assertions pass; generated-type assertions may still fail because type generation occurs in Task 6.

- [ ] **Step 6: Commit the applied migration artifact**

```bash
git add supabase/migrations/<REMOTE_VERSION>_p2_m1_identity_profiles.sql
git diff --cached --check
git commit -m "feat(db): add P2-M1 identity schema"
```

---

### Task 5: Verify Remote Schema, Grants, and RLS Behavior

**Files:**
- No repository file mutation required for the operational checks.
- Later documentation consumes the recorded evidence.

**Interfaces:**
- Consumes: applied P2-M1 migration and two approved non-production anonymous Auth fixture UUIDs/sessions from Task 3.
- Produces: read-only/transaction-rolled-back schema and RLS evidence.

- [ ] **Step 1: Verify exact remote objects read-only**

Using MCP inspection/query tools, verify:

```text
public.app_role = customer, admin
public.profiles columns = id, role, display_name, created_at, updated_at
profiles primary key = id
profiles.id FK -> auth.users(id), ON DELETE CASCADE
profiles RLS = enabled
```

Verify no unrelated P2 tables were introduced.

- [ ] **Step 2: Verify table privileges read-only**

Query privilege metadata and require:

```text
anon SELECT = false
authenticated SELECT = true
authenticated INSERT = false
authenticated UPDATE = false
authenticated DELETE = false
```

Also inspect existing target grants rather than assuming Supabase defaults.

- [ ] **Step 3: Verify the policy definition read-only**

Inspect `pg_policies` and require one P2-M1 policy on `public.profiles`:

```text
profiles_select_own
command = SELECT
roles include authenticated
USING resolves to auth.uid() = id
```

No cross-user/admin-wide P2-M1 policy is allowed.

- [ ] **Step 4: Operationally prove own-row vs cross-user SELECT with rollback-only fixture rows**

Use the two approved anonymous Auth fixture UUIDs `A` and `B`, whose separate authenticated sessions were established through the public Auth API in Task 3. As the database owner inside a transaction, insert only temporary `public.profiles` rows for those existing Auth IDs, then switch the transaction to the `authenticated` database role and set the request JWT subject to `A` using the current supported PostgREST/Supabase request-claim mechanism. Keep any captured session token process-local; the transaction must use only the non-secret UUID evidence/claim value needed for the policy proof.

The authenticated query:

```sql
select id from public.profiles order by id;
```

must return only `A`, never `B`.

Rollback the transaction so no profile fixture remains. Do not modify `auth.users` directly.

If the current request-claim mechanism differs from the reviewed implementation-time Supabase/PostgREST guidance, STOP and update the test method before running it; do not weaken the policy.

- [ ] **Step 5: Verify no direct client writes using privilege evidence**

Require `has_table_privilege`/equivalent metadata to show no authenticated INSERT/UPDATE/DELETE privilege. Do not intentionally leave failed transactions or persistent fixture data merely to prove permission errors.

- [ ] **Step 6: Verify final state after rollback**

Require:

```text
public.profiles row count = 0
```

unless a pre-existing explicitly approved non-production profile existed before this milestone. No new permanent identity row is allowed from P2-M1 verification.

---

### Task 6: Generate and Lock Canonical Database Types

**Files:**
- Modify: `types/database.generated.ts`
- Test: `tests/unit/p2-m1-identity-schema.test.ts`

**Interfaces:**
- Consumes: final applied remote P2-M1 schema.
- Produces: reproducible canonical generated TypeScript database types.

- [ ] **Step 1: Generate TypeScript types through Supabase MCP**

Generate from project `iphbnzljtyefficqyajq` and replace `types/database.generated.ts` with the exact generated output.

Do not hand-edit generated type shapes.

- [ ] **Step 2: Generate a second time without changing the remote schema**

Require the second output to be byte-equivalent to the first. If outputs differ, STOP and investigate before committing.

- [ ] **Step 3: Run the focused P2-M1 test**

```bash
npx vitest run tests/unit/p2-m1-identity-schema.test.ts
```

Expected: PASS.

- [ ] **Step 4: Run existing Supabase workflow/boundary tests**

```bash
npx vitest run tests/unit/supabase-boundaries.test.ts tests/unit/supabase-workflow.test.ts tests/unit/p2-m1-identity-schema.test.ts
```

Expected: all focused files pass. If an existing P1-M4 test assumes an empty public schema as a permanent invariant, update only the now-stale assertion so it verifies the intended P1-M4 cleanup artifact/history without rejecting the legitimate P2-M1 schema.

- [ ] **Step 5: Commit generated types and any necessary stale-test correction**

Stage only:

```text
types/database.generated.ts
tests/unit/p2-m1-identity-schema.test.ts
```

plus `tests/unit/supabase-workflow.test.ts` only if a P1-M4 empty-schema assertion genuinely became stale.

Commit:

```bash
git commit -m "test(db): verify P2-M1 generated schema"
```

---

### Task 7: Review Supabase Advisors

**Files:**
- No repository change unless documentation records the result.

**Interfaces:**
- Consumes: final P2-M1 remote schema.
- Produces: classified security/performance advisor evidence.

- [ ] **Step 1: Run security advisors through MCP**

Record every finding. Any material RLS/grant/security finding blocks completion.

- [ ] **Step 2: Run performance advisors through MCP**

Record every finding. Do not add speculative indexes merely to reach zero; classify relevance to this tiny schema.

- [ ] **Step 3: If a forward database fix is required, stop and design a new migration**

Never edit the applied P2-M1 migration. Add a separate RED contract for the correction, apply it forward, record the new authoritative remote version, regenerate types, and repeat Task 5 onward.

---

### Task 8: Create Phase 2 Database and Security Documentation

**Files:**
- Create: `docs/database.md`
- Create: `docs/security-model.md`
- Create: `docs/phases/phase-02-database-security-foundation.md`
- Modify: `docs/roadmap.md`
- Modify: `docs/development-workflow.md`
- Modify: `docs/testing-strategy.md`

**Interfaces:**
- Consumes: actual migration/version, remote verification, RLS evidence, generated types, and advisor results.
- Produces: reviewable current-state documentation; no new capability.

- [ ] **Step 1: Create `docs/database.md` from actual evidence**

Document:

```text
- target class/ref/region
- forward-only MCP migration discipline
- exact P2-M1 remote migration version/name
- app_role enum values
- profiles columns/constraints/FK
- no email/phone/address duplication
- no signup trigger
- generated-type path/reproducibility
- canonical seed remains identity-empty
- fresh-empty replay explicitly not yet evidenced
```

Do not document P2-M2+ tables as implemented.

- [ ] **Step 2: Create `docs/security-model.md`**

Document separately:

```text
application role: customer/admin
Postgres/API roles: anon/authenticated/service_role
server capability map remains authoritative for admin capabilities
profiles grants
profiles own-row SELECT RLS
no direct authenticated profile writes
no admin-wide P2-M1 policy
no automatic admin bootstrap
future privileged role changes require target/action/actor/reason/time and final-admin protection
OD-016 interaction defers permanent admin-role audit storage shape
```

Include the exact operational own-row/cross-user evidence without fixture PII.

- [ ] **Step 3: Create the Phase 2 execution document**

`docs/phases/phase-02-database-security-foundation.md` must mark:

```text
Phase 2 = In Progress only after the P2-M1 implementation branch exists
P2-M1 = implemented/verified only after all acceptance evidence passes
P2-M2 through P2-M7 = Not Started / blocked as applicable
OD-023 = Open; production provisioning blocked
```

Record no implementation claim before evidence exists.

- [ ] **Step 4: Correct current roadmap state**

Update `docs/roadmap.md` so Phase 1 is unambiguously Complete after PR #14 merge `294ec6777e4ecb104e0362855addc1867eff70a6`, and update Phase 2's environment/testing wording from disposable/reset assumptions to the approved persistent cloud-dev forward-only MCP model.

Do not change open business decisions except where the approved P2-M1 role/bootstrap design legitimately narrows OD-007/OD-024 for this milestone.

- [ ] **Step 5: Update workflow/testing docs only for real P2-M1 behavior**

Preserve the Phase 1 MCP workflow. Add the P2 rule that each domain migration is applied forward to the same non-production cloud target and that fresh-empty replay remains a later staging/disposable gate.

Document repository contract tests vs MCP operational RLS verification.

- [ ] **Step 6: Run a stale-state scan**

Search for current-state text that incorrectly says Phase 1 still waits for its completion-record merge or that Phase 2 requires a local/disposable reset environment. Update only current-state documentation; preserve historical specs.

- [ ] **Step 7: Commit documentation**

```bash
git add docs/database.md docs/security-model.md docs/phases/phase-02-database-security-foundation.md docs/roadmap.md docs/development-workflow.md docs/testing-strategy.md
git diff --cached --check
git commit -m "docs(db): record P2-M1 security foundation"
```

---

### Task 9: Full Verification and Scope Audit

**Files:**
- Verify all changed files; no new intended implementation files beyond the plan's list.

**Interfaces:**
- Consumes: complete P2-M1 implementation/evidence.
- Produces: merge-ready implementation branch only if every gate passes.

- [ ] **Step 1: Run focused database tests**

```bash
npx vitest run tests/unit/supabase-boundaries.test.ts tests/unit/supabase-workflow.test.ts tests/unit/p2-m1-identity-schema.test.ts
```

Require all focused tests to pass.

- [ ] **Step 2: Run the full repository quality gate**

```bash
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
```

Record exact test-file/test counts from the actual run. Never reuse the old 12/48 count as the new result.

- [ ] **Step 3: Audit scope**

Require no changes to:

```text
package.json
package-lock.json
app/
components/
hooks/
```

unless an unexpected verified test-harness necessity was separately reviewed before editing. There must be no Phase 3 Auth UI/server provisioning implementation and no P2-M2+ domain schema.

- [ ] **Step 4: Re-check Supabase final state read-only**

Require:

```text
migration history = P1-M4 history + exact P2-M1 migration(s) only
public domain objects = app_role + profiles only for P2-M1
no temporary fixture profiles remain
canonical generated types match remote
security/performance findings all classified with no unresolved material blocker
```

- [ ] **Step 5: Re-check stash and Git cleanliness**

Preserve the unrelated stash exactly. Stage/commit only intended P2-M1 files.

- [ ] **Step 6: Push implementation branch but do not open/merge a PR without explicit authorization**

```bash
git push -u origin agent/p2-m1-identity-authorization-schema
```

Final report must include commit SHAs, exact migration versions, RLS/grant evidence, type reproducibility evidence, advisor results, exact quality results, changed files, unchanged package/application scope, final remote schema, and remaining blockers.

---

## Self-Review Coverage

This plan covers every P2-M1 design requirement:

- exact minimal role/profile schema;
- no dynamic roles or Auth/UI scope;
- fail-closed target/history checks;
- remote-authoritative forward migration recording;
- own-profile SELECT and no client writes;
- operational cross-user RLS evidence without writing `auth.users`;
- no automatic admin bootstrap;
- deterministic identity-empty seed boundary;
- reproducible generated types;
- advisors and full quality gates;
- database/security/phase documentation;
- no fresh-reset claim;
- preservation of later Phase 2 blockers and OD-023.

No later milestone is implemented by this plan.
