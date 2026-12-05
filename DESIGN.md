---
name: "IGNIS · Flame in Freefall"
description: "Swiss Aerospace Exhibition Catalog design system for auditable NASA/JAXA microgravity combustion research and spacecraft fire-safety decision support."
colors:
  signal-vermilion: "#DC3B19"
  vermilion-ink: "#B52D0E"
  telemetry-cobalt: "#1B4D9B"
  status-nominal: "#0F6B46"
  status-warning: "#9A4204"
  status-error: "#B01E2B"
  status-modeled: "#4D3FA8"
  archival-bone: "#F2EFE9"
  specimen-bay: "#EAE5DC"
  elevated-bone: "#F8F6F1"
  bone-hover: "#E2DDD2"
  graphite-ink: "#141518"
  slate-mute: "#484E59"
  hairline-rule: "rgba(20, 21, 24, 0.22)"
  disabled-slate: "#757C87"
  carbon-plate: "#0F1115"
  carbon-bay: "#151921"
  carbon-panel: "#181C24"
  carbon-hover: "#212733"
  carbon-mute: "#A5ADBA"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(42px, 5.4vw, 76px)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(28px, 3.6vw, 44px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
    fontFeature: "tnum"
rounded:
  r1: "2px"
  r2: "4px"
  r3: "8px"
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "40px"
components:
  button-primary:
    backgroundColor: "{colors.graphite-ink}"
    textColor: "{colors.archival-bone}"
    rounded: "{rounded.r1}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-ink}"
    textColor: "{colors.archival-bone}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.r1}"
    padding: "13px 22px"
  button-secondary-hover:
    backgroundColor: "{colors.specimen-bay}"
    textColor: "{colors.graphite-ink}"
  card-workbench:
    backgroundColor: "{colors.elevated-bone}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.r2}"
    padding: "20px 22px"
  input-field:
    backgroundColor: "{colors.archival-bone}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.r1}"
    padding: "10px 12px"
  chip-citation:
    backgroundColor: "{colors.elevated-bone}"
    textColor: "{colors.telemetry-cobalt}"
    rounded: "{rounded.r1}"
    padding: "1px 8px"
  badge-status:
    backgroundColor: "{colors.specimen-bay}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.r1}"
    padding: "3px 8px"
  nav-bar:
    backgroundColor: "{colors.archival-bone}"
    textColor: "{colors.graphite-ink}"
    height: "64px"
    padding: "10px 48px"
  drawer-provenance:
    backgroundColor: "{colors.archival-bone}"
    textColor: "{colors.graphite-ink}"
    padding: "24px"
    width: "560px"
---

# Design System: IGNIS · Flame in Freefall

## Overview

**Creative North Star: "The Swiss Aerospace Exhibition Catalog"**

IGNIS presents microgravity combustion telemetry as a high-contrast Swiss exhibition specimen plate anchored directly to verified NASA Physical Sciences Informatics (PSI) row identifiers and physical Minimum Oxygen Concentration (MOC) boundaries. Warm archival bone paper (`#F2EFE9`) and dense matte graphite ink (`#141518`) establish a calm, print-inspired scientific workbench where exposed `1px` architectural registration grids organize dense experimental tables, telemetry readouts, and coupled physics simulations without ornamental chrome.

The visual system adapts cleanly across two distinct operational modes: a persuasive editorial exhibition sheet on the landing overview (`1440px` max width) that demonstrates why `0g` spherical diffusion flames behave differently from `1g` buoyant flames, and dense operational workbenches (`1280px` max width) for the Risk Simulator, Ask IGNIS, Experiment Explorer, Physics Lab, and Corpus Analytics. An inverted carbon-plate dark theme (`#0F1115` ground with `#F2EFE9` ink) preserves identical stroke discipline and high-contrast legibility. IGNIS explicitly rejects near-black neon glassmorphism, backdrop blur, gradient text, ambient particle backdrops, and decorative eyebrow kickers above hero headings.

**Key Characteristics:**
- Warm archival bone paper (`#F2EFE9`) paired with matte graphite ink (`#141518`) and exposed `1px` structural registration rules.
- Signal vermilion (`#DC3B19` display, `#B52D0E` accessible ink) reserved strictly for `0g` MOC hazard thresholds, active indicators, and primary registration marks.
- Telemetry cobalt (`#1B4D9B`) dedicated to `1g` reference baselines, clickable experiment citation chips, and provenance links.
- Dual-channel accessibility: every status and refusal state pairs semantic color with geometric iconography, typographic stamps, and distinct CSS border patterns.
- Crisp tactile feedback (`scale(0.97)` on press under `150ms–260ms` cubic-bezier motion) with complete `prefers-reduced-motion` degradation.

## Colors

A disciplined editorial-scientific palette grounded in archival paper neutrals, a single signal vermilion accent for orbital hazard thresholds, a cobalt secondary for reference telemetry, and four high-contrast semantic status inks.

### Primary
- **Signal Vermilion** (`#DC3B19`): Registration mark in the masthead, hero headline emphasis, `0g` MOC contour traces, focus-visible outlines, active navigation underlines, range slider thumbs, and primary KPI alert values. (Dark carbon-plate equivalent: `#FF5A36`.)
- **Vermilion Ink** (`#B52D0E`): Accessible hover/active fill for primary action buttons, active navigation CTA pills, and small-text alert readouts against bone paper. (Dark carbon-plate equivalent: `#FF7857`.)

### Secondary
- **Telemetry Cobalt** (`#1B4D9B`): `1g` baseline curves, specimen card index numbers, clickable inline experiment citation chips, inline hyperlinks, table link buttons, and progress fill bars. (Dark carbon-plate equivalent: `#72AEFF`.)

### Tertiary
- **Status Nominal** (`#0F6B46`): Safe operating envelope readouts and verified pass indicators. (Dark carbon-plate equivalent: `#4ADE80`.)
- **Status Warning** (`#9A4204`): Data-quality limitation banners, dashed quarantine flags, and character-limit threshold text. (Dark carbon-plate equivalent: `#F59E0B`.)
- **Status Error** (`#B01E2B`): Solid `3px` pipeline error banners and out-of-bounds alerts. (Dark carbon-plate equivalent: `#FF6B78`.)
- **Status Modeled** (`#4D3FA8`): Double-bordered (`4px`) disclosure banners flagging extrapolated partial-g rows. (Dark carbon-plate equivalent: `#B8B0FF`.)

### Neutral
- **Archival Bone** (`#F2EFE9`): Primary page ground, sticky masthead, form inputs, table scroll viewport, and slide-over provenance drawer surface; doubles as ink on dark carbon-plate surfaces.
- **Specimen Bay** (`#EAE5DC`): Recessed container background for the gravity-regime specimen stage, fact tiles, status tags, and call-to-action footer bands.
- **Elevated Bone** (`#F8F6F1`): Workbench cards, architecture ledger cells, provenance banners, and secondary surface panels.
- **Bone Hover** (`#E2DDD2`): Hover surface state for compact icon buttons and theme toggle controls.
- **Graphite Ink** (`#141518`): Primary body typography, headings, solid primary buttons, strong `1px` and `2px` architectural grid borders, and range thumb borders.
- **Slate Mute** (`#484E59`): Secondary descriptive copy, table metadata labels, KPI captions, and chart axis annotations.
- **Hairline Rule** (`rgba(20, 21, 24, 0.22)`): Subtle internal table row dividers, specimen horizontal separators, and secondary panel strokes.
- **Disabled Slate** (`#757C87`): Inactive control indicators paired with `0.5` opacity.
- **Carbon Plate** (`#0F1115`): Inverted dark theme primary background ground and hover ink on dark vermilion CTAs.
- **Carbon Bay** (`#151921`): Dark theme recessed specimen bay and fact tile background.
- **Carbon Panel** (`#181C24`): Dark theme card and elevated workbench container background.
- **Carbon Hover** (`#212733`): Dark theme interactive surface hover fill.
- **Carbon Mute** (`#A5ADBA`): Dark theme secondary descriptive copy and metadata labels.

### Named Rules
**The Signal Rarity Rule.** Signal vermilion (`#DC3B19`) and vermilion ink (`#B52D0E`) are reserved for `0g` ignition thresholds, active focus rings, and interactive call-to-action highlights; never use vermilion for decorative fills or large page backgrounds.

**The Dual-Channel Status Rule.** Meaning is never conveyed by color alone: every diagnostic banner and provenance tag pairs its semantic ink with a distinct geometric icon and a unique stroke style (solid `3px` for error, double `4px` for modeled data, dashed for insufficient evidence or warning flags, dotted `3px` for out-of-scope, groove `4px` for clarification).

## Typography

**Display Font:** Archivo (weights `600–800`, fallback `"Helvetica Neue", Arial, sans-serif`)
**Body Font:** Inter (weights `400–700`, fallback `system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** IBM Plex Mono (weights `400`, `500`, `600`, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`)

**Character:** Monumental, tightly tracked uppercase `Archivo` headlines evoke aerospace technical bulletins and Swiss museum plates, while neutral `Inter` prose keeps dense safety rationales effortless to scan and `IBM Plex Mono` anchors every pressure, oxygen percentage, and experiment ID to fixed-width precision.

### Hierarchy
- **Display** (`800`, `clamp(42px, 5.4vw, 76px)`, `0.94` line-height, `-0.035em` letter-spacing): Hero exhibition headline set in uppercase `Archivo` with vermilion emphasis on key hazard phrasing.
- **Headline** (`800`, `clamp(28px, 3.6vw, 44px)`, `1.04` line-height, `-0.03em` letter-spacing): Top-level page titles across workbench views, paired with a `15.5px` (`1.6` line-height, `68ch` max width) lead paragraph.
- **Title** (`800` for section headings at `clamp(24px, 2.6vw, 34px)` / `22px` default, `-0.025em` letter-spacing; `700` for card subheadings at `17px`): Structural band headers and workbench card titles.
- **Body** (`400`, `15px`, `1.55` line-height): Primary operational copy, answer markdown constrained to `72ch` max width, and `18.5px` max hero leads constrained to `58ch`.
- **Label** (`600`, `11px–12.5px`, `1.2` line-height, `0.06em–0.08em` letter-spacing, uppercase): Masthead navigation links (`12.5px`), specimen plate headers (`11.5px`), KPI captions, citation chips (`12px`), and table headers (`13px`).

### Named Rules
**The Tabular Measurement Rule.** Every telemetry figure, KPI ledger readout, table cell, and experiment identifier uses `IBM Plex Mono` with `tabular-nums` enabled so oxygen percentages, kPa pressures, and burn rates align vertically across columns and live slider updates.

**The Condensed Exhibition Voice Rule.** Display and page headings use tight negative tracking (`-0.025em` to `-0.035em`) with balanced line wrapping; never apply decorative letter-spacing to `Archivo` headings or replace them with generic system fonts.

## Layout

IGNIS uses two disciplined container scales mapped to page intent. The landing exhibition sheet fills up to `1440px` (`margin: 0 auto`) with full-bleed internal horizontal rules, whereas operational workbenches constrain content to `1280px` with `clamp(22px, 3vw, 36px)` top padding, `clamp(16px, 3vw, 36px)` horizontal padding, and `72px` bottom clearance.

The landing first viewport splits asymmetrically (`1.15fr` editorial thesis column separated by a `1px` solid vertical rule from a `0.85fr` recessed specimen bay), anchored across the fold bottom by a 4-column hairline-divided KPI ledger. Below the fold and across operational pages, layouts step cleanly through 4-column (`220px` min), 3-column (`280px` min or fixed `3`-column specimen grid), and 2-column (`340px` min) grids with `16px` or `24px` gutters and a `4px–40px` spacing scale (`4px`, `8px`, `12px`, `16px`, `24px`, `40px`).

Responsive adaptation occurs at two strict breakpoints:
- **Medium / Tablet (`1020px` max-width):** Collapses the split hero to a single vertical column (replacing the vertical divider with a `1px` horizontal rule), reflows 4-column KPI ledgers and architecture grids into `2`-column matrices, and reduces the 3-column experiment specimen grid to `2` columns.
- **Small / Mobile (`640px` max-width):** Compacts the masthead (`46px` min-height, `8px 14px` padding), hides the masthead subtitle metadata, stacks specimen chambers, KPI cells, architecture ledgers, and experiment cards into `1` column, and stacks provenance drawer key-value rows vertically.

## Elevation & Depth

IGNIS is strictly flat-by-default: resting cards, tables, navigation bars, and specimen bays sit at `0px` elevation without drop shadows. Depth and containment are communicated through **tonal paper stepping**—alternating between Archival Bone (`#F2EFE9`), Recessed Specimen Bay (`#EAE5DC`), and Elevated Bone (`#F8F6F1`)—reinforced by crisp `1px` and `2px` solid graphite ink (`#141518`) architectural rules.

The stylesheet defines a subtle ambient shadow token (`0 2px 6px rgba(20, 21, 24, 0.06)` in light theme; `0 4px 12px rgba(0, 0, 0, 0.36)` in dark theme) reserved for rare lifted surfaces rather than standard cards. Modal depth is used exclusively for the right-docked provenance detail drawer, which isolates the `560px` panel over a `rgba(20, 21, 24, 0.56)` translucent scrim and a `2px` left border rule without backdrop blur.

### Named Rules
**The Flat-By-Default Rule.** Surfaces rest at `0px` elevation and distinguish hierarchy through surface tone (`#F2EFE9` vs. `#EAE5DC` vs. `#F8F6F1`) and `1px` ink rules; never stack soft SaaS drop shadows onto cards or telemetry tiles.

**The Registration Grid Rule.** Multi-cell telemetry ledgers and specimen matrices share collapsed `1px` solid borders (`#141518`) rather than floating gaps with heavy outer shadows.

## Shapes

The system employs razor-crisp architectural geometry with tightly constrained border radii:
- **Micro-corner (`2px`):** Applied consistently to buttons, form inputs, select dropdowns, textareas, recessed bays, citation chips, status tags, table viewports, list items, and member avatars.
- **Container-corner (`4px`):** Applied exclusively to workbench cards and diagnostic provenance banners.
- **Square (`0px`):** Enforced on range slider tracks (`4px` height), range slider thumbs (`16px` square with `2px` ink border), masthead registration dot (`12px` square), full-bleed exhibition grid cells, and telemetry progress tracks (`10px` height).
- **Organic / Circular Exception:** Reserved solely for physical combustion geometry (`50%` circle for the `100px` `0g` spherical diffusion flame and `24px` loading spinner; `50% 50% 50% 50% / 68% 68% 32% 32%` teardrop for the `68px × 102px` `1g` buoyant flame).

Iconography across the entire application uses a custom `20×20` SVG grid with `1.5px` stroke weight, `square` line caps, and `miter` line joins—eliminating rounded consumer icon packs in favor of technical drafting precision.

## Components

Every interactive control delivers immediate, low-latency mechanical feedback (`150ms–180ms` color/border transitions and `scale(0.97)` press compression under `cubic-bezier(0.23, 1, 0.32, 1)`), with high-visibility `2px` Signal Vermilion (`#DC3B19`) focus-visible rings offset by `2px`.

### Buttons
- **Shape:** Crisp micro-corners (`2px` radius) with `1px` solid graphite ink (`#141518`) framing.
- **Primary:** Solid graphite ink (`#141518`) background with archival bone (`#F2EFE9`) text, `13px 22px` padding (`9px 16px` for compact workbench actions), `14px` (`13px` compact) `600`-weight `Inter` label.
- **Hover / Focus:** Transitions over `180ms` to vermilion ink (`#B52D0E`) background and border (`#F2EFE9` text in light mode; `#0F1115` in dark mode) on pointer hover; `:active` compresses to `scale(0.97)` over `150ms`; `:focus-visible` renders a `2px` solid `#DC3B19` outline at `2px` offset.
- **Secondary / Ghost / Compact Icon:** Transparent or elevated bone (`#F8F6F1`) fill with `1px` strong or hairline border and `#141518` text, shifting to `#EAE5DC` or `#E2DDD2` on hover; compact icon controls use `6px 10px` padding and `12.5px` `600`-weight text.

### Chips
- **Style:** Inline `IBM Plex Mono` pills (`2px` radius) with `1px` borders; citation chips use elevated bone (`#F8F6F1`) fill, telemetry cobalt (`#1B4D9B`) border and text, and `1px 8px` padding at `12px` `600`-weight.
- **State:** Provenance and status tags use `3px 8px` padding at `11.5px` `600`-weight with `#EAE5DC` fill by default, transparent fill with `#1B4D9B` border for data regime tags, `#B52D0E` border for alert/example tags, and `1px dashed` `#9A4204` border with flag icon for data-quality warnings. Citation chips shift background to `#EAE5DC` on hover and scale to `0.96` when pressed.

### Cards / Containers
- **Corner Style:** `4px` radius for standard workbench cards (`2px` for recessed bays and list items; `0px` for ruled exhibition ledger cells).
- **Background:** Elevated bone (`#F8F6F1`) for cards (`#EAE5DC` for recessed bays and callouts).
- **Shadow Strategy:** Flat (`0px` elevation) per the Flat-By-Default Rule.
- **Border:** `1px` solid `#141518` (`rgba(20, 21, 24, 0.22)` on recessed bays; `#DC3B19` on alert callouts; `#1B4D9B` on info callouts). Interactive experiment specimen cards highlight their border to `#DC3B19` and fill to `#EAE5DC` on hover.
- **Internal Padding:** `20px 22px` on workbench cards (`14px 16px` on recessed bays; `22px` on ledger cells).

### Inputs / Fields
- **Style:** Archival bone (`#F2EFE9`) fill, `#141518` text, `1px` solid `#141518` border, `2px` radius, `10px 12px` padding (`14px` text; textareas `88px` min-height with vertical resize). Range sliders use a `4px` hairline track (`0px` radius) and a `16px × 16px` square `#DC3B19` thumb framed by a `2px` `#141518` border.
- **Focus:** `2px` solid `#DC3B19` outline with `2px` offset; range thumbs scale to `1.15` on pointer hover and `0.95` while dragging.
- **Error / Disabled:** Disabled controls render at `0.5` opacity with `not-allowed` cursor; near-limit character counters shift to warning amber (`#9A4204`).

### Navigation
- **Style:** Sticky full-width masthead (`64px` min-height, `1440px` inner max-width, `10px clamp(16px, 3vw, 48px)` padding) on `#F2EFE9` with a `1px` solid `#141518` bottom rule. Brand lockup pairs a `12px` square `#DC3B19` registration mark with `18px` `Archivo` `800`-weight uppercase wordmark and `11px` `IBM Plex Mono` subtitle separated by a `1px` vertical rule. Links use `12.5px` `600`-weight uppercase `Inter` (`0.06em` tracking) with `2px` transparent bottom border shifting to `#DC3B19` on active route and `#B52D0E` text on hover; the primary Risk Simulator nav link uses a solid `#141518` pill (`6px 12px` padding) turning `#B52D0E` on hover/active; a compact `Bone` / `Dark` theme button (`5px 10px` padding, `11.5px` mono) sits at the trailing edge.

### Slide-Over Provenance Drawer & Gravity Specimen Plate
- **Slide-Over Provenance Drawer:** `560px` max-width (`100%` on mobile) right-docked panel over a `rgba(20, 21, 24, 0.56)` scrim with `2px` solid `#141518` left border and `24px` padding. Enters using `260ms` drawer easing `cubic-bezier(0.32, 0.72, 0, 1)` from `translateX(32px)` via `@starting-style` and locks focus with `Escape` dismissal.
- **Gravity Specimen Plate:** Recessed `#EAE5DC` chamber comparing `1g Earth Buoyant` (`68px × 102px` convective flame) against `0g Orbital Diffusion` (`100px` spherical flame with subtle `4s` pulse) above a continuous `1g` dashed cobalt vs. `0g` solid vermilion MOC envelope SVG trace (`56.5 kPa` baseline). All keyframe motion halts immediately under `prefers-reduced-motion: reduce`, clamping transitions to `120ms ease` over opacity and color properties only.

## Do's and Don'ts

### Do:
- **Do** anchor every claim, telemetry figure, and status readout to `IBM Plex Mono` (`tabular-nums`) and expose row-level experiment IDs as interactive `1px`-bordered citation chips (`#1B4D9B`).
- **Do** keep surfaces flat (`0px` shadow) and communicate containment through stepped bone paper tones (`#F2EFE9`, `#EAE5DC`, `#F8F6F1`) and `1px` solid `#141518` borders.
- **Do** pair every status, warning, modeled-data, or refusal state with both a geometric `20×20` miter-join SVG icon and a distinct border pattern (solid, double, dashed, dotted, or groove).
- **Do** restrict signal vermilion (`#DC3B19` / `#B52D0E`) to `0g` flammability thresholds, active indicators, focus rings, and primary hover fills so its visual urgency stays sharp.
- **Do** provide tactile `scale(0.97)` press compression under `150ms` `cubic-bezier(0.23, 1, 0.32, 1)` while honoring `prefers-reduced-motion: reduce` (`animation: none`, `120ms ease` color/opacity transitions).

### Don't:
- **Don't** introduce dark neon glassmorphism, `backdrop-filter: blur(...)`, gradient headline fills, or decorative floating particle canvases anywhere in the application.
- **Don't** place uppercase eyebrow kickers above hero `<h1>` titles; lead directly with monumental `Archivo` typography and ground archival metadata underneath.
- **Don't** round buttons, inputs, chips, or workbench cards into soft consumer pills (`>4px` radius); maintain `2px` and `4px` architectural corners (with `0px` square slider thumbs).
- **Don't** use generic rounded icon libraries or emoji glyphs in UI controls or diagnostic banners; use only square-cap, miter-join geometric SVGs.
- **Don't** convey risk, modeled provenance, or error severity through color alone without accompanying text stamps and stroke differentiation.
