---
name: Titanium Edge
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393d'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b1f'
  surface-container: '#1e1f23'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343539'
  on-surface: '#e3e2e7'
  on-surface-variant: '#c1c6d7'
  inverse-surface: '#e3e2e7'
  inverse-on-surface: '#2f3034'
  outline: '#8b90a0'
  outline-variant: '#414755'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e69'
  primary-container: '#4b8eff'
  on-primary-container: '#00285c'
  inverse-primary: '#005bc1'
  secondary: '#c8c6c8'
  on-secondary: '#303032'
  secondary-container: '#474649'
  on-secondary-container: '#b6b4b7'
  tertiary: '#c8c6c8'
  on-tertiary: '#303032'
  tertiary-container: '#919092'
  on-tertiary-container: '#29292b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#e4e2e4'
  secondary-fixed-dim: '#c8c6c8'
  on-secondary-fixed: '#1b1b1d'
  on-secondary-fixed-variant: '#474649'
  tertiary-fixed: '#e4e2e4'
  tertiary-fixed-dim: '#c8c6c8'
  on-tertiary-fixed: '#1b1b1d'
  on-tertiary-fixed-variant: '#474649'
  background: '#121317'
  on-background: '#e3e2e7'
  surface-variant: '#343539'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The brand personality is authoritative, technologically advanced, and ultra-premium. It targets a demographic that values both peak athletic performance and sophisticated aesthetics. The UI must evoke a sense of precision, reliability, and exclusivity.

The design style is **Corporate Modern with subtle Glassmorphism**. It utilizes a deep dark mode to allow high-fidelity product photography to pop, creating a "theatre" effect. Contrast is the primary driver of hierarchy—white and electric blue elements sit atop deep obsidian backgrounds. Visual interest is maintained through microscopic details: ultra-fine 1px borders, subtle backdrop blurs on floating navigation, and precision-engineered spacing.

## Colors

The palette is anchored by **Deep Black (#000000)** to provide infinite depth, essential for a premium tech aesthetic. **Graphite Gray** is used for container surfaces to create subtle layered depth without breaking the dark atmosphere. 

**Electric Blue** serves as the high-energy signal color, used exclusively for primary actions, data highlights, and "active" health states. Neutral tones are kept cool-toned to maintain a professional, hardware-inspired look. High contrast is maintained by using pure white for primary headlines and light gray for secondary body text to ensure readability against the dark canvas.

## Typography

This design system uses **Inter** exclusively to lean into its systematic and utilitarian nature, which mirrors the precision of a smartwatch. 

- **Headlines:** Use tight letter-spacing and heavy weights (Bold/ExtraBold) to create impact and "scannability."
- **Data Points:** Large numeric displays (e.g., heart rate or step counts) should use the Display-LG style to emphasize technological capability.
- **Hierarchy:** Use "Label-SM" in uppercase for category headers or overlines above main titles to provide clear structure.
- **Mobile:** Headlines scale down aggressively to prevent awkward line breaks, maintaining a maximum of 32px on small screens.

## Layout & Spacing

The layout follows a **12-column fixed grid** on desktop, centered to create a focused, premium reading experience. Section transitions utilize large vertical gaps (120px+) to allow the product photography to breathe and feel like an editorial spread.

- **Desktop:** 12 columns, 24px gutters. Elements are often centered or use asymmetrical offsets (spanning 6 or 8 columns) to create a dynamic flow.
- **Mobile:** 4 columns with 20px side margins. Content reflows into a single vertical stack.
- **Rhythm:** Use an 8px base unit for all component internal spacing (padding/margins) to ensure a mathematically consistent feel.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layers** and **1px Outlines** rather than heavy shadows.

- **Level 0 (Background):** Pure #000000.
- **Level 1 (Cards/Containers):** Graphite Gray (#1C1C1E) with a subtle 1px border of #2C2C2E.
- **Level 2 (Floating Elements):** Use backdrop-filter (blur: 20px) and a semi-transparent background (rgba(28, 28, 30, 0.8)) to create a glass effect for navigation bars and overlays.
- **Highlights:** For the most important tech specs, a subtle inner glow (Electric Blue at 10% opacity) can be used to simulate a screen emitting light.

## Shapes

The shape language reflects the industrial design of the watch itself—a blend of circular elements and rounded rectangles.

- **Base Corner Radius:** 0.5rem (8px) for small components like inputs and chips.
- **Container Radius:** 1.5rem (24px) for large sections or feature cards, echoing the smooth curvature of premium hardware.
- **Interactive Elements:** Buttons utilize a slightly higher roundedness than inputs to feel more tactile and "clickable."
- **Icons:** Use thin-line (1.5px stroke) icons with rounded caps to maintain the "clean and light" technical feel.

## Components

### Buttons
- **Primary:** Solid Electric Blue background, white text (Inter Bold). No border.
- **Secondary:** Transparent background with a 1px White or Light Gray border.
- **Tertiary/Ghost:** No background or border, just text with a right-pointing chevron.

### Cards (Feature Highlights)
Cards should feature high-resolution renders of the watch. Use a #1C1C1E background with "rounded-xl" corners. Text should be bottom-aligned within the card to keep the product visual clear.

### Health Data Chips
Small, capsule-shaped elements (Pill-shaped) with a subtle background and a thin Electric Blue icon on the left. These are used for quick-scan specs like "50M Water Resistant" or "SpO2 Sensor."

### Input Fields
Darker gray background (#0A0A0A) with a 1px border that glows Electric Blue when focused. Labels should always be visible above the field in Label-SM style.

### Lists
Clean, border-bottom separated lines (rgba(255,255,255,0.1)). Use thin-line icons for list bullets to maintain the premium tech aesthetic.