# Yogesh AI Hub studio redesign

Reference: `studio-concept.png` (three coordinated panels covering the page).

Tokens: warm ivory #f6f4ee; ink #20211f; muted ink #676961; terracotta #ba4a29; line #d8d6ce. Charcoal portfolio surface #222421. Typography: system Helvetica Neue / Arial, headings 600–700 with tight tracking, body 15–17px with 1.65 line-height. Content width 1200px; section spacing 100px desktop / 64px mobile. Corners 6–10px. Thin rules, no glow or decorative gradients. Buttons are solid terracotta or thin outlined, with consistent SVG arrows. Department columns and hero paper cards share numbers and iconography.

Preserve existing site data, configurable images, real portfolio counts, links, search, filters, expand/collapse and admin. Generated concept's invented metrics, projects, portrait and copy are intentionally replaced with existing real content. Hero headline remains configurable. Responsive layouts use stacked sections below 760px and a collapsible navigation below 1100px.

## Browser review

Verified using the in-app browser, with saved full-page desktop (`desktop.jpg`) and mobile (`mobile.jpg`) captures. Desktop checked at 1280px; tablet 768px; phones 390px and 320px. The reference is a 1536×1024 three-panel design board, rather than one native website viewport, so comparisons use each corresponding section at its natural responsive width.

The concept and implementation were inspected with `view_image`: heading hierarchy and tight tracking; ivory/charcoal/terracotta palette; numbered overlapping hero cards and SVG icons; three ruled department columns; light project cards against charcoal; portrait and biography; two-column FAQ; terracotta contact and restrained footer. The implementation follows the concept's visual system, with the intentional content differences below.

Fixed during review: Tailwind's `outline` utility collided with a button variant; renamed it to `secondary`. Increased paper-card separation to keep labels readable. Adjusted tablet card sizing and small-phone layouts. Preserved a space in the mobile FAQ heading. No page-level horizontal overflow at tested widths, and no broken images.

Above-the-fold copy review: retained existing configurable headline, description, CTA labels and trust text; removed the old badge, redundant WhatsApp link and emoji avatars. Intentional additions: brand label and the repeated department summary strip. The concept's headline, invented metrics, project names, portrait and contact copy were replaced with existing actual site content. Kept three desktop project columns instead of the board's narrower two-column panel; real category filters remain visible. No claim of exact pixel reproduction of the concept board.

Interaction checks passed: search MediVault returns 1 of 1; Business filter returns 5 of 5; expand shows 23 of 23; collapse restores featured six; FAQ opens the selected answer; mobile navigation closes after choosing Our Work; admin trigger opens the existing login panel. WhatsApp, email and scheduling destinations were inspected without sending messages or booking. Admin authentication and backend persistence were not exercised. Existing user changes in the working tree were preserved.

Validation: production build passed, and ESLint passed for changed presentation components, App and main entry. No material visual blockers remain at tested sizes.
