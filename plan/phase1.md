# Phase 1 — Foundation (Day 1)

## Objective

In this first phase, we will set up the application foundation so the rest of the project can be built on top of a clean, scalable, and multilingual structure. The main goal is to establish the project shell, routing, layout, styling system, and the basic page structure for the e-commerce app.

## What we will build in this phase

### 1. App shell and shared layout

We will create the main app structure that every page will use:

- shared header
- shared footer
- global layout wrapper
- container spacing and reusable UI shell

This includes:

- setting up the root layout
- adding the top-level page structure
- making sure pages share a consistent visual system
- preparing the app for language switching and RTL support

### 2. Locale-aware routing

Since the project needs English and Arabic, Phase 1 will introduce the locale-based routing structure.

We will define:

- `en` as the default language
- `ar` as the Arabic locale
- route structure that supports both languages cleanly
- a language switcher in the header

We will also make sure the generated routes support:

- localized URLs
- correct page rendering per locale
- metadata and SEO tags that match the current language

### 3. RTL/LTR support

We will implement the app so it can switch between English (LTR) and Arabic (RTL) without breaking layout.

This includes:

- adding a locale-aware `dir` attribute
- handling text alignment consistently
- creating direction-aware utility usage where needed
- ensuring the layout remains visually correct in both directions

We will also make sure the design system is prepared for:

- right-to-left spacing and alignment
- locale-specific styling rules
- future pages that need clean translation support

### 4. Global styling system

We will replace the starter styling with a clean Tailwind-based design foundation.

This includes:

- base theme colors
- typography scales
- reusable spacing patterns
- buttons, cards, inputs, and container styles
- basic responsive behavior

The visual goal is to create a polished starting point for the rest of the app so later phases can focus on functionality rather than rebuilding the visual base.

### 5. Home page foundation

The home page will be built in a structured way so it can later evolve into a full marketing and storefront landing page.

In Phase 1, we will implement:

- hero section (A banner-like section that contains a slider of vouchers with the off percent, a list of links of the categories like browse by category list [around 25% width of the section])
- Flash Sales section
- Browser By Category
- Best Selling Products

This page will also serve as the first place where we validate:

- locale handling
- responsive design
- the shared layout and UI components

### 6. Product listing page structure

We will create the initial structure for category and product browsing pages.

This includes:

- product grid layout
- category-based page route structure
- product summary cards
- sorting controls placeholder or UI shell
- loading and empty-state structure for later use

The listing page is important because it becomes the base for the catalog experience in later phases.

### 7. Product detail page skeleton

We will create the product detail page route structure so the product page can later be filled with full data, actions, related items, and SEO metadata.

In this phase, the page will include:

- image area placeholder
- product title and price placeholders
- description section
- CTA buttons for cart and wishlist
- related product section skeleton

This gives us a clear place to plug in real product data in the next phase.

### 8. Core SEO foundation

Even though the full SEO work is planned for Phase 4, Phase 1 will establish the base architecture needed for proper metadata and localization.

We will prepare:

- route-level metadata patterns
- shared helpers for page titles and descriptions
- reusable SEO structure for future pages
- language-aware metadata conventions

This is important because SEO should be built in from the beginning, not added at the end in a rushed way.

## How we will do it

### Step 1: Build the app shell

We will start by creating the main page wrapper and shared UI structure.

Tasks:

- set up root layout
- add header, footer, and main content area
- keep the design consistent across all pages
- make sure the layout can support both LTR and RTL directions

### Step 2: Add locale support

We will implement the base internationalization structure.

Tasks:

- add locale-aware route structure
- use the language switcher in the header
- store the selected locale in a persistent way
- prepare locale-specific page rendering logic

### Step 3: Add RTL/LTR styling foundation

We will update the styling system to support both directions.

Tasks:

- add direction-aware classes where needed
- ensure spacing and alignment behave correctly in Arabic
- adjust layout components to support both axes properly

### Step 4: Create reusable UI components

We will create the small reusable building blocks that all later pages will use.

Examples:

- buttons
- cards
- section headings
- category tiles
- product cards
- forms and inputs

This reduces repeated code and keeps the app consistent.

### Step 5: Build the home page

We will turn the initial empty home page into a storefront-like landing page.

Tasks:

- hero section (A banner-like section that contains a carousel slider of vouchers with the off percentage, a list of links of the categories like browse by category list [around 25% width of the section])
- Flash Sales section
- Browser By Category
- Best Selling Products
- "Enhance your music experience" banner
- Explore our products section
- New Arriabal grid
- consistent spacing and typography

### Step 6: Build route skeletons for catalog pages

We will create the route-level structure for:

- home
- category pages
- product detail pages

This gives the app its main content architecture early and helps the next phase move faster.

### Step 7: Prepare SEO helpers

We will set up the foundation for metadata so later pages can receive localized titles, descriptions, and structured page data.

Tasks:

- define metadata conventions
- create reusable helpers for page metadata
- box in structure for future localized SEO tags

## Expected result at the end of Phase 1

By the end of Phase 1, the app should have:

- a clean shared layout
- English + Arabic route structure
- working RTL/LTR support
- a polished home page
- product listing and product detail page skeletons
- reusable UI foundation
- metadata-ready architecture for later SEO work

This means the app is no longer just a starter project — it becomes a real storefront foundation that Phase 2 can build on.

## Deliverables for Phase 1

- Updated root layout and shared app shell
- Locale-aware page structure
- Working language switcher
- RTL/LTR compatible styling
- Home page with hero, categories, and product preview
- Basic category and product page routes
- Reusable UI component foundation
- Metadata and SEO structure prepared for later phases

## Success criteria for Phase 1

Phase 1 is successful when:

- the app loads correctly in both English and Arabic
- the layout works in both LTR and RTL modes
- home, category, and product routes exist
- the project has a clean reusable component foundation
- the app is ready for the commerce logic in Phase 2
