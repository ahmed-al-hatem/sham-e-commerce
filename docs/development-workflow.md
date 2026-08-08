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

This repository does not use Docker, `supabase start`, a local Supabase stack, or a local Supabase CLI installation. There is no Supabase CLI package in `package.json`. P1-M2 permits only read-only project identity/key verification; database-changing MCP calls remain prohibited until an approved migration milestone.

Future database changes must be represented by versioned, reviewed migration files before application to a confirmed target. Applied shared migrations are immutable. P1-M4 must be separately redesigned and reviewed for the MCP-only migration, generated-type, and seed workflow; its previous local/CLI assumptions are not current authorization.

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

Phase 0 covers quality, CI, and documentation. P1-M1 and P1-M2 are complete, and P1-M3 is complete for the documented server-foundation and health boundary. P1-M4 remains not started.

P1-M3 adds no runtime Supabase connectivity. `GET /api/health` is a minimal safe reference handler: it accepts no query parameters, performs no dependency checks, and must not be treated as a database, Supabase, Auth, or deployment-readiness probe. Focused server-foundation tests run with:

```bash
npx vitest run tests/unit/server-result.test.ts tests/unit/server-errors.test.ts tests/unit/server-logging.test.ts tests/unit/health-validator.test.ts tests/unit/server-boundaries.test.ts tests/route-handlers/health.test.ts
```

Backend, Supabase, Auth, database, RLS, Storage, payment, deployment, and production-readiness work require later approved milestones. Do not silently absorb later-phase scope into documentation or quality changes.
