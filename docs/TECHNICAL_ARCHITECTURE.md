# Netcradus Platform: Technical Architecture Document

## 1. Core Technology Stack Specification

| Layer | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js App Router | `16.4.x` | Modern server-first rendering, streaming RSC, nested layouts, optimal Core Web Vitals. |
| **Runtime & Library** | React | `19.3.x` | React Server Components, Actions, fine-grained concurrency, latest hooks. |
| **Language** | TypeScript | `6.0.x` | Strict end-to-end type safety, schema generation, robust compile-time guarantees. |
| **Styling** | Tailwind CSS / PostCSS | `v4.x` | High-performance CSS-first engine, zero runtime overhead, design token mapping. |
| **Micro-Interactions** | Motion (`motion/react`) | `14.14.x` | Declarative UI micro-interactions, layout transitions, exit/enter animations. |
| **Advanced Timelines** | GSAP & ScrollTrigger | `3.15.x` | Complex scroll-driven narrative, multi-stage SVG product telemetry, timeline coordination. |
| **Smooth Scrolling** | Lenis | `1.3.x` | Inertia-based smooth scrolling synchronized directly with GSAP's requestAnimationFrame ticker. |
| **Icons & Symbols** | Lucide React | `1.73.x` | Crisp, scalable, tree-shakeable SVG glyphs aligned with enterprise tech aesthetics. |
| **Validation & Schema** | Zod | `4.6.x` | Runtime validation for API payloads, environment variables, and client form states. |
| **Form Handling** | React Hook Form | `7.92.x` | Uncontrolled performant form state management, zero unnecessary re-renders. |

---

## 2. Server vs Client Component Architecture (RSC Boundary Rules)

To ensure sub-second Time to First Byte (TTFB), minimal client JavaScript bundle sizes, and impeccable SEO indexing, the platform enforces strict Server Component boundaries:

```
[Server Component: page.tsx] (Static Data, SEO Metadata, Database/Content Fetching)
  │
  ├── [Server Component] ProductSummarySection.tsx (Semantic HTML, zero JS cost)
  │     │
  │     └── [Client Component: InteractiveProductTerminal.tsx] (Isolated Client Boundary)
  │           └── Motion / GSAP canvas rendering (Strictly mounted on client)
  │
  ├── [Server Component] ArchitectureSchematic.tsx (Inline SVG, pre-rendered)
  │
  └── [Server Component] ContactSection.tsx
        │
        └── [Client Component: ContactForm.tsx] (React Hook Form, Zod Resolver)
```

### Boundary Enforcement Rules
1. **Server-First Default**: Every component is authored as a React Server Component (no `"use client"` directive) unless it directly uses browser APIs (`window`, `localStorage`), event handlers (`onClick`, `onChange`), client hooks (`useState`, `useEffect`), or dynamic animation drivers.
2. **Push Client Boundaries to Leaves**: Never mark an entire page or wide section container as `"use client"`. Wrap only the interactive controls (buttons, tabs, modal dialogs, animation canvases) as client leaves.
3. **Serialisable Props Only**: Data passing across the RSC boundary must remain strictly serialisable (plain objects, primitives, arrays).

---

## 3. Directory Layout & Module Separation

The proposed project architecture structure is organized to scale across multiple product lines:

```
informative_website-/
│
├── README.md                          # Master documentation & developer onboarding
├── package.json                       # Root script orchestrator & dependencies
├── tsconfig.json                      # Unified strict TypeScript configuration
├── next.config.ts                     # Next.js build, headers, image optimization rules
├── postcss.config.mjs                 # PostCSS & Tailwind processing pipeline
├── eslint.config.mjs                  # Linting rules & code standards
├── .gitignore                         # Repository exclusion rules
├── .env.example                       # Documented environment template
│
├── docs/                              # Comprehensive architectural blueprints
│   ├── PROJECT_OVERVIEW.md
│   ├── BRAND_GUIDELINES.md
│   ├── DESIGN_SYSTEM.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── ANIMATION_GUIDELINES.md
│   ├── COMPONENT_GUIDELINES.md
│   └── DEVELOPMENT_ROADMAP.md
│
├── public/                            # Static public assets
│   ├── images/
│   │   ├── branding/                  # Official Netcradus logos and trademarks
│   │   ├── products/                  # High-res product diagrams & schematics
│   │   ├── technology/                # Architecture visuals & telemetry graphics
│   │   └── backgrounds/               # Subtle textures and grid patterns
│   ├── videos/                        # Compressed product walkthroughs & ambient loops
│   ├── icons/                         # Specialized domain-specific vector icons
│   ├── fonts/                         # Self-hosted typography (woff2)
│   └── logos/                         # Partner & compliance emblems
│
└── src/                               # Application source code
    ├── app/                           # App Router routes, layouts, and API handlers
    │   ├── layout.tsx                 # Root layout with fonts, smooth scroll & providers
    │   ├── page.tsx                   # Flagship homepage
    │   ├── globals.css                # Global tokens, resets, Tailwind entrypoint
    │   ├── loading.tsx                # Universal suspense skeleton
    │   ├── not-found.tsx              # Bespoke 404 error experience
    │   ├── robots.ts                  # Search crawler directives
    │   ├── sitemap.ts                 # Dynamic XML sitemap generator
    │   ├── about/                     # Corporate identity & mission
    │   ├── products/                  # Product catalog
    │   │   └── [slug]/                # Deep-dive product specification pages
    │   ├── solutions/                 # Industry & threat-scenario solutions
    │   │   └── [slug]/
    │   ├── technology/                # Core proprietary engine & patent architecture
    │   ├── research/                  # Threat labs, CVE disclosures, whitepapers
    │   ├── resources/                 # Documentation, tools, webinars
    │   ├── articles/                  # Technical blog & executive perspectives
    │   ├── contact/                   # Inquiry, demo scheduling & secure dispatch
    │   └── api/                       # API endpoints (contact, telemetry, health)
    │
    ├── components/                    # Modular UI components
    │   ├── layout/                    # Header, Footer, MobileNav, Containers
    │   ├── navigation/                # Desktop nav, Breadcrumbs, Table of Contents
    │   ├── common/                    # Primitive buttons, badges, inputs, modals
    │   ├── sections/                  # Reusable homepage and landing sections
    │   ├── products/                  # Interactive product terminals & spec grids
    │   ├── animations/                # Motion wrappers, GSAP triggers, smooth scroll
    │   └── forms/                     # Form components with embedded Zod validation
    │
    ├── data/                          # Structured content & static catalog definitions
    │   ├── products/                  # Verified product specs, schemas, features
    │   ├── navigation/                # Site hierarchy & navigation link graphs
    │   └── content/                   # Editorial copy, FAQ entries, comparison matrices
    │
    ├── hooks/                         # Custom reusable React hooks
    ├── lib/                           # Core utilities (cn, formatting, validators)
    ├── services/                      # External integrations (email dispatch, telemetry)
    ├── types/                         # Centralized TypeScript interfaces & types
    └── utils/                         # Pure helper functions & mathematical transforms
```

---

## 4. Current Workspace Analysis & Migration Options

### Current State
The project currently has dependencies installed and initial code structured inside `client/`, with root `package.json` proxying commands via:
`npm --prefix client run dev` / `build` / `start`.

### Architectural Evaluation
1. **Option A (Preserve Delegated `client/` Structure)**:
   - *Pros*: Zero risk of file collisions; preserves the user's currently open files in their IDE; isolates client frontend code.
   - *Cons*: Slight nested pathing (`client/src/...` instead of `src/...`).
2. **Option B (Flatten `client/` to Workspace Root)**:
   - *Pros*: Matches the single-tier standard Next.js directory layout.
   - *Cons*: Requires moving `client/src`, `client/public`, and `client/node_modules` up one level; risks breaking open editor sessions.

*Recommendation*: Keep existing code safely intact in `client/` during Phase 1. In Phase 2, provide the user the exact plan to flatten or maintain delegation based on their preference.

---

## 5. Security & Performance Baseline

1. **Strict Content Security Policy (CSP)**:
   - Configured via `next.config.ts` headers to prevent cross-site scripting (XSS) and unauthorized script injection.
2. **Zero Client Secrets**:
   - Strictly no private API keys prefixed with `NEXT_PUBLIC_`.
3. **Performance Budget**:
   - First Contentful Paint (FCP): < 0.9s
   - Largest Contentful Paint (LCP): < 1.2s
   - Cumulative Layout Shift (CLS): 0.00
   - Interaction to Next Paint (INP): < 100ms
