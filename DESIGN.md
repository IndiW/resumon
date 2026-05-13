---
name: Resumon
description: Turn your resume into an animated holographic Pokémon trading card.
colors:
  pack-red: "#EF4444"
  pack-red-deep: "#DC2626"
  foil-crimson: "#8B1A1A"
  foil-crimson-border: "#C0392B"
  parchment: "#FAFAF8"
  editor-slate: "#171717"
  binder-gray: "#F3F4F6"
  label-gray: "#9CA3AF"
  divider-gray: "#E5E7EB"
  success-green: "#22C55E"
  card-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 900
    lineHeight: 1.2
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "24px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "24px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.pack-red}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.pack-red-deep}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.editor-slate}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  input-field:
    backgroundColor: "{colors.binder-gray}"
    textColor: "{colors.editor-slate}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
  wizard-panel:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.editor-slate}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: Resumon

## 1. Overview

**Creative North Star: "The First Edition"**

Resumon's visual system runs on a single conviction: the trading card is the product. The wizard, the form fields, the step progress — all of it is infrastructure for delivery. "The First Edition" means pristine condition, lightly handled, protected in a sleeve. Precise borders, careful composition, the quiet pride of the mint-condition card. The app shell is calm and purposeful so the card reveal hits harder by contrast.

There are two registers in this system, and they are deliberately distinct. The **wizard shell** is restrained: flat Parchment surfaces, a single Pack Red accent used sparingly, crisp Geist typography at two weights. The **card surface** is vivid: dense type, rich gradients per Pokémon type theme, holographic overlays, dramatic shadow. The gap between them is intentional — you should feel the shift from "form" to "object" as soon as the card appears.

This system forbids: the pastel-gradient-on-white SaaS look, emoji as decorative placeholders, generic rounded-white-card interfaces, and anything that reads as a LinkedIn feature, resume builder, or corporate HR tool. The aesthetic should feel like you're holding a real card at a shop table under good light — not looking at a website that wishes it were a card.

**Key Characteristics:**
- Two distinct registers: quiet wizard shell and vivid card surface — these are not unified
- Pack Red used at ≤15% of any given screen; its rarity makes it mean something
- Font-weight contrast (900 vs 400) is the primary hierarchy mechanism — no custom type scales
- One dramatic shadow in the entire system, reserved exclusively for the trading card
- Flat Parchment background in the wizard; no gradient decoration


## 2. Colors: The First Edition Palette

Two anchor reds, a warm parchment shell, and a sovereign type-theme system for the card surface.

### Primary
- **Pack Red** (`#EF4444`): The brand accent and the only action color in the wizard shell. Used for primary CTA buttons, active step indicators, and input focus borders. Appears at ≤15% of any given surface by area — never as a background fill, never decorative.
- **Pack Red Deep** (`#DC2626`): Hover and pressed state for Pack Red elements only. Never used at rest.

### Secondary
- **Foil Crimson** (`#8B1A1A`): The card-back color. Deep, collector-grade red — reserved entirely for the `CardBack` component and the embossed brand mark. Forbidden on any wizard surface.
- **Foil Crimson Border** (`#C0392B`): The outer border ring on the card back only.

### Tertiary — Type Theme System
The 12 Pokémon type themes (defined in `lib/card-type.ts`) are a separate controlled palette that governs the card surface. Each type has a primary color, a text-on-color value, and two card-background gradient stops. Type colors never cross over into wizard UI. They are documented in the trading-card signature component section.

### Neutral
- **Parchment** (`#FAFAF8`): The wizard-page background. Warm, almost-but-not-white — subtly tinted toward red so Pack Red accents feel native rather than imported. Replaces all pastel gradient backgrounds.
- **Editor's Slate** (`#171717`): Primary text. Near-black with a warm tint. The weight of ink on card stock.
- **Card White** (`#FFFFFF`): Wizard panel backgrounds. Pure white lifts panels one visual step above Parchment without a shadow.
- **Binder Gray** (`#F3F4F6`): Input field fills, form field backgrounds, toggle containers.
- **Label Gray** (`#9CA3AF`): Secondary text — field category labels, helper text, placeholder values, inactive step labels.
- **Divider Gray** (`#E5E7EB`): Borders, horizontal rules, step connectors, ghost button outlines.
- **Success Green** (`#22C55E`): Completed-step indicators and upload confirmation states only. Never used as a general positive accent.

### Named Rules
**The One-Accent Rule.** Pack Red appears at ≤15% of any given surface. Never use it on backgrounds, decorative borders, or hover states where a neutral would serve. If it's everywhere, it means nothing.

**The Two-Register Rule.** Foil Crimson (`#8B1A1A`) belongs to the card back and the brand mark only. No wizard element ever carries this color. The sovereignty is structural — it keeps the card's palette uncrossed.


## 3. Typography

**Display Font:** Geist (variable weight, `--font-geist-sans`), system-ui fallback
**Body Font:** Geist (same stack — single family throughout)
**Mono Font:** Geist Mono (`--font-geist-mono`) for shareable URL display and encoded slugs

**Character:** A single sans family run the whole way through — but weight contrast does the work. Font-black (900) for display, headings, labels, and card stats; regular (400) for instructions, body, and descriptions. The brevity is intentional: this isn't an editorial product that needs a display serif. The card provides the spectacle; the app shell stays out of its way.

### Hierarchy
- **Display** (900, 3rem / 48px, lh 1, ls -0.02em): The product name "Resumon" in the page header only. One instance per page. Split coloring accepted (Pack Red on "Re", Editor's Slate on "sumon").
- **Title** (900, 1.125rem / 18px, lh 1.2): Step section headings ("Upload your resume", "Review your card"). Short, declarative, no periods.
- **Body** (400, 0.875rem / 14px, lh 1.5): Descriptions, instructions, form field values. Max line length 65ch.
- **Caption** (400, 0.75rem / 12px, lh 1.4): Helper text, error messages, secondary hints below fields.
- **Label** (900, 0.625rem / 10px, lh 1, ls 0.1em, uppercase): Field category labels. All-caps, heavy, tight tracking — the data-panel energy of a real Pokémon card's stat layout.

### Named Rules
**The Weight Contrast Rule.** Every typographic grouping must contain at least one 900-weight element and one 400-weight element. A screen where all text is the same weight is a flat screen — hierarchy was not designed, only written.


## 4. Elevation

**Flat with one statement exception: the trading card.**

All wizard panels, form fields, toggle switches, and buttons are flat at rest — no shadows, no visual lift. Depth is expressed through background-color layering: Parchment (`#FAFAF8`) as the page base → Card White (`#FFFFFF`) for wizard panels → Binder Gray (`#F3F4F6`) for field fills. Each layer is visually distinct without a shadow.

The trading card breaks this rule by design. It receives the system's only dramatic shadow unconditionally. The contrast between the flat app shell and the shadow-lifted card creates the sense that the card is a physical object that has been placed onto the interface — not rendered by it.

### Shadow Vocabulary
- **Card Lift** (`0 25px 50px -12px rgba(0,0,0,0.25)`): The trading card only. The single instance of dramatic shadow in the system. Applied unconditionally to the CardAnimator wrapper.
- **Wizard Panel** (`0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)`): The main wizard form container. Soft and ambient — enough to float the panel, not enough to compete with the card.

### Named Rules
**The Flat-By-Default Rule.** Every element starts shadowless. The card gets Card Lift unconditionally. The wizard panel gets Wizard Panel. Nothing else — no buttons, no inputs, no step indicators — receives a shadow.


## 5. Components

### Buttons
Confident and direct. Rounded edges (12px), full-width in the wizard context, weight 900 at 14px.

- **Shape:** Gently curved (12px radius)
- **Primary:** Pack Red (`#EF4444`) fill, white (900, 14px), 12px top/bottom 24px left/right padding. Full-width in wizard.
- **Hover:** Pack Red Deep (`#DC2626`). No transform, no lift, no shadow — color shift only.
- **Disabled:** Binder Gray fill, Label Gray text. Never Pack Red at reduced opacity.
- **Ghost / Back:** 2px solid Divider Gray border, transparent fill, Editor's Slate text (600 weight). Same radius, same padding.
- **Focus-visible:** 2px Pack Red outline offset 2px. Visible keyboard ring.

### Cards / Wizard Panels
- **Corner Style:** Rounded-large (24px radius)
- **Background:** Card White (`#FFFFFF`)
- **Shadow:** Wizard Panel shadow — the only shadow in the wizard
- **Border:** None
- **Internal Padding:** 32px all sides

### Inputs / Fields
- **Style:** 2px solid Divider Gray border, Binder Gray fill, 12px radius
- **Focus:** Border shifts to Pack Red (`#EF4444`). No glow, no drop shadow — border color only.
- **Disabled:** Label Gray text, Binder Gray border, reduced opacity (0.6).
- **Error:** Caption-weight Pack Red text below the field. No red border — error is communicated in text, not decoration.
- **Textarea:** Identical styling, `resize: none`.

### Input Toggle (PDF / Paste Text)
- **Container:** Binder Gray fill, 12px radius, 4px inset padding
- **Active pill:** Card White fill, Wizard Panel shadow (soft), Editor's Slate text (600 weight)
- **Inactive label:** Label Gray text, no fill
- **Transition:** 150ms ease-out on pill background and shadow

### Step Indicator
- **Active step circle:** Pack Red fill (`#EF4444`), white number, 28px diameter, font 900 12px
- **Completed step circle:** Success Green fill (`#22C55E`), white checkmark character
- **Upcoming step circle:** Divider Gray fill, Label Gray number
- **Connector:** 32px wide, 1px height, Divider Gray
- **Step label:** Caption weight (600), Editor's Slate for active, Label Gray for inactive

### File Drop Zone
- **Default:** 2px dashed Divider Gray border, 24px radius, transparent fill
- **Hover:** 2px dashed Pack Red border, Parchment tint fill (`#FEF2F2`)
- **Filled (file selected):** 2px dashed Success Green border, `#F0FFF4` fill
- **Internal layout:** centered, 32px vertical padding

### The Trading Card (Signature Component)
The card is a 300×420px surface governed by the type theme system, isolated from the wizard shell palette. It sits in a 316×436px perspective container for the 3D tilt transform.

- **Outer border:** 8px solid, type-theme primary color
- **Background:** 160° gradient between `cardBgFrom` and `cardBgTo` (type-specific)
- **Radius:** 16px outer card, 8px inner artwork frame
- **Holo overlay:** Repeating 7-stop rainbow linear gradient at `--holo-angle`, `mix-blend-mode: screen`, opacity 0.3 idle → 0.65 on hover, animated by `--holo-x/y` cursor properties
- **Holo shine:** Radial gradient spotlight tracking `--holo-x/y`, `mix-blend-mode: screen`, opacity 0 → 1 on hover
- **Idle animation:** `holoIdle` keyframe — `hue-rotate(0→180deg)` over 8s, opacity 0.2→0.4
- **Card lift shadow:** `0 25px 50px -12px rgba(0,0,0,0.25)` on the perspective container
- **Stat animate-in:** Each card element delays by `900ms + var(--stat-delay)` after the flip reveal. Slides in from 6px below, 350ms ease-out.
- **3D tilt:** `rotateX(var(--rotate-x))` and `rotateY(var(--rotate-y))` set by cursor position, ±18° range, returns to 0° on mouse leave


## 6. Do's and Don'ts

### Do:
- **Do** use Pack Red at ≤15% of any given surface. When it appears, it should pull the eye immediately. Dilute it and it becomes wallpaper.
- **Do** use Card White (#FFFFFF) panels on a Parchment (#FAFAF8) page background. The layering creates the elevation — the shadow does the rest.
- **Do** apply font-weight 900 to all section headings, button labels, field labels, and card stats. Weight contrast is how this system builds hierarchy.
- **Do** reserve `shadow-2xl` (Card Lift) for the trading card alone. Its singularity is the point — the card is the one physical object in the interface.
- **Do** write copy that doesn't explain the joke. "Extract Card Data →" is complete. "Upload your resume to start generating your unique Pokémon-style card!" is not.
- **Do** use Geist Mono for the shareable URL display and any encoded slug — the mono-spaced text signals technical precision and reinforces the "this is a real thing" energy.
- **Do** let the card's type-theme colors stay sovereign. The wizard is Pack Red and neutrals; the card is whatever the type demands.

### Don't:
- **Don't** use a pastel gradient (from-red-50 via-yellow-50 to-purple-50) as the page background. This is the fastest path to the "cheap novelty app" look this system explicitly rejects. Use flat Parchment (#FAFAF8).
- **Don't** use emoji as decorative stand-ins for visual design (📄, 🖼️, ✏️, ✅ as empty-state icons). This reads as undesigned. Replace with typographic treatments, minimal iconography, or structural layout.
- **Don't** let Foil Crimson (#8B1A1A) appear on any wizard surface. It belongs to the card back. Cross-register color use breaks the two-register rule.
- **Don't** apply shadows to buttons, input fields, or any container other than the wizard panel (Wizard Panel shadow) and the trading card (Card Lift). Box-shadows on interactive elements are SaaS visual language — exactly what this system is not.
- **Don't** design this like a LinkedIn feature, a resume builder, or a corporate HR tool. Navy, white, professional seriousness, and motivational onboarding copy are prohibited by principle.
- **Don't** stack same-weight text elements vertically. Two adjacent 400-weight or two adjacent 900-weight blocks signal that hierarchy was not considered. The Weight Contrast Rule applies.
- **Don't** use `border-left` greater than 1px as a colored accent stripe on any list item, callout, or alert. Rewrite with full borders, background tints, or nothing.
- **Don't** reuse type theme colors (from `lib/card-type.ts`) in the wizard UI. They belong to the card surface. Importing Electric yellow or Psychic pink into a form field is a register violation.
