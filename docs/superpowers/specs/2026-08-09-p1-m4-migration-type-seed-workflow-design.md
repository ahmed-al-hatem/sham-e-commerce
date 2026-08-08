# P1-M4 — Migration, Type, and Seed Workflow Design

## Status

- **Design status:** Approved at high level by the project owner on 2026-08-09
- **Milestone:** P1-M4 — Migration, Type, and Seed Workflow
- **Planning branch:** `agent/p1-m4-design`
- **Baseline `main`:** `4239eb44b877891ed2ef107b25f9295abcffe387`
- **Implementation status:** Not Started
- **Supabase mutation authorized by this document:** No

This document records the approved high-level design for P1-M4. It does not apply migrations, create database objects, generate committed database types, seed data, or start Phase 2 implementation.

## 1. Purpose

P1-M4 establishes a reviewable, reproducible, target-safe workflow for three concerns that later database milestones will depend on:

1. versioned database migrations,
2. generated TypeScript database types, and
3. deterministic non-sensitive seed execution.

The milestone proves the workflow against the existing dedicated non-production Supabase development project through MCP only. It intentionally does not create the commerce schema, Auth model, domain RLS policies, Storage setup, or any Phase 2 domain object.

## 2. Approved Workflow Choice

P1-M4 uses **Option B: the existing dedicated non-production Supabase development project as the rehearsal target**.

The project owner is on the Supabase Free plan and chose not to depend on Supabase Branching for this milestone. The existing development project is therefore treated as a persistent shared development target, not as a disposable resettable environment.

Consequences:

- migration history on the development project is treated as durable once applied;
- applied migrations are never rewritten, deleted, or reordered;
- corrections use new reviewed forward migrations;
- no reset is used as a normal recovery mechanism;
- rehearsal artifacts must be removed through an explicit forward cleanup migration;
- target verification is mandatory before every database-changing MCP action.

## 3. Tooling Boundary

P1-M4 remains **MCP-only** for Supabase database operations.

The milestone does not introduce:

- Supabase CLI,
- Docker,
- a local Supabase stack,
- `supabase/config.toml`,
- repository or CI Supabase credentials,
- a privileged application client,
- production Supabase access.

The expected MCP capability set includes migration inspection/application, SQL execution for narrowly approved verification or seed work, database advisors, and TypeScript type generation. Exact tool names and input contracts must be re-inspected immediately before implementation because Supabase MCP can change.

## 4. Source-of-Truth Model

### 4.1 Schema changes

Reviewed versioned migration files under `supabase/migrations/` are the source of truth for approved schema changes.

A schema change that belongs in migration history must not be performed as an untracked direct remote mutation. `execute_sql` must not become an alternate schema-management path.

### 4.2 Generated types

The canonical generated database type artifact is:

```text
types/database.generated.ts
```

This file represents the **final verified database state after rehearsal cleanup**, not the temporary rehearsal fixture state. It remains separate from:

- domain models,
- validated input types,
- service command/result types,
- API or Server Action contracts,
- DTOs,
- client view models.

### 4.3 Seeds

The canonical seed contract is:

```text
supabase/seed.sql
```

P1-M4 does not populate commerce data in this file. The milestone defines the canonical seed boundary and separately proves deterministic seed execution with narrow synthetic rehearsal data tied to the temporary rehearsal fixture.

The final committed seed artifact must remain valid for the final cleaned database state. Implementation planning must therefore choose a rehearsal mechanism that does not leave `supabase/seed.sql` permanently dependent on a fixture that the cleanup migration removes.

Seeds must never contain credentials, production secrets, real customer data, real payment data, or copied prototype `localStorage` users/orders.

## 5. Rehearsal Strategy

The implementation rehearsal is intentionally narrow and non-domain.

The approved sequence is:

```text
verified target
→ capture baseline migration history
→ apply rehearsal migration
→ execute deterministic rehearsal seed
→ verify fixture state
→ generate a temporary rehearsal-state type snapshot
→ review advisors
→ apply forward cleanup migration
→ verify rehearsal objects are absent
→ generate final canonical database types
→ repeat final-state type generation and verify no diff
→ verify migration history remains intact
→ run repository quality gates
```

The temporary rehearsal-state type snapshot proves that MCP type generation observes the migrated database shape, but it is not the canonical committed type artifact after cleanup. The canonical generated file must reflect the final cleaned database state.

The exact rehearsal database object is deliberately not fixed in this high-level design. During implementation planning, it must be selected as the smallest harmless object that can prove migration application, deterministic seed execution, generated-type behavior, verification, and forward cleanup without introducing Phase 2 concepts or unnecessary Data API exposure.

## 6. Target Safety Gate

Before any database-changing MCP call, implementation must verify the target identity against the explicitly approved dedicated non-production development project.

The preflight must include:

- clean and synchronized repository baseline,
- expected Git branch and commit,
- preserved unrelated stash state,
- confirmed Supabase project identity,
- current migration history inspection,
- confirmation that no unexpected migrations or target drift are present,
- re-inspection of MCP tool contracts before the first mutation.

If project identity is ambiguous, migration history is unexpected, or the target cannot be proven, the workflow stops before any write.

No default target is trusted implicitly.

## 7. Migration Policy

P1-M4 establishes the following project migration policy:

- migrations are versioned, reviewable, and committed;
- applied shared migrations are immutable;
- migration order is preserved;
- mistakes in applied history are repaired with new forward migrations;
- destructive or resetting operations are never inferred from convenience;
- Phase 1 does not create an oversized Phase 2 migration;
- every schema-changing MCP operation requires explicit target verification first.

The rehearsal itself uses two conceptual migrations:

1. a narrow **rehearsal creation migration**, and
2. a **forward cleanup migration** that removes the rehearsal object after evidence has been captured.

The cleanup migration does not erase history. Its purpose is to return the development database to its prior functional shape while preserving auditable evidence that the workflow was actually exercised.

## 8. Seed Policy

P1-M4 seed behavior must be deterministic and non-sensitive.

The rehearsal seed should:

- use synthetic data only;
- have stable identifiers or a documented reconciliation strategy;
- produce a predictable result when executed as designed;
- avoid dependence on timing, random values, production content, or user-specific state;
- remain scoped to the rehearsal fixture;
- be verified before cleanup.

The final repository must not contain a normal seed entrypoint that fails because the rehearsal fixture has been cleaned up. The implementation plan must choose one safe strategy, such as a temporary rehearsal seed artifact retained only as explicit evidence, or a canonical seed entrypoint whose final form is valid against the cleaned state. The chosen strategy must be documented and unambiguous.

P1-M4 does not define production import, catalog import, customer import, order import, or any migration from browser-local prototype state.

## 9. Generated Type Workflow

Generated TypeScript database types are produced from the explicitly verified development target.

The workflow has two distinct proofs:

1. a temporary rehearsal-state generation demonstrates that the migrated fixture is visible to type generation; and
2. after the forward cleanup migration, the canonical `types/database.generated.ts` is generated from the final cleaned state and generated again to prove unchanged-state reproducibility.

The workflow must prove:

- the temporary fixture can affect generated database shape as expected;
- the canonical committed artifact reflects the final cleaned state;
- generation from an unchanged final database state reproduces the same committed artifact;
- unexpected generated diffs block completion until explained;
- generated output is reviewed as generated database shape, not treated as a domain API;
- no CI secret is introduced in P1-M4 solely to regenerate types remotely.

For P1-M4, stale-type detection is a documented developer/review gate rather than a CI-connected Supabase job. Automation may be added later when a milestone has a justified credential and environment model for it.

## 10. Advisor and Security Review

After the rehearsal object exists and before final cleanup evidence is accepted, the applicable database advisors must be reviewed.

Security review focuses on:

- target identity,
- grants and Data API exposure,
- RLS assumptions,
- generated artifacts,
- seed content,
- destructive commands,
- migration history integrity,
- accidental domain scope.

A material security finding is a blocker. Findings must be understood and either resolved within scope or explicitly shown to be unrelated before P1-M4 can be completed.

P1-M4 must not add a privileged workaround, broad grants, domain RLS policy, or `SECURITY DEFINER` helper merely to make rehearsal easier.

## 11. Failure and Recovery Model

P1-M4 is fail-closed.

### Target ambiguity

Stop before mutation. Do not guess, relink, or switch targets implicitly.

### Rehearsal migration failure

Inspect the resulting state and error. Do not loop retries blindly and do not reset the shared development project.

### Seed failure

Inspect partial state first. Recovery must be explicit and forward-safe; no reset is assumed.

### Generated type mismatch

Do not commit unexplained generated output. Determine whether the database changed, generation behavior changed, or the expected artifact is stale.

### Applied migration defect

Never edit the applied migration. Create a new reviewed forward fix if correction is needed.

### Unintended rehearsal residue

Remove it through a reviewed forward migration and verify the final state. Do not erase migration history to hide the mistake.

## 12. Repository Artifacts

The implementation plan may introduce or update only artifacts justified by this workflow. Expected areas are:

```text
supabase/migrations/
supabase/seed.sql
types/database.generated.ts
docs/architecture.md
docs/development-workflow.md
docs/testing-strategy.md
docs/phases/phase-01-architecture-supabase-foundation.md
docs/roadmap.md
```

A temporary or explicitly historical rehearsal seed/type artifact may be used only if the implementation plan shows why it is necessary and how it avoids leaving a broken final workflow.

Exact implementation files are determined in the implementation plan after tool-contract and repository inspection.

No dependency or lockfile change is expected for the approved MCP-only design.

## 13. Verification and Acceptance Evidence

P1-M4 is complete only when evidence shows all of the following:

- the intended non-production project was explicitly verified before writes;
- baseline migration history was captured;
- the rehearsal migration was applied and recorded;
- deterministic rehearsal seed behavior was verified;
- rehearsal-state type generation observed the intended temporary database shape;
- applicable advisors were reviewed;
- cleanup occurred through a new forward migration;
- rehearsal objects are absent after cleanup;
- canonical generated database types reflect the final cleaned state;
- repeated final-state type generation is reproducible with no unexplained diff;
- the final seed contract/artifacts are valid for the final cleaned database state;
- migration history still contains the rehearsal and cleanup records in order;
- no migration was rewritten or deleted;
- no production or unknown Supabase resource was touched;
- no Phase 2 commerce schema was introduced;
- no real or sensitive data was introduced;
- repository quality gates pass.

Repository quality verification remains:

```text
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
```

The final implementation report must also record migration/type/seed evidence, advisor review, target class, cleanup result, known limitations, and confirmation of the milestone non-goals.

## 14. Explicit Non-Goals

P1-M4 does not implement:

- products, categories, inventory, coupons, reviews, users, profiles, addresses, carts, orders, payments, or shipping tables;
- Supabase Auth;
- domain RLS policies;
- Storage;
- commerce seeds;
- prototype-data import;
- services or repositories;
- application persistence cutover;
- production provisioning;
- production migration;
- production data;
- Supabase CLI or local stack;
- CI Supabase secrets;
- Phase 2 implementation.

## 15. Phase Boundary

P1-M1, P1-M2, and P1-M3 are already complete. P1-M4 remains the final Phase 1 milestone, but Phase 1 is not complete merely because this design exists.

Phase 1 can be considered for its exit gate only after P1-M4 implementation is independently verified, reviewed, merged, and its completion evidence is recorded. Phase 2 schema work must not begin before that gate passes.

## 16. Implementation-Planning Decisions Still to Make

The detailed implementation plan must resolve only the remaining execution-level details, without reopening the approved high-level design:

- exact rehearsal fixture shape and name;
- exact migration filenames according to the project migration convention selected during implementation planning;
- exact MCP calls and validated input contracts;
- exact deterministic rehearsal seed artifact/statement and verification query;
- exact final canonical `supabase/seed.sql` form after rehearsal cleanup;
- exact temporary versus canonical generated-type handling;
- exact generated-type normalization/comparison procedure if MCP output requires it;
- exact advisor checks available for the selected target;
- exact documentation and test files that need updates.

These details must preserve the approved constraints: MCP-only, persistent development target, forward-only migration history, non-domain rehearsal, canonical generated types from final cleaned state, deterministic non-sensitive seeds, no reset, and no Phase 2 scope.
