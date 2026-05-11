# Design System Strategy: The Kinetic Workspace

## 1. Overview & Creative North Star
**Creative North Star: "The Architectural Editor"**

In a market saturated with cluttered dashboards and rigid, boxy spreadsheets, this design system adopts the philosophy of a high-end editorial publication. We move beyond "utility" to create a "sanctuary for progress." By utilizing intentional asymmetry, expansive breathing room, and deep tonal layering, we transform the stressful process of job hunting into a curated, executive experience. 

The goal is to eliminate the "web-app" feel. We achieve this by rejecting standard borders and grids in favor of a fluid, layered interface that feels as though it was custom-built for a single user's career trajectory.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a sophisticated "Midnight Indigo" (`primary: #2e519e`) and "Forest Mint" (`tertiary: #006058`), providing a professional anchor that feels stable and authoritative.

### The "No-Line" Rule
Traditional 1px borders are strictly prohibited for sectioning. Structural boundaries must be defined exclusively through **Background Color Shifts**. 
*   **The Foundation:** Start with `surface` (`#f8f9ff`).
*   **Sectioning:** Use `surface_container_low` (`#eff4ff`) for large structural regions (like sidebars or background panels).
*   **Nesting:** Place `surface_container_lowest` (`#ffffff`) elements on top of these sections to create a natural, "paper-on-desk" lift.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
*   **Level 0 (Base):** `surface`
*   **Level 1 (Sub-section):** `surface_container`
*   **Level 2 (Interactive Card):** `surface_container_highest`
By shifting background tokens rather than adding lines, the interface remains "uninterrupted," allowing the user’s eye to flow across data points without visual friction.

### The "Glass & Gradient" Rule
To inject "soul" into the productivity workflow:
*   **Floating Elements:** Modals and dropdowns must use a semi-transparent `surface` color with a `backdrop-filter: blur(12px)`. This creates a "frosted glass" effect, ensuring the user never loses context of their workspace.
*   **Signature Textures:** Use subtle linear gradients for high-impact CTAs, transitioning from `primary` (`#2e519e`) to `primary_container` (`#496ab9`). This adds a tactile, premium depth that flat colors cannot replicate.

---

## 3. Typography: Editorial Authority
We pair **Manrope** (Display/Headlines) with **Inter** (Body/Labels) to create a "Tech-Editorial" hybrid. 

*   **Manrope (The Voice):** Used for `display` and `headline` scales. Its geometric but warm character feels modern and encouraging. High-contrast sizing (e.g., `display-lg: 3.5rem` vs. `headline-sm: 1.5rem`) creates a clear information hierarchy that directs the user to their most important metrics first.
*   **Inter (The Workhorse):** Used for `title`, `body`, and `label`. Inter is engineered for screen readability. We use `label-md` (`0.75rem`) for metadata to keep the interface looking "sharp" and professional, even when dense with information.

---

## 4. Elevation & Depth: Tonal Layering
We reject the heavy drop-shadows of the early web. Depth in this design system is achieved through **Ambient Light Physics**.

*   **The Layering Principle:** Use the `surface_container` tiers to create hierarchy. A "Job Detail" panel should be `surface_container_lowest` (#ffffff) to appear as the top-most layer of paper.
*   **Ambient Shadows:** If a card requires a floating state (e.g., during a Drag & Drop action), use a shadow tinted with `on_surface` (`#0b1c30`).
    *   *Spec:* `box-shadow: 0 12px 32px -4px rgba(11, 28, 48, 0.08);`
*   **The Ghost Border Fallback:** If high-density data requires containment, use the `outline_variant` token at **15% opacity**. This creates a "suggestion" of a boundary without breaking the editorial flow.

---

## 5. Components

### Cards & Job Entries
*   **Rule:** Forbid divider lines. 
*   **Execution:** Use `40px` of vertical white space to separate entries. Use `surface_container_low` for the card background and `primary` for a small 4px "accent strip" on the left edge to indicate a "New" or "Active" status.

### Buttons (The Action Pillars)
*   **Primary:** Gradient fill (`primary` to `primary_container`), `xl` roundedness (`0.75rem`).
*   **Secondary:** `surface_container_highest` background with `on_surface` text. No border.
*   **Tertiary:** Text-only using `primary` color, strictly for low-priority actions like "Cancel" or "View Archive."

### Status Chips (The Kinetic Indicators)
*   **Interviews:** `secondary_container` background with `on_secondary_container` text.
*   **Offers:** `tertiary_container` background with `on_tertiary_container` text.
*   **Pending:** `surface_variant` background with `on_surface_variant` text.
*   **Shape:** Use `full` roundedness (pill shape) for high contrast against the `xl` corners of cards.

### Input Fields
*   **Resting State:** `surface_container_low` background. No border.
*   **Active/Focus:** `surface_container_lowest` background with a 2px "Ghost Border" of `primary` at 40% opacity.
*   **Typography:** Use `body-md` for user input and `label-md` for floating labels.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Align primary navigation to the left but allow data visualizations to breathe with generous, uneven right-side margins.
*   **Use Tonal Transition:** When a user hovers over a list item, transition the background from `surface` to `surface_container_high` instead of showing a border.
*   **Prioritize Type Scale:** Let the size of the font tell the user what to look at first, not the brightness of a button.

### Don’t:
*   **Don't use #000000:** Always use `on_surface` (`#0b1c30`) for text to maintain a soft, high-end feel.
*   **Don't use Dividers:** If you feel the need to add a line, add `24px` of white space instead.
*   **Don't use Default Shadows:** Never use a gray, opaque shadow. Always tint it with the surface's primary hue to simulate natural refraction.