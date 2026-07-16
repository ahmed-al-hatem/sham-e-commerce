# Repository Audit for AGENTS.md

## 1. Audit Metadata

| Item | Value |
| --- | --- |
| Audit date | 2026-07-16 |
| Repository | `ahmed-al-hatem/v0-arabic-e-commerce-app` |
| Current branch | `main` |
| Current HEAD | `97ad36018996ae62caea22e0856ff7ab36c9a83c` (`Merge pull request #2 from ahmed-al-hatem/v0/ahmed-al-hatem-7c90a3fe`) |
| Working tree before audit | Not clean: one pre-existing untracked file, `package-lock.json`; it was not modified by this audit |
| Package manager | npm is inferred from the lockfile, but `package-lock.json` is currently untracked; no pnpm or Yarn lockfile was found |
| Runtime requirements | No Node.js version, npm version, `engines`, or `packageManager` field is declared in `package.json` |
| Audit scope | Read-only inspection of Git state, configuration, application code, assets, implementation patterns, documentation, security, and production readiness; the only task-created file is this report |

The first plain Git inspection failed because Git considered the checkout to have dubious ownership. Subsequent read-only Git commands used the per-command override `-c safe.directory=D:/sham/v0-arabic-e-commerce-app`; no local or global Git configuration was changed.

## 2. Executive Summary

This repository is an Arabic, RTL, v0-generated e-commerce storefront prototype built with Next.js App Router. It includes a visually substantial public catalog, client-side search and filters, product details, cart, wishlist, guest or mock-account checkout, local order tracking, profile pages, legal/informational pages, and an admin-shaped dashboard.

The application is frontend-only in its business capabilities. A few pages are React Server Components for static presentation, but there are no Server Actions, Route Handlers, API endpoints, database clients, middleware, webhooks, or server authorization. Catalog data, coupons, reviews, exchange rates, and shipping settings are static source-code values in `lib/data.ts` and `lib/currency.ts`. Cart, wishlist, selected currency, mock user, and orders are persisted to browser `localStorage` through `lib/storage.ts:3-9` and `lib/store-context.tsx:98-141`.

Customer authentication is simulated: login accepts any non-empty email/password form submission, ignores the password, creates a synthetic user, and stores it in the browser (`lib/store-context.tsx:234-252`). Registration validates a few fields in the UI but discards the password after creating the browser-local user (`app/signup/page.tsx:42-80`, `lib/store-context.tsx:254-272`). Admin protection is a disclosed hard-coded password checked entirely in a Client Component and represented by a `sessionStorage` flag (`app/admin/layout.tsx:26-28`, `app/admin/layout.tsx:52-100`). There is no server-side role or route check.

Checkout is a UI simulation. It offers cash on delivery, card, and bank transfer, but every option follows the same browser-only order creation path (`app/checkout/page.tsx:21-24`, `app/checkout/page.tsx:101-132`). No payment gateway, payment session, card collection, webhook, or server verification exists.

Overall readiness is **Prototype**. The largest gaps before production are a trusted backend and database, real authentication and authorization, server-authoritative catalog/pricing/inventory/order logic, a real payment integration, environment and deployment controls, test coverage, enforced type/lint checks, optimized image delivery, and operational/security infrastructure.

## 3. Repository Identity and Current State

- `package.json:2` names the package `my-project`, which does not identify the Sham storefront or match the repository name.
- Root metadata presents the application as `شام`, a natural-products store (`app/layout.tsx:14-24`). The default language is Arabic and the default direction is RTL (`app/layout.tsx:58`).
- The repository remote is `https://github.com/ahmed-al-hatem/v0-arabic-e-commerce-app.git` for fetch and push.
- Recent history shows a v0 bootstrap followed by a multi-provider refactor, new pages/data-layer work, hydration-warning fixes, and two merged pull requests. Only eight commits were available even though ten were requested.
- Maturity is a feature-rich UI prototype: many flows can be demonstrated in one browser, but no shared or trusted system of record exists.
- `README.md` is the generic v0/Next.js bootstrap guide. It correctly says the project was built with Next.js and v0, and claims merges to `main` deploy automatically (`README.md:3-9`), but it does not describe the actual store, architecture, browser-only persistence, mock authentication, admin limitations, environment needs, or production constraints. Its npm/Yarn/pnpm alternatives do not reflect a committed package-manager policy (`README.md:13-20`).
- Initial uncommitted state: `package-lock.json` was already untracked. It was treated as user-owned and left untouched.

## 4. Technology Stack

| Area | Technology | Current Usage | Notes |
| ---- | ---------- | ------------- | ----- |
| Framework | Next.js 16.2.0, App Router | Routes and layouts under `app/` | No Pages Router, Route Handlers, middleware, or Server Actions found |
| React | React/React DOM 19 | Server and Client Components | Most interactive storefront and all admin pages are Client Components |
| TypeScript | TypeScript 5.7.3 | `.ts`/`.tsx`, strict mode | `strict: true`, but production builds ignore TypeScript errors |
| Styling | Tailwind CSS 4.2, PostCSS, CSS variables | Utility-first UI and theme tokens | Active stylesheet is `app/globals.css`; `styles/globals.css` appears to be an unused duplicate |
| UI components | shadcn/ui-style Radix primitives | Large `components/ui/` library | `components.json` selects New York style, RSC, CSS variables, and Lucide icons |
| Icons | Lucide React | Storefront, forms, status, and admin icons | Declared in `package.json:48` |
| Forms | Native React state and HTML validation; React Hook Form components available | Product flows use manual `useState` | `react-hook-form` is only referenced by the generic UI form primitive, not business forms |
| Validation | Ad hoc conditions and HTML `required`; Zod installed | Client-only field/coupon checks | No business schema or Zod usage found outside dependencies |
| State management | React Context (`StoreProvider`) | Cart, wishlist, currency, user, orders | One broad context couples auth, commerce, profile, and formatting concerns |
| Notifications | Sonner plus inline messages | Product actions use toasts; forms often use local error/success state | Provider is mounted in `app/providers.tsx:11-23` |
| Analytics | Vercel Analytics | Mounted globally | `app/layout.tsx:3,63`; no product/business event instrumentation found |
| Database | Not present | None | No dependency, client, schema, migrations, or generated types |
| Authentication | Mock React Context behavior | Synthetic browser-local user | No identity provider or secure session |
| Storage | Browser `localStorage` and admin `sessionStorage` | Store state and mock admin flag | Device- and origin-local only; user-editable |
| Payments | UI-only cash/card/bank choices | Stored as order strings | No Stripe or other gateway dependency/integration |
| Testing | Not present | None found | No test framework, files, scripts, or CI |
| Deployment | README claims v0-linked automatic deployment | Repository configuration not found | No workflow, deployment config, environment validation, or runbook |

## 5. Package Scripts and Tooling

| Script | Command | Purpose | Assessment |
| --- | --- | --- | --- |
| `dev` | `next dev` | Local development server | Expected to work when dependencies are installed; not run during this documentation-only audit |
| `build` | `next build` | Production build | Command exists, but `next.config.mjs:3-5` suppresses TypeScript build failures, so success would not be a sufficient quality signal |
| `start` | `next start` | Serve a production build | Expected to require a successful prior build; not run |
| `lint` | `eslint .` | Static linting | Appears incomplete for a clean install: neither ESLint nor a repository ESLint configuration is declared/found; not run |

No Node or package-manager version is pinned. No Prettier configuration or formatting script was found. Tailwind 4 is configured through `@tailwindcss/postcss` in `postcss.config.mjs`; no `tailwind.config.*` is present, which can be valid for this Tailwind version.

Missing scripts that should be considered later, without adding them in this task:

- `typecheck` that runs TypeScript without emitting and without allowing build-error suppression.
- `test`, `test:unit`, `test:component`, and `test:e2e`.
- A CI-oriented aggregate check covering format/lint/typecheck/tests/build.
- Supabase database type generation and migration verification if Supabase is adopted.
- Optional accessibility and bundle/production smoke checks.

## 6. Application Architecture

The project uses Next.js App Router. `app/layout.tsx` is a Server Component that loads the Arabic font, metadata, global CSS, Vercel Analytics, and the client `Providers` boundary. `app/providers.tsx` mounts a global `StoreProvider` and Sonner toaster. Static informational pages and the home composition remain Server Components where possible, while pages needing browser state or navigation use `'use client'`.

The server/client split is currently based on UI interactivity rather than trust boundaries. All business mutations—login, registration, profile edits, cart changes, coupon application, order creation, and admin access—run in the browser. Static data is imported directly into pages and components. There are no repository, service, validator, action, or data-access layers. Some helpers exist (`lib/storage.ts`, `lib/currency.ts`, coupon/shipping helpers in `lib/data.ts`), but the central store also calculates prices, creates order identifiers, grants loyalty points, and performs mock auth (`lib/store-context.tsx:147-388`).

Storefront pages repeat `<Header>`, `<Footer>`, and often `<WhatsAppButton>` instead of using a storefront route-group layout. This is workable for a prototype but increases page-level repetition. The global context makes future Supabase integration possible at the provider boundary, but replacing it directly with network calls would preserve too much UI/business coupling. A future integration needs explicit server-side auth, validation, repositories/services, and authoritative commerce operations.

```mermaid
flowchart TD
  SC[App Router server layouts and static pages] --> CP[Client pages and components]
  SC --> SD[Static catalog, reviews, coupons, shipping, and rates]
  CP --> SP[StoreProvider React Context]
  CP --> SD
  SP --> LS[localStorage: cart, wishlist, currency, user, orders]
  AL[Admin client layout] --> SS[sessionStorage admin flag]
  AL --> SP
  CP --> UI[Radix/shadcn UI and Sonner]
```

No arrow leads to an API, database, identity provider, storage service, or payment provider because none was found.

## 7. Route Inventory

| Route | Purpose | Rendering Mode | Data Source | Auth Requirement | Status |
| ----- | ------- | -------------- | ----------- | ---------------- | ------ |
| `/` | Storefront landing page | Server composition with client children | Static `lib/data.ts` | None | Implemented with static data |
| `/about` | Brand story and claims | Server Component | Inline static content/local image | None | Static informational page |
| `/cart` | Review/update cart | Client Component | Store Context/localStorage | None | Implemented with browser storage |
| `/categories` | Category index | Server Component | Static categories | None | Implemented with static data |
| `/categories/[slug]` | Category products, filters, sorting | Client Component | Static categories/products | None | Implemented client-side with static data; no explicit 404 response |
| `/checkout` | Guest/mock-user checkout and success state | Client Component | Store Context, static coupons, localStorage | Optional mock login; guest allowed | Browser-only order creation; not production-ready |
| `/contact` | Contact details and form | Client Component | Inline static content/local state | None | UI-only; submit waits then shows success without sending data (`app/contact/page.tsx:44-48`) |
| `/login` | Customer login | Client Component | Mock Store Context auth | None | Mock; accepts browser-side credentials and creates a synthetic user |
| `/privacy` | Privacy policy | Server Component | Inline static content | None | Static legal page; jurisdiction/review requires verification |
| `/products/[id]` | Product details, variants, reviews | Client Component | Static products/reviews | None | Implemented with static data; reviews are not product-scoped |
| `/profile` | Orders, addresses, account settings | Client Component | Store Context/localStorage | Client redirect only | Protected client-side only; browser-local data |
| `/returns` | Return policy | Server Component | Inline static content | None | Static informational/legal page |
| `/search` | Query, category/stock/sale filters, sorting | Client Component | Static product search helper | None | Implemented client-side with static data |
| `/shipping` | Shipping information | Server Component | Inline static content | None | Static informational page |
| `/signup` | Customer registration | Client Component | Mock Store Context auth | None | Mock registration; no backend account is created |
| `/terms` | Terms of use | Server Component | Inline static content | None | Static legal page; jurisdiction/review requires verification |
| `/track-order` | Look up an order by ID/contact | Client Component | Device-local orders | None | Implemented with browser storage only; checkout's `?order=` link is not consumed |
| `/wishlist` | Saved products | Client Component | Store Context/localStorage | None | Implemented with browser storage |
| `/admin` | Dashboard metrics/recent orders | Client Component | Static catalog plus device-local orders | Mock sessionStorage password gate | Protected client-side only; prototype |
| `/admin/analytics` | Revenue/order/product summaries | Client Component | Static catalog plus device-local orders | Same client gate | Read-only derived UI; no shared analytics |
| `/admin/categories` | Category cards | Client Component | Static categories | Same client gate | Read-only; create control has no action |
| `/admin/coupons` | Coupon table | Client Component | Static coupons | Same client gate | Read-only static data |
| `/admin/customers` | Customer summaries | Client Component | Derived from device-local orders | Same client gate | Read-only and device-local |
| `/admin/messages` | Contact-message list | Client Component | Inline sample messages | Same client gate | Explicit sample/placeholder data (`app/admin/messages/page.tsx:6-7,94-96`) |
| `/admin/orders` | Search/filter/view orders | Client Component | Device-local orders | Same client gate | Read-only browser data; no status mutation |
| `/admin/products` | Search/filter/view products | Client Component | Static products/categories | Same client gate | Read-only; create control has no action |
| `/admin/reviews` | Review summaries/list | Client Component | Static reviews | Same client gate | Read-only static data |
| `/admin/settings` | Store settings form | Client Component | Uncontrolled defaults/local success flag | Same client gate | UI-only; save does not persist (`app/admin/settings/page.tsx:12-16`) |
| `/admin/shipping` | Shipping zones and threshold | Client Component | Inline/static source values | Same client gate | Read-only static data; not checkout-authoritative by country |

No loading, error, not-found, sitemap, robots, manifest, or route-handler files were found under `app/`.

## 8. Component and UI Architecture

- Shared storefront components include `components/layout/header.tsx`, `components/layout/footer.tsx`, `components/whatsapp-button.tsx`, and `components/trust-badges.tsx`.
- Home sections are separated into hero, category, product-tab, and review components under `components/home/`.
- Product reuse is centered on `components/product/product-card.tsx` and `components/product/product-gallery.tsx`.
- Cart and checkout are page-local rather than decomposed into domain components. Checkout is 449 lines and owns identity choice, address form, payment selection, coupons, totals, order submission, and success UI (`app/checkout/page.tsx`).
- The admin shell is centralized in `app/admin/layout.tsx`; each admin area is a page rather than a reusable feature module.
- `components/ui/` contains a broad shadcn/Radix primitive set. Many primitives are not used by current business pages, which is normal for generated UI but expands review surface.
- Reuse is good for visual primitives and product cards, but business logic remains coupled to page components and the single Store Context.
- Material future decomposition candidates are `app/checkout/page.tsx` (449 lines), `app/profile/page.tsx` (417), `app/products/[id]/page.tsx` (398), `app/track-order/page.tsx` (335), `components/layout/header.tsx` (309), and `app/search/page.tsx` (305). Decomposition should follow trust/domain boundaries, not line count alone.
- `components/theme-provider.tsx` wraps `next-themes`, but the active root providers do not mount it. Dark tokens exist in CSS and a Sonner wrapper reads theme, but the application uses Sonner directly from `sonner` in `app/providers.tsx:5`, so theme integration appears incomplete or unused.
- The footer contains placeholder `href="#"` social links (`components/layout/footer.tsx:19-25`) and a public admin link (`components/layout/footer.tsx:118`).

## 9. Data Model and Type Organization

All core domain interfaces are centralized in `lib/types.ts`, except `Coupon` and currency types, which live beside their static implementations in `lib/data.ts:411-416` and `lib/currency.ts:3-11`.

| Entity | Current model | Assessment and gaps |
| --- | --- | --- |
| Product | `Product` and `ProductVariant` (`lib/types.ts:1-28`) | Includes display, pricing, stock boolean, images, category denormalization, content, and variants; lacks SKU, inventory quantity/reservations, lifecycle/status, timestamps, tax/shipping attributes, database relations, and audit fields |
| Category | `Category` (`lib/types.ts:30-38`) | Includes display fields and a manually maintained `productCount`; lacks hierarchy/status/sort/audit fields |
| Cart | `CartItem` (`lib/types.ts:40-44`) | Embeds the complete mutable product and optional variant, allowing stale/tampered client prices; no server cart ID or price snapshot provenance |
| Review | `Review` (`lib/types.ts:46-53`) | No product ID, user ID, moderation status, or timestamps beyond a string date; every product page displays the same static review list |
| User | `User` (`lib/types.ts:55-65`) | Profile data only; no role, verified state, auth-provider identity, consent, or server ownership fields |
| Address | `Address` (`lib/types.ts:67-77`) | Usable presentation shape; country/city are free text and no ownership/audit model exists |
| Order | `Order`, `OrderStatus` (`lib/types.ts:79-112`) | Embeds cart products, address, customer info, client totals, labels, and payment strings; lacks authoritative line snapshots/SKUs, payment status/reference, fulfillment events, tax, refund/return state, idempotency, and audit timestamps |
| Payment | No dedicated model | Only `paymentMethod` and `paymentMethodAr` strings on `Order`; no amount/currency status, provider reference, attempt, refund, or reconciliation model |
| Coupon | `Coupon` in `lib/data.ts` | Static code, percent, minimum, label only; no validity window, limits, scope, enabled state, redemption record, or server enforcement |

Static data comprises categories (`lib/data.ts:3`), products (`lib/data.ts:60`), reviews (`lib/data.ts:310`), trust-badge data (`lib/data.ts:362`), coupons (`lib/data.ts:418`), and shipping helpers/threshold (`lib/data.ts:443-462`). Currency rates are source-code constants, including explicitly mock TRY and SYP rates (`lib/currency.ts:26,40`).

A future database-backed organization should separate generated database types from domain DTOs, validation schemas, server-only persistence models, and client view models. Payment and identity secrets/types should remain server-only. Shared types should not imply that browser-provided values are trusted.

## 10. State Management and Persistence

`StoreProvider` is the sole application state provider. It manages cart, wishlist, currency, mock user, orders, auth methods, addresses, totals, order creation, and hydration (`lib/store-context.tsx:12-77`). `app/providers.tsx:11-23` mounts it for the entire application.

Persistence keys from `lib/storage.ts:3-9` are:

| Key | Contents | Survives refresh | Scope |
| --- | --- | ---: | --- |
| `sham_cart` | Full cart items with embedded product data/prices | Yes | Browser profile/device and origin only |
| `sham_wishlist` | Full product objects | Yes | Browser profile/device and origin only |
| `sham_currency` | Selected currency code | Yes | Browser profile/device and origin only |
| `sham_user` | Mock user and addresses | Yes | Browser profile/device and origin only |
| `sham_orders` | Full orders, customer/contact/address data, totals | Yes | Browser profile/device and origin only |
| `admin_authed` | Boolean-like admin flag in `sessionStorage` | Same tab session | Browser tab only; freely editable |

The provider initially renders defaults, loads storage in a mount effect, and exposes `isHydrated` (`lib/store-context.tsx:89-106`). Separate effects persist each state only after hydration (`lib/store-context.tsx:108-141`), which avoids immediately overwriting saved data. Storage failures and invalid JSON fall back silently, apart from console errors on writes/removals (`lib/storage.ts:13-49`). No schema/version migration exists.

Cart, wishlist, currency, user, addresses, and orders survive refresh but do not synchronize across devices, browsers, users, or server renders. Logging out clears only the current user, not orders (`lib/store-context.tsx:274-277`); a later mock login in the same browser can see the same device-level order collection. Orders are not tied to the current `User` model.

Browser storage is not a safe authority for users, roles, admin authentication, prices, payment state, coupons, or orders. Any visitor can edit it. Local storage also retains customer names, email, phone, address, and order contents without server access control, retention rules, or encryption. It should eventually be limited to non-sensitive preferences and, at most, an opaque cart/session identifier.

## 11. Backend, API, and Server-Side Capabilities

| Capability | Present | Evidence | Assessment |
| ---------- | ------: | -------- | ---------- |
| React Server Components | Yes | Root/home/static pages omit `'use client'` | Used for presentation, not backend business capabilities |
| Server Actions | No | No `'use server'` directive found | Not found during this audit |
| Route Handlers/API endpoints | No | No `route.ts` files under `app/` | Not found during this audit |
| Server-only modules | No | No `server-only`, trusted service, or secret use found | Not found during this audit |
| Database client | No | No database/Supabase dependency or client | Not found during this audit |
| Repositories | No | Direct imports from `lib/data.ts` and browser storage | Not present |
| Services | No | Business operations live in Context/pages | Not present |
| Business validators | Partial client only | Signup conditions and coupon helper | No server validation; Zod is installed but unused for business inputs |
| Middleware/proxy protection | No | No `middleware.*` or `proxy.*` file | Not found during this audit |
| Webhooks | No | No API routes or handler files | Not present |
| Server-side environment use | No | No `process.env`, `NEXT_PUBLIC_`, or `STRIPE_` references found | No runtime environment contract |
| External fetches | No | No application `fetch(` calls found | All data is local/static |

Client functions such as `login`, `createOrder`, `validateCoupon`, and the simulated contact submission are not APIs and must not be documented as server capabilities.

## 12. Authentication and Authorization

- **Login:** the page checks only that email and password fields are non-empty (`app/login/page.tsx:29-40`). The store ignores `_password`, waits 800 ms, constructs a user from the email, and always returns success (`lib/store-context.tsx:234-252`).
- **Registration:** the page checks required fields, a six-character minimum, and password equality (`app/signup/page.tsx:42-60`). The store waits, creates a user, and does not retain or verify the password (`lib/store-context.tsx:254-272`). No unique-email check exists.
- **Logout:** sets the browser user to null and removes `sham_user`; cart, wishlist, and orders remain (`lib/store-context.tsx:274-277`).
- **Persistence/session:** the user object in localStorage is the entire customer session. `isAuthenticated` is simply `!!user` (`lib/store-context.tsx:417-420`). There are no cookies, expiry, rotation, refresh, revocation, or server session.
- **Profile protection:** `/profile` redirects in a client render after hydration (`app/profile/page.tsx:52-54`). There is no server authorization, so this is a UI guard only.
- **Google button:** the Google-styled button has no click handler (`app/login/page.tsx:146-166`); it is a placeholder control with no OAuth action.
- **Password reset:** “forgot password” links to `#` (`app/login/page.tsx:115-118`); planned but not present.
- **Email verification:** not found during this audit.
- **Role model:** `User` has no role field (`lib/types.ts:55-65`).
- **Admin access:** a hard-coded password literal is embedded and displayed by the client; a successful comparison writes `admin_authed=true` to sessionStorage (`app/admin/layout.tsx:26-28,52-100`). The value can be set manually without knowing the password. No connection exists between customer identity and admin identity.
- **Server authorization:** not found during this audit. No route or mutation is protected on the server.

## 13. Admin Dashboard Assessment

All admin routes share the same client-only mock gate. No area implements archive or pagination. “Persisted” below describes the current source, not secure or shared persistence.

| Admin Area | Read | Create | Update | Delete | Persisted | Authorization | Notes |
| ---------- | ---: | -----: | -----: | -----: | --------: | ------------: | ----- |
| Dashboard | Yes | No | No | No | Device-local orders; static catalog | Client mock only | Derived revenue/status/product/category cards and recent orders |
| Products | Yes | No | No | No | No; source code static | Client mock only | Search/filter work; “new product” button has no handler; view link only (`app/admin/products/page.tsx:20-35,84-88`) |
| Categories | Yes | No | No | No | No; source code static | Client mock only | “new category” is a placeholder control (`app/admin/categories/page.tsx:13-18`) |
| Coupons | Yes | No | No | No | No; source code static | Client mock only | All static coupons are shown as active; no search/filter |
| Orders | Yes | No | No | No | Browser localStorage | Client mock only | Search, status filter, and detail dialog; no status/fulfillment update (`app/admin/orders/page.tsx:28-46,130-148`) |
| Customers | Yes | No | No | No | Derived from browser orders | Client mock only | Grouped by email; no search/filter/permissions (`app/admin/customers/page.tsx:19-39`) |
| Analytics | Yes | No | No | No | Derived from browser orders/static catalog | Client mock only | No external analytics or date-range controls |
| Settings | Form display | No | UI-only | No | No | Client mock only | Save only flashes local success; inputs/switches are not persisted |
| Reviews | Yes | No | No | No | No; source code static | Client mock only | Read-only summary/list; no moderation |
| Messages | Yes | No | No | No | No; inline samples | Client mock only | Explicitly sample data; no contact-form integration |
| Shipping | Yes | No | No | No | No; source code static | Client mock only | Static zone table; checkout uses a separate flat threshold/cost rule |

Admin “authorization” is not permission checking. There are no roles, capabilities, ownership rules, audit events, destructive-action confirmations, or server mutation endpoints.

## 14. Commerce Flow Assessment

| Step | Current source of truth | Validation | Persistence | Server verification/failure handling | Production risk |
| --- | --- | --- | --- | --- | --- |
| Browse | Static products/categories in `lib/data.ts` | Compile-time shape only | Source code | None; missing data is not remotely recoverable | Catalog, stock, counts, and prices require deployment to change |
| Search/filter | Client helper and `useMemo` over static arrays (`lib/data.ts:389-404`, `app/search/page.tsx:40-73`) | String/boolean/range logic in UI | URL query only for search term; filters are component state | None | Results can be stale; no pagination or search service |
| Product details | Product ID lookup in static array (`app/products/[id]/page.tsx:25`) | Variant stock buttons disabled in UI | None | None | No server 404/stock/price check; all products reuse global static reviews |
| Add to cart | Store Context receives full Product/Variant | UI checks `inStock`; quantity state | `sham_cart` localStorage | None | Embedded prices/products are editable and can become stale |
| Cart | Context totals from embedded price (`lib/store-context.tsx:188-193`) | Quantity `<=0` removes item | `sham_cart` | None | No availability, limits, currency, or price revalidation |
| Checkout | Client form, cart Context, static coupons | HTML `required`, email type, static coupon minimum | Component state until submission | None; only a simulated delay | Shipping, identity, coupon, currency, payment choice, and totals are browser-controlled |
| Create order | `createOrder` in Context (`lib/store-context.tsx:329-369`) | Recalculates from the same browser cart and client coupon percent | `sham_orders` localStorage; cart cleared | No idempotency, inventory reservation, payment confirmation, or durable failure recovery | Order exists only on the submitting device; refresh/switch device loses service visibility |
| Success | `completedOrder` component state (`app/checkout/page.tsx:168-201`) | None | Not persisted separately | None | Refresh loses success context; the generated ID uses a timestamp suffix and is not globally unique |
| Profile/tracking | All device-local orders; lookup matches order ID plus email or phone (`lib/store-context.tsx:371-388`) | Client string comparison | `sham_orders` | None | Contact check offers no server privacy boundary; same-browser mock users share order data |

Additional flow observations:

- Guest checkout is implemented as a local state choice (`app/checkout/page.tsx:204-237`). No product requirement clarifies whether guest orders should later be claimable by an account.
- Checkout links to `/track-order?order=...` (`app/checkout/page.tsx:186`), but the tracking page does not read search parameters, so the order ID is not prefilled.
- The tracking page simulates latency and searches only the same browser's stored orders (`app/track-order/page.tsx:186-207`).
- Source defines `calcOrderTotal`, but checkout and Store Context duplicate the threshold/discount/shipping calculation (`lib/data.ts:449-462`, `app/checkout/page.tsx:74-79`, `lib/store-context.tsx:331-343`). This creates drift risk.
- Currency conversion changes display formatting; order totals remain based on SAR numeric inputs while only the selected currency code is recorded. The model does not store authoritative converted amounts or rates.

## 15. Payments Assessment

The checkout UI exposes:

- Cash on delivery (`cod`).
- Credit card (`card`) described as Visa/Mastercard/Mada.
- Bank transfer (`bank`).

These are presentation choices only (`app/checkout/page.tsx:21-25`). Selecting any method immediately follows the same local `createOrder` call; there are no conditional payment fields or instructions (`app/checkout/page.tsx:101-132,312-335`). No Stripe package, environment variables, Checkout Session, Payment Intent, client secret, Elements form, gateway SDK, payment server endpoint, webhook, signature verification, idempotency key, refund operation, or reconciliation record was found.

The order records only free-form method labels; it has no payment status or provider reference (`lib/types.ts:107-109`). Card is therefore not implemented, and bank transfer is not operationally implemented. Cash on delivery also lacks server confirmation and fulfillment workflow. Payment method availability is a source-code array rather than an authoritative configuration.

Before any non-mock payment launch, amounts/currency/order lines must be calculated on a trusted server; payment methods must be country/currency-aware; provider calls and secrets must be server-only; webhook signatures and idempotency must be verified; order/payment/refund states must be durable; and fulfillment must depend on the correct payment state rather than browser claims.

## 16. Database and Supabase Readiness

| Supabase/database artifact | Current state |
| --- | --- |
| Supabase dependency | Not present |
| Browser/server Supabase clients | Not present |
| Supabase CLI configuration | Not present |
| Migrations | Not present |
| Seed data | Not present; static TypeScript data is not a database seed |
| Generated database types | Not present |
| RLS policies | Not present |
| Storage buckets/policies | Not present |
| Environment example/documentation | Not present |
| Database tests | Not present |

Readiness gaps include an agreed domain/schema, migration ownership, environments, generated types, seed strategy, server/browser client separation, authenticated ownership model, admin roles, row-level security, service-role isolation, storage policy, and a migration from device-local carts/users/orders. The repository also needs clear rules prohibiting direct browser trust for price, inventory, coupon, role, order, and payment fields. Detailed schema design is intentionally outside this audit.

## 17. Image and File Handling

- Product, category, hero, and about images are local files under `public/images/`. Placeholder assets also exist under `public/`.
- Application image rendering uses `next/image` across catalog, product, cart, checkout, tracking, about, and admin pages. Inspected usages provide meaningful or data-derived `alt` text, for example `components/product/product-card.tsx:33-35` and `app/about/page.tsx:67-72`.
- `next.config.mjs:6-8` sets `images.unoptimized: true`, disabling Next.js image optimization in all environments. This increases bandwidth/performance risk and bypasses automatic resizing/format negotiation.
- No remote image source is used by the application, and no remote-image allowlist is configured.
- No upload UI, file input, upload endpoint, object-storage client, MIME/size/dimension validation, malware scanning, private file handling, or signed URL flow was found.
- Product/admin pages cannot create or update product images. Avatar UI uses an initial rather than an uploaded file.
- `components/product/product-gallery.tsx:17` falls back to `/images/placeholder.jpg`, but the repository's tracked placeholder is `public/placeholder.jpg`, not `public/images/placeholder.jpg`; the fallback path appears broken if a product has no images. Current static products appear to supply images.

Future uploads require server-authorized ownership, validated type/size/content, generated safe names, image processing, storage policies, and public/private delivery decisions. Do not expose service-role storage credentials to the browser.

## 18. Arabic, RTL, and Accessibility

- Root semantics are correctly Arabic/RTL: `<html lang="ar" dir="rtl">` (`app/layout.tsx:58`).
- Noto Sans Arabic is loaded through `next/font/google` with Arabic subset and several weights (`app/layout.tsx:2,7-12`). CSS maps it to the main font and adds Arabic ligature/legibility settings (`app/globals.css:92-95,153-157`).
- RTL is explicitly applied in CSS (`app/globals.css:148-151`), and LTR is locally set for email, phone, IDs, and similar values.
- Layouts use responsive Tailwind breakpoints and mobile sheets/menus extensively; the code indicates deliberate mobile support, but visual viewport testing was not performed.
- Form pages generally use `Label` with matching IDs and HTML input types/required attributes. Radix primitives supply keyboard/focus behavior for dialogs, sheets, tabs, select, and radio groups.
- `next/image` usages inspected include alt text. Icon-only header controls generally include Arabic `aria-label` values (`components/layout/header.tsx:87,269,276,288,300`).
- Error/success blocks are commonly plain `<div>`/`<p>` elements without `role="alert"`, `aria-live`, or focus movement, for example login errors (`app/login/page.tsx:69-75`) and coupon errors (`app/checkout/page.tsx:392-394`). Async form status accessibility therefore needs work.
- Some icon-only controls lack an accessible label, including the admin mobile sidebar close/menu buttons (`app/admin/layout.tsx:184-188,197-204`). This requires a complete interactive-control audit.
- The code frequently uses physical `left`/`right`, `ml`/`mr`, and `pl`/`pr` utilities rather than logical inline-start/inline-end styling. It currently targets RTL only, but this raises maintainability risk if LTR/multilingual support is added.
- Focus rings are present in shared inputs/buttons through UI primitives and global outline tokens. Keyboard order, focus trapping in every composition, color contrast, zoom behavior, screen-reader announcements, and reduced-motion behavior were not tested and require verification.
- Static green/gold/destructive combinations and small muted text may have contrast concerns; no automated or manual contrast measurement was performed.

## 19. Testing and Quality Assurance

| Area | Current state |
| --- | --- |
| Test framework | Not found |
| Test files/directories | Not found |
| Test scripts | Not present |
| Unit coverage | None found |
| Component coverage | None found |
| Integration/API coverage | None found; no API exists |
| E2E coverage | None found |
| Auth/authorization tests | None found |
| Commerce/payment tests | None found |
| Accessibility tests | None found |
| CI workflows | Not found; no `.github/` directory |
| Build enforcement | Weak: TypeScript errors are ignored by Next build |
| Lint enforcement | Script exists, but tool/config is incomplete and unverified |

No build, lint, typecheck, or tests were run because this task permits only the audit file as a repository change; Next build would write `.next`, TypeScript may write incremental metadata, and no test suite exists. `git diff --check` is the non-destructive validation used after writing.

Future coverage should prioritize server auth/role denial, RLS/ownership, price and coupon tampering, stock races, checkout idempotency, payment webhooks, order access, cart persistence/migration, critical RTL/mobile flows, and admin permission boundaries. UI snapshots alone would not validate the repository's largest risks.

## 20. Documentation Assessment

Only `README.md` existed; the `docs/` directory did not exist before this audit. The README is a generic v0/Next.js getting-started page and does not document the actual application. No environment setup, architecture, database, API, deployment, testing, security, payments, admin, user, incident, backup, or operational documentation was found.

The README should eventually identify the Sham application, declare the supported package manager and Node version, explain current prototype limitations, provide verified commands, and link to focused documentation. The claim that every merge to `main` deploys automatically (`README.md:7`) requires verification because no repository-local deployment workflow/configuration was found.

This audit is the first repository-specific document. Proposed follow-up documents are listed in section 26; they should be created only as their underlying decisions and implementations become real.

## 21. Security Findings

| Severity | Finding | Evidence | Risk | Recommended Future Control |
| -------- | ------- | -------- | ---- | -------------------------- |
| Critical | Admin authentication is a disclosed hard-coded client check; password value is **[REDACTED]** | `app/admin/layout.tsx:26-28,52-100`; session flag at `:76,90` | Anyone can inspect/bypass the gate or set the sessionStorage flag; any future privileged admin action would be exposed | Authenticate on the server, store no admin secret in client bundles, enforce role/capability checks on every admin read/mutation, and test direct-route/API denial |
| High | Customer authentication is mock and accepts any password | `lib/store-context.tsx:234-272`; `isAuthenticated` is `!!user` at `:417-420` | Impersonation is trivial; profile identity has no security meaning | Use a real identity provider, secure cookie/session handling, verified account lifecycle, rate limits, and server ownership checks |
| High | Prices, quantities, coupon discounts, shipping, currency, payment method, and order creation are browser-authoritative | `lib/store-context.tsx:188-193,329-369`; `app/checkout/page.tsx:74-132` | A visitor can tamper with payable totals or fabricate orders/payment claims | Re-read product/variant/coupon/inventory data and compute totals on a trusted server; make order creation idempotent and transactional |
| High | Customer PII and all orders are stored in origin localStorage without account isolation | `lib/storage.ts:3-9,71-94`; logout behavior `lib/store-context.tsx:274-277` | Shared devices/browser scripts can access retained names, contacts, addresses, and order history; later mock users see device orders | Persist sensitive records server-side with ownership/RLS, minimize browser data, define retention, and clear/migrate legacy storage safely |
| High | No server authorization or protected mutation boundary exists | No Route Handlers, Server Actions, middleware, database, or server-only modules found | UI guards cannot protect data or actions when a backend is introduced; direct requests would bypass presentation rules | Require server authorization in every handler/action and database policy; never rely on layout redirects or disabled buttons |
| Medium | Card and bank choices imply payment capability without a secure payment implementation | `app/checkout/page.tsx:21-24,101-132` and no gateway/webhook code | Users/operators could mistake an unverified local order for paid or actionable | Disable/label unavailable methods until a provider integration, verified webhook, durable payment state, and reconciliation exist |
| Medium | No application security headers or CSP are configured | `next.config.mjs:1-8` contains only TypeScript/image options | A future deployed app lacks repository-defined browser hardening, especially important with localStorage PII and third-party scripts | Define and test appropriate CSP, frame, content-type, referrer, permissions, and transport headers at the actual deployment layer |
| Medium | No rate limiting, abuse protection, audit log, or security monitoring exists | No backend endpoints/services/logging infrastructure found | Auth, contact, tracking, checkout, and admin operations would be vulnerable or unauditable once server-backed | Add endpoint-specific rate limits, structured security events, actor/action audit trails, alerting, and privacy-safe logs |
| Low | Admin is linked from the public footer | `components/layout/footer.tsx:118` | Increases discovery of an already insecure prototype admin surface | Remove public discoverability if not a product requirement; security must still rely on server authorization |
| Informational | No environment variables or repository secrets were found in application code | Required searches found no `process.env`, `NEXT_PUBLIC_`, `STRIPE_`, or service-role use | Positive current observation, but also confirms missing environment contract | Add `.env.example` with names only when integrations exist; validate server env and prohibit secret exposure through public prefixes |

No upload or webhook implementation exists, so upload validation and webhook verification are missing capabilities rather than exploitable current handlers.

## 22. Build and Production Readiness

- `next.config.mjs:3-5` sets `typescript.ignoreBuildErrors: true`; a production build can ship despite type errors.
- `tsconfig.json:11` enables strict TypeScript, but build suppression undermines enforcement. `allowJs: true` and `skipLibCheck: true` are also enabled (`tsconfig.json:8-10`).
- `next.config.mjs:6-8` globally disables image optimization.
- `build`, `dev`, and `start` scripts exist; the lint command lacks a declared ESLint dependency/configuration.
- No runtime environment validation, error monitoring, structured server logging, health check, backup/restore plan, CI workflow, or release gate was found.
- Vercel Analytics is mounted. Root metadata includes title, description, keywords, Open Graph locale, and icons (`app/layout.tsx:14-43`). Some static pages define metadata, but client-rendered dynamic catalog/product pages do not provide inspected per-entity metadata. No sitemap or robots file was found.
- Privacy, terms, returns, and shipping pages exist, but legal correctness, merchant identity, jurisdiction, consent/cookie requirements, and policy alignment require professional/product verification.
- `README.md` claims v0-linked deployment on merge but provides no operational configuration or rollback/environment guidance.

**Overall readiness rating: Prototype.** The UI is demonstrable, responsive-looking in code, and broad in route coverage, but the application lacks the trusted systems required for real identities, orders, inventory, payments, admin operations, privacy, and reliable deployment. It is not staging-ready for real customer or payment data.

## 23. Existing Engineering Conventions

- **File names:** feature/components use lowercase kebab-case (`product-card.tsx`, `store-context.tsx`); Next route files follow `page.tsx`/`layout.tsx` conventions.
- **Component/type names:** React components and interfaces/types use PascalCase; functions, variables, and hooks use camelCase; hooks use the `use*` prefix.
- **Imports:** `@/*` aliases repository-root paths (`tsconfig.json:25-28`); relative imports are used within `lib/` and for root-local provider/CSS imports.
- **Quotes/semicolons:** application-written files predominantly use single quotes and omit semicolons. Generated shadcn primitives may use their own double-quote formatting. Two-space indentation and trailing commas are common.
- **Styling:** Tailwind utilities are colocated in JSX; `cn()` merges conditional classes (`lib/utils.ts:1-6`); theme colors are CSS variables in `app/globals.css`.
- **Composition:** pages compose shared Header/Footer/WhatsApp elements; UI behavior uses shadcn/Radix primitives and small domain components where available.
- **Client boundaries:** interactive files place `'use client'` at line 1. Static pages remain Server Components. There is no established server-only domain convention yet.
- **Types:** core domain types are interfaces in `lib/types.ts`; union types model finite status/currency values. Some type-only imports use `type`, but consistency varies.
- **Language:** identifiers and most engineering comments are English; user-facing content is predominantly Arabic. Direction-sensitive Latin values receive `dir="ltr"` in many forms/tables.
- **Errors/toasts:** product actions use Sonner; form errors usually use local state and inline Arabic text. There is no shared error/result model.
- **Data:** source-code constants and arrays use English property names with Arabic display fields such as `nameAr`/`labelAr`; some entities also have optional English names.
- **Formatting:** no Prettier/EditorConfig was found, so observed style is conventional rather than tool-enforced.

## 24. Technical Debt and Risks

### Immediate blockers and prioritized debt

| Priority | Issue | Impact | Suggested Development Phase |
| -------- | ----- | ------ | --------------------------- |
| P0 | No trusted backend/database or server mutation boundary | Real users, shared catalog, orders, inventory, and operations cannot function safely | Foundation before any staging data |
| P0 | Mock customer auth and bypassable admin gate | No identity, role, or permission can be trusted | Foundation/auth phase |
| P0 | Browser-authoritative pricing/order/payment flow | Tampering, fabricated orders, no durable fulfillment/payment truth | Commerce backend phase before payments |
| P0 | Card/bank UI presented without integration | Misleading checkout and no payment assurance | Disable/clarify immediately; implement in payments phase |
| P1 | PII/orders retained in localStorage and not user-scoped | Privacy exposure and cross-user contamination on shared browser | Data migration/privacy phase |
| P1 | No tests or CI; TypeScript build errors suppressed | Regressions and unsafe deploys are not blocked | Quality foundation alongside backend work |
| P1 | Static stock/coupons/shipping/rates and duplicated total calculation | Stale values and inconsistent totals | Catalog/commerce service phase |
| P1 | Admin pages are predominantly read-only or placeholder | Operators cannot manage products, orders, customers, settings, or fulfillment | Admin capabilities after permission model |
| P1 | No payment state/webhooks/idempotency/reconciliation | Duplicate/lost/unverifiable payments and orders | Payments phase |
| P2 | Large page components and broad Store Context | Harder validation, testing, and Supabase migration | Incremental architecture phase; split by domain/trust boundary |
| P2 | Image optimization disabled; broken gallery fallback path | Performance cost and edge-case broken image | Production-hardening phase |
| P2 | Incomplete accessibility feedback and physical RTL utilities | Screen-reader/keyboard gaps; future LTR friction | UI quality phase with automated/manual audits |
| P2 | No runtime env contract, monitoring, logs, health, backups, or release runbook | Poor operability and recovery | Platform/production-readiness phase |
| P2 | Generic README and absent architecture/security/testing docs | Onboarding and agent changes can misrepresent prototype behavior | Documentation phase beginning with approved requirements |
| P3 | Unused duplicate stylesheet/theme integration and broad unused UI library | Confusion and maintenance surface | Cleanup after behavior is covered by tests |

Security debt is concentrated in identity/authorization, browser trust, and sensitive browser persistence. Architecture debt is concentrated in the global context and direct static imports. Testing debt is total absence of coverage and CI. Documentation debt is the generic README and missing decision records. Production-readiness debt includes build suppression, images, environments, operations, payments, and legal verification.

## 25. Recommended AGENTS.md Rules

### Scope discipline

- Change only files required by the user request; report every changed file and preserve pre-existing untracked/modified files such as user-owned lockfiles.
- Distinguish static/mock/UI-only behavior from implemented backend capability in code, documentation, and completion reports.
- Do not silently convert prototype controls into claims of persisted functionality.

### Next.js

- Use App Router conventions; keep pages/layouts server-rendered unless browser APIs, hooks, or event handlers require a Client Component.
- Add route `loading`, `error`, and `not-found` behavior when introducing remote data or dynamic entity lookup.
- Do not set or retain `typescript.ignoreBuildErrors`; production work is complete only when the build passes type checks.

### TypeScript

- Preserve strict typing; do not introduce `any`, `@ts-ignore`, or `@ts-nocheck` without a localized explanation and follow-up issue.
- Model finite states (order/payment/fulfillment/role) as typed unions or generated database enums and handle every state explicitly.
- Separate generated database types, server DTOs, validated inputs, and client view models; never type browser input as trusted data.

### Server/client boundaries

- Keep secrets, privileged clients, authorization, pricing, coupon validation, inventory checks, payment operations, and order creation in server-only code.
- Client components may request mutations and render results but must not be the authority for identity, role, price, stock, discount, payment, or order status.
- Do not import service-role clients or secret-bearing modules into code reachable from `'use client'`.

### Supabase

- If Supabase is adopted, use explicit server and browser clients with documented responsibilities; browser clients use only public credentials and RLS-protected access.
- Generate and commit database types through a defined script after schema changes; do not hand-maintain conflicting database entity shapes.
- Treat RLS as mandatory for customer-owned and admin-managed data, and add policy tests for allowed and denied access.

### Database migrations

- Make schema changes only through timestamped migrations; never edit an already-applied migration.
- Include forward migration, constraints/indexes/policies, generated type update, and verification for each schema change.
- Never run destructive reset commands against shared or production databases; state the target environment before database operations.

### Auth and permissions

- Remove all hard-coded credentials and browser flags used as authorization; no admin/client password may appear in source or UI.
- Enforce authentication and role/capability checks on the server for every protected read and mutation, even when the UI hides the control.
- Tie orders, addresses, profiles, reviews, and carts to authenticated ownership or a secure guest token; test cross-user denial.

### API and Server Actions

- Validate all external input with a shared schema at the server boundary and return typed, user-safe errors.
- Require authorization, rate-limit sensitive endpoints, avoid leaking internals/PII in logs, and make retryable mutations idempotent.
- Do not describe a Context function, timeout, or localStorage mutation as an API call.

### Commerce

- Re-fetch product/variant/coupon/shipping/tax data and calculate totals on the server immediately before order creation.
- Store immutable order-line snapshots with product/variant identifiers and authoritative unit amounts/currency; do not trust embedded cart product objects.
- Define inventory reservation, cancellation, returns, loyalty, guest checkout, and currency-rate policies before implementing their mutations.

### Payments

- Do not expose a payment method as available until its server flow, durable status model, error path, webhook verification, and reconciliation are implemented.
- Create payment provider sessions/intents only on the server from authoritative order totals; never accept paid status or amount from the client.
- Verify webhook signatures, enforce idempotency, record provider event IDs, and separate payment, order, and fulfillment states.

### Admin dashboard

- Every admin page/action must declare the required capability and enforce it server-side; the admin layout alone is not an authorization boundary.
- Mark controls that have no action as disabled/placeholder or omit them; never show a success message unless a persisted action succeeded.
- Add audit records for privileged create/update/delete/status/refund/configuration operations.

### RTL UI

- Preserve `lang="ar"` and `dir="rtl"`; apply `dir="ltr"` only to values that require it, such as emails, phone numbers, codes, and payment identifiers.
- Prefer logical layout utilities/properties for new work and test both mobile and desktop Arabic layouts.
- Give every form control a label, every icon-only action an accessible name, and every async error/success result an announced/focus-aware state.

### Testing

- Add tests with behavior changes; prioritize authorization denial, validation, totals, inventory, idempotency, webhooks, and order ownership over snapshots.
- Require lint, typecheck, relevant tests, and production build in CI; do not bypass failing checks through configuration.
- Add E2E coverage for browse-to-order, guest/authenticated checkout, order access, and role-separated admin flows once backends exist.

### Security

- Never commit credentials, service-role keys, payment secrets, or real customer data; document variable names only in `.env.example`.
- Minimize localStorage to non-sensitive preferences or opaque identifiers; do not persist roles, auth truth, PII-rich orders, or payment state there.
- Add rate limiting, security headers, structured audit/security events, upload validation, and privacy-safe logging appropriate to each introduced surface.

### Git

- Inspect `git status --short` before and after work; do not stage, discard, or rewrite pre-existing user changes.
- Do not run destructive Git commands. Keep commits focused when commits are explicitly requested, and do not commit generated/build artifacts.
- Use the repository-selected package manager and do not modify lockfiles unless dependency work is explicitly in scope.

### Documentation

- Update documentation in the same change when commands, environment variables, architecture boundaries, routes/APIs, migrations, security assumptions, or operational behavior change.
- Label planned, mock, and UI-only features explicitly; documentation must describe the current implementation, not a target state.
- Record unresolved product/security decisions rather than guessing them in code.

### Completion reports

- Report implemented behavior, validation commands/results, files changed, migrations/environment changes, and known limitations.
- Never claim authentication, persistence, payment, authorization, or test coverage without pointing to the enforcing implementation and verification.
- If validation is skipped or blocked, state the exact reason and risk.

## 26. Proposed Supporting Documentation

| Proposed file | Purpose |
| --- | --- |
| `docs/requirements.md` | Approved storefront/admin scope, explicit distinction between MVP and later features, and acceptance criteria |
| `docs/roadmap.md` | Sequence foundation, auth/data, commerce, payments, admin, QA, and production-hardening phases with dependencies |
| `docs/architecture.md` | Server/client trust boundaries, modules, data flow, deployment topology, and architecture decisions |
| `docs/database.md` | Chosen entities, ownership, constraints, migrations, seeds, generated types, RLS, and retention once designed |
| `docs/security-model.md` | Roles/capabilities, customer/guest ownership, threat model, RLS/server checks, sensitive data, rate limits, and audit events |
| `docs/testing-strategy.md` | Test pyramid, fixtures, required security/commerce/payment cases, CI gates, and local commands |
| `docs/development-workflow.md` | Node/package-manager versions, setup, commands, branching, migrations, environment selection, and review checklist |
| `docs/api.md` | Server Action/Route Handler contracts, authentication, validation, errors, rate limits, and idempotency after APIs exist |
| `docs/payments.md` | Supported methods/regions/currencies, provider state machine, webhooks, refunds, reconciliation, and test procedures |
| `docs/deployment.md` | Environments, variables, CI/CD, migration order, health checks, monitoring, rollback, backup, and restore |
| `docs/admin-guide.md` | Capability-based admin workflows for products, orders, customers, coupons, fulfillment, and settings after implementation |
| `docs/phases/` | Optional phase plans only when active development needs detailed scoped execution/acceptance notes |

Avoid creating empty aspirational documents. Each file should be added when its decisions have owners and can be kept current.

## 27. Open Questions and Assumptions

The following cannot be derived reliably from the repository and must not be guessed:

- Which countries may buy, receive shipments, or access specific payment methods?
- What is the merchant's legal entity and jurisdiction, and which privacy/consumer/e-commerce rules apply?
- Which currencies are truly supported for charging and settlement? Are USD, TRY, SAR, and SYP display-only or transactional?
- What is the base price currency, rounding policy, exchange-rate source, refresh cadence, and historical-rate policy?
- Are prices tax-inclusive? Which tax/VAT rules, invoices, and exemptions apply by destination?
- Which shipping carriers/providers, zones, rates, tracking events, delivery SLAs, and address formats are required?
- Is guest checkout required, and how can guests securely retrieve or claim orders?
- Which admin roles/capabilities are required (owner, catalog, fulfillment, support, finance, marketing), and is MFA mandatory?
- Is Supabase the decided backend, or only a possible future direction?
- Which payment provider is approved, and is the merchant account region compatible with required countries, currencies, and methods?
- What is the inventory reservation/oversell/backorder/cancellation policy?
- How do returns, exchanges, refunds, partial refunds, and return shipping interact with payment and inventory states?
- What coupon scopes, usage limits, stacking rules, eligibility, and fraud controls are required?
- Are loyalty points a committed feature? If so, what ledger, expiry, earning, redemption, reversal, and abuse rules apply?
- Are product reviews restricted to verified purchases, moderated, editable, or incentivized?
- What customer-data retention, deletion/export, marketing consent, cookie, and analytics policies apply?
- Is multilingual/LTR support planned, or is Arabic-only a stable product requirement?
- Are the brand claims, statistics, product health/beauty claims, WhatsApp number, contact data, and legal-page contents approved production content?
- Does an external v0/Vercel configuration actually deploy every merge to `main`, and what are the preview/production/rollback controls?

Assumptions used only for this audit: source code is the current implementation authority; ignored `.next` and installed `node_modules` are local artifacts, not committed infrastructure; and the pre-existing untracked lockfile is user-owned state rather than an audit change.

## 28. Audit Verification

### Commands executed

- Initial Git inspection: `git status --short`, `git branch --show-current`, `git log --oneline -10`, `git remote -v`, and `git rev-parse HEAD`. After the ownership failure, the same read-only Git commands used `git -c safe.directory=D:/sham/v0-arabic-e-commerce-app ...`.
- Repository inventory: `rg --files`, `rg --files --hidden` with build/dependency/Git exclusions, `git ... ls-files`, `Get-ChildItem`, line counts, and explicit `Test-Path` probes.
- Configuration/source inspection: line-numbered `rg -n "^"` reads and targeted context/range reads across root configuration, `app/`, `components/`, `lib/`, `hooks/`, `public/`, and `styles/`.
- Required pattern searches covered `'use client'`, `'use server'`, `localStorage`, `sessionStorage`, the detected admin credential keyword, `ignoreBuildErrors`, `unoptimized`, `supabase`, `createClient`, Supabase auth/service-role terms, `NEXT_PUBLIC_`, `STRIPE_`, `route.ts`, middleware/proxy patterns, `fetch(`, `process.env`, `any`, TypeScript suppression directives, `TODO`, `FIXME`, and `mock`.
- Additional searches covered handlers/controls, image/alt usage, placeholder links/data, form accessibility attributes, server primitives, imports, metadata, external links, physical RTL spacing utilities, testing/CI/environment files, and backend infrastructure.
- Final validation commands: `git status --short`, `git status --short --untracked-files=all`, `git diff -- docs/agents-audit.md`, `git diff --name-only`, `git diff --check`, and an untracked-file content check described below.

### Files inspected

- Root: `.gitignore`, `README.md`, `package.json`, the pre-existing untracked `package-lock.json`, `next.config.mjs`, `tsconfig.json`, `components.json`, and `postcss.config.mjs`. Other requested root configuration variants were checked and not found.
- All route/layout/provider files under `app/`, with detailed inspection of public commerce/auth/profile/tracking routes and every admin route.
- Domain/state/data utilities: all files under `lib/`.
- Shared layout, home, product, trust, WhatsApp, theme, and relevant UI primitive files under `components/`; hook inventory under `hooks/`.
- Asset inventory under `public/`; both global stylesheet locations.
- `docs/`, `tests/`, `types/`, and `supabase/` did not exist before this audit. `.github/`, `.env.example`, middleware/proxy files, ESLint/Prettier configs, and Tailwind config were also not found.

### Failures and limitations

- The first Git commands failed with “detected dubious ownership.” No config was changed; the documented per-command safe-directory override resolved read-only inspection.
- Some `rg` searches correctly returned exit code 1 because no matches/files existed, including the AGENTS.md, Server Action, Route Handler, middleware, and server primitive searches.
- Console output from a few broad combined reads was truncated by the tool; relevant files were then re-read in smaller groups/ranges and targeted searches.
- No browser/visual, keyboard, screen-reader, color-contrast, runtime, network, or deployment verification was performed.
- Because `docs/agents-audit.md` is a newly created untracked file and staging is prohibited, plain `git diff -- docs/agents-audit.md` and `git diff --name-only` returned no output. `git status --short --untracked-files=all` and direct file inspection are the authoritative checks for this untracked audit file. No intent-to-add/staging workaround was used.
- `git diff --no-index --check -- NUL docs/agents-audit.md` returned exit code 1 because the files differ, as expected for a no-index comparison, and emitted only Git's LF-to-CRLF working-copy warning; it reported no whitespace error.

### Dependency and test status

- Dependencies installed by this task: **No**.
- Lockfiles modified by this task: **No**.
- Build run: **No**; it would write build artifacts and currently suppresses TypeScript errors.
- Lint run: **No**; tooling/configuration appears incomplete and the task did not permit dependency changes.
- Tests run: **No**; no tests or test framework were found.
- Database/Supabase commands run: **No**.
- Non-destructive Markdown/diff validation: `git diff --check` completed successfully with no output.

### Final change verification

At audit completion, plain `git status --short` reports `?? docs/` and `?? package-lock.json`; Git collapses the new untracked directory in this mode. Detailed untracked status reports `?? docs/agents-audit.md` and `?? package-lock.json`. No tracked file is modified. `package-lock.json` remains a pre-existing, unmodified user file with the same observed size and timestamp as at initial inspection. The only file created or changed by this task is `docs/agents-audit.md`; `AGENTS.md` was not created or modified.
