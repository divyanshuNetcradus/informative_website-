# Netcradus Brand Identity & Visual Guidelines

## 1. Brand Philosophy & Positioning

Netcradus is an enterprise technology entity dedicated to the scientific discipline of cybersecurity engineering. Netcradus conceives, builds, and deploys **proprietary security products, autonomous threat prevention engines, and resilient digital architectures**.

The visual and verbal brand embodies:

- **Mathematical Precision**: Clean lines, exact proportions, deliberate geometry, and technical schematics over decorative fluff.
- **Architectural Authority**: Grounded, confidence-inspiring typography, generous spatial depth, and purposeful whitespace.
- **Premium Light-First Aesthetic**: An editorial, high-contrast, clean light interface with deliberate dark charcoal contrast surfaces and refined brand orange accents.
- **Sovereign Deep Tech**: An aesthetic that places Netcradus alongside the world's most elite enterprise infrastructure and aerospace-grade technology organizations.

---

## 2. Official Netcradus Trademark Logo Specification

The official Netcradus trademark logo is the core intellectual property and visual identifier of the company.

### 2.1 Logo Anatomy & Characteristics
- **Lettering (Prefix)**: `NETCR` in solid crisp White (`#FFFFFF`).
- **Lettering (Suffix)**: `ADUS` in signature Brand Orange (`#FF7700`) with custom geometric arch ligature in the letter `A`.
- **Trademark Mark**: Registered `TM` superscript symbol placed at top-right.
- **Background**: Transparent background.
- **Source Aspect Ratio**: Native dimensions `938px × 117px` (Aspect ratio: `~8.017 : 1`).

### 2.2 Mandatory Logo Governance Rules
1. **Official Asset Exclusivity**: Always reference the official logo asset at `/brand/netcradus-logo.png` (or `/images/branding/netcradus-logo.png`).
2. **No CSS / HTML Text Recreation**: The logo must never be rendered using system fonts, stylized headings, or custom CSS approximations.
3. **Color Integrity**: Never alter the original white `NETCR` or orange `ADUS` colors. No gradients, color overlays, drop shadows, or filters.
4. **Proportional Strictness**: Never crop, squish, stretch, rotate, skew, or distort the logo proportions. Maintain the exact 8.017:1 ratio across all viewport sizes.
5. **Mandatory TM Symbol**: The `TM` trademark symbol must remain intact and legible; it must never be masked, erased, or omitted.
6. **No Generic Icon Replacement**: Never substitute the company logo with generic shield icons, padlock emblems, or abstract vector symbols.
7. **Asset Preservation**: Original source master files must remain pristine in `public/brand/` and `public/images/branding/`.

### 2.3 Logo Visibility on Light Backgrounds (Charcoal Panel Standard)
Because the `NETCR` portion of the logo is white, placing it directly onto a white (`#FFFFFF`) or pale gray (`#F7F8FA`) background renders the first half of the brand name invisible.

To solve this while maintaining the approved **Light Theme** aesthetic:
- **Refined Brand Panel (Navbar)**:
  - The logo is set inside an integrated dark charcoal brand capsule:
    - Background: `#111318`
    - Border: `1px solid #232833`
    - Radius: `rounded-lg` (8px)
    - Padding: `px-3 py-1.5`
    - Hover Transition: Subtle border highlight `border-[#333A47]`
  - This capsule integrates harmoniously into the light navbar (`bg-white/90 border-[#E3E7EC]`) without appearing as an oversized or jarring black box.
- **Deliberate Dark Contrast Surface (Footer)**:
  - The footer is deliberately styled as an authoritative dark charcoal surface (`#111318`), allowing the official logo to sit natively and prominently at large scale without an extra bounding box.

---

## 3. Approved Visual Direction: Premium Light Theme

Netcradus adopts a **Light-First** design language: clean, crisp, editorial, and technically sophisticated.

### 3.1 Color Palette

| Token | Hex Value | Semantic Purpose |
| :--- | :--- | :--- |
| **Primary Background** | `#FFFFFF` | Main canvas, cards, hero viewport |
| **Secondary Background** | `#F7F8FA` | Alternating section backgrounds, subtle containers |
| **Tertiary Background** | `#EEF1F4` | Supporting surfaces, table headers, tag pills |
| **Primary Text** | `#17191D` | High-contrast display titles, H1–H3 headings |
| **Secondary Text** | `#626A75` | Body paragraphs, descriptive captions |
| **Muted Text** | `#89919B` | Metadata, timestamps, helper annotations |
| **Brand Orange** | `#FF7700` | Primary interactive accent, key CTAs |
| **Orange Hover** | `#E96800` | Hover & pressed states for primary actions |
| **Dark Charcoal Surface** | `#111318` | Logo brand panels, deliberate footer contrast |
| **Dark Elevated Surface**| `#1B2027` | Interactive hover for dark elements |
| **Architectural Border** | `#E3E7EC` | Clean dividers, light card contours |
| **Dark Border** | `#232833` | Borders for dark brand panels & footer |
| **Status Healthy** | `#059669` | Operational nodes, verified telemetry |
| **Status Warning** | `#D97706` | Live analysis, elevated monitoring |
| **Status Alert** | `#DC2626` | Critical vulnerability alerts, form errors |

### 3.2 Brand Orange Usage Rules
Brand Orange (`#FF7700`) is the highest-signal color in the Netcradus design system:
- **Permitted Uses**:
  - Primary CTA buttons (with high-contrast white text)
  - Active navigation indicator underlines
  - Selected filter states
  - Small technical telemetry markers & status dots
  - Hyperlinks in editorial copy on hover
- **Prohibited Uses**:
  - Full-screen orange backgrounds
  - Low-contrast orange text on light gray or white surfaces
  - Glowing neon gradients or pulsating halos
  - Random decorative borders

---

## 4. The Anti-Pattern Checklist (What Netcradus Is NOT)

| Prohibited Element | Why It Is Excluded | Netcradus Light-First Counterpart |
| :--- | :--- | :--- |
| **Neon Green Matrix Code / Hackers** | Cliché, amateur, diminishes enterprise trust. | Crisp white canvas, structured grid lines, authoritative typography, and clean telemetry. |
| **Generic Blue Cybersecurity Template** | Indistinguishable from commodity IT repair shops. | Architectural slate (`#17191D`), clean light surfaces (`#FFFFFF` / `#F7F8FA`), and signature orange (`#FF7700`). |
| **Dark-Only Gimmick Sites** | Impairs readability for whitepapers, documentation, and executive review. | Premium light-first readability with deliberate dark charcoal contrast accents. |
| **Unverified Product Claims / Fake Dashboards**| Violates integrity; damages CISO credibility. | Clean architectural diagrams, verified capability statements, and transparent engineering models. |
