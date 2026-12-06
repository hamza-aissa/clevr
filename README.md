# Clevr — cinematic motion iteration

This branch explores a focused motion direction for Clevr while `main` remains the baseline.

## Direction

- Quiet black loading screen with centered copy and a subtle loading line.
- Video aperture expanding into a full-screen, scroll-responsive hero.
- Floating sticky navigation that compresses smoothly while scrolling.
- Straight, high-contrast partner tickers using the three current Clevr client names.
- Synchronized selected-work composition: the sticky media changes as each editorial project row becomes active.
- Paper Tiger-inspired “What we do” sequence built from consecutive full-viewport sticky panels.
- Original Clevr quote sequence with progressive focus and line reveals.
- Inter for the interface and restrained display type; Apple Garamond Black Italic with EB Garamond fallback for selected emotional emphasis.
- Shared 1.4-second page transition: the current page lifts and scales back while the destination rises from below.

## Pages

- `index.html`: homepage
- `work.html`: complete project index
- `about.html`: agency story, team model, and philosophy
- `actualites.html`: Clevr editorial notes
- `project-porto.html`, `project-scandinave.html`, `project-idium.html`: project details

The interaction language is informed by the approved references without reproducing their code, copy, or assets. Case studies use a sticky editorial summary beside a long visual rail; all content and styling remain Clevr-specific.

## Development

Install the development dependency once with `npm install`, then start Vite with `npm run dev`. Open the local URL printed by Vite.

## Production build

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to test that production build locally before deploying it to static hosting.

Vite treats every top-level HTML file as a separate page, so existing page URLs continue to work without adding a client-side router. Shared header and footer components are injected from `src/components/`; per-page behavior is organized in `src/pages/`. These are source-organization changes only; page content, styling, and visual design are preserved.

The main HTML pages remain at the project root as Vite entries. Project case-study source files are grouped in `src/pages/projects/`; their small root entries preserve the existing `project-*.html` URLs. `src/main.js` connects the shared components and page modules.

## Assets

- `content/*.png` are recovered Clevr project stills.
- The hero uses temporary remote Pexels footage already present in the baseline; replace it with final Clevr film before launch.
- Editorial and service atmosphere photography is loaded from [Unsplash](https://unsplash.com/) using the photo IDs embedded in the HTML. These are real temporary media references, not generated illustrations; replace the team atmosphere image with Clevr's own team portrait when available.

## Accessibility

Reduced-motion preferences skip the loader, resolve scroll scenes to stable states, and pause the hero video. The motion toggle provides an additional manual pause.
