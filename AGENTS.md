# EPISTEHUBRIS — Agent Engineering Guide

## Project shape
- This is a static HTML, CSS and vanilla JavaScript site deployed to GitHub Pages at `/Story/`.
- Keep the existing multi-page architecture: `index.html`, `stories.html`, `series.html`, `portfolio.html`, `about.html`, story directories and chapter pages.
- Shared presentation belongs in `style.css`; shared theme and navigation behaviour belongs in `script.js`.
- Do not introduce a framework, bundler, dependency or build step for a change that plain HTML/CSS/JS can handle.
- Preserve the EPISTEHUBRIS name and the author spelling Xosques.

## Design and accessibility contract
- Maintain the warm editorial visual system, Literata/Manrope typography, restrained rust accent, and both light and dark themes.
- Prefer semantic HTML, descriptive link text, meaningful image alt text, visible keyboard focus, and correct ARIA state only where native HTML is insufficient.
- Every page must retain a skip link and a single main landmark with `id="main-content"`.
- Navigation must expose the current page, have an accurate expanded state on mobile, and remain keyboard operable.
- Respect `prefers-reduced-motion`; never make essential content depend on animation.
- Keep layouts usable at narrow mobile widths as well as desktop. Avoid horizontal overflow and decorative controls without a real action.

## Engineering workflow
1. Inspect the relevant page, shared CSS/JS, and deployment workflow before editing.
2. Make one small, coherent change at a time. Preserve existing content and story/chapter destinations unless explicitly asked to change them.
3. Verify links, IDs, metadata, semantic structure, responsive rules and JavaScript state. Run only checks supported by this static project; do not add a toolchain solely to claim tests passed.
4. Review the diff for regressions, unnecessary complexity, duplicate rules and unused code.
5. Commit with a specific message describing the change.
6. Check the GitHub Pages Actions run for the latest commit. A successful commit is not proof of a successful deployment.
7. Be explicit about what was and was not tested. Never claim browser, screen-reader, visual or performance verification without actual evidence.

## Modern web platform and performance
- Prefer native HTML, CSS and browser APIs over dependencies when they provide the required behaviour.
- Load the site's Literata and Manrope font stylesheet with `preconnect` hints in document heads; avoid CSS `@import` for critical fonts.
- Keep the primary above-the-fold image discoverable in HTML and give it `fetchpriority="high"`; lazy-load below-the-fold images and use `decoding="async"` where appropriate.
- Use `text-wrap: balance` only for short headings and `text-wrap: pretty` for paragraphs; do not apply either globally.
- Treat newer platform features as progressive enhancements and preserve readable fallbacks. Do not add unsupported browser APIs or polyfills without a concrete need.

## Content boundaries
- Do not invent portfolio credentials, publications, biographical claims or completed stories.
- Sample story content is demonstration material unless the site owner says otherwise.
- Keep story cards linking to the story directory, and chapter navigation linking to the correct previous/next chapter.

## Superpowers-inspired delivery workflow
Adapt the useful parts of the Superpowers methodology to this small static site; do not imitate its full multi-agent/plugin infrastructure.

### Before implementation
- For substantial or ambiguous changes, first clarify the outcome, constraints, and what must remain unchanged. Write a short design note before editing; for tiny, clearly specified fixes, skip ceremony and proceed.
- Turn an approved substantial change into a concise implementation plan with exact files, ordered steps, and observable verification checks.
- Prefer the smallest change that solves the stated problem (YAGNI). Avoid adding frameworks, dependencies, abstractions, or new files without a concrete need.

### During implementation
- For behaviour that can be tested, define the expected behaviour first and use a red/green/refactor loop where practical. Add tests only when they can run reliably in this repository; do not create a test framework just to satisfy a process ritual.
- For visual or content-only changes, use explicit structural checks and inspect the relevant markup and styles instead of pretending they have unit tests.
- When debugging, reproduce the symptom, trace it to the underlying cause, and fix that cause rather than layering speculative overrides. Re-check related states and responsive breakpoints.
- Keep changes bite-sized and review each change against the user's request and the agreed design.

### Before declaring completion
- Review the complete diff for scope, correctness, accessibility, responsive behaviour, and unintended side effects.
- Verify with real commands or checks and report the evidence. If browser rendering, interaction, or assistive-technology testing was not performed, say so plainly.
- Check the GitHub Pages workflow for the exact pushed commit and distinguish a successful commit from a completed deployment.
- Do not claim tests, reviews, or deployment checks that were not actually performed.

Reference: [Superpowers](https://github.com/obra/superpowers), by Jesse Vincent and contributors. This project adopts selected workflow principles; it does not install or vendor the Superpowers plugin or its skills.

## Product and design context
- Read [PRODUCT.md](PRODUCT.md) before changing product structure, content hierarchy, or user journeys.
- Read [DESIGN.md](DESIGN.md) before changing visual styling or interaction patterns.
- Keep these documents current when an approved change alters the product's purpose, constraints, or design system.
- Use Impeccable's critique/audit mindset: review hierarchy, clarity, accessibility, performance, theming, and responsive behaviour; rank meaningful issues by impact and fix the highest-value ones first.
- Do not install Impeccable's CLI, hooks, or dependencies into this static repository unless explicitly requested. This project documents its product/design context and applies relevant review principles without adopting its runtime tooling.

Reference: [Impeccable](https://github.com/pbakaus/impeccable), by the Impeccable contributors.

## Skill discovery and adoption
- Treat [Awesome SKILL.md](https://github.com/appssemble/awesome-skill-md) as a discovery catalogue, not as a skill to install or a set of instructions to follow wholesale.
- When a task would benefit from a specialist skill, identify the exact repository and skill, inspect its actual `SKILL.md`, licensing, maintenance state, scope, and any scripts or dependencies before adopting it.
- Select only skills that directly support the requested task and fit this static HTML/CSS/vanilla-JS project. Prefer a small, auditable instruction set over importing large collections or agent runtimes.
- Do not install, vendor, or execute skills, scripts, hooks, or dependencies merely because they appear in the catalogue. Never treat catalogue descriptions as authoritative implementation guidance.
- Record the source and the specific principles adopted; distinguish documented workflow guidance from code or tooling that was actually installed.
- Before using a skill's scripts or external instructions, inspect them for destructive operations, credential access, network behaviour, and unrelated side effects.

Reference: [Awesome SKILL.md](https://github.com/appssemble/awesome-skill-md), curated by appssemble and contributors. This project uses it as a discovery index only.
