# Phase 2 — Database and Security Foundation

## Status

- **Phase 2:** In Progress. P2-M1 is the active implementation branch; later milestones have not started.
- **P2-M1:** In progress. The migration, remote schema/RLS evidence, generated-type reproducibility, and advisor classification are recorded below. Repository-wide quality gates, scope audit, final review, pull request, and merge evidence are still required before it is marked implemented and verified.
- **P2-M2 through P2-M7:** Not Started. Their decision gates remain unchanged.
- **OD-023:** Open. Production provisioning and production data remain blocked.

## P2-M1 Evidence to Date

P2-M1 applied one forward-only MCP migration to the dedicated non-production cloud project `iphbnzljtyefficqyajq` in `eu-west-1`:

| Remote version | Name | Local artifact |
| --- | --- | --- |
| `20260809174311` | `p2_m1_identity_profiles` | [supabase/migrations/20260809174311_p2_m1_identity_profiles.sql](../../supabase/migrations/20260809174311_p2_m1_identity_profiles.sql) |

The migration adds only `public.app_role` (`customer`, `admin`) and `public.profiles`. `profiles.id` references `auth.users(id)` with cascade deletion; `role` defaults to `customer`; display names are optional but, when present, must contain 1–120 trimmed characters. The migration enables RLS, grants no table access to `anon`, grants `SELECT` only to `authenticated`, and creates only `profiles_select_own` with `auth.uid() = id`. No authenticated direct writes, admin-wide read policy, signup trigger, role-management system, or P2-M2+ schema was added.

Two distinct anonymous, non-production Auth fixtures were created through the normal public Auth API for the operational RLS proof. Their IDs and tokens were not persisted. Temporary profile rows were transaction rollback-only; own-row visibility succeeded, cross-user visibility was denied, and the final profile count was zero. The test identities are not application seed data and do not constitute a Phase 3 Auth implementation.

`types/database.generated.ts` was generated through MCP twice without a schema change and was byte-identical at 5,723 bytes. Security/performance advisor results and their P2-M1 scope classification are recorded in [docs/security-model.md](../security-model.md).

## Forward-Only Operating Model

P2 uses the persistent development target rather than a local/disposable reset workflow. Before each migration, the branch must prove its repository contract is RED, then read-only verify target identity, history, schema, advisor state, and any required safe fixtures. DDL is reviewed and applied only with MCP `apply_migration`; the returned remote version is authoritative and the exact SQL is immediately recorded locally. Applied migrations are never edited. Corrections require new forward migrations.

Fresh-empty replay is deliberately not claimed. It is a later disposable or staging verification gate before any production-readiness claim. No production project, production data, service-role repository secret, Supabase CLI, Docker/local Supabase, or `supabase/config.toml` is in scope.

## Non-Goals

P2-M1 does not replace the prototype's simulated login or registration, create an application Auth client flow, create server sessions, enable application persistence, seed identities, create catalog/commerce/payment tables, change UI, or start P2-M2. The production environment remains untouched.
