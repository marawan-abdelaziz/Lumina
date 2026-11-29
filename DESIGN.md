---
name: "Lumina"
description: "Monochrome editorial design for Lumina, an AI creative studio serving brands in the UK and the Middle East."
colors:
  ink: "#0b0b0b"
  night: "#101010"
  paper: "#f2f2f2"
  white: "#f8f8f8"
  muted: "#bcbcbc"
  rule: "#383838"
  paper-ink: "#121212"
  paper-body: "#414141"
  paper-rule: "#bdbdbd"
  field: "#181818"
  field-stroke: "#737373"
  action-hover: "#dcdcdc"
typography:
  display:
    fontFamily: "\"Bodoni FLF\", \"Bodoni 72\", Didot, Georgia, serif"
    fontSize: "clamp(3.25rem, 7.65vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: ".012em"
  display-mobile:
    fontFamily: "\"Bodoni FLF\", \"Bodoni 72\", Didot, Georgia, serif"
    fontSize: "clamp(3.35rem, 12vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: ".012em"
  headline:
    fontFamily: "\"Bodoni FLF\", \"Bodoni 72\", Didot, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.15vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: ".016em"
  title:
    fontFamily: "\"Bodoni FLF\", \"Bodoni 72\", Didot, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.1vw, 2.1rem)"
    fontWeight: 500
    lineHeight: 1.12
  opening:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(1.3rem, 1.85vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: ".91rem"
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: ".875rem"
    fontWeight: 550
    lineHeight: 1.2
  action-compact:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: ".8125rem"
    fontWeight: 550
    lineHeight: 1.2
  navigation:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: ".86rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  button: "3px"
  field: "2px"
  circle: "50%"
spacing:
  edge: "clamp(1.3rem, 5.4vw, 5.75rem)"
  edge-compact: "clamp(1.25rem, 4.3vw, 3rem)"
  section: "clamp(4.5rem, 8vw, 8rem)"
  spread-gap: "clamp(3rem, 8vw, 8rem)"
  action-gap: ".95rem"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.button}"
    padding: ".85rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.muted}"
  button-navigation:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.action-compact}"
    rounded: "{rounded.button}"
    padding: ".65rem 1.05rem"
  text-link:
    textColor: "{colors.white}"
  scroll-link:
    rounded: "{rounded.circle}"
    width: "44px"
    height: "44px"
  text-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.white}"
    rounded: "{rounded.field}"
    padding: ".62rem .75rem"
  navigation-link:
    typography: "{typography.navigation}"
  service-row:
    padding: "1.5rem 0"
  faq-disclosure:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper-ink}"
    padding: "1.25rem 2.3rem 1.25rem 0"
---

# Design System: Lumina

## Overview

**Creative North Star: "Monochrome studio light"**

A narrow band of light picks out the lower curve of the hero. Above it, white Bodoni capitals sit on a near-black field. The crescent in the masthead and the change from light to shadow carry the identity even at phone size.

Below the hero, full-width bands, fine rules and open columns give the complete supplied copy room to read. Bodoni introduces each subject. The system sans carries descriptions, questions and controls.

**Key Characteristics**

- A centered, live slogan over a low arc of light.
- A shared page inset for the masthead, section headings and footer.
- Off-white reading sections with dark text and fine grey rules.

## Colors

### Primary

Soft white carries the slogan, headings and primary button fill. Ink supplies the button lettering and the page ground.

### Neutral

Night anchors the dark editorial sections. Muted grey carries supporting copy, and dark grey rules separate adjacent services. Paper sections use their own ink, body grey and lighter rule. Contact fields use a slightly lighter ground than the section and a brighter grey stroke so their edges remain visible.

**The Monochrome Rule.** Use changes in brightness, line weight and spacing to distinguish surfaces and interaction states.

## Typography

The local Bodoni FLF family loads WOFF2 first with the supplied TTF as fallback and `font-display: swap`. The four source faces resolve to two weights. Roman and Italic are 500. Bold and Bold Italic are 700. The slogan also appears in Bold in the footer. Roman carries section and item headings and the masthead wordmark. The hero baseline and process numerals use Italic.

The hero uses the display size above 45rem and the mobile display size through 45rem. The headline role applies to uppercase section headings. Item titles keep their supplied capitalization. Body text uses the system sans stack, as do field labels, questions and buttons. The About opening uses a larger size of the same regular sans. Paragraphs have a 70ch maximum, with a 65ch maximum for the centered hero introduction.

**The Live Slogan Rule.** Set BEYOND THE LENS in live Bodoni Bold. Keep THE LENS together when the headline wraps.

## Layout

The page scrolls through one sequence of anchored sections beneath a sticky masthead. A centered wrapper caps the layout at 96rem, including the fluid side insets. On wide screens a section heading occupies the narrower left column, while the service list, reading text or form occupies the wider right column. The process uses four equal columns. Services organize their titles and descriptions into two columns within each ruled row.

| Viewport width | Change in composition |
| --- | --- |
| At or below 62rem | The header uses a disclosure menu. Page insets tighten, service titles sit above their descriptions, the process uses two columns, and the form fields stack. |
| At or below 45rem | Section headings move above their content. The hero heading has an 11ch measure. The process becomes a vertical list with italic numerals in a left gutter. The footer links occupy a full row. |
| At or below 23rem | Benefits stack in a single column. The masthead sample button drops its arrow and the hero actions sit closer together. |

The hero reserves space beneath its copy for the light arc and tagline. Its minimum height uses `clamp(38rem, 77svh, 52rem)` on wide screens and `clamp(36rem, 83svh, 45rem)` through 45rem. The market line sits under the two actions. The lower baseline aligns the italic tagline and the circular Services link to the shared page inset.

## Elevation & Depth

The page uses flat sections. A linear gradient and two radial gradients give the hero its illuminated lower rim. A dark gradient behind the baseline strengthens the ground under its type. Work uses a quieter charcoal gradient. Separators and surface changes establish the boundaries of the remaining sections.

The rim settles over 720ms when motion is enabled. Arrows and the FAQ indicator use a 180ms transform transition. Button fills and link borders use 150ms transitions. Reduced motion leaves the composition static. Anchor links scroll smoothly when scripting and motion are enabled, and jump immediately when scripting is off or the visitor requests reduced motion.

## Shapes

Section edges and list rows are square. Buttons and field corners are nearly square. The scroll control is circular. Benefit icons use unfilled 24px drawings with a 1.3px stroke and rounded stroke ends. Arrows, menu bars and disclosure indicators are drawn from simple strokes.

### Brand raster assets

Full-size brand originals are kept in `brand-source/`. The site serves the following resized derivatives from `public/assets/brand/`.

| Original raster | Web derivative | Placement |
| --- | --- | --- |
| `lumina-symbol-white.png` | `lumina-symbol-white.png`, 96 × 96 | White crescent beside the live masthead wordmark. |
| `lumina-symbol-white.png` | `favicon.png`, 64 × 64 | White symbol on a dark favicon ground. |
| `lumina-logo-white.png` | `lumina-logo-white.png`, 360 × 254 | Complete symbol and wordmark in the footer. |
| `Slogan_2.jpg` | `Slogan_2.jpg`, 1200 × 630 | Social preview. The supplied slogan artwork is the reference for the CSS hero lighting. |

## Components

- **Primary action.** The soft-white button uses dark lettering, a diagonal arrow and a 48px minimum height. Hover dims the fill and shifts the arrow by 2px. The masthead variant has a 44px minimum height and tighter padding. During form submission the disabled button turns muted grey.
- **Secondary actions.** A persistent bottom rule marks a text link, with a diagonal or downward arrow according to the destination. The circular Services link at the bottom of the hero uses a 44px target. Hover brightens the border.
- **Navigation.** The wide masthead presents six text links between the symbol and the sample action. The narrower version keeps the sample action visible and opens a full-width panel from a native disclosure. Pointer hover underlines the links. Keyboard focus uses a 2px outline with a 5px offset.
- **Editorial lists.** Services share a list of one-pixel horizontal dividers. Process entries and benefits use a top rule. Process numbers express the sequence, and benefit icons introduce the points. The Work section uses a heading, the supplied launch introduction and a sample-request link while concept media are pending.
- **FAQ.** Each native disclosure has a sans-serif question above its answer. A pair of perpendicular strokes shows the closed state. The vertical stroke rotates flush with the horizontal stroke when open. The first answer starts open.
- **Contact.** Labels sit above the dark fields. The text area grows vertically and checkboxes allow multiple selections. At submission the status region announces the outcome. This region gains a thin border and padding when it contains a message. A delivery failure retains the visitor's values and shows a plain message with the direct email link (no HTTP error codes are shown to visitors).

## Do's and Don'ts

### Do

- Do preserve the supplied English copy and its section order as the layout reflows.
- Do use the supplied white mark on dark ground and the supplied black mark on light ground. Keep at least half the symbol height clear around the logo.
- Do keep the hero copy and controls readable over the resting gradient and with reduced motion enabled.

### Don't

- Don't recolor, stretch, rotate, add effects to or redraw a supplied mark.
- Don't render the hero slogan as a raster image.
- Don't use a color accent to identify an action, state or brand element.
