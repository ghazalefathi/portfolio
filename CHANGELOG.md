# Changelog

## 2026-12-12

- Simplify the hero card: start-aligned headline and intro, remove the fan of project preview cards and the "این منم" corner cutout, and reduce the side padding so the card matches the rest of the site.
- Make the home page and project detail containers full width (drop the `max-w-5xl` cap) so large screens no longer show large empty margins on both sides.
- Redesign the public projects section as minimal image cards (cover + tag pill + title + arrow) and drop descriptions and technology labels from the cards.
- Remove Flutter/Dart references from the public projects UI, including the project detail page's tech pill, Technologies tile, and meta description fallback.
- Rework the skills section into a simple three-column list of pill chips with a brand dot per group, replacing the emoji icon tiles.
- Add scroll-reveal animations (`useReveal` hook + `.reveal`/`.reveal-in` styles) with staggered timing for project cards and skill groups, respecting `prefers-reduced-motion`.
- Replace the blank white page shown while the site loads with an animated loading screen: a branded first-paint loader in `index.html` and a router `pendingComponent` for route navigation.

## 2026-10-30

- Fix the admin page freezing when focusing an input by rendering the application inside the document body instead of nesting a second HTML document.
- Add an optional `video_url` column to projects and use the generated database type in the admin editor.
- Replace per-image text fields with section-level descriptions for Gallery and Additional Screens in the admin dashboard and public project details page.
- Update public project gallery layout to a 4:3 aspect ratio with full image contain fitting (`object-contain`).
- Add `release_url`, `gallery_desc_fa/en`, and `extra_desc_fa/en` schema columns and database types.
