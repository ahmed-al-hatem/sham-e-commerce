# P2-M2 Catalog Schema Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans task-by-task.

**Goal:** Add only the approved catalog schema, public read boundary, reproducible types, and verification evidence needed before a later persisted-catalog cutover.

**Architecture:** P2-M2 is a schema-only slice using P2-M1's persistent non-production, forward-only MCP workflow. It creates no application route, Storage object, inventory mutation, admin CRUD, or Phase 3 Auth. OD-025's variant-only inventory boundary is approved; P2-M2 remains intentionally blocked before a migration until OD-003's base/discount/variant-override semantics are approved.

**Tech Stack:** PostgreSQL on Supabase, project-scoped Supabase MCP, Postgres constraints/grants/RLS, generated Supabase TypeScript types, Vitest, TypeScript, and existing npm quality gates.

## Global Constraints

- Target only project iphbnzljtyefficqyajq in eu-west-1; production is forbidden.
- Supabase management, inspection, advisors, type generation, and DDL use project-scoped MCP only. DDL uses MCP apply_migration, never execute_sql.
- Never use Supabase CLI, Docker/local Supabase, supabase/config.toml, reset, direct auth.users manipulation, a repository service-role/secret, real PII, or a production target.
- Applied history is immutable. MCP supplies the authoritative version; create supabase/migrations/<REMOTE_VERSION>_p2_m2_catalog_schema.sql only after successful apply and never edit it.
- Preserve stash@{0}; do not start Phase 3, P2-M3+, catalog cutover, CRUD UI, Storage objects, inventory mutation, carts, checkout, orders, payments, coupons, shipping, reviews, or wishlists.
- P2-M1 remains unchanged: app_role and profiles retain their RLS/grants; P2-M2 creates, changes, or deletes no Auth fixture.
- If approved, anon and authenticated receive published-only SELECT, no client writes, and no administrator-wide policy.
- Generate types/database.generated.ts twice from unchanged final remote state; require byte-identical output.
- Do not seed/import prototype catalog data. P2-M7 owns approved content provenance and deterministic import.
- Do not claim fresh-empty migration replay from the persistent cloud target; that remains a later approved disposable or staging gate.

---

## Decision Gate — Mandatory RED Contract Assertion

This gate is asserted by Task 2's repository contract, immediately after Task 1's Git/worktree preflight and before any remote preflight. It is terminal for the current repository state and does not permit a Supabase call.

### Step 1: Require complete OD-003 approval

Read docs/requirements.md. The recorded owner-approved terms must state:

~~~text
USD as the authoritative base catalog/accounting currency;
multi-currency catalog scope with TRY as the currently supported derived/display currency only;
two-decimal USD and TRY representation;
non-floating integer USD 0.01 storage with the approved 50–1,000,000 range; and
upward USD-to-TRY conversion rounding to a whole lira represented with two decimals.
~~~

The Finance Owner must additionally approve the exact base/discount/variant-override relationship, range applicability, and variant null/fallback rule. An Open status for those terms, prototype SAR default, free-form comment, inferred ISO code, inferred exchange rate/source, or inferred price rule is not approval. OD-004 remains unchanged and is not a license to implement a rate source.

### Step 2: Require approved OD-025 boundary

Read docs/requirements.md. Its approved record must state:

~~~text
inventory belongs only to product variants;
a zero-variant product is not sellable;
no default variant is mandatory;
product-level stock is prohibited; and
future inventory records reference the variant key.
~~~

Do not substitute a mixed model or infer product-level stock. OD-010 remains the separate gate for reservation, expiry, backorder, and oversell behavior.

### Step 3: Stop if the complete OD-003 approval is absent

Report exactly:

~~~text
P2_M2_DECISION_BLOCKED: OD-003 base/discount/variant-override semantics must be approved before catalog migration design is executable.
~~~

The Task 2 contract records the missing approval as its intended RED result, then the implementation stops before any Supabase call, migration draft, seed, or post-contract implementation commit. The next action is a Finance-owner-approved requirements/design amendment followed by fresh P2-M2 plan review.

Only after the OD-003 record is complete and the approved OD-025 boundary is verified may Task 2 continue past its RED checkpoint and Tasks 3–9 execute in the stated order.

---

## File Structure After the Gate Opens

**Create:**

- tests/unit/p2-m2-catalog-schema.test.ts — deterministic migration/type/RLS contract.
- supabase/migrations/<REMOTE_VERSION>_p2_m2_catalog_schema.sql — exact successful MCP-applied SQL.

**Modify after actual evidence exists:**

- types/database.generated.ts
- docs/database.md
- docs/security-model.md
- docs/phases/phase-02-database-security-foundation.md
- docs/development-workflow.md
- docs/testing-strategy.md
- docs/roadmap.md only for evidence-backed P2-M2 status.

**Must remain unchanged:** application/UI/runtime code, package/lock files, P1/P2-M1 migrations, supabase/seed.sql, Auth configuration/users, and P2-M3+ artifacts.

---

### Task 1: Git and Isolated Worktree Preflight

**Files:** Read AGENTS.md, approved P2-M2 design, requirements decision records, P2-M1 database/security docs, and this plan.

**Produces:** A clean isolated implementation branch; no Supabase interaction.

- [ ] **Step 1: Verify main and the protected stash**

~~~bash
git fetch origin
git switch main
git pull --ff-only origin main
git status --short
git stash list
git rev-parse HEAD
~~~

Require a clean worktree and unchanged stash@{0}. Record actual main SHA; never reset, clean, or rewrite history.

- [ ] **Step 2: Create branch agent/p2-m2-catalog-schema in an isolated worktree**

Base it on current merged main. Do not reuse the design branch or install dependencies unless an existing quality command needs an isolated dependency tree.

- [ ] **Step 3: Record local evidence without committing**

Record worktree path, branch, main SHA, clean state, and stash. Do not contact Supabase until Task 2 proves its intended RED result.

### Task 2: RED Repository Contract

**Files:** Create tests/unit/p2-m2-catalog-schema.test.ts; read P2-M1/workflow contracts.

**Produces:** A committed deterministic contract that is RED with `P2_M2_DECISION_BLOCKED` while OD-003 price semantics are incomplete, and—only after complete Finance approval—is RED because P2-M2 migration/types are absent.

- [ ] **Step 1: Add decision-gate assertions before any migration assertions**

The repository contract must read the OD-003 and OD-025 records in docs/requirements.md and require the exact terms listed in the Decision Gate above. It must verify OD-025's approved variant-only boundary. Until the remaining OD-003 price semantics are approved, the test must fail with the exact P2_M2_DECISION_BLOCKED message. This is the valid RED result for the current repository state.

- [ ] **Step 2: Verify decision text against the design after approval**

Attach the owner-approved OD-003/OD-025 text to implementation review. If the final Finance terms select a price model not covered by the design, stop for a design amendment; do not select a fallback.

- [ ] **Step 3: Write exact migration/type assertions**

Require one _p2_m2_catalog_schema.sql artifact and only decision-approved categories/products/variants/media metadata: every new UUID primary key uses `default gen_random_uuid()`; category ON DELETE RESTRICT; table-local slug/SKU uniqueness; exact category/product slug check `slug = lower(slug) AND slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`; required trimmed Arabic names/descriptions; status/active-state checks; approved USD integer-money checks and the later-approved price relationship; the approved variant-only sellable-item boundary with no product stock; exact parent-specific image fields/checks/indexes; public read-only grants/RLS; and generated types containing P2-M1/P2-M2 objects only. The contract must require public variants to be active and to have a published product in an active category, product images to follow that public product/category chain, and category images to have an active category; it must state that active is not an inventory claim.

Reject carts, orders, order_items, payments, coupons, shipping, reviews, wishlists, inventory_movements, triggers, SECURITY DEFINER, dynamic roles, Auth writes, Storage bucket/object commands, and client write grants. Do not claim cross-table product/variant SKU uniqueness without an approved enforceable namespace design.

- [ ] **Step 4: Prove intended RED**

~~~bash
npx vitest run tests/unit/p2-m2-catalog-schema.test.ts
~~~

Expected with the current incomplete OD-003 decision: failure includes P2_M2_DECISION_BLOCKED. After complete Finance approval: failure is only because migration and generated catalog types are absent. Syntax/configuration failure is not valid RED.

- [ ] **Step 5: Commit the RED contract, then stop or continue**

~~~bash
git add tests/unit/p2-m2-catalog-schema.test.ts
git diff --cached --check
git commit -m "test(db): define P2-M2 catalog schema contract"
~~~

Require fresh scoped review before Task 3. If the committed RED result is P2_M2_DECISION_BLOCKED, stop here; it does not authorize Task 3. If complete OD-003 approval exists, OD-025's boundary is verified, and RED is only the absent migration/types, continue to Task 3.

### Task 3: Read-Only Supabase Operational Preflight

**Files:** No repository mutation.

**Produces:** A fail-closed remote baseline.

- [ ] **Step 1: Verify identity/history through MCP**

Require project iphbnzljtyefficqyajq, region eu-west-1, and exactly:

~~~text
20260808231823 p1_m4_rehearsal_create
20260809104416 p1_m4_rehearsal_cleanup
20260809174311 p2_m1_identity_profiles
~~~

Unexpected identity, region, history, or catalog migration stops all mutation.

- [ ] **Step 2: Verify current objects/advisors read-only**

Require only P2-M1 app_role and profiles public objects, P2-M1 RLS/grants intact, zero temporary profile rows, and no P2-M2 objects. Record all advisor results and confirm P2-M1 anonymous-policy classification has not changed.

- [ ] **Step 3: Record the operational gate**

Proceed only if decision approvals, RED, target, history, schema, and advisors match. No Auth fixture is required or created for this public-read policy.

### Task 4: Review and Apply Exact Forward Migration

**Files:** Create local migration only after remote success.

**Produces:** One authoritative remote migration and immutable matching local artifact.

- [ ] **Step 1: Independently review exact SQL**

SQL may implement only the decision-approved schema in the P2-M2 design: categories/products/variants/media metadata, local unique slugs/SKUs, status/active-state checks, approved integer money representation, approved sellable-item boundary without inventory mutation, justified listing indexes, RLS, and grants. Public variant RLS must require an active variant with a published product in an active category and must not treat active as in stock. It must contain no seed data, Auth DML, claims, Storage objects, P2-M3+ tables, triggers, or privileged function.

- [ ] **Step 2: Repeat identity/history immediately before mutation**

Repeat Task 3 Step 1. Any drift stops apply.

- [ ] **Step 3: Apply once through MCP**

Use MCP apply_migration only, with name p2_m2_catalog_schema. Never invent a version or blind-retry an ambiguous call.

- [ ] **Step 4: Verify post-apply migration history through MCP**

Immediately call MCP `list_migrations`. Require the exact P1/P2-M1 prefix from Task 3 plus the returned authoritative P2-M2 version and name `p2_m2_catalog_schema`, exactly once and in the final position. If history does not match, stop: do not accept or commit a local migration artifact until the remote state is investigated.

- [ ] **Step 5: Record and commit authoritative SQL**

Create supabase/migrations/<REMOTE_VERSION>_p2_m2_catalog_schema.sql only after MCP reports success. It must byte-match reviewed SQL.

~~~bash
git add supabase/migrations/<REMOTE_VERSION>_p2_m2_catalog_schema.sql
git diff --cached --check
git commit -m "feat(db): add P2-M2 catalog schema"
~~~

### Task 5: Verify Remote Constraints, Grants, and RLS

**Files:** No persistent repository or database fixture mutation.

**Produces:** Read-only and rollback-only remote proof.

- [ ] **Step 1: Inspect exact objects read-only**

Verify columns, nullability, enums, PKs/FKs, uniqueness/check constraints, partial primary-image indexes, and only approved listing indexes. Verify no P2-M3+ object/grant.

- [ ] **Step 2: Verify grants/visibility**

Require intended SELECT only for anon/authenticated, no client write privilege, no admin-wide policy, active-only category visibility, product/media visibility only for a published product in an active category, and variant visibility only for an active variant of that same public product/category chain. Verify active variant state is not represented as stock availability.

- [ ] **Step 3: Prove policy behavior transactionally**

In one MCP execute_sql transaction, insert minimal decision-valid active/inactive/archived categories, published/draft/archived products, active/inactive variants, and media as database owner; switch locally to role anon; assert only the complete public category/product/active-variant/media chain is visible; then roll back. Use read-only privilege checks to prove writes are absent. Never use execute_sql for DDL; leave zero fixture rows.

- [ ] **Step 4: Fresh security review**

A reviewer verifies public policies exclude inactive/draft data and client writes without relying on application code.

### Task 6: Generate Types Twice

**Files:** Modify types/database.generated.ts; change an existing workflow test only if a specific assertion is genuinely stale.

**Produces:** Reproducible generated types; focused repository contracts run only after advisor and documentation tasks.

- [ ] **Step 1: Generate types twice through MCP**

Generate twice with no schema change; require byte equality; write canonical result to types/database.generated.ts. Do not hand-edit it.

- [ ] **Step 2: Preserve the generated artifact for the later focused-test gate**

Do not hand-edit generated types or run the focused suite yet. Task 9 verifies the type artifact after advisors and documentation, then commits it with the green contract.

### Task 7: Advisors and Forward Fixes

**Files:** Documentation only later.

**Produces:** Classified advisor evidence with no unresolved material issue.

- [ ] **Step 1: Run MCP security and performance advisors**

Record every result. A material security, grant, RLS, or performance finding blocks completion; do not add speculative indexes just to reach zero.

- [ ] **Step 2: Use forward fixes only**

For an applied defect, add a RED correction contract, then apply a separate reviewed forward migration, record its version, regenerate types twice, and repeat Tasks 5–7. Never edit applied P2-M2 SQL.

### Task 8: Record Actual Evidence

**Files:** docs/database.md, docs/security-model.md, docs/phases/phase-02-database-security-foundation.md, docs/development-workflow.md, docs/testing-strategy.md, and evidence-backed docs/roadmap.md.

**Produces:** Current-state documentation, not an unsupported capability claim.

- [ ] **Step 1: Update database/security evidence**

Record migration version/name, approved OD-003/OD-025 semantics, schema/constraints/indexes, no seed/import, grants/RLS, public policy proof, zero fixture rows, type reproducibility, and advisor classification. Never record credentials, PII, tokens, or a catalog cutover/CRUD feature.

- [ ] **Step 2: Update phase/workflow/testing/roadmap only from evidence**

Keep P2-M2 provisional until all gates/merge evidence exist. Preserve Phase 3/P2-M3+ non-goals, production block, and repository-contract/live-policy distinction.

- [ ] **Step 3: Commit docs**

~~~bash
git add docs/database.md docs/security-model.md docs/phases/phase-02-database-security-foundation.md docs/development-workflow.md docs/testing-strategy.md docs/roadmap.md
git diff --cached --check
git commit -m "docs(db): record P2-M2 catalog schema"
~~~

### Task 9: Focused Tests, Quality, Review, PR, and Merge

**Files:** Verify all changes; add no application code.

**Produces:** Merge-ready implementation PR only if every gate passes.

- [ ] **Step 1: Run focused database contracts after advisors and documentation**

~~~bash
npx vitest run tests/unit/supabase-boundaries.test.ts tests/unit/supabase-workflow.test.ts tests/unit/p2-m1-identity-schema.test.ts tests/unit/p2-m2-catalog-schema.test.ts
~~~

All must pass. Preserve historical protections in any genuinely necessary stale-test update. Then commit the generated types and P2-M2 contract:

~~~bash
git add types/database.generated.ts tests/unit/p2-m2-catalog-schema.test.ts
git diff --cached --check
git commit -m "test(db): verify P2-M2 generated catalog schema"
~~~

- [ ] **Step 2: Run full quality gate**

~~~bash
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
git status --short
~~~

Record actual test counts and every failure.

- [ ] **Step 3: Final scope/remote audit**

Require no package/lockfile or app/UI changes; no Phase 3/P2-M3+ implementation; exact remote history/object list; zero temporary catalog rows; types match remote; advisors classified; stash unchanged; and no fresh-empty replay claim.

- [ ] **Step 4: Fresh final reviews**

Use separate reviewers for requirements, normalized schema/constraints, RLS/grants, migration safety, and whole-branch scope. An applied defect uses a forward migration and reruns evidence.

- [ ] **Step 5: Push, PR, CI, and normal merge**

The PR includes implementation SHA, migration version/name, history/schema/grants/RLS evidence, zero temporary fixtures, type reproducibility, advisors, quality results, scope exclusions, no production, and no Phase 3/P2-M3+. Merge only with unchanged head, green checks, no blocking threads, mergeability, and re-evaluated base; verify main equals merge commit. Do not begin P2-M3.

## Plan Self-Review

- Coverage: decision gates, conditional schema, money/inventory boundaries, lifecycle, category restriction, RLS/grants, media metadata, no-seed rule, migration, types, advisors, docs, quality, reviews, PR/CI, and merge each map to a task.
- Order after gate opens: worktree preflight → RED contract → read-only remote preflight → SQL review/apply → authoritative recording → remote verification → types twice → advisors → docs → focused/full tests → final review → PR/CI/merge.
- Current state: OD-025 is approved with a variant-only boundary; OD-003 remains incomplete for price semantics, so execution stops at the Decision Gate and performs no implementation or Supabase action.
