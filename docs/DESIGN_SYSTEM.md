# Netcradus Design System Specification: Premium Light Edition

## 1. Design Token Architecture (Tailwind CSS v4 & CSS Variables)

The Netcradus Design System is engineered on strict semantic tokens configured in `src/app/globals.css`.

### 1.1 Centralized Palette Tokens

```css
@theme {
  --color-background: #ffffff;
  --color-background-secondary: #f7f8fa;
  --color-background-tertiary: #eef1f4;
  --color-foreground: #17191d;
  --color-foreground-secondary: #626a75;
  --color-foreground-muted: #89919b;
  --color-brand-orange: #ff7700;
  --color-brand-orange-hover: #e96800;
  --color-brand-dark: #111318;
  --color-brand-dark-elevated: #1b2027;
  --color-border: #e3e7ec;
  --color-border-dark: #232833;
  --color-status-success: #059669;
  --color-status-warning: #d97706;
  --color-status-error: #dc2626;
}
```

---

## 2. Typography Scale & Hierarchy

All typography utilizes high-clarity grotesque sans-serif fonts paired with tabular monospace for telemetry and specifications.

| Token | Class Equivalent | Desktop Size / Leading | Mobile Size / Leading | Tracking | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-2xl` | `text-5xl sm:text-7xl` | 72px / 1.05 | 44px / 1.15 | `-0.035em` | 800 (Extrabold) | Hero headline impact |
| `display-xl` | `text-4xl sm:text-5xl` | 48px / 1.10 | 36px / 1.20 | `-0.03em` | 700 (Bold) | Major section titles |
| `heading-lg` | `text-2xl sm:text-3xl` | 30px / 1.25 | 24px / 1.30 | `-0.02em` | 600 (Semibold) | Feature titles |
| `heading-md` | `text-xl sm:text-2xl` | 24px / 1.30 | 20px / 1.35 | `-0.01em` | 600 (Semibold) | Product cards |
| `heading-sm` | `text-lg` | 18px / 1.40 | 18px / 1.40 | `0.00em` | 600 (Semibold) | Sub-components |
| `body-lg` | `text-base sm:text-lg` | 18px / 1.60 | 16px / 1.60 | `+0.005em` | 400 (Regular) | Introductory copy |
| `body-md` | `text-sm sm:text-base` | 15px / 1.55 | 14px / 1.55 | `+0.01em` | 400 (Regular) | Body paragraphs |
| `body-sm` | `text-xs sm:text-sm` | 13px / 1.50 | 12px / 1.50 | `+0.015em` | 400 (Regular) | Captions, metadata |
| `mono-code` | `font-mono text-xs sm:text-sm` | 13px / 1.50 | 12px / 1.50 | `0.00em` | 500 (Medium) | Hashes, endpoints, tags |

---

## 3. Spatial & Layout Tokens

- **Grid Unit**: 4px base (`0.25rem`).
- **Container Max-Widths**:
  - `container-narrow`: `768px` (Whitepapers, policy documents, single column text).
  - `container-standard`: `1152px` (Product deep-dives, forms, standard listings).
  - `container-wide`: `1280px` (Max-width 7xl container for navbar, hero, and main grids).
- **Vertical Spacing Cadence**:
  - Section standard: `py-16 md:py-24` (64px mobile / 96px desktop).
  - Hero monumental: `pt-20 pb-16 md:pt-32 md:pb-24`.
  - Component gaps: `gap-6` (24px) for cards; `gap-4` (16px) for form fields.

---

## 4. UI Component Specifications

### 4.1 Official Brand Logo (`BrandLogo`)
- **Panel Variant (Light Backgrounds)**:
  - Charcoal capsule: `bg-[#111318] border border-[#232833] rounded-lg shadow-sm`.
  - Padding: `px-3 py-1.5`.
  - Content: `/brand/netcradus-logo.png` preserving native `8.017 : 1` aspect ratio.
  - Ensures 100% readability of white `NETCR` and orange `ADUS` text.
- **Bare Variant (Dark Backgrounds)**:
  - Renders image directly without boundary box on dark surfaces (e.g. `#111318` footer).

### 4.2 Button System (`Button`)
- **Primary**: `bg-[#FF7700] text-white hover:bg-[#E96800] active:bg-[#D55F00] font-semibold shadow-sm`.
- **Secondary**: `bg-white text-[#17191D] border border-[#E3E7EC] hover:bg-[#F7F8FA] hover:border-[#D1D7E0] font-medium`.
- **Outline**: `bg-transparent text-[#17191D] border border-[#E3E7EC] hover:bg-[#F7F8FA] font-medium`.
- **Ghost**: `bg-transparent text-[#626A75] hover:text-[#17191D] hover:bg-[#EEF1F4] font-medium`.
- **Dark**: `bg-[#111318] text-white border border-[#232833] hover:bg-[#1B2027] font-medium shadow-sm`.
- **Focus Ring**: `focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-white`.

### 4.3 Badge System (`Badge`)
- **Default**: `bg-[#EEF1F4] text-[#17191D] border-[#E3E7EC]`.
- **Brand**: `bg-[#FFF3E8] text-[#C95500] border-[#FFD0A8]`.
- **Success**: `bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]`.
- **Warning**: `bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]`.
- **Error**: `bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]`.
- **Dark**: `bg-[#111318] text-white border-[#232833]`.
- **Telemetry Dot**: Optional 6px micro-dot reflecting status color.

### 4.4 Card Architecture (`Card`)
- **Default**: Crisp white `bg-white border-[#E3E7EC] text-[#17191D] rounded-2xl p-6`.
- **Secondary**: Subtle gray `bg-[#F7F8FA] border-[#E3E7EC] text-[#17191D] rounded-2xl p-6`.
- **Dark**: Deliberate contrast `bg-[#111318] border-[#232833] text-white rounded-2xl p-6`.
- **Interactive**: `hover:border-[#C8D1DC] hover:shadow-md cursor-pointer transition-all duration-200`.

### 4.5 Form Inputs (`Input`)
- Background: `#FFFFFF`.
- Border: `1px solid #E3E7EC`.
- Typography: `text-[#17191D] placeholder:text-[#89919B] text-sm`.
- Focus State: `focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700]`.
- Error State: `border-[#DC2626] focus:ring-[#DC2626]/20 focus:border-[#DC2626]`.

---

## 5. Technical Precision Graphics & Patterns

- **Subtle Light Tech Grid (`.tech-grid-pattern`)**:
  - 32px × 32px geometric grid with faint `rgba(227, 231, 236, 0.6)` line strokes.
- **Dark Telemetry Grid (`.tech-grid-dark`)**:
  - 32px × 32px grid on `#111318` surfaces with faint `rgba(35, 40, 51, 0.8)` lines.
