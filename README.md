# Sham Arabic E-commerce App

Sham Arabic E-commerce App is an Arabic RTL e-commerce prototype built with Next.js App Router and React. The application demonstrates storefront, cart, checkout, profile, order-tracking, and admin-shaped workflows, but it is not production ready.

Passing the Phase 0 quality checks proves only the current repository baseline: reproducible npm install, lint, strict typecheck, representative tests, optimized images, a typed production build, CI, and documentation. It does not prove production commerce, identity, authorization, payment, data-security, deployment, or operational readiness.

## Current Status

The current implementation is a browser-based prototype:

- Catalog, categories, coupons, reviews, shipping values, and exchange rates are static source-controlled data.
- Cart, wishlist, selected currency, mock user data, addresses, and orders are stored in browser `localStorage`.
- Admin access is a development-only client-side gate backed by `sessionStorage`.
- Login and registration are mock flows and do not create trusted server sessions.
- Checkout and payment choices are UI-only or browser-local behavior.
- There is no application Supabase runtime integration, domain database schema, Supabase Auth integration, RLS-backed authorization, Supabase Storage integration, payment provider, webhook, production deployment runbook, or operational readiness claim. P1-M4 provides only reviewed non-domain migration history, seed boundaries, and final cleaned-state generated database types.
- P1-M2 provides browser and server Supabase factory utilities, but no application route imports them.
- P1-M3 provides server-only result, error, correlation, logging, validation, and health-handler primitives. The health endpoint does not query Supabase or a database and is not an application readiness or connectivity check.

Do not use the current admin gate, browser storage, checkout, or payment screens to protect or process real customer, order, inventory, or payment data.

## Technology Stack

- Next.js `16.2.10` with the App Router
- React and React DOM `19.2.7`
- TypeScript `5.7.3` with strict checking
- Tailwind CSS `4.2.0`
- shadcn/ui-style Radix components
- Lucide icons
- Sonner notifications
- Vercel Analytics
- `@supabase/supabase-js` `2.110.7`
- `@supabase/ssr` `0.12.3`
- Vitest `4.1.10`, React Testing Library `16.3.2`, jsdom `29.1.1`, jest-dom `6.9.1`, and User Event `14.6.1`

## Prerequisites

Use the repository runtime and package-manager contract:

- Node.js `24.18.0`, declared in [.nvmrc](.nvmrc)
- Node engine: `24.x`
- npm engine: `11.x`
- npm package manager: `npm@11.17.0`
- npm only, with [package-lock.json](package-lock.json) as the authoritative lockfile

Yarn and pnpm are not supported for this repository. Do not regenerate the lockfile with another package manager, and do not use `npm update` as normal setup.

## Installation

```bash
nvm use
node --version
npm --version
npm ci
```

`npm ci` installs exactly from the committed lockfile and is the supported setup command for contributors and CI.

For the P1-M2 Supabase client-boundary utilities, define these local application variables in `.env.local`:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

`.env.example` contains names only. Do not commit `.env.local` or real credentials.

## Development

```bash
npm run dev
```

Open `http://localhost:3000` after the development server starts.

## Quality Commands

Run the repository checks before review:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Supported commands:

- `npm run lint`: ESLint quality checks.
- `npm run typecheck`: strict TypeScript validation without emitting files.
- `npm test`: deterministic Vitest run that exits.
- `npm run test:watch`: interactive local Vitest watch mode.
- `npm run build`: typed Next.js production build.

## Testing

Current tests are representative unit/component and Supabase-boundary coverage, not full application coverage:

- [tests/unit/order-totals.test.ts](tests/unit/order-totals.test.ts)
- [tests/components/product-gallery.test.tsx](tests/components/product-gallery.test.tsx)
- [tests/unit/supabase-env.test.ts](tests/unit/supabase-env.test.ts)
- [tests/unit/supabase-clients.test.ts](tests/unit/supabase-clients.test.ts)
- [tests/unit/supabase-boundaries.test.ts](tests/unit/supabase-boundaries.test.ts)
- [tests/unit/supabase-workflow.test.ts](tests/unit/supabase-workflow.test.ts)

The complete deterministic suite covers 12 test files and 48 test cases, including the P1-M2 boundary tests, P1-M3 server-foundation/health tests, and P1-M4 migration/type/seed repository-contract tests. It does not include E2E automation, Playwright, Cypress, visual regression, coverage thresholds, Supabase integration tests, database/RLS tests, auth integration tests, payment tests, deployment tests, or production-security validation.

See [docs/testing-strategy.md](docs/testing-strategy.md) for the maintained testing guidance.

## Continuous Integration

The repository quality workflow lives at [.github/workflows/ci.yml](.github/workflows/ci.yml).

- Workflow name: `Quality`
- Job/check name: `Quality Gate`
- Triggers: pull requests and pushes to `main`
- Runtime: Node from `.nvmrc`
- npm: verified from `packageManager`
- Commands: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`
- Secrets: none required
- Supabase access: none required
- Deployment: none

The workflow supplies the `Quality Gate` check. Repository owners may configure it as a required branch-protection check; this repository documentation does not claim branch protection is already configured.

Existing external integrations may create preview or deployment-related checks, but the repository `Quality` workflow itself does not deploy.

## Prototype Limitations

The visible UI is useful for design and workflow discussion, but the current implementation has important boundaries:

- Static/source-controlled catalog and business data.
- Browser-local state and `localStorage` persistence.
- `sessionStorage` prototype admin state.
- Mock user authentication.
- Client-only mock admin gate.
- No trustworthy server-side authorization.
- Browser-local or UI-only orders.
- UI-only checkout and payment choices.
- No real payment provider integration.
- Browser and server Supabase factories exist under `lib/supabase/`, but no application route imports them.
- No domain database schema or persisted application system of record. P1-M4's temporary rehearsal fixture was cleaned up through a forward migration.
- No Supabase Auth integration.
- No RLS-backed authorization.
- No production Storage integration.
- No production deployment or operational readiness claim.

The current admin gate is development-only and must never protect real data or mutations.

## Supabase Tooling Context

The repository contains Supabase-focused agent skill instructions for later approved phases:

- [.agents/skills/supabase/SKILL.md](.agents/skills/supabase/SKILL.md)
- [.agents/skills/supabase-postgres-best-practices/SKILL.md](.agents/skills/supabase-postgres-best-practices/SKILL.md)

P1-M2 uses Supabase MCP as development tooling only; MCP is not application runtime integration. P1-M4 extends that boundary with a reviewed MCP-only migration/type/seed rehearsal against the dedicated non-production cloud development project. The project reference is recorded in milestone evidence, while credentials and OAuth state remain outside Git. No Docker, local Supabase stack, Supabase CLI, or `supabase/config.toml` is used. The application has no Supabase Auth, domain schema, domain RLS, Storage, persisted application data, or session-refresh guarantee.

## v0 Provenance

This repository originated from and remains linked to a v0 project:

[Continue working on v0](https://v0.app/chat/projects/prj_ar0oCooNsVfeK10yuHnzUQkHfLYa)

The useful provenance link is preserved, but the previous unsupported statement that every merge to `main` automatically deploys has been removed. Production deployment ownership, promotion, environments, rollback, monitoring, and operational release procedures are not defined in Phase 0.

## Repository Documentation

- [AGENTS.md](AGENTS.md)
- [docs/agents-audit.md](docs/agents-audit.md)
- [docs/requirements.md](docs/requirements.md)
- [docs/roadmap.md](docs/roadmap.md)
- [docs/development-workflow.md](docs/development-workflow.md)
- [docs/testing-strategy.md](docs/testing-strategy.md)
- [docs/phases/phase-00-quality-baseline.md](docs/phases/phase-00-quality-baseline.md)
