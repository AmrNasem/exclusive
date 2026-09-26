# AGENTS.md

## Project

This is a Next.js frontend implementation based on a provided Figma design.

The Figma design is the visual source of truth. The implementation should follow the existing project architecture and avoid unnecessary abstractions or dependencies.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS

## General Rules

- Inspect the existing implementation before making changes.
- Reuse existing components, utilities, and design tokens whenever possible.
- Do not introduce a new dependency unless it is necessary and justified.
- Do not implement features that are outside the current task.
- Keep components reusable when the same UI pattern appears more than once.
- Prefer simple, maintainable solutions over premature abstractions.
- Preserve existing behavior when modifying components.

## Next.js

- Use the App Router.
- Prefer Server Components by default.
- Use Client Components only when client-side interactivity or browser APIs require them.
- Use Next.js built-in functionality whenever it is appropriate.

### Navigation

- Use `Link` from `next/link` for internal navigation.
- Do not use `<a>` for internal application routes.
- Use regular `<a>` elements for external URLs when appropriate.

### Images

- Use `Image` from `next/image` for application images.
- Do not use raw `<img>` elements for images unless there is a specific technical reason.
- Provide meaningful `alt` text for informative images and appropriate empty alt text for purely decorative images.
- Follow Next.js image optimization practices.

## Styling

- Use Tailwind CSS following the existing project conventions.
- Reuse design tokens instead of introducing arbitrary values.
- Avoid hardcoded colors, spacing, typography, radii, or shadows when an equivalent project token exists.
- Do not add custom CSS when Tailwind or an existing project utility can reasonably handle the requirement.
- Follow mobile-first responsive design.
- Preserve the spacing, sizing, typography, colors, and alignment from the Figma design.

## Design System

- Figma is the source of truth for visual values.
- Before implementing a new UI section, inspect the relevant Figma nodes using the Figma MCP when available.
- Prefer existing project tokens over creating new values.
- If a required value does not exist in the current token system, extract it from Figma rather than guessing.
- Keep reusable design values centralized.

## Internationalization

- The application supports English (`en`) and Arabic (`ar`).
- Locale-aware routing must be preserved for all localized pages.
- Arabic pages must use RTL and English pages must use LTR.
- Do not hardcode user-facing text when it should be translated.
- Keep translation content separate from UI components.
- Use the project's established i18n solution consistently.

## Figma Implementation Workflow

When implementing a Figma section:

1. Inspect the relevant Figma nodes.
2. Identify layout, dimensions, spacing, typography, colors, assets, and responsive behavior.
3. Check whether existing tokens or components can be reused.
4. Implement the section.
5. Compare the result with the Figma design.
6. Fix significant visual differences.
7. Verify responsive behavior.
8. Run the relevant checks/build before finishing.

## Scope Discipline

- Only modify files necessary for the requested task.
- Do not refactor unrelated code.
- Do not redesign the Figma specification.
- Do not add speculative features.
- If an implementation decision is ambiguous and materially affects the architecture, explain the decision before making a large change.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
