# P2-M2 Catalog Schema Design

## Status and Purpose

This is a planning-only design for P2-M2. It proposes the narrow catalog persistence boundary required before Phase 4 can replace the prototype's static catalog authority. It does not apply a migration, contact Supabase, seed data, change application code, or implement Phase 3 authentication.

P2-M2 may not be implemented until the remaining OD-003 price-semantics gate in the requirements baseline is approved. OD-025's variant-only inventory boundary is approved and recorded there. The existing non-production Supabase target remains `iphbnzljtyefficqyajq` in `eu-west-1`; production remains out of scope.

## Current and Target State

The prototype has static `lib/data.ts` categories and products. Each current product has one category slug; some products have display-only variants. Prices are browser numbers with a UI default of SAR, and `inStock` is a mock flag. Those values are not approved catalog, finance, inventory, or import data.

P2-M2's target is a database schema only: normalized categories, products, variants, and public-media metadata with constraints, lifecycle state, read-only public access, and no direct client mutation. It does not switch any route to database reads, import prototype data, create Storage objects, create inventory records, or expose an admin write path.

## Scope

Included once its gates are approved:

- catalog category, product, variant, and media-metadata relations;
- one category per product, unique product/category slugs, table-local product and variant SKU uniqueness, and lifecycle fields;
- authoritative USD monetary fields in non-floating integer USD 0.01 units only after the remaining price/discount/override semantics are approved; TRY remains a derived display amount, not a second authoritative catalog amount in this slice;
- variant identity, active state, ordering, and the approved variant-only future inventory ownership boundary; any price override remains conditional on the remaining OD-003 semantics;
- public `SELECT` RLS for public catalog records only, with no client write privilege;
- generated types, deterministic repository contracts, live schema/RLS verification, advisor review, and current-state documentation.

Excluded:

- catalog read cutover, search, pagination, metadata, UI, Server Actions, admin CRUD, audit implementation, or Phase 3 Auth;
- carts, checkout, orders, coupons, shipping, payments, reviews, wishlists, loyalty, stock adjustments, inventory movements, reservations, or oversell handling;
- Supabase Storage buckets/objects/uploads and static-data import or seeds;
- production configuration, data, or deployment.

## Decision Records and Implementation Gates

| Decision | Exact schema choice blocked | Conservative viable options | Recommendation |
| --- | --- | --- | --- |
| **OD-003 — Base catalog and accounting currency, precision, and rounding** | Remaining product base/discount price and `product_variants` override relationship, including range applicability and null/fallback rules. | Owner-approved currency terms: USD authoritative, multi-currency catalog, TRY derived/display only, two decimal places, non-floating USD 0.01 integer units in the approved 50–1,000,000 range, and upward conversion rounding to a whole lira represented with two decimals. | Partial approval only. Finance must approve the remaining price semantics; prototype SAR and an inferred rate/source are not approval. OD-004 remains unchanged. |
| **OD-025 — Product- versus variant-level inventory** | No remaining ownership choice: future inventory belongs only to `product_variants`; products cannot own stock. | Approved model: a zero-variant product is not sellable; no default variant is required; mixed or product-level stock is prohibited. | P2-M2 still adds no stock quantities, availability claims, reservations, or inventory data. OD-010 remains separate. |
| **OD-007 — Core admin capabilities, MFA requirement, and deferred role boundaries** | Any client-facing administrator mutation policy or permission mapping. | (1) no client writes until Phase 3 capability enforcement; (2) later server capability checks plus matching RLS; (3) later narrowly approved privileged operation. | Existing requirements support option 1 for P2-M2: grant no direct client write privilege and introduce no admin-wide policy. |
| **OD-019 — Product/brand/health claims, statistics, contacts, and WhatsApp number** | Whether static names, descriptions, ingredients, benefits, images, ratings, or claims can become seed/import content. | (1) no seed/import; (2) approved, reconciled non-sensitive catalog import later in P2-M7; (3) explicitly approved content subset. | Existing requirements support option 1 in P2-M2. The schema may be empty; no prototype content is imported. |

OD-003 remains the hard implementation blocker. The plan deliberately executes only its local/repository preflight and decision-gate check while the remaining price semantics are Open. It must not create a partial catalog migration merely to work around them.

## Proposed Relational Model (Conditional on Remaining OD-003 Semantics)

The following is the proposed model to review after the remaining OD-003 price semantics are approved. OD-025 already selects the variant-only future inventory boundary. This document is not authorization to choose a base/discount/override relationship or an exchange-rate source.

### `public.catalog_category_status`

Enum values: `active`, `inactive`, `archived`.

`active` is public-list eligible. `inactive` retains an administrative record but is not public. `archived` is the soft-delete/lifecycle terminal state; normal flows do not hard-delete categories.

### `public.categories`

| Column | Type / rule |
| --- | --- |
| `id` | `uuid` primary key, `default gen_random_uuid()` |
| `slug` | non-null unique text with the exact route check below |
| `name_ar` | non-null trimmed non-empty text |
| `description_ar` | non-null trimmed non-empty text |
| `name_en` | nullable text |
| `status` | non-null `catalog_category_status`, default `active` |
| `display_order` | non-null integer, default `0`, non-negative |
| `created_at`, `updated_at` | non-null `timestamptz`, default `now()` |

Both category and product slugs use the exact check `slug = lower(slug) AND slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`. The application supplies this already-normalized current route convention; the database rejects whitespace, uppercase, underscore, consecutive-hyphen, and empty forms rather than silently rewriting input. `categories.slug` remains unique across archived records so a canonical route cannot be silently reassigned. `display_order` is not globally unique; stable public ordering later uses it with `id` as a tie-breaker. Category product counts are derived in future bounded queries, never stored as a mutable counter.

### `public.catalog_product_status`

Enum values: `draft`, `published`, `archived`.

`draft` and `archived` are non-public. `published` is public only when its category is active. P2-M2 records the current lifecycle state only; it deliberately does not invent event-time semantics such as first-published, unpublished, or archived timestamps.

### `public.products`

| Column | Type / rule |
| --- | --- |
| `id` | `uuid` primary key, `default gen_random_uuid()` |
| `category_id` | non-null FK to `categories(id)` with `ON DELETE RESTRICT` |
| `slug` | non-null unique text with the exact category/product slug check above |
| `sku` | non-null trimmed text, unique |
| `name_ar`, `description_ar` | non-null trimmed non-empty text |
| `name_en` | nullable text |
| `status` | non-null `catalog_product_status` (`draft`, `published`, `archived`), default `draft` |
| `is_featured`, `is_new`, `is_bestseller` | non-null boolean, each default `false` |
| `created_at`, `updated_at` | non-null `timestamptz`, default `now()` |
| money fields | **Blocked by remaining OD-003 price semantics**. When approved, the authoritative USD amount uses integer USD 0.01 units in the approved 50–1,000,000 range. No TRY amount or exchange rate is stored here. |

One product belongs to exactly one category. This preserves the existing prototype relation and the singular category requirement without prematurely adding a many-to-many taxonomy. A future many-category requirement must use a new reviewed relation and migration.

`ON DELETE RESTRICT` is mandatory: a referenced category cannot be removed through an admin flow or direct database operation. Product archival preserves references. No ratings, review counts, ingredients, benefits, usage text, weight/size, or unapproved claims are seeded or promoted by this milestone; later approved content fields can be added forward.

### `public.product_variants`

| Column | Type / rule |
| --- | --- |
| `id` | `uuid` primary key, `default gen_random_uuid()` |
| `product_id` | non-null FK to `products(id)` with `ON DELETE RESTRICT` |
| `sku` | non-null trimmed text, unique among variants |
| `name_ar` | non-null trimmed non-empty text |
| `name_en` | nullable text |
| `is_active` | non-null boolean, default `true` |
| `display_order` | non-null integer, default `0`, non-negative; unique per product |
| price override | **Blocked by remaining OD-003 price semantics**; no null, fallback, or discount interaction is inferred. |
| stock / availability | No quantity, reservation, threshold, or availability column belongs in P2-M2. Future inventory belongs only to variants; products never own stock. |
| `created_at`, `updated_at` | non-null `timestamptz`, default `now()` |

The final variant SQL must preserve the approved sellable-item invariant: a zero-variant product is not sellable, no default variant is required, and future inventory can reference only a variant. It must not introduce product-level stock, a mixed ownership model, or infer that `is_active` means in-stock.

### Media Metadata

`product_images` and `category_images` are metadata-only tables. They create neither buckets nor Storage objects.

`public.product_images` has `id uuid primary key default gen_random_uuid()`, `product_id uuid not null` referencing `products(id) ON DELETE RESTRICT`, `storage_path text not null`, nullable `alt_text text`, `display_order integer not null default 0`, `is_primary boolean not null default false`, and non-null `created_at`/`updated_at timestamptz` defaulting to `now()`. It checks that `storage_path` has trimmed length 1–1024, any `alt_text` has trimmed length 1–280, and `display_order >= 0`; it has unique `(product_id, display_order)` and a partial unique index on `product_id WHERE is_primary`.

`public.category_images` has the same fields/rules, including `id uuid primary key default gen_random_uuid()`, replacing `product_id` with `category_id uuid not null` referencing `categories(id) ON DELETE RESTRICT`; its unique and partial-unique indexes are scoped to `category_id`.

The path is an opaque future Storage reference, not a public URL or customer-upload field. Product/category media access, MIME validation, lifecycle reconciliation, and object mutation are P4-M4 work. `product_images` public RLS requires its product to be published and in an active category; `category_images` public RLS requires its category to be active. Neither table grants client writes.

### Keys, Constraints, and Indexes

- Unique: category slug, product slug, product SKU, variant SKU, each image display order per parent, and at most one primary image per parent. P2-M2 does not claim cross-table product/variant SKU namespace uniqueness because the requirements do not define that business rule; a future requirement for it needs a dedicated reviewed registry/invariant rather than an unenforceable pair of table-local constraints.
- Checks: trimmed required strings; lower-case ASCII hyphenated slugs; non-negative display order; and, after the remaining OD-003 terms are approved, USD integer money in the approved range with an approved discount/override relationship. The status enum alone is the P2-M2 lifecycle boundary; any publication/archive event-time semantics require a later approved field and forward migration.
- FKs: product → category and child records → product/category use `ON DELETE RESTRICT` to preserve archive-first lifecycle and future commercial references.
- Indexes: only the unique indexes above plus `products(category_id, status, id)` and `categories(status, display_order, id)` if the final public read contract uses those predicates/orderings. These support category-scoped published listing with a stable `id` tie-breaker; no speculative full-text, rating, availability, or stock indexes are added.

## Lifecycle and Public Visibility

Public visibility is a schema policy, not an application cutover. A category is public only while `status = 'active'`. A product is public only while `status = 'published'` and its category is active. A variant is public only while `is_active = true`, its product is published, and that product belongs to an active category; active is not an in-stock claim. Product and category media are public only through their public parent. Draft, inactive, and archived records are excluded.

No RLS policy can make a product selectable merely because the caller is `authenticated`; anonymous and authenticated public readers receive the same published-only scope. P2-M2 grants no direct `INSERT`, `UPDATE`, or `DELETE` to `anon` or `authenticated`, and creates no administrator-wide policy. The future Phase 3 server capability model and Phase 4 mutation services must establish any catalog write path separately.

## Seed, Import, and Verification Strategy

`supabase/seed.sql` remains free of unapproved catalog content, Auth identities, PII, and credentials. P2-M2 does not treat `lib/data.ts` values as seed data. P2-M7 owns approved content provenance, reconciliation, and deterministic non-sensitive import work.

The repository contract is written and proven RED before any Supabase read. It asserts the planned migration scope, required constraints/grants/RLS, generated types, and excludes P2-M3+ tables. After a successful MCP-only remote apply, live verification proves public published-only access and denies draft/inactive/archived rows and all direct client writes. Temporary catalog rows used for operational policy proof are transaction-scoped and rolled back; no Auth fixture is required because the policy is public read-only.

## Migration Safety and Correction Model

Before any mutation, the implementation rechecks the exact non-production target, P1-M4/P2-M1 history, expected current public schema, and advisor state. DDL is reviewed and applied once through MCP `apply_migration`; its returned version is authoritative. The exact successful SQL is then recorded locally as `supabase/migrations/<REMOTE_VERSION>_p2_m2_catalog_schema.sql` and is never edited.

P2-M2 does not claim a fresh-empty replay. The roadmap's fresh-migration wording remains a later approved disposable or staging verification gate; it is not satisfied by, and must not be conflated with, the persistent cloud-dev forward apply.

An applied defect is corrected only by a new forward migration, followed by repeat type generation, RLS/grant verification, advisor review, and documentation. No reset, CLI, Docker/local Supabase, `supabase/config.toml`, production target, service-role repository secret, or direct `auth.users` manipulation is permitted.

## Acceptance Boundary

P2-M2 is ready to implement only when the remaining OD-003 base/discount/variant-override semantics are approved, the reviewed migration contains no later commerce or inventory subsystem, public visibility and client-write denial are proved operationally, generated types are reproducible, advisors have no unclassified material finding, quality gates pass, and documentation records actual remote evidence. It does not authorize Phase 3 or Phase 4 implementation.
