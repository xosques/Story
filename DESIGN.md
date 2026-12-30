# EPISTEHUBRIS — Design direction

## Concept
A contemporary literary journal: part printed review, part annotated manuscript, part quiet reading room. The interface should feel authored and tactile without becoming ornamental.

## Visual principles
- Typography carries the identity. Use Literata for literary display and reading text; Manrope for interface, navigation, labels, and supporting copy.
- Warm paper and ink form the light theme; charcoal and softened ivory form the dark theme.
- Rust is the single principal accent. Use it for meaningful emphasis, links, and interaction states, not decoration everywhere.
- Prefer asymmetry, editorial grids, generous whitespace, and clear alignment over generic centered card stacks.
- Rounded corners are soft and deliberate, not pill-shaped everywhere. Keep the overall silhouette calm.
- Photography should feel atmospheric and restrained; use modest saturation and avoid decorative imagery that competes with story titles.
- Motion is subtle feedback or orientation. Respect reduced-motion preferences.

## Current design tokens
- Light paper: #f5f1e8
- Light surface: #fbf9f4
- Light ink: #24231f
- Light muted text: #68675f
- Light divider: #d8d1c5
- Light accent: #a44831
- Dark paper: #171918
- Dark surface: #202321
- Dark ink: #f0ece3
- Dark muted text: #b9b5aa
- Dark divider: #3b403b
- Dark accent: #dc896c
- Font families: Literata, Manrope
- Corner radii: 10px, 16px, 24px, 30px

## Components and behaviour
- Sticky, compact navigation with clear active-page state, accessible mobile menu, and theme control.
- Homepage: asymmetric 12-column composition with a dominant story image/feature and a quieter portfolio rail.
- Archive: image-led horizontal entries with title and concise description.
- Story directory: cover, premise, and clear chapter list.
- Reader: narrow measure, generous line-height, quiet metadata, previous/next navigation.
- Buttons and links have visible keyboard focus and restrained hover/press feedback.

## Do not
- Reintroduce generic gradient backgrounds, excessive cards-within-cards, icon tiles above every heading, or a pile of competing accent colors.
- Apply rounded corners to every tiny element indiscriminately.
- shrink reading text to fit a layout.
- rely on animation to reveal essential content.
- add visual flourishes without a clear hierarchy or purpose.

## Implementation note
The current implementation is a static multi-page site. Keep shared styles in style.css and behaviour in script.js. Prefer editing the existing system over introducing new abstractions or dependencies. Treat this document as the design contract, not a demand to preserve every historical CSS declaration.
