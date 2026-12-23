# E-commerce Project Plan

## Goal
Build a small multi-page Next.js + TypeScript e-commerce mini site with App Router, English + Arabic support, RTL handling, cart, wishlist, checkout, auth, SEO, and responsive accessible UI.

## Project Phases

### Phase 1 — Foundation (Day 1)
- Set up the app shell and shared layout
- Implement locale-aware routing and language switcher
- Add RTL/LTR support and global styling
- Build the home page and base UI components
- Create the product listing and product detail page structure
- Set up core SEO foundations and metadata helpers

### Phase 2 — Commerce Flow (Day 2)
- Implement cart state and persistence
- Implement wishlist state and persistence
- Build the cart page and wishlist page
- Build checkout page with step-based flow
- Add form validation and review/order confirmation states
- Connect product actions to the store

### Phase 3 — Auth and Quality (Day 3)
- Implement login page and FakeStoreAPI auth flow
- Store token/session and update header user state
- Add account dropdown and localized auth messages
- Improve accessibility, loading states, empty states, and UI polish
- Add error boundaries and robust client-side handling

### Phase 4 — SEO, Docs, and Delivery (Day 4)
- Add localized metadata, sitemap, robots.txt, canonical URLs, and hreflang
- Implement JSON-LD structured data for products and breadcrumbs
- Complete README with setup, tech choices, SEO checklist, and verification notes
- Prepare deployment flow for Vercel
- Run final QA, Lighthouse checks, and cleanup

## Notes
- Scope starts as an MVP core shopping flow, then expands into polish, docs, and deployment prep.
- Product data will use FakeStoreAPI with a local Arabic overlay for translated labels and categories.
- Zustand will be the main global state solution, with Context used only where necessary.
- Guest checkout will be supported.
- Auth will use FakeStoreAPI endpoints when available, with graceful frontend handling if the API is inconsistent.