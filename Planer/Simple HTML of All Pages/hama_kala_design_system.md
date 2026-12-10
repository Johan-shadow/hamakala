---
name: "Hama Kala — هاما کالا (Editorial Boutique)"
description: "High-contrast, art-directed Persian RTL design system pairing raw linen surfaces, deep obsidian-espresso editorial blocks, burnished honey gold accents, and Noto Naskh Arabic + Vazirmatn typography."
---

## Overview

Hama Kala (هاما کالا) is a contemporary boutique specialty food house inspired by luxury cafés, apothecary packaging, and editorial print design. Rather than generic e-commerce grids, the interface pairs warm raw-linen surfaces with deep obsidian-espresso dark editorial bands, architectural hairline dividers, and expressive Persian serif-inspired headlines.

- **Brand Personality:** Art-directed, tactile, quiet luxury, authentic.
- **Design Style:** Editorial Boutique — asymmetrical compositions, dramatic light/dark surface contrast, arched/sculpted photography frames, and generous breathing room.
- **Target Experience:** Mobile-first responsive website (`dir="rtl"`, `lang="fa"`) engineered for Next.js, React, Tailwind CSS, and Motion.

## Colors

The palette contrasts warm raw-linen (`#F7F3EC`) and travertine (`#EDE6DA`) surfaces against deep obsidian-espresso (`#1B1613`) editorial blocks and burnished honey-gold (`#C88A2E`) accents.

- **Primary:** Deep Obsidian-Espresso (`#1B1613`) for dark editorial sections, floating navigation dock, and primary actions.
- **Secondary & Honey Accent:** Burnished Honey Gold (`#8A5A00` / `#C88A2E`) for active indicators, provenance tags, and luxury highlights.
- **Surfaces:** Raw Linen (`#F7F3EC`), Warm Cream (`#F1ECE2`), and Travertine (`#E7DFD1`) with subtle architectural hairlines (`#D5CBBF`).

```yaml
colors:
  honey: "#C88A2E"
  honey-bright: "#E0A443"
  sage: "#4A5D4E"
  success: "#2E6F40"
  on-success: "#FFFFFF"
  light:
    primary: "#1B1613"
    on-primary: "#F7F3EC"
    primary-container: "#2D2520"
    on-primary-container: "#EDE6DA"
    secondary: "#8A5A00"
    on-secondary: "#FFFFFF"
    secondary-container: "#F5E4C8"
    on-secondary-container: "#3D2600"
    tertiary: "#4A5D4E"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F3EC"
    on-background: "#1B1613"
    surface: "#F7F3EC"
    surface-dim: "#DFD8CC"
    surface-bright: "#FAF7F2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1ECE2"
    surface-container: "#EAE3D7"
    surface-container-high: "#E2D9CB"
    surface-container-highest: "#D8CEBE"
    on-surface: "#1B1613"
    surface-variant: "#E7DFD1"
    on-surface-variant: "#524942"
    outline: "#7A6F67"
    outline-variant: "#D5CBBF"
    inverse-surface: "#1B1613"
    inverse-on-surface: "#F7F3EC"
    inverse-primary: "#E0A443"
  dark:
    primary: "#E0A443"
    on-primary: "#1B1613"
    primary-container: "#2D2520"
    on-primary-container: "#F7F3EC"
    secondary: "#FFB959"
    on-secondary: "#3D2600"
    secondary-container: "#8A5A00"
    on-secondary-container: "#FFF2E7"
    tertiary: "#9BB09F"
    on-tertiary: "#1E2A20"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#14110F"
    on-background: "#F1ECE2"
    surface: "#14110F"
    surface-dim: "#14110F"
    surface-bright: "#2D2520"
    surface-container-lowest: "#0E0C0A"
    surface-container-low: "#1B1613"
    surface-container: "#231D19"
    surface-container-high: "#2D2520"
    surface-container-highest: "#382F29"
    on-surface: "#F1ECE2"
    surface-variant: "#382F29"
    on-surface-variant: "#C9BFB4"
    outline: "#9A8E84"
    outline-variant: "#3D342E"
    inverse-surface: "#F1ECE2"
    inverse-on-surface: "#1B1613"
    inverse-primary: "#8A5A00"
```

## Typography

A dual-font Persian editorial pairing: **Noto Naskh Arabic** brings classical calligraphic poise to display and section headlines, while **Vazirmatn** delivers crisp, geometric clarity for UI controls, body copy, and tabular numerals.

- **Directionality:** Every page and component MUST set `dir="rtl"` and `lang="fa"` on `<html>`.
- **Numbers:** Prices, quantities, and order IDs use `tabular-nums`.
- **Mobile tokens:** Mobile screens (`390px`) MUST use `-mobile` counterparts (`display-lg-mobile`) where available.

```yaml
typography:
  display-lg:
    fontFamily: "Noto Naskh Arabic"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Noto Naskh Arabic"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Noto Naskh Arabic"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Noto Naskh Arabic"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Vazirmatn"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Vazirmatn"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Vazirmatn"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first asymmetrical 12-column editorial grid (`390px` primary frame, expanding to `1200px` max-width on desktop) using generous vertical rhythm and crisp `1px` architectural dividers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

## Elevation & Depth

Depth is achieved through **dramatic light/dark tonal contrast** (Raw Linen `#F7F3EC` vs Obsidian-Espresso `#1B1613`), thin `1px` architectural rules, and overlapping editorial sheets rather than heavy drop shadows.

## Shapes

Sculptural, architectural geometry: arched top-rounded hero windows (`rounded-t-full`), soft editorial cards (`rounded-lg`), and crisp pill CTAs (`rounded-full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Intentional, unhurried editorial motion with smooth image scaling, subtle 3D perspective tilt on featured product stages, and crisp tactile press states.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Quiet, refined, honest Persian. No marketplace hype.
- **Product Catalog:** عسل (Honey), شیرینی خوانساری (Khansari Traditional Sweets), کشمش (Raisins), گردو (Walnuts).
- **Scope Restraints:** No search inputs, no filters/sorting, no wishlists, no discounts or star ratings, and no map in order tracking.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Stepper** → `@components/stepper.html` — `stepper-standard`, `stepper-invalid`
