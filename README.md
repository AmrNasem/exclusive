<div align="center">

# 🛍️ Exclusive

**A responsive, bilingual e-commerce storefront built with the Next.js App Router**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[**Live Demo**](https://exclusive-task.vercel.app) · [**Repository**](https://github.com/AmrNasem/exclusive)

</div>

---

## Overview

Exclusive is a localized storefront with English (LTR) and Arabic (RTL) support. It covers public catalog pages, authentication, persistent cart and wishlist, and a validated checkout flow, all backed by a mock API service layer.

## ✨ Features

| Area | Highlights |
| --- | --- |
| **Internationalization** | Locale-prefixed routing, RTL/LTR layouts, localized navigation and content |
| **Catalog** | Category browsing, product details, search and filtering |
| **Accounts** | Signup, login, session restoration and logout |
| **Shopping** | Persistent cart and wishlist |
| **Checkout** | Shipping validation and order confirmation |
| **Resilience** | Loading, empty, error and 404 states, plus fallback catalog data |
| **SEO** | Localized metadata, hreflang, sitemap, robots.txt and JSON-LD |

## 🧰 Tech Stack

| Purpose | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Localization | `next-intl` |
| State | Zustand |
| Forms and validation | React Hook Form, Zod |
| Data | DummyJSON |

## 🚀 Getting Started

**Prerequisites:** Node.js 20.9 or later and npm.

```bash
git clone https://github.com/AmrNasem/exclusive.git
cd exclusive
npm install
```

Create a `.env.local` file in the project root:

```dotenv
NEXT_PUBLIC_API_URL=https://dummyjson.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

| Variable | Required | Description |
| --- | :---: | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Base URL for product and category requests |
| `NEXT_PUBLIC_APP_URL` | Yes | Public origin for canonical URLs, sitemap, Open Graph and JSON-LD. A configured fallback is used if unset |

Then start the development server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run linting |
| `npx tsc --noEmit` | Type-check the project |

## 📁 Project Structure

```text
app/
  [locale]/       Locale-prefixed pages and layouts
  layout.tsx      Root HTML, fonts, providers and base metadata
  sitemap.ts      Public and dynamic sitemap entries
  robots.ts       Crawling rules
components/       Reusable UI and feature components
providers/        Internationalization, auth, toast and checkout providers
store/            Zustand cart, wishlist and auth state
services/         API and action-oriented service functions
lib/              SEO, data, validation and utilities
i18n/             Locale routing and next-intl configuration
messages/         English and Arabic translations
public/           Images and static assets
types/            Shared domain types
```

## 🧠 Architecture Decisions

- Public and authentication routes use separate App Router layouts.
- Locale paths are always prefixed (`/en`, `/ar`), with English as the default.
- The HTML `lang` and `dir` attributes follow the active locale.
- Cart and wishlist persist in local storage through Zustand.
- Fallback catalog data keeps key pages usable when the external API is unavailable.

To add or update copy, edit both `messages/en.json` and `messages/ar.json`.

## 🔍 SEO

- Localized titles, descriptions, Open Graph and Twitter metadata
- Canonical URLs and `hreflang` alternates (`en`, `ar`, `x-default`)
- `/sitemap.xml` with localized static, category and product routes
- `/robots.txt` that excludes authentication, cart, wishlist, checkout and account routes
- `Product` JSON-LD on product pages and `BreadcrumbList` JSON-LD on product and category pages, verified with Google's Rich Results Test

## 📊 Lighthouse Reports

### English (`/en`)

| Desktop | Mobile |
| :---: | :---: |
| <img src="public/images/lighthouse/desktop-en.png" alt="Lighthouse report, English desktop" width="420"> | <img src="public/images/lighthouse/mobile-en.png" alt="Lighthouse report, English mobile" width="420"> |

### Arabic (`/ar`)

| Desktop | Mobile |
| :---: | :---: |
| <img src="public/images/lighthouse/desktop-ar.png" alt="Lighthouse report, Arabic desktop" width="420"> | <img src="public/images/lighthouse/mobile-ar.png" alt="Lighthouse report, Arabic mobile" width="420"> |

> Scores vary with network conditions, infrastructure, device emulation and API availability.

## ☁️ Deployment

The app is deployed on Vercel at **[exclusive-task.vercel.app](https://exclusive-task.vercel.app)**.

To deploy your own copy:

1. Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_URL` (your HTTPS URL).
2. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`.
3. Deploy to Vercel or another Node.js host.
4. Verify both locales, authentication, API requests, metadata, `/sitemap.xml` and `/robots.txt`.

## ⚠️ Known Limitations

- **Demo data:** products and authentication come from DummyJSON.
- **Authentication:** suitable for demonstration and testing, not production security.
- **Client-side commerce:** cart and wishlist live in the browser. Checkout takes no payment and stores no order.
- **Fallback data:** static content may differ from the live API.
- **Translations:** catalog translation relies on an external service and may show fallback text if it fails.