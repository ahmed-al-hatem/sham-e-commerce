# AGENTS.md

## Purpose

This file defines repository-wide instructions for Codex and other coding agents.
Treat these rules as mandatory unless the user explicitly overrides a rule for the current task.

Keep this file focused on stable engineering constraints. Put changing product requirements,
architecture decisions, phase plans, database designs, and operational runbooks under `docs/`.

## Repository Reality

This repository currently contains an Arabic RTL e-commerce prototype built with:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui-style Radix components
- Lucide icons
- Sonner notifications
- Vercel Analytics

The current business implementation is browser-based:

- Catalog, categories, coupons, reviews, shipping values, and exchange rates are static source data.
- Cart, wishlist, selected currency, mock user data, and orders are stored in `localStorage`.
- Admin access is currently guarded only by client-side logic and `sessionStorage`.
- Login and registration are simulated and do not create trusted server sessions.
- Checkout and payment choices are UI simulations.
- No trusted database, API layer, Server Actions, Route Handlers, middleware authorization,
  payment webhooks, or production authentication system currently exists.

Never describe a static, mock, local-storage, client-only, or UI-only feature as a completed
backend capability.

## Target Direction

The intended development direction is a production-ready full-stack application using:

- Next.js server capabilities
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Row-Level Security
- Server Actions for internal application mutations
- Route Handlers for public endpoints, webhooks, health checks, and third-party integrations
- Server-authoritative product, pricing, inventory, coupon, order, and payment logic
- Configurable electronic and manual payment methods
- Automated tests and CI quality gates

Treat target-state items as planned work until their implementation and verification exist in the
repository.

## Sources of Truth

Before planning or implementing substantial work, inspect the repository and read:

- `AGENTS.md`
- `docs/agents-audit.md`
- `README.md`
- The relevant source and configuration files
- The relevant phase document under `docs/phases/`, when present

Also read these files when they exist and are relevant:

- `docs/requirements.md`
- `docs/roadmap.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/security-model.md`
- `docs/testing-strategy.md`
- `docs/development-workflow.md`
- `docs/api.md`
- `docs/payments.md`
- `docs/deployment.md`

Use this precedence when instructions conflict:

1. The current user request
2. The nearest applicable `AGENTS.md`
3. An approved phase or milestone document
4. Architecture, database, and security documentation
5. Roadmap and other repository documentation
6. Existing implementation patterns

Report unresolved conflicts. Do not silently guess.

## Required Workflow

### Before Work

1. Read the applicable instructions and documentation.
2. Inspect `git status --short` and preserve pre-existing user changes.
3. Inspect the relevant files before proposing changes.
4. Check `package.json`, configuration, and existing scripts before naming commands.
5. Distinguish current implementation from planned implementation.
6. Identify scope, dependencies, risks, security impact, and acceptance criteria.

### Planning Tasks

When asked to plan:

- Inspect code, configuration, and recent Git history.
- State current behavior and target behavior separately.
- Identify affected files and dependencies.
- Split large phases into small, independently verifiable milestones.
- Include migrations, security controls, tests, rollback considerations, and non-goals.
- Do not modify files.
- Do not install dependencies.
- Do not create commits or push changes.

### Implementation Tasks

When asked to implement:

- Implement only the requested task, phase, or milestone.
- Do not silently implement later phases.
- Make the smallest coherent change that satisfies the acceptance criteria.
- Preserve unrelated behavior and design.
- Update directly affected documentation.
- Run relevant validation.
- Report anything that could not be completed or verified.

## Scope Discipline

- Change only files required by the task.
- Do not combine feature work with unrelated refactoring.
- Do not redesign unrelated pages during backend or infrastructure work.
- Do not remove user-visible behavior unless explicitly requested.
- Do not add a production dependency when the current stack already provides a suitable solution.
- Explain every new production dependency in the completion report.
- Do not change an API contract without updating validation, tests, and documentation.
- Do not change database structure outside versioned migrations.
- Do not format, stage, discard, or overwrite unrelated user changes.
- Do not update lockfiles unless dependency work is explicitly in scope.

## Git Safety

- Inspect `git status --short` before and after work.
- Do not use `git reset --hard`, `git clean`, force push, or history rewriting.
- Do not delete branches, tags, or user files without explicit permission.
- Do not commit, push, merge, or open a pull request unless explicitly requested.
- When a commit is requested, stage only intended files.
- Keep commits focused and use Conventional Commit-style messages.
- Never commit `.env` files, credentials, secrets, generated build output, or real customer data.

Examples:

```text
feat(auth): add Google OAuth callback
feat(db): add catalog schema migrations
fix(admin): enforce server-side dashboard authorization
test(checkout): cover purchase journey
docs(api): document payment webhook
```

## Package Management

- Inspect committed lockfiles and `package.json` before choosing a package manager.
- Do not assume npm, pnpm, or Yarn without repository evidence.
- Do not create or replace a lockfile unless dependency work is part of the task.
- Pin or document runtime requirements when introducing production tooling.
- Avoid adding overlapping libraries for functionality already available in the project.

## Next.js Rules

- Use App Router conventions.
- Prefer Server Components by default.
- Use Client Components only when browser APIs, local state, effects, or event handlers require them.
- Keep `"use client"` boundaries as narrow as practical.
- Keep secrets, privileged access, authorization, pricing, inventory, payments, and order creation in server-only code.
- Use Server Actions for internal form mutations and application actions.
- Use Route Handlers for webhooks, public APIs, health checks, and third-party integrations.
- Keep business logic in shared server services; do not duplicate it across Server Actions and Route Handlers.
- Add appropriate `loading`, `error`, `not-found`, unauthorized, and empty states when introducing remote data.
- Use Next.js metadata APIs for public routes where relevant.
- Use `next/image` for application images.
- Do not disable image optimization for production.

## TypeScript Rules

- Preserve strict TypeScript.
- Remove existing type errors instead of suppressing them.
- Do not add or restore `typescript.ignoreBuildErrors`.
- Do not use `@ts-ignore` or `@ts-nocheck` to hide errors.
- Avoid `any`; if unavoidable, narrow it immediately and explain the reason.
- Use exhaustive handling for finite states such as roles, order status, payment status, and fulfillment status.
- Separate:
  - generated database types
  - domain models
  - validated input types
  - server DTOs
  - API response types
  - client view models
- Do not treat compile-time types as runtime validation.
- Validate untrusted input at the server boundary with Zod or the approved validation library.

## Code Organization

Preserve the current structure unless the task intentionally introduces the server architecture.
For new full-stack code, prefer clear domain separation such as:

```text
app/
components/
lib/
  actions/
  server/
  services/
  repositories/
  validators/
  permissions/
  supabase/
types/
docs/
tests/
supabase/
  migrations/
  seed.sql
```

Responsibilities:

- UI components render data and collect input.
- Validators validate untrusted data.
- Repositories encapsulate database access.
- Services implement business rules and transactions.
- Permission helpers enforce authorization.
- Server Actions and Route Handlers orchestrate requests and call shared services.
- Client Components must not import server-only modules.
- Do not place complex commerce or authorization logic inside React components.

## API and Server Action Rules

For every mutation or externally reachable endpoint:

1. Validate input at runtime.
2. Authenticate when required.
3. Authorize the requested operation.
4. Execute business logic through a shared server service.
5. Return a typed and user-safe response.
6. Log unexpected errors without exposing internals or personal data.

Use consistent typed responses. A suitable pattern is:

```ts
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: unknown
  }
}
```

- Use correct HTTP status codes in Route Handlers.
- Do not expose raw database errors to clients.
- Rate-limit sensitive public endpoints.
- Make retryable financial and order mutations idempotent.
- Do not call a Context function, timeout, or localStorage mutation an API.
- Document public endpoints and webhooks under `docs/api.md` or OpenAPI when introduced.

## Supabase and Database Rules

When Supabase work is in scope:

- Use separate browser and server clients with documented responsibilities.
- Browser clients may use only public credentials and RLS-protected access.
- Service-role or privileged clients must remain server-only and narrowly scoped.
- Make schema changes only through timestamped migrations.
- Never edit a migration that has already been applied to a shared environment.
- Add appropriate primary keys, foreign keys, unique constraints, check constraints, and indexes.
- Prefer database constraints for integrity; UI validation alone is insufficient.
- Enable RLS on every customer-sensitive and administration-sensitive table.
- Add tests for allowed and denied RLS access.
- Generate and commit database types through a documented script after schema changes.
- Update `docs/database.md` after schema changes.
- Seed data must be deterministic and contain no real credentials or personal information.
- Never run destructive database reset commands against shared or production environments.
- State the target environment before database operations.
- Use `ON DELETE RESTRICT` when a category must not be deleted while products reference it.
- Prefer archiving or soft deletion for products, categories, coupons, users, and payment methods.
- Do not permanently delete orders, payments, refunds, or audit records through normal admin flows.

## Authentication and Authorization

The planned authentication provider is Supabase Auth.

- Replace mock authentication only as part of an approved authentication milestone.
- Support email/password authentication when implemented.
- Support Google OAuth when implemented.
- Create or update a profile record after registration or first OAuth login.
- Assign the default customer role on the server.
- Never accept a privileged role from a registration form or client request.
- Verify sessions on the server for protected reads and mutations.
- Enforce roles and permissions in server code and RLS policies.
- Do not treat hidden controls, redirects, layouts, localStorage, or sessionStorage as authorization.
- Remove hard-coded admin credentials when real authentication is implemented.
- Protect admin pages, Server Actions, Route Handlers, and database operations independently.
- Tie profiles, addresses, carts, orders, reviews, and other user data to authenticated ownership or a secure guest token.
- Test cross-user access denial.
- Return safe `401` and `403` outcomes without leaking sensitive information.

## Commerce Rules

The browser must never be the authority for commercial data.

- Re-fetch product, variant, coupon, tax, shipping, and inventory data on the server before order creation.
- Calculate totals on the server.
- Never trust client-provided prices, discounts, totals, stock, payment status, or order status.
- Store immutable order-line snapshots, including identifiers, SKU, name, quantity, unit amount, discount, tax, and currency.
- Create orders and order items atomically.
- Prevent purchasing quantities greater than available inventory.
- Define inventory reservation, overselling, cancellation, return, and restocking behavior before implementing inventory mutations.
- Record inventory movements when inventory management is introduced.
- Enforce coupon validity, scope, dates, minimum values, limits, and stacking rules on the server.
- Separate order, payment, fulfillment, and shipping states.
- Do not delete completed commercial or financial records.
- Do not generate authoritative order identifiers only in browser code.

## Payment Rules

- Do not present a payment method as operational until its full server flow exists.
- Create provider sessions or payment intents on the server using authoritative order totals.
- Keep payment secret keys and webhook secrets server-only.
- Verify webhook signatures.
- Make webhook processing idempotent.
- Persist provider transaction IDs and webhook event IDs.
- Do not mark an order as paid because the browser returned from a payment page.
- Test success, failure, cancellation, duplicate webhook, timeout, and refund behavior.
- Support manual methods only through an explicit persisted workflow.
- Manual payment confirmation must require authorized admin permission and create an audit record.
- Do not store provider secret keys in database-managed admin forms.

## Admin Dashboard Rules

- The admin layout alone is not an authorization boundary.
- Every admin page and mutation must declare and enforce the required server-side permission.
- Do not show a success message unless a persisted operation succeeded.
- Disable or label controls that remain placeholders.
- CRUD work must use persisted data once the related backend phase is implemented.
- Prevent category deletion when products reference the category; offer reassignment or archiving.
- Add pagination, filtering, sorting, loading, empty, and error states for data-heavy views.
- Record privileged create, update, delete, status, refund, and configuration changes in an audit log.

## Arabic, RTL, and UI Rules

- The primary user-facing language is Arabic.
- Preserve `lang="ar"` and `dir="rtl"` at the application root.
- Keep code identifiers, file names, database identifiers, and API fields in English.
- Use `dir="ltr"` only for values that require it, such as email addresses, phone numbers, codes, and payment identifiers.
- Prefer logical spacing and layout properties for new work.
- Preserve the existing visual identity unless redesign is explicitly requested.
- Reuse existing shadcn/ui and Radix primitives before creating replacements.
- Keep layouts responsive on mobile, tablet, and desktop.
- Give form controls visible or accessible labels.
- Give icon-only actions accessible names.
- Provide keyboard focus states and meaningful alternative text.
- Make async errors and success messages accessible and visible near the relevant action.
- Do not use toast notifications as the only display location for critical validation or authorization errors.
- Keep currency formatting centralized and consistent.

## Images and Uploads

- Use optimized and responsive image delivery.
- Configure approved remote hosts through `remotePatterns` when necessary.
- Validate upload MIME type, extension, size, and ownership on the server.
- Separate public product/category images from private avatars or payment evidence as appropriate.
- Private payment evidence must not be publicly readable.
- Safely replace or delete storage objects when related records change.
- Do not restore global `images.unoptimized: true` for production.

## Legal and Privacy Rules

- Checkout links must point to real, complete legal pages.
- Keep privacy, terms, returns, shipping, and payment policy content consistent with implemented behavior.
- Do not invent legal claims, jurisdiction, tax rules, return rights, or compliance assurances.
- Record unresolved legal or product decisions instead of guessing.
- Minimize browser storage of personal data.
- Do not persist roles, trusted auth state, PII-rich orders, or payment state in localStorage in the production architecture.

## Testing Rules

Add tests appropriate to each behavior change:

- Unit tests for calculations, validation, permissions, and business rules.
- Component tests for forms and interactive UI states.
- Integration tests for database operations, authentication, authorization, and RLS.
- End-to-end tests for registration, login, admin protection, product discovery, cart, checkout, order creation, and order access.
- Payment tests for signatures, idempotency, failures, cancellation, and refunds.

Prioritize behavior and security assertions over snapshots.
Never claim a test passed unless it was actually executed.
If a command cannot run, report the exact blocker and risk.
Do not weaken or delete tests merely to make checks pass.

## Validation

Inspect `package.json` before running commands. Use only scripts that exist or that the current task
explicitly adds.

The repository currently declares:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Future quality work should add and document scripts such as:

```bash
npm run typecheck
npm run test
npm run test:unit
npm run test:component
npm run test:e2e
```

For each implementation task, run the smallest relevant set of checks, then broader checks when practical.
Common checks include:

```bash
git diff --check
npm run lint
npm run typecheck
npm run test
npm run build
```

When scripts or dependencies are missing, do not claim validation succeeded. Report the missing setup.

For Supabase changes, run documented local migration, reset, policy, and generated-type checks only against
a confirmed local or disposable environment.

## Documentation Rules

Update documentation in the same change when modifying:

- setup or commands
- environment variables
- architecture boundaries
- database schema or migrations
- authentication or permissions
- public endpoints or webhooks
- payment behavior
- testing commands
- deployment or operational behavior

Documentation must describe the current implementation, not only the intended architecture.
Label planned, mock, placeholder, and UI-only functionality explicitly.
Do not create empty aspirational documents without an active decision owner or maintenance plan.

## Completion Report

Every implementation response must include:

```markdown
## Implemented
- ...

## Files Changed
- ...

## Database or Environment Changes
- ...

## Security Impact
- ...

## Validation
- `command` — passed / failed / not run

## Documentation Updated
- ...

## Remaining Work
- ...

## Risks and Assumptions
- ...
```

Never claim authentication, persistence, authorization, payment, database isolation, or test coverage
without identifying the enforcing implementation and the validation performed.

## Never Do

- Never expose credentials, service-role keys, payment secrets, or real customer data.
- Never trust the browser for identity, roles, prices, discounts, stock, payment, or order status.
- Never use hard-coded admin passwords as production authorization.
- Never bypass RLS or server authorization for convenience.
- Never suppress TypeScript or build failures to declare a task complete.
- Never claim placeholder controls persist data.
- Never mark a payment complete from a client redirect alone.
- Never modify production data during development tasks.
- Never run destructive Git or database commands without explicit permission and environment confirmation.
- Never commit, push, merge, or delete branches unless explicitly requested.
- Never claim a command, test, migration, or deployment succeeded unless it actually ran successfully.
