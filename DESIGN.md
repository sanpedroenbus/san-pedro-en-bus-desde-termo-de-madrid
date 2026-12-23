---
name: "San Pedro en Bus"
description: "A mobile-first civic PWA for reporting and exploring bus service problems in San Pedro, Costa Rica."
colors:
  brand: "oklch(0.863 0.186 113.7)"
  bg: "oklch(0.985 0.012 114)"
  bg-dark: "oklch(0.160 0.006 114)"
  surface: "oklch(0.950 0.022 114)"
  surface-dark: "oklch(0.210 0.008 114)"
  surface-raised: "oklch(1 0 0)"
  surface-raised-dark: "oklch(0.250 0.010 114)"
  ink: "oklch(0.170 0.005 114)"
  ink-dark: "oklch(0.960 0.010 114)"
  muted: "oklch(0.420 0.012 114)"
  muted-dark: "oklch(0.760 0.015 114)"
  border: "oklch(0.860 0.020 114)"
  border-dark: "oklch(0.380 0.014 114)"
  primary: "oklch(0.170 0.005 114)"
  primary-contrast: "oklch(0.990 0.000 0)"
  success: "oklch(0.555 0.130 150)"
  warning: "oklch(0.710 0.160 76)"
  danger: "oklch(0.565 0.210 30)"
typography:
  display:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0.01em"
  title:
    fontFamily: "Geist, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 620
    lineHeight: 1.25
    letterSpacing: "0"
  body:
    fontFamily: "Geist, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0"
  label:
    fontFamily: "Geist, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 580
    lineHeight: 1.2
    letterSpacing: "0"
  data:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 560
    lineHeight: 1.25
    letterSpacing: "0"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-contrast}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px"
---

# Design System: San Pedro en Bus

<!-- SEED -->

> **Pending rename.** This document describes the target design language. The live CSS
> (`src/app/globals.css`) and `src/lib/design/tokens.ts` still carry Termo de Madrid-era variable
> names — `--metro-red`, `--metro-blue`, `--heat-fresco/calor/infierno`, `SOCIAL_IMAGE_TOKENS`'
> Metro-branded fields — that this document's colour semantics have already moved past. That rename
> is tracked as `makeover.md` P5 (Phase 7, brand and design tokens). Until it lands, treat the
> variable *names* in code as stale but their current hue values as still-valid neutral/primary
> tokens unless this document says otherwise.

## 1. Overview

**Creative North Star: "Flighty Status, Raycast Action"**

San Pedro en Bus should feel like a sharp public evidence tool built for someone standing on a bus with one hand free: fast to read, easy to share, and calm enough to trust. The product combines Flighty-like mobile status intelligence with Raycast-like action clarity: a confident current-state surface first, then two obvious actions.

The default interface is light because people will use and screenshot it on phones outdoors and inside buses. Dark mode is supported from v1, but it should be a true theme switch, not the main visual identity. Home is lime edge to edge, like the flyer; the other pages stay near white.

The system rejects official-transit-company mimicry, generic complaint-counter dashboards, glassmorphism, oversized rounded cards, and single average metrics that let a bad route disappear into a network-wide score. The dashboard leads with route-level report volume, never a single indicator.

**Key Characteristics:**

- Flighty-style live status surface with Raycast-style primary actions: Reportar and Explorar.
- A lime home page, restrained light surfaces elsewhere, crisp borders, 8px cards, and compact data density.
- Route colors identify routes; problem-category colors identify what kind of problem was reported. Neither is reused for the other's job.
- Dashboard modules are self-contained, screenshot-friendly evidence blocks.
- Copy is direct and personal (see `PRODUCT.md`'s Brand Personality), not satirical.

### Reference Pass

- **Observable Plot** (`https://observablehq.com/plot/`): Primary chart inspiration. Adopt the grammar mindset: compose bars, lines, dots, scales, small multiples, and transforms deliberately. Even though v1 uses Recharts, chart components should be designed as reusable visual grammar, not one-off pictures.
- **Linear** (`https://linear.app/`): Adopt the precision: dense but calm layouts, compact labels, clear hierarchy, subtle separators, and highly consistent component vocabulary. Avoid copying its dark SaaS mood or product-management structure.
- **Raycast** (`https://www.raycast.com/`): Core action reference. Adopt centered action clarity and command-palette discipline: one obvious next action, compact rows, fast feedback, and utility controls that do not compete with the primary task.
- **Flighty** (`https://www.flighty.com/`): Core mobile-status reference. Adopt one strong current-state panel, crisp status details, restrained delight, and share/export affordances that feel native.
- **Citymapper** (`https://citymapper.com/`): Adopt small transport-specific personality: obvious route chips, local transit character. Avoid the busy map/search surface; this is not a route planner.
- **Datawrapper** (`https://www.datawrapper.de/`): Adopt chart discipline: mobile exports, non-overlapping labels, accessible colors, brand consistency, and responsive preview thinking. Every dashboard module should be checked as a shareable mobile artifact.
- **FixMyStreet** (`https://www.fixmystreet.com/`): Functional reference only, not a visual reference. Keep the civic directness and recent-activity proof, but do not inherit its visual style or location-heavy flow.

## 2. Colors

The palette comes from the printed flyer: lime, black and white. It adds distinct route-identity colors, and a four-category problem palette.

### Primary

- **Flyer Lime** (`--brand`, `oklch(0.863 0.186 113.7)`, `#d2de24`): home page background, logo, selected filters and nav item (`--accent`). Only dark ink goes on it (14:1); white on lime is 1.5:1 and unreadable.
- **Ink** (`--primary`): primary buttons, selected problems and focus rings in light mode. In dark mode `--primary` is Flyer Lime with ink text.
- **Chart mark** (`--chart-mark`): single-color bars and lines. Ink in light mode, because lime disappears on white; lime in dark mode.

### Route identity

Nine routes, each a genuinely distinct hue spaced roughly 40° apart around the wheel, tuned so lightness and `textOnFill` stay legible against each fill in both themes. Defined in `src/lib/domain/routes.ts` as `ROUTE_COLORS`, not duplicated in CSS — components should import from there, not hardcode hex/oklch values.

| Route | Fill |
|---|---|
| La Campiña | `oklch(0.52 0.17 250)` |
| Granadilla | `oklch(0.55 0.20 10)` |
| San Ramón | `oklch(0.55 0.15 145)` |
| Sabanilla | `oklch(0.75 0.15 95)` |
| Salitrillos | `oklch(0.50 0.18 300)` |
| Vargas Araya | `oklch(0.55 0.12 190)` |
| Barrio Pinto | `oklch(0.70 0.16 60)` |
| Cedros | `oklch(0.58 0.19 340)` |
| La Europa | `oklch(0.50 0.15 220)` |

Two routes (La Europa at 220° and La Campiña at 250°) sit only 30° apart in the blue range — check they read distinctly in a chart legend before calling this final (`makeover.md` P6).

### Problem categories

Four categories, used only for the reports-per-category dashboard module — never for the problem-selector UI in the report form, which keeps all 13 problems equal-weight (see Named Rules). Currently drawn from the existing `SERIES_CHART_COLORS` palette in `src/lib/design/tokens.ts` (originally built for a since-removed car-series chart, now repurposed). A dedicated `CATEGORY_COLORS` token keyed by `fiabilidad` / `paradas` / `condicion` / `convivencia` should replace that repurposing once Phase 7 lands, so the naming stops implying an unrelated concept.

### Home actions

Reportar is a black card (`--report-button`) with a lime orbit (`--action-report-border`); Estadísticas is lime (`--explore-fill`) with an ink border and ink text. These tokens are for the home actions only. The Instagram link sits right below them as a white card with a 3px ink border and the handle in Anton, so it is easy to find for people arriving from the flyer. The Reportar icon is a custom sign (`public/report-icon.png`) drawn as a CSS mask over `currentColor`, so it takes the surrounding text color like a lucide icon.

### Neutral

- **Paper** (`oklch(0.985 0.012 114)`): Light background of every page except home. Kept near white so route colors stay readable.
- **Quiet Panel** (`oklch(0.950 0.022 114)`): App shell panels, dashboard bands, table headers, and quiet section backgrounds.
- **Raised Surface** (`oklch(1 0 0)`): Cards, share modules, form groups, and popovers.
- **Ink** (`oklch(0.170 0.005 114)`): Primary text on light surfaces.
- **Muted Olive-Gray** (`oklch(0.420 0.012 114)`): Secondary text, readable on lime too; never use pale placeholder gray.
- **Border Mist** (`oklch(0.860 0.020 114)`): Dividers, input borders, chip outlines, and chart grid lines.
- **Night** (`oklch(0.160 0.006 114)`): Dark theme background, home included; lime becomes the accent.

### Named Rules

**The Meaning Separation Rule.** Route colors identify routes; problem-category colors identify categories. Do not make one color do both jobs in the same chart mark, and do not use either to imply severity or ranking.

**The Selected Fill Rule.** Unselected chips stay neutral with a colored dot or short mark. Selected chips may use the identity color as a fill with contrast-correct white or black text plus a check icon or outline.

**The No Bait Rule.** In the problem selector, all 13 problems stay equal visual weight until selected. Grouping by category is for scannability only — never color-code or rank problems by severity within the form.

**The No Decorative Wallpaper Rule.** Only home carries the lime background (`.home-page`), because it is the flyer continued. Every other page stays on Paper so color belongs to data, selected states and primary actions.

## 3. Typography

**Display Font:** Anton Regular (`--font-display`, loaded with `next/font`), with Impact fallback
**Body Font:** Geist, with Inter and system sans fallbacks
**Label/Mono Font:** Geist Mono for timestamps, unit identifiers, report IDs, and compact data

**Character:** Anton, the flyer font, carries headings, the app name, home action titles and the home report count. It only exists in regular weight, so never set it bolder. Everything read in small sizes stays in the product sans.

### Hierarchy

- **Display** (Anton 400, 2.5rem, 1.08, uppercase): Home headline only.
- **Headline** (Anton 400, 1rem to 1.5rem): Every `h1` and `h2`, set once in `globals.css`.
- **Title** (620, 1rem, 1.25): Card titles, form group labels, chart captions, and table headings.
- **Body** (400, 0.9375rem, 1.5): Descriptions, methodology, and summaries. Cap prose around 65-75ch.
- **Label** (580, 0.8125rem, 1.2): Buttons, chips, control labels, filter labels, and compact legends. Do not use all-caps tracking as a default style.
- **Data** (560, 0.875rem, 1.25): Unit identifiers, timestamps, numeric counts, ranges, and table values. Use tabular numbers.

### Named Rules

**The Data First Rule.** Numbers, route names, and unit identifiers must align cleanly and use tabular settings. If a chart label wraps badly on mobile, wrap or shorten the label before shrinking the type below readable size — see the problems chart's wrapped-tick approach in `dashboard-charts.tsx`.

**The Balanced Wrap Rule.** Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty` (set once in `globals.css` base layer) so lines break evenly for glance reading on the move.

**The No Display Labels Rule.** Buttons, nav items, chips, form controls, and chart labels always use the UI scale, never display typography. The three home cards (Reportar, Estadísticas, Instagram) are the exception.

## 4. Elevation

The system is flat by default. Depth comes from tonal layering, borders, spacing, and state changes rather than decorative drop shadows. Shadows are reserved for floating elements that must detach from the page: popovers, tooltips, toasts, autocomplete menus, and share/export previews.

### Shadow Vocabulary

- **Popover Shadow** (`0 6px 14px oklch(0.190 0.018 114 / 0.12)`): Autocomplete menus, tooltips, and small floating panels.
- **Toast Shadow** (`0 8px 18px oklch(0.190 0.018 114 / 0.16)`): Undoable submission feedback and temporary confirmations.
- **Share Preview Shadow** (`0 8px 8px oklch(0.190 0.018 114 / 0.10)`): Optional preview lift only; do not pair with a decorative border-and-wide-shadow card style.

### Named Rules

**The Flat-By-Default Rule.** Cards at rest use border or tonal surface, not heavy shadows.

**The No Ghost Card Rule.** Do not combine `border: 1px solid` with a soft shadow blur greater than 8px on cards or buttons.

## 5. Components

### Buttons

- **Shape:** Compact rectangle with 8px radius. Full pill only for tiny status badges or segmented controls.
- **Primary:** `--primary` fill, white text, 12px x 16px padding, medium weight label.
- **Hover / Focus:** 150-200ms color/outline transition. Focus ring is 2px outside using `--primary`, plus a neutral offset.
- **Secondary / Ghost:** Neutral surface with ink text and a visible border. Ghost buttons are for low-risk utility actions only.
- **Disabled / Loading:** Preserve dimensions. Loading uses inline progress text or skeleton affordance, not a centered spinner that shifts layout.

### Chips

- **Route Chips:** Fixed-size compact buttons, 9 across a 2-column grid on mobile. Unselected chips use neutral background, route-colored dot/short bar, ink label, and border. Selected chips use route-color fill, contrast-correct text, check icon, and strong outline.
- **Range Chips:** Neutral segmented controls for `Hoy`, `7 días`, `30 días`, `Todo`. Selected state uses `--primary` or neutral dark fill, not a route or category color.
- **Tap Targets:** Chips and form choices are at least `--tap-target` (44px) tall — the app is used one-handed on a moving bus. Controls that must stay visually small (the `?` help trigger, chart share button) get the `.hit-slop` class, which extends the touch area invisibly by `--hit-slop` on every side.

### Cards / Containers

- **Corner Style:** 8px for cards and dashboard modules, 12px only for larger share cards or app-level panels.
- **Background:** Raised Surface on light theme, raised neutral in dark theme.
- **Shadow Strategy:** Flat at rest. Use border or tonal contrast. Floating overlays may use Popover Shadow.
- **Border:** 1px solid Border Mist. No colored side stripes thicker than 1px.
- **Internal Padding:** 16px on mobile modules, 20-24px for desktop panels and share-card exports.

### Inputs / Fields

- **Style:** Neutral background, 1px border, 8px radius, 12px padding, full-width on mobile.
- **Focus:** Border shifts to `--primary` with a 2px outline.
- **Placeholder:** Must pass contrast; use Muted Olive-Gray, not default browser gray.
- **Error / Disabled:** Error uses Danger with text explanation. Disabled state reduces contrast only within WCAG limits and never hides labels.
- **Unit Field:** Optional field with helper tooltip; do not mark it as optional in the visible label. Accepts either a bus unit number or a licence plate — 1-10 alphanumeric characters, normalized uppercase. Suggestions filter by selected route. Submitting without a unit opens an accessible confirmation dialog whose primary action returns focus to this field; the secondary action confirms submission without a unit.

### Navigation

- **Home:** Compact civic landing with title, mission sentence, live snapshot, two large action buttons, a large Instagram link, theme switch, and mandatory disclaimer. No language switch in v1 — the app is Spanish-only (see `PRODUCT.md`).
- **App Header:** Small logo mark, current route title, theme utility, and clear back/home affordance on `/reportar`.
- **Raycast-Style Nav:** A compact floating or inset top utility bar with crisp active states, icon+label actions where useful, and fast state transitions.
- **Dashboard Filters:** Sticky or near-sticky route and range controls on mobile. The active filter summary should include selected routes and the active range. Filters should never cover chart content. Filter popovers must be scroll-contained, lock page scroll while open, keep an accessible dialog title, and retain a visible close button.

### Problem Selector

Thirteen problems grouped into four categories (`fiabilidad` labelled "Horarios", `paradas`, `condicion`, `convivencia`) as nested `<fieldset>`/`<legend>` sections under one outer "¿Qué pasó?" fieldset. Multi-select — a single trip commonly has more than one problem. Every option is an equal-weight toggle button regardless of category or position; grouping exists purely to make 13 options scannable on a phone, never to imply one problem matters more than another (see the No Bait Rule in §2).

### Dashboard Modules

Dashboard modules are evidence blocks, not generic metric cards. The fixed module order:

1. **Reports per route** — the lead module, horizontal bars in route-identity color, all 10 routes shown, never truncated. Never replaced or preceded by a single network-wide number.
2. **Reports per problem** — horizontal bars across all 13 problems, single accent fill (not route or category color), value labels rather than relying on hover (mobile has no hover).
3. **Reports per category** — the 5-category rollup, a more scannable summary of #2, using the problem-category palette from §2.
4. **Report volume over time** — line chart for the selected range, with a computed tick interval so long ranges (`Todo`, hundreds of daily buckets) don't produce overlapping date labels.
5. **Most-reported units** — ranked list, clicking a row opens the unit explorer below.
6. **Unit explorer** — search or select a reported unit; show total reports, routes it runs, and a history chart for the active range.
7. **Route detail cards** — per-route reports, units reported, and latest report. (Per-route problem breakdown inside these cards is planned but not yet wired — `makeover.md` P12.)

There is no Termo Indicator, fleet-coverage percentage, confidence score, or any other weighted/computed metric. Modules should include compact helper tooltips for range definitions and other methodology details where useful, per the Do's/Don'ts below.

### Logo / App Icon

A black bus on a lime rounded square (`public/icon.svg`), matching the flyer. The favicon, PWA and Apple touch PNGs and `src/app/favicon.ico` are rendered from that SVG — regenerate them together when it changes. No logo motion.

### Share images and videos

The link preview (`/api/og`) is the flyer in miniature: lime background, Anton headline, ink bus and the Instagram handle in a white box. Its sizes are in `SOCIAL_IMAGE_TOKENS`. Videos follow `docs/VIDEO-STYLE.md`.

## 6. Layout Principles

The app is read one-handed on a moving bus. Layout serves glanceability first: one column, big targets, numbers that line up.

- **Single column, centered.** Every page is one vertical column centered with `mx-auto` and `px-4` gutters. Widths by page: report form `max-w-xl`, home content `max-w-xl` inside a `max-w-5xl` section, explore and methodology `max-w-3xl`, the header panel `max-w-5xl`. Prose inside a column caps at `max-w-md`/`max-w-2xl` (about 65-75ch).
- **Spacing scale.** Use the `--space-*` tokens (4, 8, 12, 16, 24, 32px) or their Tailwind equivalents (`gap-1`…`gap-8`). Stack sections with `gap-5`/`gap-3`; pad cards with 16px. No one-off pixel values.
- **Stacking order.** `--z-sticky` (30) for the sticky filter bar, `--z-popover` (50) for popovers, `--z-modal` (60) for the header drawer and dialogs. Never use raw z-index numbers.
- **Sticky chrome.** The header is sticky at the top; the explore filter bar sticks below it at `top-[80px]`. Anchor-linked sections set `scroll-mt-*` so they land below both.
- **Tap targets.** Anything tappable is at least `--tap-target` (44px) tall, or uses `.hit-slop` to reach it invisibly (see Chips). Adjacent targets keep at least a 6px gap so a bump doesn't hit the neighbour.
- **Let CSS lay out.** Use flex, grid and intrinsic sizing; do not measure the DOM in JavaScript for layout (the header drawer height animation is the one documented exception).
- **Text never clips.** Chips and labels wrap rather than overflow or truncate; long problem labels wrap inside filter chips. Truncate only with a full-value path (title or detail view).

## 7. Do's and Don'ts

### Do:

- **Do** use a mostly light interface with a lime home page with dark mode support from v1.
- **Do** use 8px cards, 8px controls, and 12px only for larger app panels or share cards.
- **Do** keep the dashboard vertical on mobile; no chart carousel for v1.
- **Do** make every major dashboard module screenshot-friendly with title, range, legend, data, and takeaway.
- **Do** use tooltips/help popovers for methodology details instead of bloating the main UI with explanatory text.
- **Do** distinguish route-identity colors from problem-category colors.
- **Do** include the mandatory disclaimer: `Proyecto ciudadano, no afiliado a ninguna empresa de transporte`
- **Do** keep Spanish copy complete and centralized in the locale dictionary, even with one locale live.

### Don't:

- **Don't** make the app look affiliated with any transit company. Never name the company in-product.
- **Don't** build a generic complaint counter that treats raw complaint volume as truth.
- **Don't** lead with a single network average that hides a bad route.
- **Don't** reintroduce a weighted scoring index, time decay, or fleet-coverage percentage.
- **Don't** rank or color-code the 13 problems by severity in the report form.
- **Don't** use glassmorphism or `backdrop-filter` blur on any surface — it is also a GPU cost on low-end phones.
- **Don't** use border radii above 16px on cards, panels, or inputs.
- **Don't** combine a 1px card border with soft shadows above 8px blur.
- **Don't** use colored side-stripe borders thicker than 1px on cards, list items, alerts, or callouts.
- **Don't** use gradient text, decorative grid backgrounds, repeating stripe backgrounds, or tiny uppercase tracked eyebrows as section scaffolding.
- **Don't** expose open free-text comments in the app's own reports data model (see PRODUCT.md's "Open-ended reports" exception for the external-form workaround).
- **Don't** request GPS/location permission in v1.
- **Don't** support offline submission in v1.
- **Don't** reintroduce a computed confidence/trust score; use plain report counts and recency instead.

## 8. Responsive Behavior

- **Mobile first.** Base styles target a ~360-412px phone in portrait. That is the primary device; desktop is a wider view of the same column, not a different layout.
- **Breakpoints.** Tailwind defaults only: `sm` (640px) loosens type and spacing (for example `sm:text-base`, `sm:pt-12`) and shows icon-button labels; `lg` (1024px) is used only for the route-detail card grid (`sm:grid-cols-2 lg:grid-cols-3`). Do not add custom breakpoints.
- **Inputs are 16px or larger** on mobile, so iOS Safari does not zoom on focus. Never block browser zoom.
- **Safe areas.** The app does not set `viewport-fit=cover` and has no bottom-fixed UI, so the browser keeps content clear of notches. If either changes, pad with `env(safe-area-inset-*)`.
- **Charts** stay vertical and full-width on mobile; long labels wrap rather than shrink (see the Data First Rule).
- **Motion and performance.** No backdrop blur, no large animated backgrounds; keep continuous animations off the main reading path. All motion respects `prefers-reduced-motion`.
- **Verify** every UI change at a Pixel 7-sized mobile viewport and at desktop, in light and dark, with Playwright screenshots (see AGENTS.md).

## 9. Agent Prompt Guide

Quick references for an agent building UI in this repo. Tokens live in `src/app/globals.css` (CSS variables, OKLCH) and `src/lib/design/tokens.ts` (chart and social-image tokens).

- **Colors:** background `var(--background)`, cards `var(--surface-raised)`, ink `var(--foreground)`, secondary text `var(--muted)`, borders `var(--border)`, primary action `var(--primary)`. Route colors come from `ROUTE_COLORS` and are only for identifying routes. Category colors come from `CATEGORY_COLORS` and are only for problem categories.
- **Components to reuse before writing new ones:** `Button` (variants via CVA), `RouteBadge`, `InfoTooltip`, `ChartCard`, `StickyUtilityBar`, `CenteredPopoverPanel`, `RoutePicker`, `ProblemSelector`.
- **Copy:** every user-facing string goes in `src/lib/i18n/messages/es.ts`.

Example prompts:

- "Add a card to /explorar using `ChartCard`, 16px padding, `rounded-md`, `tabular-nums` for counts, title in the Title style, and a one-line takeaway in `text-muted`. Strings go in `es.ts`."
- "Add a filter chip group: reuse the `.filter-swatch` chip classes, min 44px tall, neutral when unselected, `var(--accent)` fill when selected, route dot only for route chips."
- "Add a help hint next to a form label: use `InfoTooltip` (it already has `.hit-slop`), and put the explanation in the tooltip, not the label."
