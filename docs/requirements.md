# Sham E-Commerce System Requirements

## 1. Document Purpose

This document defines the approved scope, planned minimum viable product (MVP), business rules, security expectations, acceptance criteria, and boundaries for the Sham e-commerce system. It is intended to become the primary product requirements source for architecture, roadmap, database, implementation, testing, and operational work.

The document uses four explicit states:

- **Current implementation:** behavior verified in the repository today.
- **Planned MVP requirement:** mandatory target behavior that is not implemented until code and verification prove otherwise.
- **Future enhancement:** optional work outside the initial MVP.
- **Open decision:** a business or architecture choice that requires an owner and approval.

This document is the approved requirements baseline for Phase 1 planning and implementation. The project owner and stakeholder approved the `docs/requirements.md` version on `main` at commit `932cbed827de9a0c5a687c3de085a4d79b0f9acb` on 2026-07-20. Approval of this document does not mean any target capability is implemented, does not mean the application is production ready, and does not resolve any open decision. OD-023 remains a blocker for provisioning a production Supabase project.

The current-state baseline is Git commit `6be2a0530d364c688681682f6a7ee109819be7f6` on `main`, supported by `AGENTS.md`, `docs/agents-audit.md`, and the source files cited below.

## 2. Product Overview

Sham is an Arabic, right-to-left online store for natural beauty, personal-care, herbal, oil, and supplement products. The existing interface visibly supports product browsing, categories, product details, text search, filtering and sorting, a wishlist, a cart, checkout screens, order-tracking screens, customer profile screens, informational/legal pages, and an administration dashboard.

Most visible capabilities are currently demonstrations backed by static TypeScript arrays or browser-local state. Products, categories, coupons, reviews, shipping values, and exchange rates are source-code constants. Cart, wishlist, selected currency, mock user, and orders use `localStorage`; the mock admin gate uses `sessionStorage`. The checkout and payment choices do not create a trusted server order or payment.

The product objective is to preserve the existing Arabic RTL identity while replacing mock and browser-authoritative behavior with a secure, persisted, testable full-stack system.

## 3. Current System State

| Area | Current State | Limitation |
| ---- | ------------- | ---------- |
| Catalog | Products, categories, reviews, coupons, shipping threshold, and rates are static in `lib/data.ts` and `lib/currency.ts` | Changes require source edits/deployment; no shared system of record |
| Authentication | Login and registration create a synthetic browser user (`lib/store-context.tsx:234-272`) | Any password is effectively accepted; no trusted identity, verification, reset, or secure session |
| Admin access | A disclosed hard-coded password is checked in a Client Component and stored as a session flag (`app/admin/layout.tsx:26-100`) | Bypassable; no role, capability, server check, or RLS protection |
| Cart and wishlist | React Context persisted in `localStorage` (`lib/storage.ts:3-9`, `lib/store-context.tsx:89-141`) | Device-local, editable, not synchronized, and not authoritative |
| Checkout | Client form supports guest continuation, coupons, and payment selection (`app/checkout/page.tsx`) | Totals, discounts, shipping, payment method, and submission remain browser-controlled |
| Orders | `createOrder` builds and stores orders in browser state (`lib/store-context.tsx:329-369`) | No durable/shared record, transaction, ownership boundary, idempotency, or inventory effect |
| Payments | Cash, card, and bank choices are visible (`app/checkout/page.tsx:21-24`) | UI-only; no Stripe, manual approval workflow, gateway session, webhook, or payment state |
| Persistence | Full user and order data is stored under localStorage keys in `lib/storage.ts` | PII is retained on one browser and shared across mock users on that browser |
| API/server | Next.js App Router includes Server Components for presentation | No Server Actions, Route Handlers, trusted API, server services, or server authorization were found |
| Database | Not present | No Supabase dependency/client/config, schema, migration, seed, RLS, storage policy, or generated types |
| Testing | Not present | No test framework, test files, test scripts, or CI quality gates |
| Deployment readiness | Build/start scripts and Vercel Analytics exist; README claims automatic deployment | TypeScript build errors are ignored, images are unoptimized, and environment, monitoring, backup, rollback, and release controls are absent |

The repository is therefore a **prototype**, not a production or staging system for real customer, order, inventory, or payment data.

## 4. Target System

The planned target is a Next.js full-stack application using:

- Next.js App Router, Server Components, Server Actions for internal mutations, and Route Handlers for webhooks, public integrations, and health checks.
- Supabase PostgreSQL as the proposed transactional system of record.
- Supabase Auth for email/password and Google OAuth identities.
- Supabase Storage for public catalog media and separately protected private files.
- Row-Level Security (RLS) on every exposed customer- or administration-sensitive table, with ownership and capability policies.
- Separate browser and server Supabase clients using current Supabase SSR cookie guidance; protected server paths shall verify signed claims or a fresh user rather than trust an unvalidated session object.
- Server-authoritative catalog, pricing, discount, inventory, shipping, order, and payment logic.
- Configurable Stripe and manual payment methods.
- A protected, capability-aware administration dashboard with persisted operations and audit records.
- Automated unit, component, integration, database/RLS, authentication, authorization, payment, and end-to-end tests enforced in CI.

Supabase APIs and defaults change over time. Implementation shall verify the current official Supabase changelog and documentation at the start of each Supabase phase. In particular, Data API grants and RLS are separate controls: exposed tables shall have intentional grants and RLS policies rather than relying on assumed defaults.

Implementation references are the official Supabase [breaking-change changelog](https://supabase.com/changelog?tags=breaking-change), [Next.js SSR client guide](https://supabase.com/docs/guides/auth/server-side/nextjs), [Row-Level Security guide](https://supabase.com/docs/guides/database/postgres/row-level-security), and [Storage access-control guide](https://supabase.com/docs/guides/storage/security/access-control). These links guide future implementation and do not indicate that Supabase is currently installed or configured.

Every item in this section is a **planned target** until implemented and verified in the repository and relevant environment.

## 5. Project Goals

1. Persist 100% of production catalog, customer, order, payment, inventory, shipping, coupon, and administrative data in approved server-managed systems rather than source constants or browser storage.
2. Replace mock identity with Supabase Auth sessions that are validated on the server for every protected read and mutation.
3. Enforce customer ownership and administrator capabilities in both server code and database RLS policies, including denied cross-user tests.
4. Recalculate price, discounts, shipping, tax when applicable, inventory availability, and final totals on the server for every order attempt.
5. Provide complete persisted management workflows for products, categories, inventory, coupons, orders, payments, reviews, shipping, and required settings.
6. Support at least one verified electronic payment flow and persisted manual payment workflows without trusting client redirects or browser state.
7. Preserve Arabic RTL usability, responsive behavior, and the current visual identity unless a redesign is separately approved.
8. Make linting, strict typechecking, relevant tests, and a production build mandatory CI gates; production builds shall not ignore TypeScript errors.
9. Establish documented deployment, environment, migration, monitoring, backup, restore, and rollback procedures before production launch.

## 6. Stakeholders and User Types

| Stakeholder/User | Interest and responsibility | MVP status |
| --- | --- | --- |
| Guest visitor | Browse/search products, maintain a guest cart, and potentially check out | Included; guest checkout is an open decision |
| Customer | Authenticate, manage profile/addresses, purchase, view and track own orders, and submit eligible reviews | Included |
| Administrator | Full authorized administration and role assignment under controlled procedures | Included |
| Store manager | Operate settings and broad store workflows | Optional future specialization until approved |
| Catalog manager | Manage products, categories, images, and inventory | Optional future specialization |
| Order/fulfillment manager | Process orders, fulfillment, shipment, cancellation, and returns | Optional future specialization |
| Support user | Read permitted customer/order context and support requests | Optional future specialization |
| Finance/payment manager | Review manual payments, refunds, and reconciliation | Optional future specialization |
| Product owner/business owner | Approve scope, countries, pricing, policy, and acceptance | Required stakeholder; named owner is an open decision |
| Engineering/operations | Implement, verify, deploy, monitor, back up, and recover the system | Required stakeholder |

## 7. Roles and Permissions

The Core Commerce MVP requires only `customer` and `admin`. Additional operational roles are deferred until staffing and capability assignments are approved. Authorization shall distinguish role/capability checks from resource ownership: for example, a customer may read an order because `order.customer_id` matches the authenticated user, while an administrator may read it only when the centralized server capability map grants the required administrative capability.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-RBAC-001 | Must | The system shall support only `customer` and `admin` as mandatory Core Commerce MVP roles. | Registration always creates a customer; the browser cannot request or promote a privileged role. |
| FR-RBAC-002 | Must | Administrative authorization shall use a centralized, server-controlled capability map rather than scattered role-name checks. | Approved Core capabilities are selected from `products.read`, `products.create`, `products.update`, `products.archive`, `categories.manage`, `inventory.manage`, `coupons.manage`, `orders.read`, `orders.update_status`, `payments.review`, `customers.read`, `reviews.moderate`, `settings.manage`, and `reports.read`. `payments.refund` and `roles.manage` are deferred unless separately approved. |
| FR-RBAC-003 | Must | Every protected page, action, handler, query, and storage operation shall enforce both the required capability and applicable resource ownership on the server and in RLS/storage policies. | UI hiding is only presentation; direct unauthorized calls fail safely. Customer-owned records use explicit ownership columns such as `customer_id`; administrative access requires a server capability. |
| FR-RBAC-004 | Future | The authorization design may later compose approved capabilities into roles such as `owner`, `store_manager`, `catalog_manager`, `fulfillment_manager`, `support_agent`, and `finance_manager`. | Core MVP shall not require dynamic `roles`, `permissions`, or `user_roles` tables, a role editor, or schema designed around unapproved role assignments. |
| FR-RBAC-005 | Must | Administrator bootstrap and lifecycle operations shall follow an approved, auditable privileged process. | The policy identifies the first administrator, who may assign/remove administrators, prevents browser-side promotion and removal of the final administrator, records actor/time/reason, and provides no role-management UI until OD-024 is approved. |

The trusted role source shall be a server-controlled profile or equivalent protected record and shall never be user-editable auth metadata. If JWT application metadata is used, implementation shall account for claim freshness and validate the token for sensitive operations. RLS remains mandatory defense in depth and does not replace server authorization.

## 8. MVP Scope

The delivery scope is divided into two gates. Passing Core Commerce MVP authorizes a secure demonstration or controlled acceptance environment only; it does not authorize production use with real customers or money. Production Readiness is mandatory before launch, but its items do not block a demo unless they expose a security, data-integrity, or legal blocker.

### 8.1 Core Commerce MVP

- Supabase PostgreSQL with versioned migrations, constraints, required indexes, deterministic non-sensitive seed data, generated database types, and RLS.
- Supabase Auth email/password registration, verification, login, password reset, logout/session handling, Google OAuth with approved non-production callbacks, customer profiles, and the approved administrator bootstrap process.
- Protected customer and administration routes with centralized server capabilities, explicit resource ownership, and database/storage policies.
- Persisted categories, products, the approved product-versus-variant inventory model, product images, customer addresses, carts where approved, coupons, orders, order items, inventory movements, payment attempts, basic shipping configuration, and essential audit records.
- Authorized product/category create, read, update, and archive workflows, including prevention of deletion for referenced categories.
- Guest and/or authenticated carts as decided in OD-006, with server-side checkout revalidation.
- Server-created orders with immutable line snapshots, separated order/payment/fulfillment/shipping states, basic status history, transaction-safe inventory checks, and oversell prevention.
- One approved electronic payment provider and one approved manual payment method, with secure server initiation, verified/idempotent provider events, and permissioned manual review.
- Legal and policy pages required for the demonstrated behavior, clearly marked or withheld where jurisdictional approval remains pending.
- Essential unit, integration, database/RLS, authentication, authorization, payment, and end-to-end tests with basic CI typecheck, lint, test, and build gates.

### 8.2 Production Readiness Gate

- Advanced audit-log coverage, payment reconciliation tooling, multiple manual payment methods, proof-of-payment upload, refunds, and any additional electronic gateways.
- Fine-grained operational roles, dynamic role management, advanced notifications, and review moderation where these are not essential to the approved launch scope.
- Production monitoring dashboards, error tracking, health checks, observability, alerting, incident runbooks, rollback/recovery procedures, and a verified backup restore exercise.
- Approved legal, privacy, tax, payment, shipping, return, cookie, retention, and customer-support policies for the actual merchant jurisdiction and implemented behavior.
- Production OAuth, payment webhook, email, domain, redirect, secret, and provider configurations.
- Advanced security and accessibility validation, load/performance testing, operational reconciliation, and release evidence required by Gate C.

## 9. Out-of-Scope Items

Unless later approved through a requirements change, the initial MVP excludes:

- Native iOS or Android applications.
- Multi-vendor marketplace behavior or vendor payouts.
- Multiple warehouses and advanced warehouse management.
- ERP integration, advanced accounting, or a general ledger.
- Automated tax engines; tax behavior itself remains an open MVP decision.
- Subscription commerce and recurring product billing.
- A complex loyalty engine or transferable loyalty ledger.
- AI recommendations or generative shopping assistance.
- A complete multilingual/LTR interface.
- International carrier API integrations or automatic label purchasing.
- An analytics warehouse, predictive analytics, or enterprise BI platform.
- Multi-tenant storefront architecture.
- Marketing automation, customer-support platform integrations, and advanced CRM.

These items may be reconsidered under section 37 after the MVP is secure and operational.

## 10. Functional Requirements

Requirement IDs are stable references. Priorities are **Must**, **Should**, **Could**, and **Future**. “Shall” is mandatory, “should” is recommended, and “may” is optional. Acceptance notes are minimum verification evidence, not exhaustive test cases.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-CORE-001 | Must | The system shall distinguish published customer-facing data from drafts, archived records, and administrative-only data. | Public queries return only eligible records; admin queries return records allowed by capability. |
| FR-CORE-002 | Must | Every persisted mutation shall return a typed success or safe error result based on the committed outcome. | The UI never reports success after an uncommitted/failed action and does not expose raw database/provider errors. |
| FR-CORE-003 | Must | Data-heavy views shall provide loading, empty, error, pagination, filtering, and sorting states appropriate to their use. | States are exercised in component/integration tests; controls preserve accessible labels and RTL layout. |
| FR-CORE-004 | Must | Current static/mock/browser-only behavior shall remain labeled as prototype behavior until its target replacement passes acceptance. | Documentation and UI do not imply that an unimplemented backend or payment method is operational. |

Detailed functional requirements follow in sections 11 through 26.

## 11. Authentication Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-AUTH-001 | Must | The system shall register customers with email and password through Supabase Auth. | Required fields are runtime-validated; duplicate email is handled safely; no privileged role can be supplied by the client. |
| FR-AUTH-002 | Must | The system shall allow verified customers to sign in with valid email/password credentials. | Invalid credentials create no session; protected routes remain denied; errors do not reveal whether an account exists beyond approved provider behavior. |
| FR-AUTH-003 | Must | The system shall support Google OAuth through Supabase Auth. | Approved redirect URLs exist per environment; callback exchanges the code safely; OAuth secrets remain server-side; a profile is provisioned exactly once. |
| FR-AUTH-004 | Must | The system shall support email verification and prevent unverified access where the approved policy requires verification. | Verification links use approved origins; expired/invalid links show a recoverable error; policy is tested. |
| FR-AUTH-005 | Must | The system shall support password-reset request and completion flows. | Requests use safe messages, reset links expire, new credentials invalidate or handle sessions per approved session policy, and no placeholder `#` link remains. |
| FR-AUTH-006 | Must | The system shall support logout and session refresh using current Supabase SSR cookie guidance. | Logout removes the usable application session; refreshed cookies reach server and browser; protected server code validates claims/fresh identity and never authorizes from a client-stored user object. |
| FR-AUTH-007 | Must | The system shall implement a secure auth callback and validated post-auth redirect behavior. | Only approved internal destinations are accepted; open redirects are rejected; success/failure paths are tested. |
| FR-AUTH-008 | Must | The system shall create or reconcile one application profile per authenticated identity. | Profile ownership matches the auth user ID; retries are idempotent; default role assignment is server-controlled. |
| FR-AUTH-009 | Must | Auth forms shall provide safe, localized, accessible errors and deterministic redirect behavior. | Errors are announced to assistive technology; successful login returns to an approved intended page or profile; authenticated users are handled consistently on login/signup pages. |
| FR-AUTH-010 | Future | The system may support disabled/suspended accounts after policy approval. | A future status model defines who suspends, active-session behavior, appeal/support flow, and audit requirements before implementation. |

## 12. Customer Account Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-ACCT-001 | Must | A customer shall view and update their own name and approved contact fields. | Server validation and RLS enforce ownership; email changes follow Supabase's verified-email flow rather than direct profile edits. |
| FR-ACCT-002 | Must | A customer shall create, read, update, delete/archive, and select a default shipping address. | Address ownership is enforced; only one default exists per customer; deletion rules preserve order snapshots. |
| FR-ACCT-003 | Must | A customer shall view a paginated list of their own orders and order details. | Cross-user IDs/tokens return denial or not-found without leakage; totals and statuses match persisted records. |
| FR-ACCT-004 | Must | A customer shall track eligible orders from persisted status history. | Tracking shows customer-visible events only; authenticated ownership is verified. Guest tracking depends on OD-006. |
| FR-ACCT-005 | Must | The account experience shall expose logout and password-reset entry points. | Flows reuse FR-AUTH-005 and FR-AUTH-006 and contain no placeholder controls. |
| FR-ACCT-006 | Must | The system shall provide a documented account deletion and personal-data request process. | The UI or support path is real; legal retention prevents deletion of required financial/order records while de-identification/export follows approved policy. |

## 13. Catalog Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-CAT-001 | Must | Public catalog pages shall list active, published products and active categories from the database. | Draft/archived records are excluded; unavailable data shows safe loading/error/empty states. |
| FR-CAT-002 | Must | Catalog responses shall include product availability, primary image, applicable price, category, variants, and customer-visible badges from persisted data. | Values do not come from `lib/data.ts` in production; price/availability are revalidated during checkout. |
| FR-CAT-003 | Must | Products and categories shall have unique SEO-friendly slugs and canonical detail routes. | Invalid or inactive slugs return an intentional not-found/unavailable state; metadata uses persisted content. |
| FR-CAT-004 | Must | Catalog lists shall support database-backed pagination and stable sorting. | Page boundaries do not duplicate/omit records under the chosen ordering; result counts are accurate. |
| FR-CAT-005 | Should | Public catalog pages should provide indexable metadata, canonical URLs, sitemap entries, and appropriate structured data. | Validation confirms metadata for home, category, and product routes and excludes non-public records. |

## 14. Category Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-CATEGORY-001 | Must | Authorized users shall create, read, update, activate/deactivate, order, and archive categories. | Every mutation persists, validates permissions, and produces an audit record; public results reflect active state. |
| FR-CATEGORY-002 | Must | Each category shall have a unique slug, Arabic name/description, optional approved English name, image, display order, active state, and timestamps. | Database constraints enforce uniqueness/required values; image policy and fallback are tested. |
| FR-CATEGORY-003 | Must | The system shall derive or query an accurate product count rather than trust a manually editable count. | Count behavior for draft/archived products is documented and tested. |
| FR-CATEGORY-004 | Must | The system shall not delete a category while one or more products reference it. | The product foreign key uses `ON DELETE RESTRICT`; direct database and admin deletion tests fail safely while references exist. |
| FR-CATEGORY-005 | Must | When a referenced category is no longer sold, authorized users shall reassign its products or archive the category. | The UI explains the restriction and offers an approved reassignment/archive workflow; historical order lines remain unchanged. |

## 15. Product Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-PROD-001 | Must | A product shall store an Arabic name and description, optional English name, unique slug, SKU, base price, currency, category, active/published state, featured/new/bestseller flags, and created/updated timestamps. | Required fields and non-negative monetary values are database-constrained and runtime-validated. |
| FR-PROD-002 | Must | A product may store discount price, ingredients, benefits, usage instructions, weight/size, and other approved customer-visible attributes. | Discount rules prevent invalid ranges; optional content renders safely when absent. |
| FR-PROD-003 | Must | Authorized users shall create, read, update, publish/unpublish, and archive products. | Mutations persist, require capabilities, and are audited; normal admin flow does not hard-delete products referenced by commercial records. |
| FR-PROD-004 | Must | Products shall support zero or more persisted variants with unique SKU, price override where approved, stock quantity, active state, and display order. | Cart/order line identifies the chosen variant; inactive/out-of-stock variants cannot be purchased. |
| FR-PROD-005 | Must | Products shall support multiple ordered images with one primary image stored in Supabase Storage where appropriate. | Uploads are validated; public product media and private files use separate access policies; replacement/deletion avoids orphaned objects. |
| FR-PROD-006 | Should | Product archive behavior should preserve order/review references and remove the product from new public purchases. | Historical order snapshots remain readable; archived product URLs follow an approved unavailable/redirect policy. |

## 16. Search and Filtering Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-SEARCH-001 | Must | Customers shall search published products by approved Arabic text fields and optional English name. | Search is case/normalization-aware as applicable; inactive products are excluded; representative Arabic queries are tested. |
| FR-SEARCH-002 | Must | Customers shall filter by category, availability, and sale status. | Filters compose correctly and result count reflects the filtered query. |
| FR-SEARCH-003 | Must | Customers shall sort by price ascending/descending, newest, popularity/bestseller where defined, and relevance for text search. | Every sort has a deterministic tie-breaker; undefined popularity is not fabricated. |
| FR-SEARCH-004 | Must | Search/filter/sort/page state shall use URL parameters where practical. | Refresh/share/back-forward navigation reproduces the view; invalid parameters fall back safely. |
| FR-SEARCH-005 | Must | Search shall use database-backed pagination and accessible loading, result-count, empty, and error states. | Large result sets are not fully loaded into the browser; automated tests cover empty and later pages. |

## 17. Cart Requirements

The MVP shall support a guest cart and an authenticated cart. Guest cart data may remain local and non-sensitive; authenticated cart persistence/synchronization shall be implemented if approved during architecture. In all cases, browser values are proposals, not checkout authority.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-CART-001 | Must | A visitor shall add a product/variant, remove an item, change quantity, and clear the cart. | Duplicate product/variant behavior is defined; quantities are positive integers; accessible feedback is provided. |
| FR-CART-002 | Must | The guest cart shall survive refresh without storing PII, roles, trusted prices, or payment state. | Storage schema is versioned; corrupted/stale entries fail safely; only identifiers/quantity and non-authoritative display data are retained. |
| FR-CART-003 | Should | On login, the system should merge or select between guest and authenticated carts using a documented deterministic rule. | No line is silently duplicated/lost; conflicts and unavailable items are shown; behavior is tested. |
| FR-CART-004 | Must | Cart display shall show current known item price, selected variant, quantity, subtotal, availability warnings, and empty state. | Display values are clearly recalculated during checkout; unavailable items cannot proceed unchanged. |
| FR-CART-005 | Must | Before order creation, the server shall reload product, variant, price, discount, and inventory data and reject or explain changes. | Tampered/stale browser price and stock values never determine the committed order. |
| FR-CART-006 | Should | Coupon entry may appear in cart, but final validity and discount shall be determined by FR-COUPON-005 during checkout. | Cart preview is labeled non-final; removing/changing items triggers recalculation. |

## 18. Checkout Requirements

Whether unauthenticated guests may complete checkout is open decision OD-006. The checkout design shall support the approved decision without weakening ownership or order access.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-CHECK-001 | Must | Checkout shall collect validated contact information, shipping address, approved billing-address choice, shipping method, payment method, and optional customer-visible notes. | Required fields and country/address formats follow approved market decisions; PII is transmitted only over HTTPS. |
| FR-CHECK-002 | Must | Checkout shall validate cart eligibility, coupon, shipping, currency, tax decision, and inventory on the server. | The authoritative server response returns line/totals changes for confirmation or rejects the order safely. |
| FR-CHECK-003 | Must | Checkout shall calculate subtotal, discounts, shipping, tax where applicable, fees, and total on the server using decimal-safe monetary handling. | Client-supplied totals are ignored; stored total components sum exactly; rounding rules are documented. |
| FR-CHECK-004 | Must | Checkout shall require explicit agreement to current terms, privacy, returns/refund, shipping, and payment policies as applicable. | Links resolve to approved pages; agreement version/time is recorded when legally required; prechecked consent is not used. |
| FR-CHECK-005 | Must | Checkout shall create an order and order items atomically and initiate the selected payment workflow only from the committed server state. | Failure cannot leave unexplained partial commercial records; retries use idempotency. |
| FR-CHECK-006 | Must | Checkout shall prevent accidental duplicate submissions. | Repeated clicks, network retries, and replayed idempotency keys produce at most one intended order/payment attempt. |
| FR-CHECK-007 | Must | Checkout shall provide durable success, pending/requires-action, cancellation, and failure pages. | Refreshing or revisiting a URL reads authorized server state; a client redirect alone never marks payment as paid. |

## 19. Order Requirements

Recommended state groups are listed below and remain subject to architecture approval before migration design:

- **Order:** `draft`, `pending`, `confirmed`, `cancelled`, `completed`.
- **Payment:** `pending`, `requires_action`, `paid`, `failed`, `cancelled`, `partially_refunded`, `refunded`.
- **Fulfillment:** `unfulfilled`, `processing`, `fulfilled`, `returned`.
- **Shipping:** `not_required`, `pending`, `shipped`, `delivered`, `failed`, `returned`.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-ORDER-001 | Must | Each order shall have an internal immutable ID and a unique, non-guessable or rate-limit-safe public identifier. | Database uniqueness is enforced; IDs are server-generated; lookup cannot enumerate orders. |
| FR-ORDER-002 | Must | An authenticated order shall belong to its customer; guest order access, if approved, shall use a revocable/expiring secure token or equivalent control. | Ownership/token is checked on every read; cross-user and token-guessing tests fail. |
| FR-ORDER-003 | Must | Order items shall store immutable snapshots of product/variant IDs, SKU, Arabic name, quantity, unit amount, line discount, tax where applicable, currency, and line total. | Later catalog edits do not alter historical orders; snapshot sums match order totals. |
| FR-ORDER-004 | Must | Orders shall store contact, shipping/billing snapshots, subtotal, discount, shipping, tax/fees where applicable, total, currency, payment method, notes, and created/updated timestamps. | Required fields and monetary invariants are constrained and tested. |
| FR-ORDER-005 | Must | Order, payment, fulfillment, and shipping states shall be separate, validated state machines with timestamped history. | Invalid transitions are rejected; actor/source is recorded; customer and admin views show permitted events. |
| FR-ORDER-006 | Must | Authorized administrators shall process approved status changes, tracking number/carrier, cancellation, and customer/admin notes. | Each privileged mutation requires permission and an audit record; customer-visible notes are separated from internal notes. |
| FR-ORDER-007 | Must | Cancellation, return, and refund references shall preserve financial and inventory history. | Completed commercial records are not hard-deleted; approved transitions trigger inventory/payment actions idempotently. |

## 20. Inventory Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-INV-001 | Must | Inventory shall be tracked per product or per variant according to the product's configuration. | One authoritative stock location is selected for each sellable item; quantities cannot be negative without an approved backorder policy. |
| FR-INV-002 | Must | The system shall expose in-stock/out-of-stock state and an administratively configurable low-stock threshold. | Public availability and admin alerts derive from persisted quantity/reservation state. |
| FR-INV-003 | Must | Checkout/order creation shall validate inventory and prevent overselling under concurrent requests. | Transactional concurrency tests show two buyers cannot both consume the same last unit. |
| FR-INV-004 | Must | Every inventory change shall create an immutable movement with quantity delta, reason, related order where applicable, actor/source, and timestamp. | Current quantity can be reconciled to movements; privileged adjustments are audited. |
| FR-INV-005 | Must | Cancellation, failed order finalization, and approved returns shall release or restock inventory according to documented rules. | Repeated events are idempotent; damaged/non-restockable returns are distinguishable. |
| FR-INV-006 | Must | The reservation timing and expiry strategy shall be approved before inventory implementation. | OD-010 resolves reserve-at-order versus reserve-at-payment, timeout, release, and backorder behavior. |

## 21. Coupon and Discount Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-COUPON-001 | Must | Authorized users shall create, read, update, activate/deactivate, and archive coupons. | Codes are normalized and unique; mutations persist, require permission, and are audited. |
| FR-COUPON-002 | Must | Coupons shall support percentage and fixed discounts, start/end dates, minimum order, optional maximum discount, total usage limit, per-user limit, and active state. | Constraints reject invalid ranges/dates/limits; expiry uses an approved timezone. |
| FR-COUPON-003 | Should | Coupons should support product/category scope and approved customer eligibility. | Scope uses persisted relations and cannot apply to excluded lines. |
| FR-COUPON-004 | Must | Coupon stacking shall follow the approved policy in OD-013. | The server rejects disallowed combinations and calculates allowed combinations deterministically. |
| FR-COUPON-005 | Must | Coupon validity and discount shall be recalculated on the server against the authoritative cart immediately before order creation. | Client-provided code/percent/amount is not trusted; changed eligibility produces a safe response. |
| FR-COUPON-006 | Must | Successful redemption shall create a usage record linked to coupon, customer/guest identity as allowed, and order. | Concurrent requests cannot exceed limits; cancelled/refunded treatment is documented; abuse attempts can be investigated. |

## 22. Payment Requirements

Core Commerce MVP requires one approved electronic provider and one approved manual method. Stripe is the preferred electronic candidate only if the merchant country, supported currencies, settlement, legal terms, and business-account availability are confirmed; it is not operational merely because the code or requirements mention it. OD-021 shall choose Stripe Checkout, Stripe Payment Element/Payment Intents, or another approved provider. Hosted Checkout is generally the simpler Core MVP option, but no integration mode is final while that decision is open.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-PAY-001 | Must | Core MVP shall expose only one approved electronic provider and one approved manual method, each enabled through server-controlled configuration. | Provider secrets are not editable settings. Multiple gateways/manual methods, complex regional fees, and complex currency eligibility rules are Production Readiness or later scope. |
| FR-PAY-002 | Must | The selected provider flow shall be created server-side from an authoritative persisted order and payment attempt. | Amount and currency come from server records; secret keys never reach client bundles; provider IDs are persisted; test mode is used until launch approval. |
| FR-PAY-003 | Must | Provider webhook requests shall be signature-verified and processed idempotently. | Invalid signatures fail; duplicate/out-of-order events do not duplicate transitions; event IDs, results, and safe failure categories are recorded. |
| FR-PAY-004 | Must | Browser return/success pages shall not determine paid status. | Paid state results only from a verified provider event or authorized manual approval. |
| FR-PAY-005 | Must | The approved manual method shall use explicit persisted pending, review, approved, rejected, expired, and cancelled transitions as applicable. | Authorized review requires `payments.review` and records actor/time/reason. OD-026 defines the payment deadline, expiry/cancellation action, inventory release, reviewer roles, notifications, and required evidence before implementation. |
| FR-PAY-006 | Future | Proof-of-payment upload may be added after its evidence, retention, and access policy is approved. | Any future upload uses private storage with server validation, ownership controls, and audited authorized access. |
| FR-PAY-007 | Must | The system shall persist each payment attempt with amount, currency, method, status, provider/manual reference, safe failure category, and timestamps. | Sensitive card data is never stored; support can trace an order to its attempts and external references. |
| FR-PAY-008 | Should | Production Readiness shall add approved full/partial refund workflows and advanced reconciliation tooling where supported. | Refunds require idempotency, exact amount/status persistence, provider references, authorization, and audit records; Core MVP does not claim refund support. |
| FR-PAY-009 | Must | Core payment tests shall cover success, failure, cancellation/timeout, duplicate and out-of-order provider events, redirect-without-payment, and manual approval/rejection/expiry. | CI uses provider test mode or fixtures and contains no production secrets; refund and multi-gateway cases become mandatory when those features enter scope. |
| FR-PAY-010 | Must | All monetary values shall use integer smallest currency units; floating-point arithmetic is prohibited for persisted or calculated money. | Approved currency precision and rounding rules are applied consistently, and order, attempt, provider, webhook, and refund amounts reconcile exactly. |
| FR-PAY-011 | Must | Every payment lifecycle shall be reconcilable across the order, payment attempt, provider/manual reference, webhook event, refund where present, and audit event. | Correlation identifiers are unique or appropriately constrained; retries never create duplicate financial effects. |
| FR-PAY-012 | Future | Multiple manual methods, complex regional fees/currency rules, additional gateways, and advanced reconciliation dashboards may be added after Core MVP. | Each addition requires approved eligibility, settlement, accounting, failure, support, security, and test behavior. |

## 23. Shipping Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-SHIP-001 | Must | Authorized users shall manage active shipping zones and methods with supported country/city rules, cost, free-shipping threshold, estimated delivery range, and display order. | Checkout shows only eligible methods and calculates cost server-side. |
| FR-SHIP-002 | Must | Shipping cost and free-shipping eligibility shall be calculated from authoritative order destination, eligible subtotal, currency, and approved rules. | Browser values and the current static threshold are not trusted; boundary cases are tested. |
| FR-SHIP-003 | Must | Fulfillment users shall record carrier name, tracking number, shipment status, and customer-visible shipment events. | Permission/audit checks apply; tracking data appears only to authorized customer/guest access. |
| FR-SHIP-004 | Must | Shipping methods/zones shall support active/inactive state without changing historical order snapshots. | Disabling a method prevents new selection but preserves prior order details. |
| FR-SHIP-005 | Future | Direct carrier rating, label, pickup, and tracking API integrations may be added after provider approval. | MVP supports manual carrier/tracking entry; no carrier integration is implied. |

## 24. Review Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-REV-001 | Must | A review shall belong to a product and customer and include rating, written comment, moderation status, verified-purchase status, and timestamps. | Rating range is constrained; review is product-scoped rather than globally reused. |
| FR-REV-002 | Must | Customers shall create reviews only under the approved eligibility policy. | Ownership and purchase eligibility are checked server-side; one-review-per-order-item remains OD-015. |
| FR-REV-003 | Must | Authorized moderators shall approve, reject/hide, and record a moderation reason. | Public pages show only approved reviews; every moderation action is audited. |
| FR-REV-004 | Must | Customer edit/delete windows and admin removal policy shall be approved before implementation. | Policy addresses published edits, deleted accounts, abusive content, and retained audit evidence. |
| FR-REV-005 | Should | Product rating aggregates should derive from eligible persisted reviews. | Aggregates update consistently and exclude rejected/hidden reviews. |

## 25. Admin Dashboard Requirements

The administration layout is a navigation shell, not an authorization boundary. Every page, query, mutation, storage action, and payment operation shall enforce server-side capability checks and applicable RLS/storage policies.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-ADMIN-001 | Must | The dashboard shall show persisted, permission-filtered metrics for orders, revenue, products, inventory alerts, payments, and operational work queues. | Metrics define date/timezone/status inclusion and reconcile to source records; current browser-local metrics are replaced. |
| FR-ADMIN-002 | Must | Products, categories, inventory, coupons, orders, customers, payments, reviews, shipping, and store settings shall have persisted management workflows matching sections 14-24. | Placeholder controls are removed/disabled until functional; success is shown only after persistence. |
| FR-ADMIN-003 | Must | Every data-heavy admin list shall provide server-backed search, filters, deterministic sorting, pagination, loading, empty, and error states. | URL/state behavior is documented; large datasets are not loaded entirely into the browser. |
| FR-ADMIN-004 | Must | Each admin action shall declare and enforce a named capability. | Direct action/handler calls without capability return safe `403`; capability tests cover every area. |
| FR-ADMIN-005 | Must | Destructive or financially sensitive actions shall require clear confirmation and, where approved, reason entry. | Category restriction, archive/delete, cancellation, status, manual payment, and refund paths are tested. |
| FR-ADMIN-006 | Must | Privileged create/update/archive/delete/status/refund/configuration/role actions shall create immutable audit records. | Record includes actor, action, entity, entity ID, safe before/after or changed fields, timestamp, and correlation ID; secrets/PII are minimized. |
| FR-ADMIN-007 | Must | Customer views shall expose only information required for the administrator's capability and task. | Support/catalog/finance specialization can be introduced without granting unnecessary fields; access is auditable. |
| FR-ADMIN-008 | Should | Users and roles should have a controlled admin interface if multiple roles are approved. | Only `roles.manage` can assign privileged roles; self-escalation and last-owner lockout are prevented according to policy. |

## 26. Notification Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-NOTIFY-001 | Must | The system shall send transactional email for registration/email verification and password reset. | Templates use approved Arabic content, correct environment URLs, expiry guidance, and no sensitive data. |
| FR-NOTIFY-002 | Must | The system shall send order confirmation and applicable payment success, failure/requires-action, and manual-payment updates. | Notifications are triggered from persisted server/provider state, deduplicated, and recorded. |
| FR-NOTIFY-003 | Must | The system shall send customer-visible order processing, shipment, delivery, cancellation, and refund notifications when those transitions occur. | Only valid transitions trigger messages; failures are retried/observable without duplicating business actions. |
| FR-NOTIFY-004 | Should | Customers should be able to view a safe notification delivery status or support can inspect it. | Logs avoid sensitive content and expose delivery metadata only to authorized users. |
| FR-NOTIFY-005 | Future | SMS and WhatsApp notifications may be integrated after provider, country, consent, template, and cost approval. | Existing WhatsApp links are not treated as an automated notification system. |

## 27. Legal and Privacy Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-LEGAL-001 | Must | The production site shall provide approved privacy, terms of use, return/refund, shipping, and payment policies, plus a cookie policy where applicable. | Pages are reachable from relevant flows and match actual business behavior; current placeholder/generic wording is legally reviewed. |
| FR-LEGAL-002 | Must | Checkout shall display and record required policy agreements according to the approved jurisdiction. | No legal jurisdiction, right, tax rule, or compliance claim is invented by engineering. |
| FR-LEGAL-003 | Must | Personal-data collection, purpose, retention, access, correction, deletion/export, processors, and contact process shall be documented and implemented. | Data inventory and retention schedule align with OD-016; requests preserve legally required commercial records. |
| FR-LEGAL-004 | Must | Analytics, marketing, and non-essential cookies/storage shall follow the approved consent policy. | Consent is captured before non-essential processing where required; withdrawal is supported; Vercel Analytics treatment is documented. |
| FR-LEGAL-005 | Must | Product, health/beauty, shipping, pricing, statistics, and brand claims shall be business-approved and supportable. | Unverified prototype claims are removed or approved before production. |

## 28. Data and Persistence Requirements

Supabase PostgreSQL is the proposed MVP system of record and Supabase Storage is the proposed file store. This architecture is planned, not currently configured.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| DATA-001 | Must | Production entities shall be persisted in PostgreSQL through versioned schema migrations. | No production catalog/order/payment truth remains in source arrays or localStorage; migration history is reproducible. |
| DATA-002 | Must | Tables shall use suitable primary keys, foreign keys, unique/check/not-null constraints, indexes, and timezone-aware created/updated timestamps. | Integrity rules are tested at database level; indexes support measured access paths. |
| DATA-003 | Must | Customer- and admin-sensitive tables in exposed schemas shall have RLS enabled with explicit least-privilege policies and intentional Data API grants. | Anon/authenticated/service access is reviewed separately from RLS; allowed and denied policy tests pass. |
| DATA-004 | Must | Generated Supabase database types shall be produced by a documented command and committed after schema changes. | CI detects stale generated types or the workflow verifies them deterministically. |
| DATA-005 | Must | Seed data shall be deterministic, environment-appropriate, and contain no real credentials, secrets, customer PII, or production payment data. | Local/test setup is reproducible; production seeding is separately controlled. |
| DATA-006 | Must | Archivable business entities shall use active/archive or soft-deletion semantics where history/reference integrity requires it. | Products, categories, coupons, users, and payment methods preserve referenced history; orders/payments/refunds/audit records are not normally hard-deleted. |
| DATA-007 | Must | Public catalog files and private customer/payment files shall use separate storage access models. | Storage policies enforce ownership/capability; private objects require authorized access or short-lived signed delivery; upload/replacement paths are tested. |
| DATA-008 | Must | Retention, backup, restore, and deletion/anonymization rules shall be approved per data class. | OD-016 is resolved before production; restore tests demonstrate usable data and documented RPO/RTO once approved. |

## 29. API and Server-Side Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| API-001 | Must | Internal application mutations shall use Server Actions where appropriate; external APIs, webhooks, OAuth/payment callbacks, and health checks shall use Route Handlers. | A public REST endpoint is not created for every internal action; boundary choice is documented. |
| API-002 | Must | Server Actions and Route Handlers shall orchestrate shared validators, permission helpers, services, and repositories instead of duplicating business logic. | Pricing/order/payment logic has one authoritative service path used by all entry points. |
| API-003 | Must | Every untrusted request shall be runtime-validated and return a typed, user-safe result. | Invalid inputs produce stable error codes/messages; raw database/provider errors and stack traces are not returned. |
| API-004 | Must | Every protected request shall authenticate and authorize before accessing or mutating protected data. | Safe `401`/`403` behavior and cross-user denial are tested; client redirects do not count as enforcement. |
| API-005 | Must | Sensitive public endpoints shall have rate limits and retryable commercial/financial mutations shall use idempotency. | Limits are defined per endpoint; duplicate requests/events have deterministic outcomes. |
| API-006 | Must | Public endpoints and webhooks shall be documented with method, path, auth, input/output, errors, rate limit, idempotency, and examples. | `docs/api.md` is current before release; internal implementation details/secrets are excluded. |
| API-007 | Must | Unexpected server errors shall be logged with correlation context while minimizing PII and secrets. | Client receives a safe reference/code; logs support investigation and retention policy. |

## 30. Security Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| FR-SEC-001 | Must | The production system shall contain no hard-coded admin password or browser-stored authorization truth. | Repository secret scan and direct-bypass tests pass; the current admin credential/sessionStorage gate is removed when real auth launches. |
| FR-SEC-002 | Must | Protected pages, actions, handlers, and data access shall verify the server-compatible Supabase session using current supported validation guidance. | Authorization does not rely on localStorage, a client user object, hidden controls, or unvalidated `getSession()` user data. |
| FR-SEC-003 | Must | RLS and server permission checks shall enforce ownership and capabilities, not merely `authenticated` role membership. | Cross-user select/insert/update/delete and role-escalation tests fail; update policies constrain both existing and resulting ownership. |
| FR-SEC-004 | Must | Supabase service-role/secret keys, Stripe secret/webhook keys, OAuth secrets, SMTP credentials, and other secrets shall remain server-only and outside Git. | Only approved publishable keys may reach browser code; environment/secret scans and build inspection pass. |
| FR-SEC-005 | Must | Server boundaries shall validate all input, including IDs, money, quantities, status transitions, upload metadata, and redirect destinations. | Invalid/tampered values are rejected before business operations; compile-time types alone are not accepted as validation. |
| FR-SEC-006 | Must | The browser shall never be authoritative for role, price, discount, stock, tax, shipping, order status, payment status, or refund state. | Tampering tests demonstrate server recalculation/rejection and unchanged persisted truth. |
| FR-SEC-007 | Must | Uploads shall validate authenticated ownership/capability, MIME signature/type, extension, size, and approved content constraints. | Executable/polyglot/oversize/unauthorized cases fail; private evidence is not public. |
| FR-SEC-008 | Must | Authentication, tracking, checkout, payment, webhook, contact, and other abuse-sensitive endpoints shall have appropriate rate limiting and bot/abuse controls. | Limits and safe failure behavior are tested without leaking account/order existence. |
| FR-SEC-009 | Must | Production responses shall use an approved CSP and security headers, and cookie-based mutations shall address CSRF according to the chosen request pattern. | Header tests pass; allowed third parties are documented; unsafe cross-origin mutation is rejected. |
| FR-SEC-010 | Must | Session cookies shall use HTTPS and provider-compatible secure attributes and lifecycle controls. | Development exceptions are isolated; production redirect/cookie behavior is verified across supported browsers. |
| FR-SEC-011 | Must | Payment webhooks shall verify signatures and financial/order mutations shall be idempotent. | Invalid/replayed/duplicate/out-of-order events cannot create duplicate financial effects. |
| FR-SEC-012 | Must | Privileged and financial actions shall create immutable audit records and operational logs shall be PII-safe. | Logs exclude credentials/tokens/full payment data; audit access is capability-controlled and retention-approved. |
| FR-SEC-013 | Must | Security tests shall include cross-user object access, privilege escalation, direct admin route/action calls, localStorage tampering, upload abuse, and payment replay. | CI fails on any denied-case regression. |

## 31. Non-Functional Requirements

Numeric traffic, availability, recovery, and browser-support targets require business/operations input and shall not be invented. They are captured as open decisions where needed.

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| NFR-PERF-001 | Must | Public pages shall use optimized responsive images, paginated database queries, bounded payloads, and avoid loading entire catalogs/admin datasets in the browser. | `images.unoptimized` is absent in production; representative page/flow performance is measured before launch. |
| NFR-PERF-002 | Should | A performance budget and Core Web Vitals targets should be approved before production. | Targets, test devices/networks, and regression thresholds are recorded in deployment/testing docs. |
| NFR-AVAIL-001 | Must | The application shall fail safely when Supabase, Stripe, email, or storage is unavailable. | Users see recoverable states; no false success/paid/order confirmation is shown; retries do not duplicate effects. |
| NFR-RELIAB-001 | Must | Order, inventory, payment, refund, and webhook workflows shall be transactional or compensating and idempotent. | Fault/concurrency tests preserve invariants and provide observable recovery. |
| NFR-SCALE-001 | Should | Database access should use indexed, paginated, bounded queries and connection patterns appropriate to the selected Supabase deployment. | Query plans/advisors are reviewed for critical paths; no unsupported traffic claim is made. |
| NFR-MAINT-001 | Must | The codebase shall preserve strict TypeScript and separate UI, validators, repositories, services, permissions, and server entry points. | No new `any`/suppression hides errors; business rules are testable outside React components. |
| NFR-A11Y-001 | Must | MVP customer and admin critical flows shall target WCAG 2.2 AA, including keyboard use, labels, focus, alt text, contrast, and announced errors/status. | Automated checks show no critical violations on named flows and manual keyboard/screen-reader checks are recorded. |
| NFR-RTL-001 | Must | Arabic and RTL shall remain the primary interface with responsive mobile/tablet/desktop behavior. | Root retains `lang="ar"`/`dir="rtl"`; LTR values are isolated; critical layouts are visually tested at approved breakpoints. |
| NFR-SEO-001 | Must | Public pages shall provide accurate metadata, canonical URLs, sitemap/robots behavior, and product/category structured data where applicable. | Draft/private/admin pages are not indexed; metadata reflects persisted records. |
| NFR-COMP-001 | Must | The supported browser/device matrix shall be approved before release. | Until resolved, QA records current Chrome, Edge, Firefox, Safari, mobile Safari, and mobile Chrome results without claiming a formal support window. |
| NFR-OBS-001 | Must | Production shall provide error tracking, structured logs, correlation IDs, health monitoring, and alerts for critical auth/order/payment failures. | Test incidents reach the approved channel; logs are PII-safe and actionable. |
| NFR-PRIV-001 | Must | The system shall minimize browser/server data collection and enforce approved retention and access controls. | No PII-rich orders, roles, or payment state remain in production localStorage; data inventory is documented. |
| NFR-REC-001 | Must | Database/storage backups and restore procedures shall be configured and tested. | Approved recovery objectives are documented after OD-017; a restore exercise is recorded before production. |
| NFR-DEPLOY-001 | Must | Releases shall be repeatable, gated, observable, and rollback-capable. | CI and environment checks pass before promotion; migration/rollback steps are documented and exercised in staging. |

## 32. Testing Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| TEST-001 | Must | Unit tests shall cover monetary calculations, coupons, shipping, inventory rules, state transitions, validators, and permission mapping. | Boundary/rounding/invalid cases are included and run in CI. |
| TEST-002 | Must | Component tests shall cover forms, loading/empty/error/success states, RTL interactions, accessible errors, cart controls, and admin confirmations. | Tests assert behavior and accessibility rather than snapshots alone. |
| TEST-003 | Must | Integration tests shall cover repositories/services, atomic order creation, inventory concurrency, idempotency, and rollback behavior. | Tests run against an isolated disposable environment and leave no shared data. |
| TEST-004 | Must | Database tests shall cover constraints, foreign keys including category `ON DELETE RESTRICT`, functions/triggers if any, and migrations. | Fresh migration and upgrade paths pass; invalid data is rejected. |
| TEST-005 | Must | RLS tests shall prove allowed owner/admin access and denied anonymous, cross-user, and insufficient-capability access for every sensitive table/storage path. | Both positive and negative CRUD cases run in CI or a documented secure pipeline. |
| TEST-006 | Must | Authentication tests shall cover registration, verification, login, Google callback, refresh, logout, reset, duplicate email, invalid/expired links, and redirect safety. | No mock authentication path remains in production behavior. |
| TEST-007 | Must | API/Server Action tests shall cover runtime validation, `401`/`403`, rate limits, typed safe errors, and idempotency. | Direct calls bypassing UI still enforce controls. |
| TEST-008 | Must | E2E tests shall cover product discovery, guest/auth cart, approved checkout mode, order creation/access/tracking, and administrator protection. | Tests verify persisted server state and cross-user denial, not only visible UI. |
| TEST-009 | Must | Payment tests shall satisfy FR-PAY-009 and include webhook signature/replay behavior. | Provider test mode/fixtures are isolated; no real charges or production secrets are used. |
| TEST-010 | Must | CI shall run lint, strict typecheck, unit/component/integration/security tests as applicable, and a production build. | A failing required check blocks merge/promotion; bypasses require a documented exceptional process. |
| TEST-011 | Must | Production build verification shall run with TypeScript errors enforced and image optimization enabled. | `ignoreBuildErrors` and production `unoptimized` are removed; build succeeds without ignored errors. |

## 33. Documentation Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| DOC-001 | Must | `README.md` and `docs/development-workflow.md` shall document approved Node/npm versions, setup, environment handling, scripts, and local workflow. | Commands are executable on a clean checkout and match the committed lockfile. |
| DOC-002 | Must | The project shall maintain `docs/roadmap.md`, `docs/architecture.md`, `docs/database.md`, `docs/security-model.md`, `docs/testing-strategy.md`, `docs/api.md`, `docs/payments.md`, `docs/deployment.md`, and `docs/admin-guide.md` as their subject areas are approved/implemented. | Documents name current versus planned behavior, owners, decisions, validation, and update triggers; none is an empty placeholder. |
| DOC-003 | Must | Every implementation phase shall update directly affected requirements/architecture/database/security/API/payment/deployment documentation. | Completion review identifies document changes or a justified “no change”; documentation does not overstate implementation. |
| DOC-004 | Must | Environment variable documentation shall list variable names, purpose, scope, and required environment without real values. | `.env.example` contains no secrets; public/server-only classifications are reviewed. |

No additional documentation file is created by this requirements task.

## 34. Deployment and Operational Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| OPS-001 | Must | Separate development, preview/staging, and production environments shall be defined for Vercel, Supabase, Stripe, OAuth, email, and storage. | Production data/secrets are not used in development; environment ownership is documented. |
| OPS-002 | Must | Runtime environment variables shall be validated at startup/build boundary as appropriate. | Missing/invalid variables fail safely before serving affected production functionality; secrets are not logged. |
| OPS-003 | Must | CI/CD shall gate Vercel promotion on required checks and use an approved preview-to-production process. | The README deployment claim is verified/replaced with actual documented behavior; unauthorized merges cannot silently bypass gates. |
| OPS-004 | Must | Supabase migrations shall follow an approved versioned workflow and be applied in a documented order before compatible application release. | Staging migration is verified; migration status is checked; already-applied migrations are not edited. |
| OPS-005 | Must | Releases shall have application and migration rollback/forward-fix procedures. | Irreversible schema changes require an explicit safe plan; rollback is tested in staging. |
| OPS-006 | Must | Production shall have error tracking, structured logs, health endpoint, critical alerts, and runbooks for auth/order/payment failures. | Health checks reveal dependency readiness without exposing secrets; alert tests are recorded. |
| OPS-007 | Must | Database/storage backup, restore, retention, and restore-test schedules shall be approved and implemented. | A successful restore exercise precedes launch; gaps are recorded rather than assumed. |
| OPS-008 | Must | Stripe webhook endpoints/secrets and Supabase/Google OAuth redirect URLs shall be configured separately per environment. | Test events/callbacks succeed only on approved URLs; production secrets are isolated. |
| OPS-009 | Should | Operational dashboards should track order/payment failure rates, webhook backlog, email failures, inventory anomalies, and application errors. | Metrics have owners and alert thresholds before production; no unrealistic availability promise is inferred. |

## 35. Migration Requirements

| ID | Priority | Requirement | Acceptance notes |
| --- | --- | --- | --- |
| MIG-001 | Must | Static products, categories, coupons, reviews, shipping rules, and required currencies shall move to validated seed/import data and persisted tables. | Imported records are reconciled to source counts/content; prototype-only claims/data are reviewed. |
| MIG-002 | Must | Mock browser users shall be replaced by Supabase Auth identities and owned profiles. | The mock login/register code and trusted `sham_user` behavior are removed from production paths. |
| MIG-003 | Must | Browser-local orders shall be replaced by server-created persisted orders/order items/status history. | Production tracking/profile/admin use database records; client cannot create authoritative IDs/totals. |
| MIG-004 | Must | The client-only admin password/session flag shall be replaced by server-verified identity, role/capability checks, and RLS. | Hard-coded credential and `admin_authed` path are absent; direct unauthorized tests pass. |
| MIG-005 | Must | Cart/checkout calculations shall migrate from React Context/pages to shared server validators/services while preserving approved UI behavior. | One authoritative calculation path exists; tampered old localStorage cannot affect committed totals. |
| MIG-006 | Must | UI-only payment choices shall remain disabled/labeled unavailable until each real server/manual workflow passes acceptance. | Stripe/manual state and webhooks are persisted; no browser-only success remains. |
| MIG-007 | Must | Approved product/category media shall migrate to Supabase Storage where appropriate, with database references and access policies. | Missing/fallback images work; objects and records reconcile; private files are not mixed with public media. |
| MIG-008 | Must | Existing localStorage user/order data shall be treated as development/demo data and shall not be imported to production unless explicitly approved. | Migration plan states discard/import decision; any approved import validates ownership, PII consent, totals, and provenance. |
| MIG-009 | Should | Migration shall be phased so each new server source replaces one mock source without running two conflicting authorities. | Feature flags/cutover and rollback are documented; browser keys are retired safely after cutover. |

## 36. Acceptance Criteria

Every mandatory criterion for a gate requires recorded evidence. Passing Gate B does not authorize production use; Gate C is required before serving real customers, accepting real money, or collecting production personal data. Any exception requires an owner, documented risk, expiry, compensating control, and explicit release authority. Every Open Decision marked **Blocker** for the relevant gate shall have status **Approved** before that gate passes.

### Gate A — Engineering Foundation

- [ ] `AC-A-001` Lint and strict-typecheck scripts exist and pass, `typescript.ignoreBuildErrors` is removed, and the production build succeeds (`NFR-MAINT-001`, `TEST-010`, `TEST-011`).
- [ ] `AC-A-002` Supabase clients and environment validation are correctly separated for browser/server use, with no exposed service-role, payment, or production secret (`DATA-001`, `OPS-002`, `FR-SEC-001`, `FR-SEC-004`).
- [ ] `AC-A-003` Versioned migrations run successfully from an empty database; constraints, required indexes, deterministic non-sensitive seed data, and reproducibly generated database types exist (`DATA-001`–`DATA-005`).
- [ ] `AC-A-004` RLS and storage policies are enabled where required, and positive/negative ownership and capability tests pass (`DATA-003`, `FR-SEC-003`, `TEST-005`).
- [ ] `AC-A-005` Basic CI runs typecheck, lint, tests, and build from a clean checkout; production image optimization is enabled and representative images render correctly (`NFR-PERF-001`, `TEST-001`–`TEST-011`).
- [ ] `AC-A-006` Repository and build inspection finds no committed secret or hard-coded administrator credential, and required documentation reflects the implemented system (`FR-SEC-001`, `FR-SEC-004`, `DOC-001`–`DOC-004`).

### Gate B — Core Commerce MVP

- [ ] `AC-B-001` All Core Commerce MVP items in Section 8.1 and all applicable **Must** requirements are implemented and evidenced; relevant Blocker Open Decisions are Approved.
- [ ] `AC-B-002` Email/password registration, verification, login, session refresh/logout, password reset, Google OAuth, customer profiles, and customer ownership work with approved non-production callbacks and redirects (`FR-AUTH-001`–`FR-AUTH-009`).
- [ ] `AC-B-003` Customer and admin routes, actions, handlers, queries, and storage enforce centralized server capabilities, explicit ownership, RLS, and the approved admin bootstrap policy (`FR-RBAC-001`–`FR-RBAC-005`, `FR-ADMIN-004`).
- [ ] `AC-B-004` Persisted products/categories and the approved product/variant inventory model support authorized create/read/update/archive behavior; referenced categories cannot be deleted (`FR-CATEGORY-001`–`FR-CATEGORY-005`, `FR-PROD-001`–`FR-PROD-006`, `TEST-004`).
- [ ] `AC-B-005` Checkout recalculates authoritative prices, discounts, shipping, approved tax, and totals on the server; orders and immutable line snapshots are created atomically with separated states (`FR-CHECK-002`, `FR-CHECK-003`, `FR-CHECK-005`, `FR-ORDER-001`–`FR-ORDER-007`).
- [ ] `AC-B-006` Inventory is checked transactionally using the approved reservation policy, and concurrency/oversell tests pass (`FR-INV-003`, OD-010, OD-025).
- [ ] `AC-B-007` One approved electronic provider works end-to-end in test mode with server initiation, exact integer amounts, verified/idempotent events, and no browser-controlled paid status (`FR-PAY-001`–`FR-PAY-004`, `FR-PAY-007`, `FR-PAY-009`–`FR-PAY-011`).
- [ ] `AC-B-008` One approved manual method has persisted, permissioned review and expiry/cancellation behavior consistent with approved policy (`FR-PAY-005`, OD-012, OD-026).
- [ ] `AC-B-009` Essential unit, integration, database/RLS, auth, authorization, payment, and end-to-end suites pass; representative responsive and accessibility checks have no Core blocker.
- [ ] `AC-B-010` Demo content and policy pages match demonstrated behavior and do not represent unapproved providers, claims, contact details, or jurisdictional terms as operational facts.

### Gate C — Production Launch

- [ ] `AC-C-001` All Production Readiness items in Section 8.2 and applicable launch requirements are implemented and evidenced; every launch-relevant Blocker Open Decision is Approved.
- [ ] `AC-C-002` Merchant entity, countries, currencies, tax, privacy, retention, payment, shipping, returns, cookie/consent, support, and content claims have documented business/legal approval (`FR-LEGAL-001`–`FR-LEGAL-005`).
- [ ] `AC-C-003` Production OAuth, electronic-payment, webhook, email, domain, redirect, and secret configurations are validated without test credentials or unsupported methods presented to customers.
- [ ] `AC-C-004` Refunds, reconciliation, manual-payment evidence, advanced audit coverage, and fine-grained roles are either implemented where required by launch scope or explicitly excluded by approved policy with no misleading UI.
- [ ] `AC-C-005` Production monitoring, error tracking, health checks, alerting, incident runbooks, tested rollback/forward-fix and recovery procedures, and a successful backup restore exercise are verified (`OPS-001`–`OPS-009`).
- [ ] `AC-C-006` Required rate limiting, security headers, and CSP are active; security, privacy, accessibility, performance/load, browser/device, authorization, payment, and end-to-end production-like validation passes with no open Critical or High security finding.
- [ ] `AC-C-007` Placeholder or nonfunctional controls are not presented as operational, and required audit records exist for privileged and financial launch actions.
- [ ] `AC-C-008` Release approval records evidence documentation accuracy, owners, operational handoff, support/reconciliation procedures, deployment promotion and rollback authority, and resolution or approved exception for every mandatory Gate C criterion.

## 37. Future Enhancements

After MVP acceptance, the product may consider:

- Arabic plus additional languages and LTR layouts.
- Native mobile applications.
- Advanced analytics and a separate analytics warehouse.
- Search/recommendation personalization or AI recommendations.
- A transactional loyalty-points ledger with earning, expiry, redemption, reversal, and abuse rules.
- Multiple warehouses and allocation/routing.
- Carrier rating, label, pickup, and tracking integrations.
- Additional regional payment gateways and wallets.
- Automated tax calculation/invoicing services.
- Customer support/CRM integrations.
- Product subscriptions and recurring payments.
- Marketing automation and consent-aware campaigns.
- Fine-grained organizational roles, MFA for privileged users, and advanced fraud controls.

Future work shall not weaken MVP security, ownership, audit, or financial invariants.

## 38. Open Decisions

| ID | Decision | Priority | Owner | Status | Required Before |
| -- | -------- | -------- | ----- | ------ | --------------- |
| OD-001 | Supported sales and shipping countries | Blocker | Product Owner | Open | Address/schema finalization and Gate B checkout |
| OD-002 | Merchant legal entity and governing jurisdiction | Blocker | Business/Legal Owner | Open | Production data collection and Gate C |
| OD-003 | Base catalog and accounting currency, precision, and rounding | Blocker | Finance Owner | Open — partial approval recorded below | Monetary schema and Gate B calculations |
| OD-004 | Supported charge/display currencies and any exchange-rate source | Blocker | Finance/Product Owner | Open | Gate B checkout/payment architecture |
| OD-005 | Tax/VAT behavior and price inclusivity | Blocker | Finance/Legal Owner | Open | Gate B order calculation and Gate C launch |
| OD-006 | Guest checkout availability and secure guest-order access | Blocker | Product Owner | Open | Auth/order schema and Gate B checkout |
| OD-007 | Core admin capabilities, MFA requirement, and deferred role boundaries | Blocker | Security/Engineering Owner | Open | Authorization implementation and Gate B |
| OD-008 | Merchant-country eligibility for Stripe or another electronic provider, including methods, currencies, settlement, and account availability | Blocker | Business/Finance Owner | Open | Electronic payment implementation |
| OD-009 | Shipping providers, zones, rates, address formats, and SLAs | High | Product/Operations Owner | Open | Gate B shipping/checkout scope |
| OD-010 | Inventory reservation timing, expiry, backorder, and oversell policy | Blocker | Product/Engineering Owner | Open | Inventory/order implementation |
| OD-011 | Return, exchange, cancellation, restocking, and refund policy | High | Product/Finance Owner | Open | Gate C order/payment operations |
| OD-012 | Single Core manual payment method, required evidence, and approval/rejection authority | Blocker | Business/Finance Owner | Open | Gate B manual payment implementation |
| OD-013 | Coupon stacking, eligibility, redemption reversal, and abuse policy | Medium | Product Owner | Open | Coupon/order implementation |
| OD-014 | Loyalty-points inclusion and ledger rules | Later | Product Owner | Open | Any loyalty implementation |
| OD-015 | Review eligibility, edit/delete, moderation, and verified-purchase policy | Medium | Product/Support Owner | Open | Review implementation or Gate C inclusion |
| OD-016 | Customer-data retention, deletion/export, analytics/cookie consent, and log retention | Blocker | Legal/Privacy Owner | Open | Production personal-data collection |
| OD-017 | Availability/recovery objectives, backup frequency, and restore targets | High | Operations Owner | Open | Production architecture and Gate C |
| OD-018 | Multilingual/LTR roadmap and browser/device support matrix | Medium | Product/Engineering Owner | Open | Gate C QA scope or future localization |
| OD-019 | Product/brand/health claims, store statistics, contact details, and WhatsApp number | High | Business/Legal Owner | Open | Content migration and Gate C |
| OD-020 | Deployment ownership, branch promotion, release approval, and rollback policy | High | Operations Owner | Open | CI/CD implementation and Gate C |
| OD-021 | Electronic integration mode: Stripe Checkout, Payment Element/Payment Intents, or another provider | Blocker | Engineering/Finance Owner | Open | Electronic payment design and Gate B |
| OD-022 | Transactional email provider, sender domain, deliverability, and retention policy | High | Engineering/Operations Owner | Open | Production email configuration and Gate C |
| OD-023 | Supabase project region and data-residency approval | Blocker | Legal/Operations Owner | Open | Production project provisioning and data collection |
| OD-024 | Administrator bootstrap policy: first admin, assignment/removal authority, final-admin protection, and audit procedure | Blocker | Security/Business Owner | Open | Admin provisioning and Gate B |
| OD-025 | Whether sellable stock is tracked at product or variant level | Blocker | Product/Engineering Owner | Approved — owner decision recorded below | Inventory schema and Gate B catalog/order work |
| OD-026 | Manual payment/order deadline, expiry/cancellation, inventory release, notification, and evidence rules | Blocker | Finance/Operations Owner | Open | Gate B manual payment and reservation flows |

### OD-003 — Owner-approved monetary terms (partial)

The Finance Owner has approved the following terms:

- USD is the authoritative base catalog and accounting currency; the catalog is multi-currency.
- TRY is the currently supported converted/display currency. No additional currency is approved by this record.
- USD and TRY monetary values use exactly two decimal places. When approved price fields are introduced, authoritative USD amounts must use a non-floating integer representation of USD 0.01 units; the approved USD price range is 50 through 1,000,000 inclusive (USD $0.50 through $10,000.00).
- TRY is derived from the authoritative USD amount. After conversion, the result rounds upward to the next whole Turkish lira and is represented with two decimal places.
- This record approves neither a persisted TRY catalog amount nor an exchange-rate source or rate. OD-004 remains unchanged and governs the exchange-rate source and broader charge/display-currency scope.

The following price semantics remain unapproved and are required before a P2-M2 monetary schema can be drafted: the allowed relationship between a product base price and discount price; whether the approved USD range applies to discount and variant-override amounts as well as the base price; and whether a variant override is nullable, inherits a product price when absent, or interacts with a product discount. Do not infer those rules from prototype values. OD-003 therefore remains Open as a P2-M2 implementation gate until the Finance Owner records them.

### OD-025 — Owner-approved sellable-item and inventory-ownership boundary

The Product/Engineering Owner has approved a variant-only stock model:

- Inventory belongs only to `product_variants`; a future inventory record FK targets the variant key.
- A product with zero variants is not sellable. A default variant is not mandatory.
- A product with variants cannot own stock directly. Product-level stock is prohibited, so product- and variant-level stock can never coexist for the same sellable item.
- This record does not authorize a mixed ownership model, product-level inventory fields, inventory mutations, availability claims, reservations, or stock data in P2-M2.

OD-010 remains unchanged and separately controls reservation timing, expiry, backorders, and oversell behavior.

## 39. Assumptions and Constraints

### Known constraints

- Arabic RTL is the primary interface; `lang="ar"` and `dir="rtl"` shall be preserved.
- Current catalog, customer, order, coupon, review, shipping, currency, and admin data is prototype/demo data.
- Supabase PostgreSQL/Auth/Storage is the proposed backend direction and Stripe is the proposed electronic payment provider.
- The existing visual design and route intent should be preserved unless a redesign or route change is approved.
- Production secrets shall never be committed or exposed to client bundles.
- Development shall proceed in approved phases; every phase shall include validation, security review proportional to risk, and documentation updates.
- The current repository uses Next.js App Router, React, strict TypeScript, Tailwind CSS, shadcn/Radix primitives, and npm lockfile evidence.

### Assumptions requiring approval

- The business intends the MVP scope in section 8, including Google OAuth, Stripe, manual payments, basic inventory, and persisted admin workflows.
- Supabase and Stripe commercial plans/regions will meet approved country, currency, traffic, retention, and recovery requirements.
- Existing prototype images/content may be used only after business and legal review.
- Guest carts are included; guest checkout is not assumed and remains OD-006.
- Future specialized roles are not MVP commitments until OD-007 is resolved.
- No production migration of current localStorage demo user/order data is required unless separately approved.

If an assumption is rejected, affected requirements shall be revised through document review before implementation; engineers shall not silently choose a business policy.

## 40. Requirement Traceability

Phase names below are **proposed placeholders**, not an approved roadmap. No `docs/roadmap.md` exists as part of this task.

| Requirement Area | Current Source | Target Document | Planned Phase |
| ---------------- | -------------- | --------------- | ------------- |
| Authentication | `app/login/`, `app/signup/`, `lib/store-context.tsx:234-277`; audit §§10,12,21 | This document §§7,11,30; future `docs/security-model.md` | Proposed P1 — Auth and ownership |
| Database | Static `lib/data.ts`, `lib/types.ts`, `lib/storage.ts`; audit §16 | This document §§28,35; future `docs/database.md` | Proposed P1 — Data foundation |
| Catalog | `lib/data.ts`, category/product/search routes; audit §§7-9 | This document §§13-16 | Proposed P2 — Persisted catalog |
| Cart | `lib/store-context.tsx:147-193`, `app/cart/`; audit §§10,14 | This document §17 | Proposed P3 — Server commerce |
| Orders | `app/checkout/`, `app/profile/`, `app/track-order/`, `lib/store-context.tsx:329-388`; audit §14 | This document §§18-20,35 | Proposed P3 — Orders and inventory |
| Payments | UI choices in `app/checkout/page.tsx`; audit §15 | This document §22; future `docs/payments.md` | Proposed P4 — Payments |
| Shipping | Static page/admin values and checkout flat rule; audit §§13-15 | This document §23 | Proposed P3/P4 — Commerce operations |
| Admin | `app/admin/`; audit §13 | This document §§7,25; future `docs/admin-guide.md` | Proposed P2-P4 — Capability-based admin |
| Security | Client auth/admin/storage findings; audit §21; `AGENTS.md` | This document §§7,30; future `docs/security-model.md` | Proposed P0-P5 — Cross-cutting security |
| Testing | No current framework/files/scripts; audit §19 | This document §32; future `docs/testing-strategy.md` | Proposed P0 foundation, then every phase |
| Deployment | `package.json`, `next.config.mjs`, README deployment claim; audit §22 | This document §34; future `docs/deployment.md` | Proposed P5 — Production readiness |
| Documentation | `README.md`, `AGENTS.md`, `docs/agents-audit.md` | This document §33 and listed future documents | Proposed P0 and every phase |

Traceability shall be updated when roadmap phases, architecture decisions, migrations, tests, or implementation evidence are approved. A requirement is not satisfied merely because a target document or phase references it.
