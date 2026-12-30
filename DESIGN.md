# EPISTEHUBRIS — Design direction

## Concept
A contemporary literary journal: part printed review, part annotated manuscript, part quiet reading room. The interface should feel authored and tactile without becoming ornamental.

## Visual principles
- Typography carries the identity: Literata for display and reading, Manrope for interface and supporting copy.
- Warm paper and ink form the light theme; charcoal and softened ivory form the dark theme.
- Rust is the single principal accent. Use it for meaningful emphasis, links, focus states, gradients and tinted shadows.
- Use a consistent twelve-column editorial grid, shared content edges, predictable spacing and clear alignment.
- Keep text comfortably readable: body copy generally 14–16px, reading text 17–18px, and small labels at least 11–12px.
- Use soft, deliberate corner radii (10, 16, 24 and 30px); don't make every element a pill.
- Gradients and coloured shadows should be subtle, built from the existing paper, ink and rust palette.
- Motion is subtle feedback or orientation. Avoid layout shifts, large entrance movement and motion that competes with reading.
- Use hanging punctuation and a restrained accent rule for quotations.

## Current design tokens
- Light paper: #f5f1e8; surface: #fbf9f4; ink: #24231f; muted: #68675f; divider: #d8d1c5; accent: #a44831.
- Dark paper: #171918; surface: #202321; ink: #f0ece3; muted: #b9b5aa; divider: #3b403b; accent: #dc896c.
- Fonts: Literata and Manrope.
- Corner radii: 10px, 16px, 24px, 30px.

## Navigation behaviour
- Keep distinct URLs for Home, Stories, Series, Portfolio, About, story directories and chapters.
- Intercept eligible same-origin HTML links for fetch-based navigation and replace the main content/footer without a full document reload.
- Keep direct URL loads, refresh, browser Back/Forward, modifier-click, new-tab links and fallback full navigation working.
- Update document title, description, active navigation state and focus after each transition.
- Respect reduced-motion preferences; never make content depend on transitions.

## Component behaviour
- Homepage: asymmetric 12-column composition with a dominant story feature and quieter portfolio rail.
- Archive: image-led horizontal entries with title and concise description.
- Story directory: cover, premise and clear chapter list.
- Reader: narrow measure, generous line-height, quiet metadata, previous/next navigation.
- Buttons and links have consistent sizing, visible keyboard focus and restrained hover/press feedback.

## Do not
- Reintroduce generic gradient backgrounds, excessive nested cards, or competing accent colours.
- Shrink text to make a layout fit.
- Allow horizontal overflow at any viewport.
- Rely on animation to reveal essential content.
- Add visual flourishes without a clear hierarchy or purpose.
