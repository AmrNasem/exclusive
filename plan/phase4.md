# Phase 4 — SEO, Documentation & Delivery

**Goal:** Complete SEO implementation, document the project, prepare deployment, and perform final QA.

## 1. SEO Implementation

### Metadata
- [ ] Configure `metadataBase` using the production URL.
- [ ] Add localized titles and descriptions for all public pages using Next.js Metadata API.
- [ ] Add localized Open Graph and Twitter metadata.
- [ ] Set canonical URLs for localized pages.
- [ ] Add `hreflang` alternate links for English and Arabic pages, including `x-default`.
- [ ] Ensure the correct `lang` and `dir` attributes are set for each locale.

### Sitemap & Robots
- [ ] Create `sitemap.ts` with all public English and Arabic routes.
- [ ] Include dynamic product and category routes.
- [ ] Add `robots.ts` and reference the sitemap.
- [ ] Prevent indexing of private or irrelevant pages (e.g. account, cart, checkout).

### Structured Data
- [ ] Add JSON-LD `Product` schema to product detail pages.
- [ ] Include product name, image, description, price, currency, and availability where applicable.
- [ ] Add `BreadcrumbList` schema to product and category pages.
- [ ] Verify structured data using Google's Rich Results Test.

## 2. Documentation

Complete `README.md` with:

- [ ] Project overview and main features.
- [ ] Tech stack and important technical decisions.
- [ ] Installation and local development instructions.
- [ ] Environment variables and configuration.
- [ ] Project structure overview.
- [ ] SEO implementation checklist.
- [ ] Known limitations and tradeoffs (including mock API behavior).
- [ ] Lighthouse screenshots for EN/AR on desktop/mobile.

## 3. Deployment Preparation

- [ ] Verify the production build locally using `npm run build`.
- [ ] Configure required environment variables in Vercel.
- [ ] Connect the GitHub repository to Vercel.
- [ ] Deploy the project.
- [ ] Verify production routes, authentication, and API requests.
- [ ] Check that metadata, sitemap, robots.txt, and canonical URLs use the production domain.

## 4. Final QA & Cleanup

### Functional Testing
- [ ] Test all pages and navigation in both languages.
- [ ] Verify language switching and RTL/LTR behavior.
- [ ] Test login, logout, and session restoration.
- [ ] Test cart and wishlist operations.
- [ ] Complete the checkout flow and verify order confirmation.
- [ ] Test form validation and error messages.
- [ ] Verify loading, empty, error, and 404 states.

### UI & Accessibility
- [ ] Test responsive layouts on mobile, tablet, and desktop.
- [ ] Check keyboard navigation and visible focus states.
- [ ] Verify semantic HTML, labels, and accessible controls.
- [ ] Check images, broken links, console errors, and hydration warnings.

### Performance & SEO
- [ ] Run Lighthouse on desktop and mobile.
- [ ] Test both English and Arabic versions.
- [ ] Aim for an SEO score of 90+.
- [ ] Review performance and accessibility scores.
- [ ] Fix critical issues found during testing.

### Final Cleanup
- [ ] Remove unused code, imports, and dependencies.
- [ ] Fix TypeScript and ESLint errors.
- [ ] Verify the final production build.
- [ ] Review Git history and ensure all changes are committed.
- [ ] Update README with the final deployment URL.

---

## Definition of Done

- [ ] All required SEO features are implemented.
- [ ] README contains complete setup and verification instructions.
- [ ] The application is successfully deployed to Vercel.
- [ ] Core functionality works in English and Arabic.
- [ ] Lighthouse SEO score is 90+ on desktop and mobile in both languages.
- [ ] No critical build, runtime, or console errors remain.