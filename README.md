# Clevr Agency

The Clevr Agency portfolio, currently migrating from standalone HTML pages to Next.js App Router.

## Direction

- Quiet black loading screen with centered copy and a subtle loading line.
- Video aperture expanding into a full-screen, scroll-responsive hero.
- Floating sticky navigation that compresses smoothly while scrolling.
- Straight, high-contrast partner tickers using the three current Clevr client names.
- Synchronized selected-work composition: the sticky media changes as each editorial project row becomes active.
- Paper Tiger-inspired “What we do” sequence built from consecutive full-viewport sticky panels.
- Original Clevr quote sequence with progressive focus and line reveals.
- Inter for the interface and restrained display type; Apple Garamond Black Italic with EB Garamond fallback for selected emotional emphasis.
- Reduced-motion preferences and a manual motion toggle keep scroll-led effects accessible.

## Existing pages

- `/`: homepage
- `/work.html`: complete project index
- `/about.html`, `/contact.html`: agency and contact pages
- `/blog` and `/blog/[slug]`: Actualités index and detail pages (`/actualites.html` redirects to `/blog`)
- `/project-*.html`: project case studies

The interaction language is informed by the approved references without reproducing their code, copy, or assets. Case studies use a sticky editorial summary beside a long visual rail; all content and styling remain Clevr-specific.

## Development

Install dependencies with `npm install`, then start the development server with `npm run dev`. Open the local URL printed by Next.js.

## Production build

Run `npm run build` to create the production build. Pages are statically rendered at build time and served by the Next.js production server with `npm start`.

## Structure

- `app/` contains the App Router layout, homepage, and statically generated legacy URL route.
- `components/` contains shared React navigation, footer, and page-interaction components.
- `lib/legacy-pages.js` resolves existing HTML page sources and their metadata during the build.
- `legacy/routes/` holds current page route entries during migration.
- `legacy/project-pages/` temporarily holds case-study HTML while page content is migrated into React components.
- `public/content/` serves portfolio images and video using their existing URLs.

The route adapter parses the existing page bodies into React during server rendering and keeps current `.html` URLs and metadata intact. This is a migration bridge: new pages should use React components and Next.js metadata, and legacy bodies can be replaced incrementally.

The contact form validates in the browser but does not send or store submissions until a destination is chosen. Actualités comments are saved only in the visitor’s browser and are not shared or sent to a server.

The Actualités index supports grid, list, and compact layouts.

## Assets

- `public/content/*.png` are recovered Clevr project stills.
- The hero uses temporary remote Pexels footage already present in the baseline; replace it with final Clevr film before launch.
- Editorial and service atmosphere photography is loaded from [Unsplash](https://unsplash.com/) using the photo IDs embedded in the HTML. These are real temporary media references, not generated illustrations; replace the team atmosphere image with Clevr's own team portrait when available.

## Accessibility

Reduced-motion preferences skip the loader, resolve scroll scenes to stable states, and pause the hero video. The motion toggle provides an additional manual pause.
