# Netcradus Platform: Component Architecture & Guidelines

## 1. Component Categorization Matrix

All frontend components are organized into explicit architectural categories to enforce separation of concerns, high reusability, and clean dependency graphs:

| Directory | Scope & Responsibility | Typical Boundary | Example Components |
| :--- | :--- | :--- | :--- |
| `components/layout/` | Structural page scaffolding, headers, footers, responsive container wrappers. | Server (with isolated Client interactive leaves). | `Header.tsx`, `Footer.tsx`, `PageContainer.tsx`, `StickyNavContainer.tsx` |
| `components/navigation/` | Primary navigation links, dropdown menus, mobile navigation drawer, table of contents. | Client (requires disclosure state, keyboard focus traps). | `Navbar.tsx`, `MegaMenu.tsx`, `MobileDrawer.tsx`, `Breadcrumb.tsx` |
| `components/common/` | Reusable design system primitives (buttons, badges, inputs, dialogs, cards). | Mixed (Buttons & Inputs often Client; Badges & Cards Server). | `Button.tsx`, `Badge.tsx`, `Card.tsx`, `Modal.tsx`, `Tooltip.tsx` |
| `components/sections/` | Pre-composed marketing and informative sections composed of primitives. | Server Component by default. | `HeroSection.tsx`, `EcosystemOverview.tsx`, `SecurityIntelligence.tsx`, `CtaSection.tsx` |
| `components/products/` | Interactive product displays, telemetry terminals, architecture explorers, spec matrices. | Client leaves embedded in Server sections. | `ProductCard.tsx`, `ProductTerminal.tsx`, `ArchitectureExplorer.tsx`, `FeatureMatrix.tsx` |
| `components/animations/` | Reusable motion wrappers, reveal components, smooth scroll providers. | Client Component. | `MotionWrapper.tsx`, `TextReveal.tsx`, `StaggerCards.tsx`, `SmoothScroll.tsx` |
| `components/forms/` | User input collection, validation feedback, async submission handling. | Client Component. | `ContactForm.tsx`, `DemoRequestForm.tsx`, `NewsletterForm.tsx` |

---

## 2. Server vs Client Component Checklist

Before creating or editing any component, run through this architectural checklist:

- [ ] Does this component need state (`useState`, `useReducer`)?
  - *If NO*: Keep as Server Component.
  - *If YES*: Add `"use client"` directive at line 1.
- [ ] Does this component listen to DOM events (`onClick`, `onKeyDown`, `onSubmit`)?
  - *If NO*: Keep as Server Component.
  - *If YES*: Add `"use client"`.
- [ ] Does this component access browser-only globals (`window`, `document`, `navigator`)?
  - *If NO*: Keep as Server Component.
  - *If YES*: Add `"use client"`.
- [ ] Can this component be refactored into a static Server container wrapping a small interactive Client leaf?
  - *Golden Rule*: Always prefer passing Server Component children into Client providers via the `children` prop.

---

## 3. TypeScript & Interface Standards

1. **Explicit Interface Declarations**: Every component must declare an explicit `interface` matching its name (e.g. `interface ButtonProps`). Never use anonymous inline object types for props.
2. **HTML Attribute Inheritance**: When authoring primitive wrappers, extend standard React HTML element attributes:
   ```typescript
   export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
     variant?: "primary" | "secondary" | "outline" | "ghost";
     size?: "sm" | "md" | "lg";
     isLoading?: boolean;
   }
   ```
3. **No `any` Types**: Prohibit `any`. Use `unknown`, generic parameters, or discriminate unions.

---

## 4. Accessibility (a11y) & WCAG Compliance Standards

- **Semantic Landmark Tags**: Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` rather than generic `<div>` soup.
- **Focus Indicators**: Every interactive control must display a visible, high-contrast focus ring (`focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2`).
- **Screen Reader Support**:
  - Non-text controls (e.g. icon buttons) must include `aria-label` or visually hidden screen reader text (`<span className="sr-only">Close</span>`).
  - Decorative elements and background SVGs must include `aria-hidden="true"`.
- **Keyboard Navigation**:
  - Modals and drawers must trap focus while open and restore focus to the trigger on close.
  - Dropdowns must open and navigate on `Enter`, `Space`, `ArrowUp`, and `ArrowDown` keys, and close on `Escape`.
