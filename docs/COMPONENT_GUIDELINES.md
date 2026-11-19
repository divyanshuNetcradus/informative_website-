# Netcradus Component Architecture & Guidelines

## 1. Component Taxonomy & Directory Map

All frontend components are structured into modular categories ensuring strict separation of concerns, high reusability, and clean dependency boundaries:

```
src/components/
├── common/                # Reusable design system primitives
│   ├── BrandLogo.tsx      # Official trademark logo with light/dark surface adapter
│   ├── Button.tsx         # Primary (Orange), Secondary, Outline, Ghost, Dark buttons
│   ├── Badge.tsx          # Status, telemetry, and category badges with micro-dots
│   ├── Card.tsx           # Standard, secondary, and dark container cards
│   ├── Input.tsx          # Accessible form input with label and validation state
│   ├── SectionHeading.tsx # Section header with kicker, title, and description
│   └── index.ts           # Barrel export
│
├── layout/                # Structural layout elements
│   ├── Navbar.tsx         # Light navigation with dark brand logo panel & CTA
│   └── Footer.tsx         # High-contrast charcoal footer with full site index
│
├── animations/            # Motion and GSAP animation primitives
│   ├── ButtonInteraction.tsx # Interactive button with Motion micro-physics
│   ├── SmoothScroll.tsx      # Lenis inertia scroll synchronized with GSAP ticker
│   ├── MotionWrapper.tsx     # Declarative fade, slide, and scale wrapper
│   ├── StaggerCards.tsx      # Staggered container and item revealers
│   ├── TextReveal.tsx        # Word-by-word staggered typography revealer
│   ├── ParallaxImage.tsx     # GSAP ScrollTrigger controlled image parallax
│   └── index.ts              # Animation exports
│
└── forms/                 # Form components with embedded Zod validation
    ├── ContactForm.tsx    # Technical inquiry form with Zod schema validation
    └── NewsletterForm.tsx # Subscription form with inline feedback
```

---

## 2. Core Shared Components Specification

### 2.1 BrandLogo (`src/components/common/BrandLogo.tsx`)
```typescript
interface BrandLogoProps {
  variant?: "panel" | "bare"; // "panel" renders charcoal badge; "bare" renders plain image
  size?: "sm" | "md" | "lg";   // sm: 120px, md: 152px, lg: 200px
  className?: string;
  asLink?: boolean;           // Wraps in Next.js Link to "/" (default: true)
}
```
- **Rule**: Must always reference `/brand/netcradus-logo.png`.
- **Panel Mode**: Used on light backgrounds to ensure white `NETCR` text is 100% visible inside a sleek `#111318` charcoal capsule.

### 2.2 Button (`src/components/common/Button.tsx`)
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
```
- **Primary**: Brand Orange (`#FF7700`) with white text and hover state (`#E96800`).
- **Secondary**: Crisp white surface with subtle border (`#E3E7EC`).
- **Dark**: Deep charcoal surface (`#111318`) with white text.

### 2.3 Badge (`src/components/common/Badge.tsx`)
```typescript
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "brand" | "success" | "warning" | "error" | "dark";
  size?: "sm" | "md";
  dot?: boolean; // Renders 6px status micro-dot
}
```
- Formatted in `font-mono uppercase text-xs` for technical credibility.

### 2.4 Card (`src/components/common/Card.tsx`)
```typescript
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "dark";
  interactive?: boolean; // Enables hover elevation and border transition
}
```
- Includes compound helper exports: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.

---

## 3. Server Component vs Client Component Boundaries

To maintain minimal JavaScript bundle footprints and instant First Contentful Paint:

1. **Server Components by Default**:
   - `Card.tsx`, `Badge.tsx`, `SectionHeading.tsx`, `BrandLogo.tsx` (when static), `Footer.tsx`.
   - Never mark these as `"use client"`.
2. **Client Components at Interactive Leaves**:
   - `Button.tsx` (event handling), `Navbar.tsx` (mobile toggle state), `Input.tsx` (ref forwarding), `ContactForm.tsx` (form submission), animation wrappers (`MotionWrapper.tsx`, `SmoothScroll.tsx`).

---

## 4. Accessibility (a11y) & WCAG 2.2 Standards

- **Color Contrast**: All primary text (`#17191D`) on white (`#FFFFFF`) achieves a contrast ratio of `14.8:1` (exceeding WCAG AAA `7:1`).
- **Focus Indicators**: Every interactive control features high-contrast visible focus rings:
  `focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2`.
- **Keyboard Navigation**: Navbar mobile drawers and dropdowns support full keyboard focus traps and close on `Escape`.
- **Non-Text Content**: The official logo image includes descriptive alt text (`alt="Netcradus"`), and decorative icons use `aria-hidden="true"`.
