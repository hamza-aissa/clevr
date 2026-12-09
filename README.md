# Clevr Agency

The Clevr Agency website uses the Next.js App Router, JavaScript, and native React sections. Content, media, and the existing visual treatment are preserved.

## Development

Run `npm install`, then `npm run dev`. Run `npm run build` for a production build and `npm start` to serve it. The existing content checks use `npm test`.

The existing `next/font/google` Inter configuration requires access to Google Fonts during an uncached build. Anton and EB Garamond retain their existing Google Fonts stylesheet.

## Pages

- `/`: homepage
- `/about`: agency
- `/work`: project index
- `/work/[slug]`: 21 project case studies, including those accessible only through direct links
- `/contact`: contact page
- `/blog` and `/blog/[slug]`: Actualités index and three articles

Existing `/index.html`, `/about.html`, `/work.html`, `/contact.html`, `/actualites.html`, and all 21 `/project-*.html` URLs permanently redirect to their corresponding pages. Redirects retain query parameters.

## Source files

- `app/` composes page sections and defines page metadata and static route parameters.
- `components/layout/` contains navigation, footer, loader, team, and the existing page effects.
- `components/home/`, `components/about/`, `components/portfolio/`, `components/blog/`, and `components/contact/` contain feature sections.
- `components/ui/` contains the shared interior-page call to action.
- `content/projects/` contains each project's metadata, story, original listing copy, branding, media, captions, download links, and next-project destination.
- `content/blog/` contains the existing article content.
- `lib/projects.js` and `lib/blog.js` provide content lookup and project group ordering.
- `styles/globals.css` is the application CSS entry point. It imports Tailwind, the existing design tokens, static defaults in `base.css`, and the documented custom motion in `animations.css`. Tailwind Preflight stays disabled to preserve existing element defaults.
- Component JSX uses Tailwind utilities for layout, spacing, typography, and responsive styling. The `mobile` and `narrow` variants preserve the original inclusive 800px and 480px breakpoints.
- `styles/animations.css` explains each keyframe, state, hover effect, and scroll-driven CSS variable. `components/layout/page-transition.jsx` calculates progress and controls playback; it does not define presentation.
- `public/` retains the original logos, photographs, videos, posters, and other assets at their existing paths.
- `tests/content.test.js` retains the original content-check coverage against the migrated data.

Project pages share section components and use structured content directly. No page reads or parses legacy HTML at runtime or build time.

## Existing interactions

The floating navigation, mobile menu, loader, hero video, scroll effects, motion toggle, media controls, download links, and expandable project galleries retain their existing behavior. Reduced-motion preferences remain supported.

The Actualités index retains grid, list, and compact layouts. Comments are saved only in the visitor's browser and are not shared or sent to a server.

The contact form retains browser validation and its existing notice: submissions are not sent or stored until a destination is defined.
