# Security Model

## P2-M1 Authorization Boundary

P2-M1 defines the application-role vocabulary only:

- `customer`
- `admin`

These are application values in `public.app_role`, not PostgreSQL/API roles. Supabase/Postgres API roles remain distinct: `anon`, `authenticated`, and `service_role`. The existing server capability map remains the future authoritative location for admin capabilities; P2-M1 creates no capability service, role-management UI, automatic admin bootstrap, or application Auth integration.

Future privileged role changes must identify the target, action, actor, reason, and time, and must preserve a final-admin protection rule. The permanent audit-storage shape for role changes remains deferred by OD-016.

## Profiles Grants and RLS

`public.profiles` has RLS enabled. Its deliberate database-access boundary is:

| API role | Table privileges |
| --- | --- |
| `anon` | no access |
| `authenticated` | `SELECT` only |
| `service_role` | Supabase privileged role; not exposed or used by this repository for P2-M1 |

There is one P2-M1 policy, `profiles_select_own`, for `SELECT` by `authenticated`, with the ownership predicate `auth.uid() = id`. There is no admin-wide policy and no authenticated `INSERT`, `UPDATE`, or `DELETE` privilege. In particular, a browser client cannot directly create a profile or assign `admin`.

Operational verification used two distinct, non-production anonymous Auth sessions created by the normal public Auth API after Anonymous Sign-Ins were explicitly enabled for the dedicated development project. Both sessions were authenticated; fixture IDs and tokens were kept out of repository files, logs, documentation, commits, and pull requests. Rollback-only profile rows proved that a fixture could see its own row and could not see the other fixture's row. The transaction was rolled back and a postcheck confirmed zero persistent `public.profiles` rows.

## Advisor Classification

Performance advisors were clean for the P2-M1 schema.

The security advisor reported `auth_allow_anonymous_sign_ins` against `profiles_select_own`. This is an accurate structural warning: anonymous Supabase users carry the `authenticated` Postgres role. It is intentionally classified as non-material for this narrowly verified policy only because an anonymous session can read only its own server-controlled profile, has no direct profile write privileges, and `anon` has no table access. The approved non-production anonymous sessions are required solely for the operational RLS proof; they do not implement Phase 3 Auth.

Every future policy must be re-evaluated for anonymous access. A policy that is permanent-user-only must explicitly require a non-anonymous identity (for example, an `is_anonymous = false` claim check as appropriate to current Supabase guidance) in addition to its authorization predicate.

The advisor also reported that leaked-password protection is disabled. That is future Phase 3 password-auth configuration hardening, not a P2-M1 database-schema defect: P2-M1 does not implement email/password application authentication. It is not a production-security claim, and production remains untouched.

## Scope and Secrets

All P2-M1 operational work used only project-scoped MCP and the public/publishable Auth path permitted for the two temporary fixtures. It did not use direct `auth.users` changes, direct auth-schema SQL, a repository service-role key, real PII, production users, a production project, Supabase CLI, Docker, or a local Supabase stack.
