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

The blog also exposes `/blog/rss.xml`, and the site exposes `/sitemap.xml` and `/robots.txt`. Article pages include semantic HTML, article metadata, and JSON-LD structured data. Set `SITE_URL` to the public production origin before building; the production domain supplied by Vercel is used when available. Local development uses `http://localhost:3000`. Without a production origin, canonical URLs and sitemap entries are omitted rather than pointing search engines to localhost. The RSS feed can use the request origin as a fallback.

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

The homepage prioritizes the offer, client references, three selected projects, services, three collaboration steps, the direct working relationship, and contact. Full team profiles remain on Agence; articles remain on Actualités. The original animated Clevr logo and progress entrance is restored on the homepage; reduced-motion visitors skip it. The service sequence is compact rather than fullscreen.

The homepage preserves the fullscreen background video, its opacity treatment, and the gradient transition into the next section. Motion supplies a masked headline entrance and project hover/focus feedback; links use text without arrow icons, and sections have no decorative separator lines. Content is visible in server HTML. Reduced-motion preferences disable these movements and video autoplay. The hero video has a pause/play control and pauses offscreen or when the tab is hidden. Homepage content is in `content/home.js`; project names and delivery statuses come from the existing case-study modules. Homepage styles are isolated in `styles/home.css`.

The Actualités index uses a three-column article grid with category and topic filters. Article metadata and content are maintained in `content/blog/posts.js` and rendered as semantic HTML. Reading times are calculated from the text. Article pages include sharing, browser-saved favorites, related posts, and collapsible comments. Favorites and comments stay on the visitor’s device and are not sent to a server.

## Contact delivery

Without email-service credentials, the form prepares an email draft and explicitly asks the visitor to open their mail application and send it. Direct email and telephone links remain available. Preparing a draft does not claim delivery.

For server-side sending, copy `.env.example` to `.env.local` and supply `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender on a verified Resend domain), and `CONTACT_TO_EMAIL`. Set the same secrets in your deployment environment. Rebuild after changing these settings: the contact page renders the matching submission mode. No API key is exposed to the browser.

`POST /api/contact` validates the request origin, field lengths, email and website URL; bounds the streamed request body; checks a honeypot; and sends plain text to the configured recipient through Resend. It returns success only after Resend accepts the message with an ID. Acceptance does not guarantee inbox placement. Failures preserve the visitor's input and expose an email alternative. Automated tests use an injected mock transport and never send real mail. Apply your hosting provider's request-rate controls before enabling a public email endpoint.
