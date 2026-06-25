---
name: LegalEase AI Dark
colors:
  surface: '#081425'
  surface-dim: '#081425'
  surface-bright: '#2f3a4c'
  surface-container-lowest: '#040e1f'
  surface-container-low: '#111c2d'
  surface-container: '#152031'
  surface-container-high: '#1f2a3c'
  surface-container-highest: '#2a3548'
  on-surface: '#d8e3fb'
  on-surface-variant: '#d8c3ad'
  inverse-surface: '#d8e3fb'
  inverse-on-surface: '#263143'
  outline: '#a08e7a'
  outline-variant: '#534434'
  surface-tint: '#ffb95f'
  primary: '#ffc174'
  on-primary: '#472a00'
  primary-container: '#f59e0b'
  on-primary-container: '#613b00'
  inverse-primary: '#855300'
  secondary: '#66d8d2'
  on-secondary: '#003735'
  secondary-container: '#1ca19b'
  on-secondary-container: '#00302e'
  tertiary: '#8fd5ff'
  on-tertiary: '#00344a'
  tertiary-container: '#1abdff'
  on-tertiary-container: '#004966'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffddb8'
  primary-fixed-dim: '#ffb95f'
  on-primary-fixed: '#2a1700'
  on-primary-fixed-variant: '#653e00'
  secondary-fixed: '#84f5ee'
  secondary-fixed-dim: '#66d8d2'
  on-secondary-fixed: '#00201e'
  on-secondary-fixed-variant: '#00504d'
  tertiary-fixed: '#c5e7ff'
  tertiary-fixed-dim: '#7fd0ff'
  on-tertiary-fixed: '#001e2d'
  on-tertiary-fixed-variant: '#004c6a'
  background: '#081425'
  on-background: '#d8e3fb'
  surface-variant: '#2a3548'
typography:
  display-lg:
    fontFamily: Domine
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Domine
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Domine
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Domine
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system is engineered for a high-stakes legal environment, prioritizing clarity, authority, and focus. By transitioning to a dark mode aesthetic, the interface reduces eye strain during long hours of document review and research. 

The style combines **Corporate Modern** efficiency with **Minimalist** precision. It utilizes deep slate tones to provide a stable foundation, while gold accents inject a sense of premium service and high-value intelligence. The emotional response is one of calm confidence and technical sophistication—moving away from the "clutter" of traditional legal paperwork into an organized, AI-augmented future.

## Colors

The palette is anchored by a deep Navy background (#0F172A), providing a low-light environment that allows content to recede or advance through tonal shifts rather than vibrant color. 

- **Primary (Gold):** Used exclusively for high-priority calls to action, active states, and critical AI insights. It provides a luxurious contrast against the dark base.
- **Secondary (Teal):** Reserved for success states and secondary AI suggestions to differentiate from core brand actions.
- **Neutrals:** A scale of Slates (#1E293B to #94A3B8) manages the UI structure. 
- **Surface Strategy:** Higher elevation is represented by lighter Slate shades, ensuring a clear visual hierarchy without the need for heavy shadows.

## Typography

The typography strategy balances the traditional authority of legal practice with the precision of modern data science.

- **Headlines (Domine):** A sturdy serif that evokes the feeling of printed law journals and authoritative briefs. It commands respect in the dark interface.
- **Body (Work Sans):** A highly legible sans-serif chosen for its neutral character and exceptional performance on screens, especially in document-heavy views.
- **Labels (JetBrains Mono):** Used for metadata, AI confidence scores, and technical details. The monospaced nature signals "data" and "analysis" clearly against the prose text.

## Layout & Spacing

The design system utilizes a **Fixed Grid** for desktop dashboards to ensure that information-dense legal tables and document viewers remain consistent and predictable.

- **Grid:** A 12-column grid system with 24px gutters.
- **Desktop:** Sidebars are fixed at 280px; the main content area utilizes the 12-column grid.
- **Mobile:** Transition to a fluid single-column layout with 16px margins.
- **Rhythm:** Spacing follows a 4px baseline. Components should primarily use `md` (16px) for internal padding and `lg` (24px) for external grouping.

## Elevation & Depth

In this dark mode environment, depth is communicated through **Tonal Layers** rather than shadows, which can appear "muddy" on deep backgrounds.

1.  **Level 0 (Background):** #0F172A — The base layer for the entire application.
2.  **Level 1 (Default Surface):** #1E293B — Used for cards and main navigation sidebars.
3.  **Level 2 (Raised Surface):** #334155 — Used for hover states, modals, and elements that need to pop against Level 1.
4.  **Outlines:** Use a low-contrast border (#334155) to define shapes clearly without creating visual noise.

Shadows, when necessary for high-priority modals, should be #000000 with 40% opacity and a 20px blur to create a soft "glow" effect that feels more like an occlusion than a drop shadow.

## Shapes

The design system adopts a **Soft** shape language. Corners are slightly rounded to feel modern and accessible, but not so round as to appear "playful" or "consumer-grade."

- Standard buttons and inputs use a 4px (0.25rem) radius.
- Large containers and cards use a 8px (0.5rem) radius.
- AI-specific highlights or "magic" elements may use a 12px radius to subtly distinguish them from standard structural elements.

## Components

### Buttons
- **Primary:** Background #F59E0B (Gold), text #0F172A (Deep Navy). High impact, used for "Generate," "Sign," or "Submit."
- **Secondary:** Outline #334155, text #F8FAFC. For neutral actions.
- **Ghost:** Text #94A3B8, no background. Used for navigation or low-priority actions.

### Cards & Surfaces
- Containers should use #1E293B with a 1px border of #334155.
- Headers within cards should be separated by a 1px divider of the same border color.

### Form Fields
- Inputs use the Level 2 surface (#334155) for the background to stand out from the card surface.
- Focus state: Border changes to #F59E0B with a subtle 2px outer glow.

### AI Indicators (Specialty)
- **AI Suggestion Chips:** Use a subtle teal border and #38B2AC text in JetBrains Mono.
- **Confidence Scores:** Progress bars using a gradient from #1E293B to #F59E0B.

### Data Tables
- Header row: #0F172A (darker than the card) to provide a clear anchor.
- Row zebra striping is unnecessary; use 1px horizontal dividers (#334155) instead.