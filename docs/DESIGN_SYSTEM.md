# Netcradus Design System Specification

## 1. Design Token Architecture

The design system operates on strict tokenized primitives mapped through CSS custom properties and Tailwind utility classes.

### 1.1 Color Tokens (Semantic Mapping)

```css
:root {
  /* Canvas & Surfaces */
  --surface-canvas: #090D16;
  --surface-panel: #0F172A;
  --surface-panel-elevated: #151F32;
  --surface-overlay: rgba(9, 13, 22, 0.85);

  /* Borders & Dividers */
  --border-subtle: #1E293B;
  --border-muted: #334155;
  --border-focused: #3B82F6;

  /* Typography / Content */
  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-tertiary: #64748B;
  --text-accent: #38BDF8;

  /* Interactive States */
  --action-primary: #2563EB;
  --action-primary-hover: #1D4ED8;
  --action-secondary: #1E293B;
  --action-secondary-hover: #334155;

  /* Status Indicators */
  --status-healthy: #10B981;
  --status-warning: #F59E0B;
  --status-critical: #EF4444;
  --status-info: #0EA5E9;
}
```

---

## 2. Typography Scale & Fluid Type Rules

All typography utilizes modular scaling calibrated for high-density enterprise interfaces and expansive editorial presentations.

| Scale Token | Class Equivalent | Desktop Size / Leading | Mobile Size / Leading | Tracking | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-2xl` | `text-6xl sm:text-7xl` | 72px / 1.05 | 44px / 1.15 | -0.04em | 800 (Extrabold) |
| `display-xl` | `text-4xl sm:text-5xl` | 48px / 1.10 | 36px / 1.20 | -0.03em | 700 (Bold) |
| `heading-lg` | `text-2xl sm:text-3xl` | 30px / 1.25 | 24px / 1.30 | -0.02em | 600 (Semibold) |
| `heading-md` | `text-xl sm:text-2xl` | 24px / 1.30 | 20px / 1.35 | -0.01em | 600 (Semibold) |
| `heading-sm` | `text-lg` | 18px / 1.40 | 18px / 1.40 | 0.00em | 600 (Semibold) |
| `body-lg` | `text-base sm:text-lg` | 18px / 1.60 | 16px / 1.60 | +0.005em | 400 (Regular) |
| `body-md` | `text-sm sm:text-base` | 15px / 1.55 | 14px / 1.55 | +0.01em | 400 (Regular) |
| `body-sm` | `text-xs sm:text-sm` | 13px / 1.50 | 12px / 1.50 | +0.015em | 400 (Regular) |
| `mono-code` | `font-mono text-xs sm:text-sm` | 13px / 1.50 | 12px / 1.50 | 0.00em | 400/500 |

---

## 3. Spatial & Grid System

- **Baseline Unit**: 4px (`0.25rem`).
- **Container Max-Widths**:
  - `container-narrow`: `768px` (Technical whitepapers, article body, policy legal text).
  - `container-standard`: `1152px` (Product deep-dives, feature breakdowns, team specs).
  - `container-wide`: `1344px` (Hero dashboard compositions, telemetry showcases, grid listings).
  - `container-fluid`: `100%` with `px-4 sm:px-6 lg:px-12` guttering.
- **Section Rhythm**: Vertical padding follows an intentional cadence:
  - Standard Sections: `py-16 md:py-24` (64px mobile / 96px desktop).
  - Monumental / Hero Sections: `pt-24 pb-20 md:pt-36 md:pb-28`.

---

## 4. UI Components Specifications

### 4.1 Buttons & Action Controls
- **Primary Action**: Solid background (`#2563EB`), high-contrast text (`#FFFFFF`), subtle inset ring border, micro-scale hover (`scale(1.01)`), 150ms ease-out.
- **Secondary Action**: Bordered panel (`bg-surface-panel`, `border-border-subtle`), text `#F8FAFC`, hover background `#1E293B`.
- **Ghost / Link Action**: No border, tabular tracking, inline arrow with `group-hover:translate-x-1` translation.
- **Keyboard Focus Ring**: 2px outline offset by 2px with high-contrast electric cobalt `#3B82F6` (WCAG 2.2 AA compliant).

### 4.2 Enterprise Cards & Architectural Containers
- **Border Treatment**: 1px crisp borders using `border-slate-800` or `border-zinc-800`. No heavy drop shadows.
- **Surface Elevation**: Layered through subtle tint shifting (`#0F172A` vs `#151F32`), not exaggerated ambient blur.
- **Hover State**: Border transition from subtle to medium intensity (`border-slate-700` or subtle cyan highlight `border-cyan-500/30`), subtle upward translation (`-2px`).

### 4.3 Technical Badges & Status Pills
- **Telemetry Indicators**: Monospace or uppercase micro-font (`text-[11px] font-mono tracking-wider`), accompanied by a pulsating or solid status dot (`w-1.5 h-1.5 rounded-full`).
- **Variants**:
  - `Healthy / Active`: `bg-emerald-950/50 text-emerald-400 border-emerald-800/40`
  - `Analyzing / Elevated`: `bg-amber-950/50 text-amber-400 border-amber-800/40`
  - `Critical / Alert`: `bg-red-950/50 text-red-400 border-red-800/40`
  - `Neutral / Version`: `bg-slate-900 text-slate-300 border-slate-700`

---

## 5. Technical Diagramming & Telemetry Design

- **Vector Aesthetics**: Use geometric vector lines (1px or 1.5px stroke width), technical crosshairs, coordinate markers, and dashed reference grids.
- **Node Connections**: Diagrams representing distributed security nodes or zero trust gateways must show clear flow direction (arrows, pulse particles).
- **Data Tables**: Tabular figures must use tabular monospace numbers (`font-mono font-variant-numeric: tabular-nums`) to prevent jitter during live updates.
