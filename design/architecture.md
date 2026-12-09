# CLOTH Frontend Architecture

## 1. Purpose and scope

CLOTH has two connected but distinct browser experiences:

- **Storefront:** product discovery, cart, checkout, customer account, and order views.
- **Admin:** store operations and management.

This document describes the target frontend. The Express/MongoDB backend is a separate system; no new API routes, permissions, payment behavior, or order workflow are implied here.

## 2. Architecture decisions

| Concern | Decision |
| --- | --- |
| Technology | Semantic HTML, CSS, Tailwind CSS, and vanilla JavaScript using native ES modules. No Angular, React, Vue, or other frontend framework. |
| Navigation | Multi-page application: each page is a real HTML document and navigation uses links. |
| Separation | Storefront and admin use separate entry pages, layouts, navigation, and feature modules. Shared design tokens and generic UI utilities are reused. |
| State and data | Page modules depend on repository interfaces. Mock data and future API data are adapters behind those interfaces, not embedded in UI code. |
| Authorization | The backend is authoritative. Hiding a control in the browser is not access control. Show privileged actions only when their permission is confirmed. |
| Mock behavior | Demo interactions must be clearly identified and must not claim server persistence, secure authentication, successful payment, or a real order. |

### Current implementation status

The existing `frontend/` is an Angular application, which conflicts with the requested no-framework target. This document describes the target architecture, not the current implementation. A deliberate migration from Angular is required before the frontend conforms; do not mix the two approaches.

## 3. System context

```text
Customer browser                     Admin browser
        |                                   |
        +---------- CLOTH frontend ---------+
                   HTML / CSS / JS
                         |
                repository interfaces
                  /               \
         mock adapters         API adapters
         (development)      (after contract review)
                                    |
                            existing Express API
                                    |
                               MongoDB
```

The frontend owns presentation and interaction state. The backend owns identity, authorization, authoritative validation, persistence, inventory, order state transitions, and payment processing.

## 4. Target source structure

The following is a target layout under `frontend/`; `design/` remains documentation and design material, not the application runtime.

```text
frontend/
├── storefront/
│   ├── index.html
│   ├── shop.html
│   ├── product-details.html
│   ├── cart.html
│   ├── checkout.html
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── orders.html
│   ├── order-details.html
│   ├── about.html
│   ├── contact.html
│   └── policies/
│       ├── privacy.html
│       ├── terms.html
│       ├── shipping.html
│       └── returns.html
├── admin/
│   ├── index.html
│   ├── products.html
│   ├── categories.html
│   ├── orders.html
│   ├── customers.html
│   ├── testimonials.html
│   ├── messages.html
│   ├── website-content.html
│   └── settings.html
├── assets/
│   ├── images/
│   └── icons/
├── styles/
│   ├── input.css
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   ├── storefront.css
│   └── admin.css
└── scripts/
    ├── shared/
    │   ├── components/
    │   ├── formatters.js
    │   ├── form-validation.js
    │   └── notifications.js
    ├── data/
    │   ├── mock-data.js
    │   └── repositories/
    ├── storefront/
    │   ├── bootstrap.js
    │   ├── shop.js
    │   ├── product-details.js
    │   ├── cart.js
    │   ├── checkout.js
    │   ├── account.js
    │   └── orders.js
    └── admin/
        ├── bootstrap.js
        ├── home.js
        ├── products.js
        ├── orders.js
        ├── customers.js
        ├── testimonials.js
        ├── messages.js
        ├── content.js
        └── settings.js
```

Each HTML page loads shared styles and only the ES module bootstrap it needs. A page module owns that page's DOM wiring; feature logic stays out of inline event handlers. Tailwind utilities handle layout and common styling, while shared tokens and a small set of custom styles define the visual system. Use Lucide icons consistently and give icon-only controls accessible names.

## 5. Visual system

- **Direction:** minimal premium fashion, editorial photography, generous whitespace, restrained neutral colors, subtle borders, and restrained transitions.
- **Palette:** charcoal/black, white, off-white, light gray, and dark gray. Semantic status colors are limited to clear admin status communication.
- **Typography:** an editorial display face paired with a highly readable UI/body face; provide system fallbacks.
- **Tokens:** define color, type scale, spacing, border, focus, and elevation values centrally. Avoid one-off values where a token applies.
- **Components:** establish consistent buttons, inputs, search, product cards, tables, dialogs, status badges, pagination, notifications, and empty/loading/error states.
- **Layouts:** share the brand language, not the navigation shell. Storefront and admin have separate headers/sidebars and responsive behavior.

## 6. Module responsibilities and data flow

1. **HTML page:** provides semantic structure, links, forms, and accessible control labels.
2. **Page bootstrap:** initializes only the page's required feature modules.
3. **Feature module:** coordinates user actions, domain rules, repository calls, and rendering for one feature.
4. **Repository:** isolates data retrieval and mutation from UI and storage details.
5. **Adapter:** supplies either mock data for the prototype or verified API integration later.

Feature modules must not issue scattered `fetch()` calls or directly depend on a particular storage mechanism. Repositories return explicit success/error outcomes so the UI can show loading, empty, validation, unauthorized, not-found, and server-error states. Do not silently turn failures into successful empty results.

Mock repositories are development-only. Local browser storage may support non-sensitive demo state such as a cart, but must not store passwords, payment details, or trusted authorization state. Mock mutations must be visibly labeled as demos.

## 7. Page map

### Storefront

| Area | Pages and responsibilities |
| --- | --- |
| Discovery | Home, Shop, Product details. Search product title and description; combine category, subcategory, price, and stock filters; sort and paginate. |
| Purchase | Cart and Checkout. Update quantities, remove items, select an address, review totals, and choose a payment method. No real payment is claimed without an approved integration. |
| Identity | Login, Register, Profile. Signup fields are name, email, and password only. Do not present mock login as secure authentication. |
| Orders | Order history and details. Render status labels provided by the backend; do not hardcode a status lifecycle. |
| Information | About, Contact, and policy pages. |

The storefront shell includes the announcement bar, responsive navigation, search, account/cart access, main content, and footer. Prioritize a smooth mobile shopping flow.

### Admin

| Page | Responsibility |
| --- | --- |
| Home | Operations center. Prioritize new orders, pending testimonials, and unread/unanswered messages; summarize recent orders, statistics, and activity with links to management pages. |
| Products | Manage the catalog with permission-gated create, read, update, and archive actions. Search, filter, sort, paginate, and display stock/availability and merchandising flags. |
| Categories | Browse category and subcategory information. |
| Orders | Inspect order and customer details; status actions follow the backend's permitted workflow. |
| Customers | Inspect customer details, saved addresses, and order history according to access permissions. |
| Testimonials | Separate pending, approved, and rejected records; review actions follow supported transitions. |
| Contact Messages | Separate unread and read messages. Reply/contact controls appear only if supported. |
| Website Content & Policies | Organize required information without assuming unsupported editing/publishing capabilities. |
| Settings | Expose only agreed and supported configuration. |

## 8. Domain invariants

These are frontend concepts derived from product requirements, not prescribed MongoDB schemas. Confirm field names, identifiers, money representation, nullability, and response shapes before API integration.

| Concept | Invariants |
| --- | --- |
| Product | One image (`img`), title, description, price, category, stock, and manually assigned best-seller/new-arrival flags. No size or color variants. Search matches title and description. |
| Address | Label, full address, phone, and default flag. A customer has at most one default; the first address becomes default; duplicate full addresses for one customer are prevented. |
| Checkout address | Use the selected address phone; if missing, fall back to the customer's main phone. |
| Cart | Product and positive quantity. Display totals are provisional; stock and final prices/totals must be revalidated by the backend. |
| Order | Show customer, date, items, quantities, prices, shipping address, total, and backend-provided status. Do not invent status transitions. |
| Testimonial | Customer, rating, content, submission date, and status; pending records are highlighted on Home. |
| Contact message | Sender, email, subject, submission date, content, and read state; reply capability is not assumed. |
| Product deletion | Respect soft deletion and present unavailable/archived state rather than implying permanent removal. |

## 9. Product management CRUD

The Products page is the admin's catalog control center. Use a searchable, filterable, sortable, paginated table with a clear **Add product** action when the signed-in admin is authorized. Each row shows the image, title, category, price, stock, availability, Best Seller, and New Arrival state. Provide a details view, an edit action, and an archive action where authorized.

### Create

Open a dedicated form or accessible dialog with:

- Image upload and preview.
- Title and description.
- Price and stock.
- Category selection.
- Best Seller and New Arrival switches, both explicitly manual.

Validate required values, non-negative price/stock, supported image format/size, and category selection before submitting. If the confirmed API contract requires a slug or other field, include and validate it according to that contract; do not silently invent one. On success, close the form, refresh the list, and show confirmation. On failure, retain entered values and show the field or server error.

### Read

The table is the primary read view. A product detail panel/page exposes its complete description, image, category, price, stock, both merchandising flags, and availability. Search includes title and description. Filters and sorting compose with search, and pagination applies to the combined result set. Provide an explicit Archived view if the backend supports retrieving archived products.

### Update

Use the same form for editing, prefilled from the selected product. Admins can update normal product fields and manually turn Best Seller/New Arrival on or off. These flags are not inferred from sales. Save only changed fields where the API contract supports partial updates; do not report success until the repository confirms it. After success, refresh the row and any affected storefront product list. If the update fails, preserve the previous displayed values and the user's form input.

### Delete / archive

Use **Archive** rather than permanent **Delete** because the product requirements call for soft deletion. Show a confirmation naming the product, then mark it unavailable only after the backend confirms success. Keep the archived item out of normal storefront results and retain it in the admin's archived view if supported. Do not offer restore unless the backend exposes and authorizes restoration.

### Best Seller control

Best Seller is a manually maintained product flag, not an automatic sales ranking. Show it as a clearly labeled switch in create/edit and as a badge or accessible toggle in the product list. Changing the flag requires the same authorization and server validation as other product updates. Show pending/error feedback and update the storefront Best Sellers collection only after the saved value is confirmed. Apply the same pattern to New Arrival.

### Current backend alignment

The current Express product router exposes `GET /api/v1/products`, `GET /api/v1/products/:id`, and admin-protected `POST`, `PATCH /:id`, and `DELETE /:id` operations. The delete controller sets `isActive` to false, so it behaves as archive/soft delete. However, the current Product schema has no Best Seller or New Arrival fields, so those controls cannot persist yet. The create/update payload and response shapes also need verification against the form before integration. Treat these as backend contract gaps; do not simulate a saved flag in the live admin UI.

## 10. Key interaction flows

### Product discovery and cart

Load data through the product repository. Apply search, all selected filters, sorting, and pagination to the same result set. Validate quantity as a positive integer and communicate unavailable/insufficient stock. Update demo cart state through its repository. Revalidate current stock and price on the server before any real checkout.

### Address and checkout

Allow selection of saved addresses and entry of a new address. Validate default-address uniqueness and duplicate full addresses for immediate feedback, while requiring server-side enforcement. Resolve missing address phone to the customer's main phone. Until a real API and payment flow exist, show an explicitly demo-only result rather than claiming an order or payment succeeded.

### Admin actions

Load records and counts through admin repositories. Gate actions on verified capabilities and supported transitions. Update the displayed state only when the adapter reports success; on failure, retain prior state and display an error. Use confirmation for consequential actions.

For product CRUD specifically, distinguish read-only access from create, update, and archive capabilities. The current backend uses an `admin` role guard for write routes; use the verified session/permission contract to decide which controls to render, and rely on the server to enforce the same rule.

## 11. API integration process

For each feature, before adding an API adapter:

1. Inspect the actual backend route, controller, model, authentication, and authorization checks.
2. Confirm request/response and error shapes, filtering/pagination semantics, and supported state transitions.
3. Map backend data to a frontend view model in the repository layer.
4. Implement loading, empty, validation, unauthorized, not-found, and server-error handling.
5. Verify the backend enforces permissions and business invariants; client-side checks are usability support only.

The presence of a backend route does not establish that a workflow or permission is complete. Product CRUD routes exist, but persistent Best Seller/New Arrival flags and their update contract still need backend support. Order status changes, testimonial moderation, message replies, content management, and settings remain capability-dependent.

## 12. Responsive and accessibility requirements

- Test mobile, tablet, laptop, and desktop sizes.
- Make storefront navigation and the admin mobile sidebar keyboard-operable.
- Keep tables readable on small screens by using labeled cards or deliberate horizontal scrolling without dropping essential data.
- Use semantic landmarks, heading hierarchy, associated form labels/errors, visible focus, keyboard-operable dialogs, and sensible focus management.
- Provide useful image alternative text; mark decorative imagery as decorative.
- Maintain sufficient contrast and respect reduced-motion preferences.

## 13. Delivery sequence and acceptance

1. **Foundation:** decide and execute the Angular-to-vanilla migration; establish Tailwind output, tokens, shared components, and storefront/admin shells.
2. **Storefront:** implement discovery and product pages, then cart, checkout/address UI, account, orders, and information pages with mock repositories.
3. **Admin:** implement the responsive shell and Home operations center, then product CRUD (including manual merchandising flags and archive behavior) and the remaining capability-aware management pages.
4. **Interaction review:** finish filtering, sorting, pagination, forms, dialogs, tabs, cart/address flows, and admin review states.
5. **Integration readiness:** verify backend contracts feature by feature before implementing API adapters.
6. **Acceptance:** verify all pages and links, responsive layouts, keyboard accessibility, product CRUD validation, manual Best Seller/New Arrival changes, and archive behavior. Confirm that no unsupported permissions, status workflow, authentication guarantee, payment, endpoint, or persisted action has been invented.
