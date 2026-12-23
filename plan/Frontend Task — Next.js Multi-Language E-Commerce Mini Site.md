## **Objective**

Build a small multi-page **Next.js \+ TypeScript** e-commerce mini site that demonstrates:

- Next.js **App Router** (routing, layouts, server/client components)

- **Multi-language support (English \+ Arabic)** with **RTL handling**

- Cart, wishlist, checkout flows

- Strong **SEO implementation**

- Responsive and accessible UI

[Figma File](https://www.figma.com/design/FCKSpTqNLbwDOOimvqDdXL/Full-E-Commerce-Website-UI-UX-Design--Community-?node-id=1-3&t=bI3qUGCkiB1L88Tx-1)

---

## **Tech Requirements**

- **Framework:** Next.js (App Router) \+ TypeScript

- **Styling:** Tailwind CSS, must support RTL for Arabic

- **i18n:** Use `next-intl` (Recommended for App Router)

- **State Management:** Local state, Context API, Zustand, or Redux Toolkit

- **Forms & Validation:** React Hook Form \+ Zod/Yup

- **Data:** use [https://fakestoreapi.com/](https://fakestoreapi.com/) for dynamic data

- **SEO:** Next.js Metadata API \+ multilingual SEO best practices

## **Pages & Features**

### **1\. Home (`/`)**

- Hero section with CTA

- Featured categories

- Product grid preview

- SEO: `<h1>`, localized meta tags

### **2\. Category (`/category/[slug]`)**

- Product grid filtered by category

- Sorting (price asc/desc)

- SEO: Canonical \+ localized metadata

### **3\. Product (`/product/[id]`)**

- Product image, name, price, description

- Add to Cart / Wishlist

- Related products (same category)

- SEO: JSON-LD `Product` schema with offers

### **4\. Cart (`/cart`)**

- List items with update/remove

- Subtotal

- Proceed to Checkout

**5\. Cart (`/wishlist`)**

\- View saved wishlist items with an option to move items to Cart

### **6\. Checkout (`/checkout`)**

- **Step 1:** Shipping form (validated, localized)

- **Step 2:** Review order

- **Success:** Clear cart \+ show confirmation

### **7\. Auth**

- Integrate with FakeStoreAPI authentication endpoints (refer to FakeStoreAPI Documentation for credentials and endpoints).
- Client-side form validation with localized error messages.
- After successful login → Store token/session and update header with user state / Account dropdown.

### **8\. Static Pages**

- About, Contact (form with validation)

- 404 page with link back home

---

##

##

##

##

##

##

## **Multi-Language Requirements**

- Languages: **English (default)** \+ **Arabic (RTL)**

- Language switcher (EN | AR) in header

- Store preference in cookie

- Localized metadata, UI strings, validation messages

- SEO:
  - `<html lang="en">` and `<html lang="ar">`

  - `<link rel="alternate" hreflang="x">` tags

  - Localized sitemap

Note on FakeStoreAPI & i18n: Since FakeStoreAPI only provides English data, you can either:

\- Fall back to English product details while keeping the UI surrounding them in Arabic.

\- Create a local translation map/mock overlay for product categories/titles in Arabic. (Bonus points for handling this gracefully).

##

##

##

##

##

## **SEO Requirements**

- Metadata API for localized titles/descriptions

- OG/Twitter meta tags localized

- Structured Data: Product \+ BreadcrumbList

- Sitemap includes EN \+ AR routes

- Robots.txt

- Lighthouse SEO score ≥ 90 (Desktop \+ Mobile, both languages)

## **Deliverables**

- **GitHub repo** with clear commit history

- **README.md** including:
  - Setup & run instructions

  - Tech choices & tradeoffs

  - SEO checklist (tick items implemented)

  - Lighthouse screenshots (EN & AR, desktop & mobile)

- **(Bonus)** Deployed version on Vercel understanding the deployment flow

##

## **Evaluation Rubric (100 pts)**

| Area                            | Details                                                                                                          | Pts |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --- |
| **Next.js \+ TS**               | App Router, layouts, dynamic routes, strict TS types (no any), server vs. client component balance               | 15  |
| **Architecture & Code Quality** | Modular folder structure, separation of UI vs. business logic (custom hooks), clean code & DRY principles        | 15  |
| **Multi-language**              | 18n routing/middleware, EN/AR translations, seamless RTL/LTR layout support                                      | 15  |
| **State & forms**               | Cart/wishlist persistence, form validation (e.g., Zod \+ React Hook Form), proper server/client state management | 15  |
| **SEO**                         | Dynamic Metadata, OpenGraph, hreflang, JSON-LD structured data, dynamic sitemap.xml, canonical URLs              | 10  |
| **Accessibility**               | Semantic HTML, ARIA attributes, keyboard navigation, focus management, color contrast                            | 10  |
| **Performance**                 | Next/Image optimization, lazy loading, Suspense/streaming, Lighthouse score ≥ 90                                 | 10  |
| **UI polish**                   | Responsive design, consistent styling, language toggle, loading skeletons & error boundaries                     | 10  |

**Important Note Before You Begin:**

Think before you code. We prioritize thoughtful architectural planning, state management strategy, and system design over rushed implementation. Take time to structure your approach before writing a single line of code.
