# Phase 3 — Auth and Quality (Day 3)

## Goal

Implement authentication using DummyJSON, persist the user's session, update the shared header based on authentication state, and improve the storefront's accessibility, error handling, and overall UI quality.

Follow the existing Next.js App Router, TypeScript, `next-intl`, and Zustand architecture. Reuse existing components and patterns instead of rewriting working features.

## Step 1 — Authentication Service and Login Page

- Define the required auth types:
  - `LoginCredentials`
  - `AuthResponse`
  - `AuthUser`
- Create an authentication service using DummyJSON:
  - `POST https://dummyjson.com/auth/login`
  - Handle the returned user data, `accessToken`, and `refreshToken`.
- Handle invalid credentials, network failures, and unexpected API responses.
- Implement a localized login page within the existing locale-aware routing structure.
- Build a username/password form using the existing React Hook Form and Zod setup.
- Add required-field validation and localized validation messages.
- Show loading states and prevent duplicate submissions.
- On successful login, update the auth state and navigate to an appropriate page.

Done when: users can log in through DummyJSON, with proper validation and loading/error/success feedback.

## Step 2 — Auth State, Persistence, and Header

- Create a Zustand auth store containing:
  - User information.
  - `accessToken` and `refreshToken`.
  - Authentication state.
- Persist the session using the existing persistence approach.
- Handle session restoration safely without accessing browser storage during server rendering.
- Handle missing or invalid stored data gracefully.
- Update the shared header:
  - Logged out: display the Login link/button.
  - Logged in: display the user's name or username.
  - Add an account dropdown containing available user information and a Logout action.
- Ensure the dropdown supports keyboard navigation and works in both LTR and RTL layouts.
- Implement logout to clear the store and persisted session.

Important: Token persistence in browser storage is acceptable for this demo project, but it is not equivalent to secure, server-managed authentication. Do not claim production-grade security or invent user information that DummyJSON does not return.

Done when: authentication state survives refresh, the header reflects the correct state, and logout clears the session.

## Step 3 — Localization, UI States, and Accessibility

- Add matching auth message keys to `messages/en.json` and `messages/ar.json`.
- Include localized:
  - Form labels and buttons.
  - Validation messages.
  - Login/logout success messages.
  - Invalid credentials and network errors.
- Use `useTranslations("Auth")` in UI components.
- Keep translated messages out of API services and Zustand stores.
- Review existing pages and improve:
  - Loading states for product lists and async actions.
  - Empty states for cart, wishlist, and product/category results.
  - Success/error feedback for user actions.
  - Disabled states to prevent duplicate submissions.
  - Image fallback behavior.
- Improve accessibility:
  - Semantic HTML and proper heading structure.
  - Accessible form labels and validation messages.
  - Keyboard navigation and visible focus styles.
  - Accessible dropdown interactions.
- Verify responsive layouts and Arabic RTL alignment.

Done when: important user journeys have clear feedback and accessible, responsive layouts in both languages.

## Step 4 — Error Handling and Recovery

- Add or review the appropriate Next.js error UI:
  - `error.tsx` for route-level runtime errors.
  - `global-error.tsx` if a global fallback is needed.
  - `not-found.tsx` if not already implemented.
- Provide user-friendly error messages and a Retry action where appropriate.
- Localize error UI and support RTL.
- Handle expected API errors within their respective features rather than relying on error boundaries.
- Avoid silently swallowing errors.
- Keep useful development diagnostics without exposing technical details to users.

Done when: unexpected rendering errors have a recovery UI, and expected API failures are handled appropriately.

## Step 5 — Final Testing and Quality Checks

### Authentication

- Test login with valid DummyJSON credentials.
- Test invalid credentials.
- Test network failure.
- Verify the header updates after login.
- Refresh and verify session restoration.
- Logout and verify session clearing.

### Commerce regression

- Test adding/removing cart and wishlist items.
- Test updating cart quantities.
- Verify Phase 2 persistence still works.
- Verify checkout and order-confirmation behavior remains unchanged.
- Check empty cart and wishlist states.

### Quality

- Verify English and Arabic translations.
- Test keyboard navigation.
- Check mobile, tablet, and desktop layouts.
- Verify Arabic RTL behavior.
- Check browser console for avoidable errors and React warnings.
- Run lint and TypeScript checks.

## Phase 3 Completion Criteria

Phase 3 is complete when:

1. Login works through DummyJSON in both locales.
2. Authentication state is persisted and restored after refresh.
3. The header reflects the authenticated state and provides an account dropdown.
4. Logout clears the local session.
5. Auth messages and important UI feedback are localized.
6. Main pages have appropriate loading, empty, and error states.
7. The application is accessible and responsive in LTR and RTL.
8. Unexpected errors have a recovery UI.
9. Phase 2 functionality remains intact, and lint/TypeScript checks pass.