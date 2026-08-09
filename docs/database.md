# Database

## Current P2-M1 State

P2-M1 establishes the first narrow Phase 2 database slice on the dedicated non-production Supabase cloud development project only:

- Project ref: `iphbnzljtyefficqyajq`
- Region: `eu-west-1`
- Environment class: dedicated non-production cloud development
- Production: untouched and still blocked by OD-023.

The persistent target uses an MCP-only, forward-only migration discipline. Reviewed DDL is applied only through project-scoped MCP `apply_migration`; `execute_sql` is not a DDL path. Target identity and migration history are rechecked before each apply. Supabase supplies the authoritative migration version, which is then recorded locally. Applied history and its matching local migration file are immutable; corrections require a new reviewed forward migration. This repository does not use the Supabase CLI, Docker, a local Supabase stack, `supabase/config.toml`, or destructive reset/replay against this target.

Current migration history is:

1. `20260808231823 p1_m4_rehearsal_create`
2. `20260809104416 p1_m4_rehearsal_cleanup`
3. `20260809174311 p2_m1_identity_profiles`

The P2-M1 migration was applied through MCP as version `20260809174311`, name `p2_m1_identity_profiles`. Its exact applied SQL is recorded at [supabase/migrations/20260809174311_p2_m1_identity_profiles.sql](../supabase/migrations/20260809174311_p2_m1_identity_profiles.sql). No P2-M2+ table is implemented.

## P2-M1 Schema

`public.app_role` is a PostgreSQL enum with exactly two values: `customer` and `admin`.

`public.profiles` has exactly these columns:

| Column | Type and constraint |
| --- | --- |
| `id` | `uuid` primary key; foreign key to `auth.users(id)` with `ON DELETE CASCADE` |
| `role` | `public.app_role`, required, default `customer` |
| `display_name` | nullable `text`; if present, trimmed length must be 1 through 120 characters |
| `created_at` | required `timestamptz`, default `now()` |
| `updated_at` | required `timestamptz`, default `now()` |

The table intentionally does not duplicate email, phone, or address data. P2-M1 creates no signup trigger, automatic profile creation, admin bootstrap, dynamic role table, application Auth feature, or application write path. Those remain later approved work.

The canonical generated database artifact is [types/database.generated.ts](../types/database.generated.ts). It was generated twice through project-scoped MCP from the unchanged P2-M1 schema; both outputs were byte-identical at 5,723 bytes. Generated types are tracked source and must not be hand-edited.

`supabase/seed.sql` remains intentionally identity-empty. P2-M1 creates no seed profile or Auth user. A clean/fresh-empty migration replay has not been evidenced; that remains a later approved disposable or staging gate before production readiness.

## Verification Boundary

Two non-production anonymous Auth fixture users were created through the normal public Auth API solely to verify RLS. No email, phone, PII, direct `auth.users` manipulation, repository service-role credential, fixture ID, access token, or refresh token was recorded. Temporary `public.profiles` verification rows existed only inside a rolled-back transaction; the final profile-row postcheck was zero.

This document describes the verified schema and operational evidence, not an application persistence or Auth rollout. The prototype application remains mock/local-storage based until a later approved phase replaces it.
