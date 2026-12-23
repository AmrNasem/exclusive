# Phase 2 — Commerce Flow (Day 2)

## Objective

Turn the catalog and product-page structures from Phase 1 into a working shopping flow. Implement cart and wishlist state with persistence, connect product actions to those stores, and build a validated, step-based guest checkout.

**Phase 2 scope:** cart, wishlist, checkout, shared commerce state, and their loading/empty/error/success states.

**Out of scope for this phase:** authentication, account dropdown, full SEO delivery, deployment, and final Lighthouse work. Those remain in Phases 3–4.

## Decisions and guardrails

- Use **Zustand** as the primary global state solution, as planned. Avoid adding Context unless a concrete need cannot be handled cleanly by Zustand.
- Persist cart and wishlist for guests using browser storage. Keep browser APIs out of Server Components and avoid reading persisted state during server rendering in ways that cause hydration mismatches.
- Support both `/en/...` and `/ar/...` routes according to the locale routing established in Phase 1. Reuse the existing translations, locale utilities, layout, design tokens, buttons, cards, inputs, and product cards.
- Keep UI components focused on presentation. Put store operations and reusable commerce logic in stores/actions or small hooks; keep page components responsible for composing the flow.
- Use strict TypeScript types. Do not use `any`.
- Use **React Hook Form + Zod** for checkout validation, as specified by the task.
- Keep checkout as a **guest flow**; do not block checkout on login.
- Use DummyJSON for product data as required by the task, but do not assume it provides a real order-creation or payment workflow. This phase should create a **frontend order-confirmation state**, not claim that a real order or payment was processed.
- Product content may remain in English when no Arabic translation exists; localize surrounding UI labels and validation messages. Use the existing local Arabic overlay for product/category labels where available.
- Do not rewrite Phase 1 components unnecessarily. Extend them through props or adapters when practical.

---

## Step 1 — Inspect the Phase 1 foundation

### Tasks

1. Review the existing route structure, locale handling, and `dir` behavior.
2. Locate the product type/interface and the functions used to fetch products, categories, and individual product details.
3. Locate the existing product card and product detail CTA buttons.
4. Review the current translation dictionaries and add a clear place for commerce-related strings.
5. Check the installed dependencies before adding packages.
6. Identify existing loading, empty, and error UI patterns so the new pages match them.

### Implementation notes

- Confirm whether the app uses a locale segment such as `app/[locale]/...`; follow the existing structure instead of creating a second routing convention.
- Reuse the current product DTO/type. If API data needs adapting, use a mapper rather than spreading API-specific assumptions across UI components.
- Write down any missing pieces before implementing the stores.

### Done when

- You know where product data, locale strings, shared UI, and routes live.
- You have a short list of missing dependencies and existing components that can be reused.
- No commerce behavior has been duplicated or added in multiple places unnecessarily.

### Inspection findings

- Locale routing is under `app/[locale]/...`; the locale layout validates `en`/`ar` and sets RTL for Arabic.
- Product summary and API-facing types, home/catalog fetching, and fallback products live in `lib/data/home.ts`. There is no dedicated fetch-by-ID function yet; the current product detail route searches the home-page product list.
- Product cards and the product detail page already provide reusable presentation, but their cart and wishlist controls are not connected to shared state.
- English and Arabic dictionaries live in `messages/en.json` and `messages/ar.json`. They have only a small product namespace, so a dedicated commerce namespace still needs to be added.
- Zustand, React Hook Form, Zod, and the Zod resolver are already installed; no dependencies are needed for the planned store and checkout work.
- No shared commerce loading/error/empty-state pattern was found. Cart and wishlist pages will need their own localized states, reusing the existing layout and UI primitives.
- The provided Figma nodes could not be inspected in this session because the available Figma MCP activation exposed an unrelated shader-creation operation rather than design-reading tools. Defer pixel measurements until those nodes can be read; do not infer them from the links.

---

## Step 2 — Define commerce types and store contracts

Create or refine the types before writing UI behavior.

### Suggested types

Adapt these names to the project's existing conventions rather than duplicating equivalent types.

- `CartItem`: product identifier, quantity, and enough product data to render a cart line.
- `WishlistItem`: product identifier and the product data needed to render a saved item.
- `ShippingAddress`: validated checkout fields.
- `OrderSummary`: a frontend-generated order reference, items snapshot, shipping details, subtotal, and creation timestamp.

### Rules

- Use a stable product ID as the identity key.
- Store quantities as positive integers.
- Derive totals from item prices and quantities; do not store a separately mutable subtotal.

### Done when

- Types express the expected state and checkout data clearly.
- TypeScript catches invalid quantities, steps, or missing required shipping fields.
- The same concepts are not defined differently in multiple files.

### Initial contracts

The first shared contracts are in `lib/commerce/types.ts`. `CartItem` stores a product snapshot plus a positive-integer quantity, `WishlistItem` reuses the existing product summary, and `ShippingAddress` and `OrderSummary` define the guest checkout data shape. The quantity helper rejects non-positive, fractional, and unsafe integer values. Store behavior and validation schemas remain for their later implementation steps.

---

## Step 3 — Implement the Zustand cart store

### Tasks

1. Create a cart store with a small, explicit API.
2. Implement actions to:
   - add a product to the cart;
   - remove a product by ID;
   - set or increment/decrement quantity;
   - clear the cart;
   - retrieve or derive the item count and subtotal.
3. If a product is added twice, increment its existing quantity instead of creating duplicate lines.
4. Reject or safely ignore invalid quantities such as zero, negative, fractional, or non-finite values.
5. Use Zustand persistence for guest cart data.
6. Choose a stable storage key and a versioned persistence shape if appropriate.
7. Handle initial hydration from storage without showing an incorrect empty-cart flash or causing server/client markup mismatch.

### Implementation notes

- Prefer selectors so a component subscribes only to the cart data it needs.
- Keep store actions independent of React components.
- Decide whether the header badge represents total units or distinct product lines, and use that definition consistently.
- Consider storage versioning/migration only as much as this small project needs; avoid unnecessary abstraction.

### Done when

- Adding the same product twice updates one line and its quantity.
- Increment/decrement and remove operations work.
- Subtotal and cart count update immediately.
- Refreshing the page restores the cart.
- The cart remains usable if stored data is missing or invalid.
- There are no hydration warnings caused by persisted state.

### Implementation decisions

- The persisted state is version 1 under the `exclusive-cart` key and stores product snapshots with quantities.
- The cart badge count is defined as total units, not distinct lines; `selectCartItemCount` sums item quantities.
- Subtotal is derived by `selectCartSubtotal`; it is not stored separately.
- Persistence hydration is explicit through `hydrateCartStore`, mounted by `CommerceStoreHydrator` in the locale layout, with `hasHydrated` available to prevent premature empty-cart UI. Storage access and restored entries are guarded so unavailable or malformed storage leaves an empty, usable in-memory cart.
- Actions reject non-positive, fractional, and unsafe quantities. Decrementing a one-unit line keeps it at one; invalid `setQuantity` input is ignored.

---

## Step 4 — Connect product actions and the header cart indicator

### Tasks

1. Connect the product detail **Add to Cart** button to the cart store.
2. Connect product-card add-to-cart controls if the existing design includes them.
3. Add a localized cart link/count to the shared header, matching the existing design.
4. Show clear feedback after adding an item, using the project's existing toast/feedback pattern if one exists.
5. Prevent accidental form submission or navigation when a product action is a button.
6. Make controls keyboard-accessible and give icon-only controls accessible names.

### Behavior

- Adding an existing cart item increments its quantity.
- The header count updates without a manual refresh.
- Feedback is localized in English and Arabic.
- If a product action cannot run until persistence is hydrated, disable it briefly or otherwise handle that state clearly.

### Done when

- Product actions update the same global cart state.
- Header count and cart contents stay in sync.
- The UI communicates success and remains usable with keyboard navigation.

---

## Step 5 — Implement the Zustand wishlist store

### Tasks

1. Create a wishlist store with actions to add, remove, and toggle a product by ID.
2. Prevent duplicate wishlist entries.
3. Persist the wishlist for guests.
4. Connect the product detail wishlist control and any existing product-card wishlist control.
5. Add a localized wishlist link to the header if it fits the Phase 1 shell/design.
6. Provide localized feedback when an item is saved or removed.

### Behavior

- Toggling a saved product removes it; toggling an unsaved product adds it.
- Wishlist state survives refresh.
- A product can exist in both the cart and wishlist.
- Removing a product from the wishlist does not remove it from the cart.

### Done when

- Add/remove/toggle operations work reliably.
- Duplicate items cannot appear.
- Wishlist state persists and is reflected by product controls after hydration.
- Cart and wishlist remain independent.

---

## Step 6 — Build the cart page

### Route

Use the locale-aware route established in Phase 1, for example `/[locale]/cart`.

### UI requirements

- Page title and breadcrumb if the current design system uses breadcrumbs.
- Cart item list with product image, title, unit price, quantity controls, line total, and remove action.
- Order summary with subtotal and a clear **Proceed to Checkout** CTA.
- Continue-shopping link.
- Empty-cart state with a link back to the catalog/home page.

- Loading/hydration-safe state if persisted cart data has not loaded yet.

### Behavior and calculations

- Line total = unit price × quantity.
- Subtotal = sum of all line totals.
- Quantity changes and removals update totals immediately.
- The checkout CTA navigates to the localized checkout route.
- If the cart is empty, prevent progression to checkout and present a useful empty state.

### Accessibility and responsive behavior

- Use semantic lists or suitable grouped markup for cart lines.
- Use real buttons for increment, decrement, and remove actions.
- Give quantity controls and icon buttons accessible labels.
- Ensure focus indicators, readable contrast, and usable touch targets.
- On small screens, stack the order summary below the items and avoid horizontal overflow.
- If the quantity is already one, either disable decrement or make the action keep quantity at one.

### Done when

- The page works in English and Arabic, including RTL layout.
- All item operations and totals are correct.
- Empty and populated states are designed and responsive.
- Checkout cannot be entered with an empty cart.

---

## Step 7 — Build the wishlist page

### Route

Use the locale-aware route, for example `/[locale]/wishlist`.

### UI requirements

- Page title and optional item count.
- Saved product grid using the existing product card or a small wishlist-specific composition.
- Remove-from-wishlist action.
- **Move to Cart** action.
- Empty-wishlist state with a link back to browsing.

### Move-to-cart behavior

1. Add the selected product to the cart using the cart store action.
2. Remove it from the wishlist only if that matches the intended UX; choose and document the behavior. A simple default is to move it and then remove it from the wishlist.
3. Show localized feedback.
4. Ensure moving an item already in the cart increments the cart quantity according to the cart store's rules.

### Done when

- Wishlist items render correctly in both locales.
- Users can remove an item or move it to the cart.
- Empty state and responsive layout work.
- Cart and wishlist counts remain correct after actions and refresh.

### Implementation decision

- Moving a wishlist product adds one unit through the cart store, then removes it from the wishlist. If it is already in the cart, the cart store increments that line. Success feedback is shown through the existing localized toast provider.

---

## Step 8 — Build the validated shipping form

### Checkout route

Use the locale-aware route, for example `/[locale]/checkout`.

### Form fields

Follow the task/design where field details are specified. At minimum, collect the shipping information needed for a demo checkout:

- Full name
- Email
- Phone number
- Address
- City
- Postal code if appropriate for the design

Do not collect card numbers or other payment details because a real payment integration is outside this phase.

### Tasks

1. Install React Hook Form and Zod only if they are not already installed.
2. Create a schema for the shipping form.
3. Use the schema through the project's supported React Hook Form resolver integration.
4. Keep validation messages localized.
5. Display field-level errors close to their fields and associate them with the relevant inputs.
6. Use appropriate autocomplete attributes and input types.
7. Preserve entered values when moving from shipping to review and back.
8. Prevent submission while invalid or while the next-step action is processing.

### Validation guidance

- Trim required text fields and reject empty values.
- Validate email format.
- Validate phone input with a practical, documented rule; do not impose an unnecessarily country-specific format.
- Validate postal code only if the field is included.
- Avoid duplicating validation logic in both the component and schema.

### Done when

- Invalid input produces clear English/Arabic errors.
- Valid input proceeds to review.
- Values survive moving between checkout steps.
- Form controls are keyboard-accessible and have visible labels.

---

## Step 9 — Implement the order review step

### UI requirements

- Shipping address summary.
- Item list with quantities and line totals.
- Subtotal and any shipping cost/tax only if the UI/design defines them.
- Clear **Back to Shipping** action.
- Clear **Place Order** action.

### Behavior

- Review uses the validated shipping data and current cart.
- Going back preserves the form values.
- Before placing the order, verify the cart is not empty.
- Prevent duplicate submissions from repeated clicks.
- Do not invent tax, shipping fees, discounts, or payment behavior. If no pricing rules exist, show the subtotal and clearly label any omitted costs rather than implying a complete payable total.

### Done when

- Review accurately reflects the form and cart.
- Users can go back and edit shipping details.
- Empty-cart and repeated-submit edge cases are handled.

---

## Step 10 — Implement the success/confirmation state

### Tasks

1. On **Place Order**, create a frontend order snapshot with a non-sensitive reference.
2. Display a confirmation message and a summary of the items/order reference.
3. Clear the cart only after the confirmation snapshot has been created successfully.
4. Keep the wishlist unchanged.
5. Provide a link back to shopping.
6. Ensure refreshing or revisiting the success route does not falsely claim that a new order was submitted.

### Important limitation

DummyJSON is a demo product/auth API, not a verified payment or order-processing service for this task. Unless a suitable order endpoint is explicitly verified, this is a **simulated frontend confirmation**. Do not describe it as a real payment, persisted backend order, or confirmed shipment.

### Done when

- Successful checkout shows a clear confirmation.
- Cart clears after the snapshot is created.
- Wishlist remains intact.
- The success UI cannot be triggered with an empty cart or invalid shipping data.
- The wording does not imply a real transaction occurred.

---

## Step 11 — Add localized commerce strings and RTL checks

### Tasks

Add or update translation messages for at least:

- Cart, Wishlist, Checkout, Order Summary
- Add to Cart, Remove, Increase quantity, Decrease quantity
- Subtotal, Quantity, Continue Shopping, Proceed to Checkout
- Empty cart and empty wishlist messages
- Move to Cart, Saved to Wishlist, Removed from Wishlist
- Shipping Information, Review Order, Place Order, Back
- Field validation errors
- Order confirmation and order reference labels
- Any loading, unavailable, and error messages introduced in this phase

### RTL checks

- Verify logical spacing/alignment in Arabic.
- Avoid hard-coded left/right margins where logical properties or direction-aware utilities are available.
- Check quantity controls, prices, form fields, breadcrumbs, and button order in RTL.
- Use `dir` and locale routing from Phase 1 rather than introducing a second direction mechanism.
- Product names/descriptions can remain English when no translation exists, as permitted by the task.

### Done when

- All new UI copy is localized.
- English remains LTR and Arabic remains RTL.
- No controls overlap, reverse incorrectly, or become inaccessible in Arabic.

---

## Step 12 — Add loading, empty, error, and edge-case handling

Test and handle at least these cases:

- Product has a missing or invalid image.
- Product price is missing, non-finite, or invalid.
- Cart/wishlist storage is empty, malformed, or unavailable.
- A product is added multiple times.
- Quantity is changed rapidly or reaches its minimum.
- A wishlist item is already in the cart.
- Cart becomes empty while checkout is open.
- User refreshes during shipping/review/success.
- User switches language while viewing cart, wishlist, or checkout.
- Form submission is repeated quickly.
- Product data needed to render a saved item is unavailable.

### Guidance

- Fail safely and show a useful localized message when possible.
- Do not silently show misleading totals.
- Avoid adding elaborate recovery infrastructure beyond the needs of this MVP.
- If the store persists complete product snapshots, consider how stale product details are handled. If it persists IDs only, ensure the page can reliably resolve the required product data and represent unavailable products.

### Done when

- No common edge case causes a crash or silently corrupts the cart.
- Loading, empty, and error states are visually consistent with Phase 1.
- The app remains usable when browser storage or API data is unavailable.

---

## Step 13 — Verification and manual QA

Run the project's available checks (use the actual scripts defined in `package.json`):

- TypeScript check
- ESLint
- Production build

Do not claim tests exist or pass unless they were actually run. Add focused tests only if the project already has a test setup or time permits; do not let introducing a test framework derail this phase.

### Manual QA checklist

#### Cart

- [ ] Add one product from its detail page.
- [ ] Add the same product again; confirm quantity increments.
- [ ] Increase and decrease quantity.
- [ ] Remove a line item.
- [ ] Verify line totals, subtotal, and header count.
- [ ] Refresh and verify persistence.
- [ ] Verify empty-cart behavior.

#### Wishlist

- [ ] Add and remove a product.
- [ ] Refresh and verify persistence.
- [ ] Move an item to the cart.
- [ ] Verify duplicate prevention and independent cart/wishlist behavior.
- [ ] Verify empty-wishlist behavior.

#### Checkout

- [ ] Empty cart cannot proceed.
- [ ] Invalid shipping fields show localized errors.
- [ ] Valid shipping data opens the review step.
- [ ] Back navigation preserves values.
- [ ] Review totals match the cart.
- [ ] Repeated clicks do not create duplicate confirmations.
- [ ] Success snapshot is created before cart clearing.
- [ ] Wishlist remains unchanged after checkout.

#### Localization and responsive UI

- [ ] Repeat key flows in English and Arabic.
- [ ] Check RTL on mobile and desktop widths.
- [ ] Switch locale from cart, wishlist, and checkout.
- [ ] Check keyboard-only operation and visible focus.
- [ ] Confirm no hydration warnings or console errors.

### Done when

- TypeScript, lint, and production build pass, or any pre-existing failures are clearly recorded.
- Manual QA has been completed for the core flow in both locales.
- No known blocker remains in cart, wishlist, or guest checkout.

---

## Suggested implementation order

Follow this sequence to keep each change small and verifiable:

1. Inspect Phase 1 structure and dependencies.
2. Define commerce types and currency helper.
3. Implement and verify the cart store.
4. Connect product actions and header cart count.
5. Implement and verify the wishlist store.
6. Connect product wishlist controls.
7. Build and verify the cart page.
8. Build and verify the wishlist page.
9. Implement the shipping schema and form.
10. Build the review step.
11. Build the confirmation state.
12. Complete translations and RTL checks.
13. Test edge cases and run final checks.

**Recommended Git checkpoints:** commit after the cart store works, after the wishlist store works, after the cart/wishlist pages work, and after checkout passes QA. Use clear messages such as `feat: add persistent cart store`, `feat: add wishlist actions and persistence`, `feat: build cart and wishlist pages`, and `feat: implement guest checkout flow`.

---

## Phase 2 completion criteria

Phase 2 is complete when:

- [ ] Cart state is global, persistent, and correctly calculated.
- [ ] Wishlist state is global, persistent, and prevents duplicates.
- [ ] Product actions, header indicators, cart, and wishlist all use the same stores.
- [ ] Cart and wishlist pages have populated and empty states.
- [ ] Guest checkout includes validated shipping, review, and confirmation steps.
- [ ] Cart is cleared only after a confirmation snapshot is created.
- [ ] New UI and validation messages work in English and Arabic.
- [ ] RTL/LTR, keyboard access, responsive layout, and hydration have been checked.
- [ ] TypeScript, lint, and production build have been run and results recorded.

## Notes for the next phase

Phase 3 will add DummyJSON login, token/session handling, localized authentication errors, and header account state. Keep the guest checkout independent of authentication so auth can be added without redesigning the commerce flow.
