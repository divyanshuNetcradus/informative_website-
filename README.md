# NETCRADUS – Next-Generation Product-First Cybersecurity Platform

> An enterprise-grade, high-performance digital flagship for **Netcradus**, architected with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS, Motion, GSAP, and Lenis.

---

## 1. Project Overview & Brand Positioning

**Netcradus is a product-first cybersecurity and technology engineering company.**

Unlike conventional cybersecurity agencies, outsourced consultancy brokers, or managed IT service providers, Netcradus conceives, engineers, and deploys **proprietary software products, autonomous threat prevention engines, and resilient digital architectures** for mission-critical enterprise environments.

This platform serves as the central digital manifestation of Netcradus's technological authority, designed to communicate:
- **Engineering Excellence**: Transparent, mathematically grounded software architectures over marketing buzzwords.
- **Product Autonomy**: Scalable, intelligent security software that eliminates human latency in threat mitigation.
- **Enterprise Grade**: Uncompromising reliability, sovereign data protection, sub-second latency, and zero trust protocols.
- **Modern Anti-Cliché Aesthetic**: Eradicating green matrix text, hooded hackers, and generic blue templates in favor of deep obsidian depth, high-precision technical telemetry, and structured grid clarity.

---

## 2. Product-First Company Philosophy

Traditional cybersecurity service models rely on billable consulting hours, manual audits, and post-incident cleanup. Netcradus operates on an entirely distinct axis:

1. **Software-Defined Resilience**: Security policies and threat defenses are embedded directly into software architectures, kernel probes, and cloud-native fabrics.
2. **Autonomous Mitigation**: Real-time telemetryHeuristics detect and neutralize anomalies before human intervention is even requested.
3. **Modular Product Ecosystem**: Products function as an interconnected mesh, sharing telemetry and defensive intelligence across cloud, network, and endpoint vectors.

---

## 3. Technology Stack

| Layer | Component | Specification |
| :--- | :--- | :--- |
| **Framework** | Next.js App Router | `16.4.x` (React Server Components, Streaming SSR, Edge Ready) |
| **Runtime** | React | `19.3.x` (Concurrent features, React Actions) |
| **Language** | TypeScript | `6.0.x` (Strict mode, end-to-end type safety) |
| **Styling** | Tailwind CSS / PostCSS | `v4.x` (Zero-runtime utility CSS, semantic tokens) |
| **UI Micro-Interactions** | Motion | `14.14.x` (`motion/react` declarative animation primitives) |
| **Scroll Storytelling** | GSAP & ScrollTrigger | `3.15.x` (Complex timeline choreography, SVG telemetry) |
| **Smooth Inertia Scroll**| Lenis | `1.3.x` (Synchronized directly with GSAP's RAF ticker) |
| **Icons & Glyphs** | Lucide React | `1.73.x` (Tree-shakeable, clean geometric SVG icons) |
| **Schema Validation** | Zod | `4.6.x` (Runtime schema enforcement for forms and APIs) |
| **Form Management** | React Hook Form | `7.92.x` (Performant, uncontrolled input state) |

---

## 4. Comprehensive Folder Architecture

```
informative_website-/
│
├── README.md                          # Master documentation & developer onboarding
├── package.json                       # Root script orchestrator & scripts
├── tsconfig.json                      # Strict TypeScript configuration
├── next.config.ts                     # Next.js optimization, security headers & redirects
├── postcss.config.mjs                 # PostCSS & Tailwind processing pipeline
├── eslint.config.mjs                  # Linting rules & code standards
├── .gitignore                         # Repository exclusion rules
├── .env.example                       # Documented environment variables template
│
├── docs/                              # Dedicated architectural blueprints
│   ├── PROJECT_OVERVIEW.md            # Strategic goals, audience, and value proposition
│   ├── BRAND_GUIDELINES.md            # Brand voice, anti-patterns, and visual identity
│   ├── DESIGN_SYSTEM.md               # Design tokens, typography scale, UI primitives
│   ├── TECHNICAL_ARCHITECTURE.md      # RSC boundary rules, security baseline, and stack
│   ├── ANIMATION_GUIDELINES.md        # Motion vs GSAP guidelines, smooth scroll, a11y
│   ├── COMPONENT_GUIDELINES.md        # Component taxonomy, typing, and WCAG standards
│   └── DEVELOPMENT_ROADMAP.md         # 10-phase milestone plan & risk mitigation matrix
│
├── public/                            # Static assets and public media
│   ├── images/                        # High-resolution optimized graphics
│   │   ├── branding/                  # Official Netcradus logos & wordmarks
│   │   ├── products/                  # Product architecture schematics & screenshots
│   │   ├── technology/                # Core engine visualizations & telemetry diagrams
│   │   └── backgrounds/               # Architectural grid patterns & subtle textures
│   ├── videos/                        # Compressed product walkthroughs & ambient loops
│   ├── icons/                         # Domain-specific SVG icons
│   ├── fonts/                         # Self-hosted typography (woff2)
│   └── logos/                         # Compliance & technology ecosystem emblems
│
└── src/                               # Core application source code
    ├── app/                           # App Router routes, layouts, and API handlers
    │   ├── layout.tsx                 # Root layout with fonts, smooth scroll & providers
    │   ├── page.tsx                   # Flagship homepage
    │   ├── globals.css                # Global tokens, resets, Tailwind entrypoint
    │   ├── loading.tsx                # Universal suspense loading skeleton
    │   ├── not-found.tsx              # Custom 404 page
    │   ├── robots.ts                  # Search engine crawler directives
    │   ├── sitemap.ts                 # Dynamic XML sitemap generator
    │   ├── about/                     # Corporate identity, mission, leadership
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
    ├── hooks/                         # Custom reusable React hooks (e.g. useReducedMotion)
    ├── lib/                           # Core utilities (cn, formatting, validators)
    ├── services/                      # External integrations (email dispatch, telemetry)
    ├── types/                         # Centralized TypeScript interfaces & types
    └── utils/                         # Pure helper functions & mathematical transforms
```

---

## 5. Installation & Setup Instructions

### Prerequisites
- **Node.js**: `v20.x` or higher (verified with Node `v24.19.0`)
- **npm**: `v10.x` or higher (verified with npm `v11.17.0`)
- **Git**

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/divyanshuNetcradus/informative_website-.git
   cd informative_website-
   ```
2. Copy the environment configuration template:
   ```bash
   cp .env.example .env.local
   ```
3. Install dependencies:
   ```bash
   npm install
   # Or when operating via the client directory:
   cd client && npm install
   ```

---

## 6. Development Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server at `http://localhost:3000`. |
| `npm run build` | Compiles the production build with type checking and linting. |
| `npm run start` | Runs the compiled production server. |
| `npm run lint` | Runs ESLint to check for code quality and style violations. |

---

## 7. Environment Variables Documentation

All configurable runtime parameters are documented in `.env.example`:

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public / Client | Canonical URL of the platform (e.g. `https://netcradus.com`). |
| `NEXT_PUBLIC_APP_ENV` | Public / Client | Environment indicator (`development`, `staging`, `production`). |
| `API_SECRET_KEY` | Server-Only | Cryptographic secret for signing API payloads. |
| `RATE_LIMIT_WINDOW_MS` | Server-Only | Sliding window duration for rate limiting in milliseconds. |
| `RATE_LIMIT_MAX_REQUESTS` | Server-Only | Maximum allowed requests per IP address within the window. |
| `CONTACT_EMAIL_TO` | Server-Only | Destination inbox for verified enterprise inquiries. |
| `EMAIL_SERVICE_API_KEY` | Server-Only | API key for transactional email provider (SendGrid/Resend). |
| `TURNSTILE_SECRET_KEY` | Server-Only | Cloudflare Turnstile bot verification secret key. |

---

## 8. Architectural Decisions (ADRs)

1. **RSC Boundary Enforcement**: All pages and section layouts are React Server Components by default. Interactive controls and animation drivers are isolated into minimal client leaf components to minimize bundle footprint.
2. **Animation Separation of Concerns**: Motion (`motion/react`) handles declarative state and micro-interactions; GSAP + ScrollTrigger handles complex scroll-driven visual timelines and SVG telemetry flows.
3. **Smooth Scroll Harmonization**: Lenis is coupled directly to GSAP's ticker, ensuring buttery 60fps inertia scrolling with zero layout shifts and instant disablement on `prefers-reduced-motion`.
4. **Zero Invented Product Data**: Content models require verified technical specifications from Netcradus engineering before publishing. Placeholder copy is strictly cordoned and labelled.

---

## 9. Development Phases & Completion Criteria

```
┌──────────────┬────────────────────────────────────┬────────────────────────────────────────────────────────┐
│ Phase        │ Focus Area                         │ Completion Exit Criteria                               │
├──────────────┼────────────────────────────────────┼────────────────────────────────────────────────────────┤
│ **Phase 0**  │ Project Discovery & Analysis       │ Complete codebase audit, asset inventory, risk matrix. │
│ **Phase 1**  │ Architecture & Documentation (Now) │ Root README, docs/ blueprints, folder architecture.    │
│ **Phase 2**  │ Tech Stack & Environment Setup     │ Clean build, zero TS errors, animation config.         │
│ **Phase 3**  │ Brand Identity & Design System     │ Tokenized theme, UI primitives, dark mode baseline.    │
│ **Phase 4**  │ Flagship Homepage Experience       │ Hero, product ecosystem section, telemetry showcase.   │
│ **Phase 5**  │ Product Ecosystem & Catalog        │ Product data schemas, catalog index & [slug] pages.    │
│ **Phase 6**  │ Internal Strategy Pages            │ About, Solutions, Technology, Research, Contact pages. │
│ **Phase 7**  │ Premium Animation & Motion         │ ScrollTrigger choreography, 60fps check, a11y audit.   │
│ **Phase 8**  │ Content, SEO & Accessibility       │ Metadata API, sitemap, robots, 100% WCAG AA contrast.  │
│ **Phase 9**  │ Performance Audit & QA             │ Core Web Vitals (< 1.2s LCP, 0 CLS), cross-browser test│
│ **Phase 10** │ Production Readiness & Handover    │ Deployment checklist, operational handover sign-off.   │
└──────────────┴────────────────────────────────────┴────────────────────────────────────────────────────────┘
```

---

## 10. Testing, Deployment, Performance & SEO Standards

- **Core Web Vitals Targets**:
  - Largest Contentful Paint (LCP): `< 1.2s`
  - Cumulative Layout Shift (CLS): `0.00`
  - Interaction to Next Paint (INP): `< 100ms`
- **Accessibility Standards**: Compliance with WCAG 2.2 AA; mandatory keyboard navigation and screen reader labels.
- **Search Engine Optimization**: Full dynamic sitemap (`/sitemap.xml`), crawler-optimized `/robots.txt`, and OpenGraph metadata per route.
- **Security Baseline**: Strict Content Security Policy, zero client-exposed secrets, sanitized inputs, and server-side Zod validation.
