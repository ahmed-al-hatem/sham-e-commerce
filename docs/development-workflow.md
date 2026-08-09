# Development Workflow

## Purpose and Audience

This document defines the verified Phase 0 contributor workflow for the Sham Arabic e-commerce repository. It is for contributors, reviewers, and coding agents working on focused changes after the quality baseline.

Update this document in the same change when runtime declarations, package-manager policy, scripts, CI triggers, required commands, branch policy, review expectations, or generated-file behavior changes.

## Sources of Truth

Use these sources together:

- [AGENTS.md](../AGENTS.md)
- [package.json](../package.json)
- [package-lock.json](../package-lock.json)
- [.nvmrc](../.nvmrc)
- [.github/workflows/ci.yml](../.github/workflows/ci.yml)
- [docs/requirements.md](requirements.md)
- [docs/roadmap.md](roadmap.md)
- [docs/phases/phase-00-quality-baseline.md](phases/phase-00-quality-baseline.md)
- [docs/phases/phase-01-architecture-supabase-foundation.md](phases/phase-01-architecture-supabase-foundation.md)

Repository instructions and actual scripts are authoritative. Documentation must be updated when commands or policies change.

## Initial Setup

Use npm only. `package-lock.json` is authoritative.

```bash
nvm use
node --version
npm --version
npm ci
```

Expected runtime contract:

- Node.js `24.18.0`
- Node engine `24.x`
- npm engine `11.x`
- package manager `npm@11.17.0`

Do not use Yarn or pnpm, do not regenerate the lockfile with another package manager, and do not run `npm update` as setup.

## Day-to-Day Development

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Work on a focused branch, inspect `git status --short` before changes, preserve unrelated user work, keep milestones and commits focused, avoid broad unrelated refactoring, and preserve Arabic RTL behavior. The root application must remain Arabic-first with `lang="ar"` and `dir="rtl"`.

## P1-M2 Supabase MCP Workflow

P1-M2 uses project-scoped Supabase MCP against a dedicated non-production cloud development project. MCP is development tooling, not an application runtime dependency. Every MCP call requires human review, and the target identity must be confirmed before any operation. MCP credentials and OAuth state stay outside Git.

This repository does not use Docker, `supabase start`, a local Supabase stack, or a local Supabase CLI installation. There is no Supabase CLI package in `package.json`. P1-M2's read-only limitation was specific to that milestone; P1-M4 is the separately approved database-changing migration milestone.

P1-M4 establishes the MCP-only migration, generated-type, and seed workflow described below. Review the exact migration SQL and contract before application; the authoritative versioned local filename is recorded immediately after Supabase applies the migration.

## P1-M4 and Phase 2 Migration, Type, and Seed Workflow

P1-M4 uses the dedicated non-production cloud development project `iphbnzljtyefficqyajq` in `eu-west-1`. Before application, verify the exact Supabase target and current migration history. Review the exact migration SQL/contract, then apply that reviewed SQL through MCP `apply_migration`; all DDL uses `apply_migration` and never `execute_sql`. Supabase generates the authoritative migration version. Immediately record the exact applied SQL locally as `supabase/migrations/<REMOTE_VERSION>_<migration_name>.sql`. Never invent a migration version before application, reset the persistent development project, rewrite applied migration history, or edit an applied migration. Corrections and removals use new reviewed forward migrations.

The canonical migration directory is `supabase/migrations/`. The local filename is created only after remote application, using the exact Supabase-generated version and the reviewed migration name. The canonical seed entrypoint is `supabase/seed.sql`; rehearsal-only deterministic artifacts may live under `supabase/rehearsal/`. The canonical generated database type artifact is `types/database.generated.ts` and is intentionally tracked source, not disposable build output.

Generate canonical types only from the intended final database state. Generate them twice without intervening database changes and require exact equality before committing the artifact. MCP credentials and OAuth state remain outside Git. P1-M4 and Phase 2 use no Docker, local stack, CLI, `supabase/config.toml`, or CI database credentials, and introduce no production target or data.

Each approved Phase 2 domain migration follows the same persistent-cloud, forward-only workflow: first commit and run a RED repository contract; next conduct read-only target/history/schema/advisor preflight; then apply reviewed DDL once through MCP `apply_migration`; record the remote-authoritative version and exact SQL; verify remote grants/RLS; and regenerate canonical types twice. Repository contract tests and MCP operational RLS verification are complementary: the former validates tracked artifacts deterministically without credentials or network, while the latter proves live target policy behavior with only approved non-production fixtures. Fresh-empty replay is not a persistent-target reset operation and remains a later approved disposable or staging gate.

## Required Local Quality Gate

Run the local quality gate in this order before review:

```bash
npm run lint
npm run typecheck
npm test
npm run build
git diff --check
git status --short
```

All failures are blocking until understood and resolved or explicitly reported. The production build must perform TypeScript validation; do not accept output that skips type validation. Phase 0 tests must not require Supabase, a database, payment providers, browser binaries, or network services.

## Git Review Workflow

Before committing:

```bash
git status --short
git diff
git diff --check
```

Stage explicit paths only, then review the staged diff:

```bash
git add path/to/file
git diff --cached --check
git diff --cached --stat
git diff --cached
```

Use focused Conventional Commit-style messages, push the focused branch, and open a pull request only after local validation passes.

Normal workflow prohibits:

- `git add .`
- `git add -A`
- `git add *`
- `git reset --hard`
- `git clean`
- force push

Destructive commands require explicit reviewed necessity and are not normal development workflow.

## Generated Files

Do not commit dependency or build output:

- `.next/`
- `node_modules/`
- `tsconfig.tsbuildinfo`

`next-env.d.ts` is tracked by Next.js but should not be included as an incidental milestone change. Review the worktree after typecheck and build, and exclude generated drift that is unrelated to the requested change.

`types/database.generated.ts` is intentionally tracked generated source. Review it whenever database shape changes, and keep it separate from domain models, validated inputs, DTOs, API/action contracts, and client view models.

## CI Behavior

The repository workflow is [.github/workflows/ci.yml](../.github/workflows/ci.yml).

- Workflow: `Quality`
- Job/check: `Quality Gate`
- Triggers: pull requests and pushes to `main`
- Runtime: Node from `.nvmrc`
- npm: verified from `packageManager`
- Commands: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`
- Permissions: `contents: read`
- Concurrency: superseded runs are cancelled by workflow and PR/ref group
- Secrets: none
- Deployment: none

External Vercel checks or previews may appear from repository integrations, but they are distinct from the repository `Quality` workflow.

## Pull Request Review

A reviewable PR should include:

- Scope summary.
- Files changed.
- Commands executed and results.
- Test file and test case count when tests run.
- Production build result and whether TypeScript validation ran.
- Manual RTL, responsive, and interactive review when UI is touched.
- Known warnings or blockers.
- Confirmation that no mock, local-storage, UI-only, or client-only feature is claimed as production-ready.

## Phase Boundaries

Phase 0 covers quality, CI, and documentation. P1-M1, P1-M2, P1-M3, and P1-M4 are complete for their documented boundaries. P1-M4 merged via PR #13 at `b3bb615ed978d378164a9509356f788fc4c8aae4` from implementation head `c0b4f778dcce705962fa3a41d5141b67d5552359`; the Phase 1 completion record merged via PR #14 at `294ec6777e4ecb104e0362855addc1867eff70a6`. Phase 2 is In Progress with the narrowly approved P2-M1 implementation branch; later Phase 2 milestones remain separately blocked by their decision gates.

P1-M3 adds no runtime Supabase connectivity. `GET /api/health` is a minimal safe reference handler: it accepts no query parameters, performs no dependency checks, and must not be treated as a database, Supabase, Auth, or deployment-readiness probe. Focused server-foundation tests run with:

```bash
npx vitest run tests/unit/server-result.test.ts tests/unit/server-errors.test.ts tests/unit/server-logging.test.ts tests/unit/health-validator.test.ts tests/unit/server-boundaries.test.ts tests/route-handlers/health.test.ts
```

Application Auth, Storage, payment, deployment, and production-readiness work require later approved milestones. P2-M1 adds only its documented identity schema and database RLS evidence; it does not replace mock application authentication or start P2-M2+. Do not silently absorb later-phase scope into documentation or quality changes.
