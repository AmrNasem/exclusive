# Project Instructions

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- App Router

## Design Source

The Figma design is the source of truth for visual implementation.

Use the Figma MCP to inspect the design before implementing UI.

## Design Tokens

- Extract existing colors, typography, spacing, radii, shadows, and other reusable design values from Figma.
- Store reusable tokens in the project's global styling/token system.
- Prefer existing tokens over hardcoded values.
- Do not invent design values when the corresponding value exists in Figma.
- Avoid arbitrary Tailwind values unless the Figma design requires a value that is not represented by an existing token.

## Components

- Build reusable components for repeated UI patterns.
- Do not duplicate components when an existing component can be reused.
- Keep components focused and maintainable.

## Figma Implementation

When implementing a Figma section:

1. Inspect the relevant Figma nodes using Figma MCP.
2. Identify dimensions, spacing, typography, colors, and responsive behavior.
3. Reuse existing project tokens.
4. Implement the component.
5. Compare the implementation against the Figma design.
6. Fix visual differences before moving to the next section.

## Current Implementation Phase

Start with:

- Design token extraction
- Header
- Footer

Do not implement unrelated sections unless explicitly requested.