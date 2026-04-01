```markdown
# Design System Strategy: Cosmic Jungianism

## 1. Overview & Creative North Star: The Celestial Archive
This design system is anchored by the Creative North Star of **"The Celestial Archive."** We are not building a typical SaaS dashboard; we are crafting a digital grimoire where the subconscious meets the infinite. The aesthetic avoids the rigid, boxy layouts of modern web apps in favor of an editorial, "journal-first" experience. 

To achieve this, we leverage **intentional asymmetry** and **tonal depth**. Content should feel like it is floating within a vast cosmic space, anchored not by lines, but by gravity and light. We use wide margins, overlapping elements (such as an icon breaking the boundary of a container), and high-contrast typography scales to guide the eye through a journey of self-discovery.

---

## 2. Colors & Atmospheric Depth
Our palette is rooted in the "Deep Cosmic" spectrum. It is designed to be immersive, reducing eye strain and evoking the quietude of the night.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. Layout boundaries must be established through background color shifts. A section should transition from `surface` (#131319) to `surface_container_low` (#1B1B21) to indicate a change in context. 

### Surface Hierarchy & Nesting
Treat the UI as a series of physical, semi-transparent layers. 
- **Base Layer:** `surface` (#131319).
- **Secondary Discovery:** `surface_container_low` (#1B1B21).
- **Active Focused Content:** `surface_container_high` (#2A2930).
This "nested" depth creates a soft hierarchy that feels organic, like stacked sheets of vellum.

### The Glass & Gradient Rule
To achieve a "High-End Editorial" feel, use **Glassmorphism** for all floating modals and navigation bars. Use semi-transparent surface tokens with `backdrop-filter: blur(12px)`. 
- **Signature Texture:** Apply an ambient radial gradient mesh in the background, transitioning from `primary` (#CEBDFF) to `primary_container` (#A78BFA) at 5% opacity to give the "void" a sense of soul.

---

## 3. Typography: The Intellectual Dialogue
We pair the academic elegance of **Newsreader** (standing in for Cormorant Garamond) with the technical precision of **Space Grotesk** (standing in for DM Mono).

*   **Display & Headlines (Newsreader):** Use for emotional storytelling and dream titles. Utilize *Italics* frequently for archetypal keywords to add "emotional texture."
*   **UI Chrome (Space Grotesk):** Used for metadata, labels, and buttons. This creates a "Laboratory of the Mind" contrast—where the dream is organic, but the analysis is precise.

| Scale | Font | Size | Intent |
| :--- | :--- | :--- | :--- |
| **Display-Lg** | Newsreader | 3.5rem | Hero moments of revelation. |
| **Headline-Md** | Newsreader | 1.75rem | Major dream themes/archetypes. |
| **Title-Sm** | Newsreader | 1.0rem | Entry titles in the journal. |
| **Label-Md** | Space Grotesk | 0.75rem | Technical AI metadata, timestamps. |

---

## 4. Elevation & Depth: Tonal Layering
We abandon traditional structural lines in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by "stacking." Place a `surface_container_highest` (#35343B) card on a `surface_container_low` (#1B1B21) section. The difference in luminance provides a natural lift.
*   **Ambient Shadows:** For floating elements (e.g., an interpretation tooltip), use a highly diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow should feel like a soft nebula, not a hard drop.
*   **The Ghost Border:** If accessibility requires a container edge, use a "Ghost Border": `outline_variant` (#494552) at **15% opacity**. 100% opaque borders are forbidden.

---

## 5. Components

### Buttons
*   **Primary:** A subtle gradient from `primary` (#CEBDFF) to `primary_container` (#A78BFA). Text in `on_primary` (#381385). Roundedness: `md` (0.375rem).
*   **Secondary:** No fill. "Ghost Border" (15% opacity `outline`). Text in `secondary` (#DFC47A).

### Input Fields
*   **Dream Input:** No background box. Use a `surface_container_lowest` (#0E0E14) bottom-border only (the "Journal" look). Focus state expands a soft `primary` glow underneath.

### Cards & Lists
*   **Forbid Dividers:** Do not use lines between list items. Use `spacing-6` (2rem) to separate entries.
*   **Archetype Chips:** Use `secondary_container` (#574504) with `on_secondary_container` (#CDB36A) text. These should feel like small gold-leaf stamps on the page.

### Signature Component: The "Archetype Orb"
A specialized UI element for AI-detected themes. A circular container using `glassmorphism` with a subtle inner-glow of `primary` (#CEBDFF) and an SVG icon (Spiral, Moon, or Eye) at the center.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Negative Space:** Use the `spacing-20` scale to let major sections breathe.
*   **Layer Textures:** Allow the background star-field (low opacity SVG) to be visible through glassmorphic components.
*   **Mix Weights:** Use `Newsreader Light Italic` for sub-headlines to create a high-fashion editorial feel.

### Don’t:
*   **Don't use pure white:** The brightest text should be `on_surface` (#E4E1EA). Pure white (#FFFFFF) breaks the cosmic immersion.
*   **Don't use heavy shadows:** If you can "see" the shadow clearly, it’s too dark. It should be felt, not seen.
*   **Don't use standard icons:** Avoid generic material icons. Use custom, thin-stroke (1px) SVG icons representing Jungian symbols (Spirals, Scales, Ouroboros).

### Accessibility Note:
While we favor low-contrast aesthetics, ensure that all `body-md` text maintaining a 4.5:1 ratio against its specific surface container. Use `on_surface_variant` (#CAC4D4) for non-critical metadata only.```