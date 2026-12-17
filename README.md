# Clevr Agency

The Clevr Agency website uses the Next.js App Router, JavaScript, and native React sections. Content, media, and the existing visual treatment are preserved.

## Development

Run `npm install`, then `npm run dev`. Run `npm run build` for a production build and `npm start` to serve it. The existing content checks use `npm test`.

The existing `next/font/google` Inter configuration requires access to Google Fonts during an uncached build. Anton and EB Garamond retain their existing Google Fonts stylesheet.

## Pages

- `/`: homepage
- `/about`: agency
- `/work`: project index
- `/work/[slug]`: 18 project case studies, including those accessible only through direct links
- `/contact`: contact page
- `/blog` and `/blog/[slug]`: Actualités index and 13 articles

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

The Actualités index uses a three-column article grid with category and topic filters. Article metadata and content are maintained in `content/blog/posts.js` and rendered as semantic HTML. Reading times are calculated from the text. Article pages include sharing, browser-saved favorites, related posts, and collapsible comments. Favorites stay on the visitor’s device. Comments use the moderated CMS when configured.

## Contact delivery (legacy standalone mode)

Without CMS configuration or email-service credentials, the form prepares an email draft and explicitly asks the visitor to open their mail application and send it. Direct email and telephone links remain available. Preparing a draft does not claim delivery.

For server-side sending, copy `.env.example` to `.env.local` and supply `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender on a verified Resend domain), and `CONTACT_TO_EMAIL`. Set the same secrets in your deployment environment. Rebuild after changing these settings: the contact page renders the matching submission mode. No API key is exposed to the browser.

`POST /api/contact` validates the request origin, field lengths, email and website URL; bounds the streamed request body; checks a honeypot; and sends plain text to the configured recipient through Resend. It returns success only after Resend accepts the message with an ID. Acceptance does not guarantee inbox placement. Failures preserve the visitor's input and expose an email alternative. Automated tests use an injected mock transport and never send real mail. Apply your hosting provider's request-rate controls before enabling a public email endpoint.

## Self-hosting and content administration (Payload CMS)

The new admin application lives in `cms/`, separate from the public Next.js app.
Payload provides authentication, a dashboard, media uploads and content management.
The public templates, CSS and animations remain in this repository; administrators
edit structured fields rather than pages or styles. Existing visual treatments are
kept as hidden migration data. Some project-specific visual evidence (including
hard-coded metrics and special layouts) still lives in source files.

### What administrators can do

- View new-contact, pending-comment, published-content and failed-email counts.
- Create, edit, publish, unpublish and delete blog posts and project records.
  Use unique lowercase URL slugs; changing a slug changes its public URL.
  New projects use the existing case-study template. Upload images/videos in
  Media or keep the seeded paths to existing public files.
- Read leads, add private notes, track status and delete entries.
- Approve, reject, reply to or delete comments. Anonymous comments never
  appear publicly until approved; no visitor account is needed.
- Inspect the email outbox, including pending, sent and failed messages.
  This is an **outbox**, not a Gmail inbox or mailbox manager.

The public app reads published records only when the CMS environment is
configured. Saving content is reflected on subsequent public requests; there is
no image/layout editor. Static data remains the local-development fallback when
CMS integration is not configured.

### Deploy on Debian

Requirements: Docker Engine, Docker Compose v2, a recent Node 24 base image and
Nginx (or another reverse proxy) for your domain/TLS. The first build downloads
dependencies and the existing Google Fonts assets. Do not reuse secrets across
deployments.

```sh
cp .env.example .env
# Generate EACH secret independently; paste values into .env.
openssl rand -hex 32
openssl rand -hex 32
# Edit .env: set PAYLOAD_SECRET, CMS_SERVICE_KEY, SITE_URL and email settings.
docker compose up -d --build
docker compose ps
docker compose logs -f cms
# Run ONCE during initial setup; only absent slugs are imported.
docker compose exec cms npm run seed
```

The seed imports the existing 13 articles and 18 project records without
overwriting existing slugs. Do not rerun after deleting content, because missing
original slugs would be recreated. The CMS automatically applies committed
SQLite migrations at startup. For subsequent deployments, rebuild the images
and retain the volume. Run migrations before serving the new schema.

The website listens on the Debian host's loopback port 3100 and the admin app on
3101. Neither publishes a public port directly. Add the example
`deploy/nginx-clevr.conf.example` location to your existing TLS virtual host,
and validate Nginx before reloading (`nginx -t`). Avoid replacing other services'
configured server blocks.

Initially access the dashboard through an SSH tunnel (replace the placeholder
with your server's SSH login):

```sh
ssh -L 3101:127.0.0.1:3101 USER@SERVER
```

Open `http://localhost:3101/admin`, create the first Payload administrator
immediately, and use the authenticated Users collection to create the second
account. Set `CMS_PUBLIC_URL=http://localhost:3101` for this private access mode.
If you later expose the admin on a separate HTTPS subdomain, update that URL
and configure access restrictions, TLS, request sizes and proxy headers. Keep
the initial setup private: the first account creation screen is intended only
for you. Payload's account email/password-reset delivery is not configured;
lead notifications use the separate outbox below.

### Contact and notification delivery

Visitors submit the contact form to Next.js, which validates and stores a lead
in Payload/SQLite. A contact success response confirms the database accepted
the prospect's submission, not that mail reached an inbox. Saving a lead queues
notification(s). A separate single-instance worker sends each message and
retries transient failures (up to five attempts); confirmed provider acceptance
marks the queue record sent. The recipient defaults to
`contact@clevr-agency.com`, which forwards to Chedly's Gmail. Add Hamza's
address to `CONTACT_TO_EMAILS` separated by a comma when it is known.

Choose one outbound provider:

- **SMTP:** set `SMTP_HOST`, `SMTP_PORT` (typically 587 STARTTLS or 465 TLS),
  `SMTP_USER`, `SMTP_PASSWORD` and `CONTACT_FROM_EMAIL`.
- **Resend:** set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to a verified
  sender. Remove SMTP credentials if you choose Resend.

A forwarding-only email address is not an outbound SMTP service or password.
You can leave transport settings blank while testing; leads and queued emails
will remain safely stored. Turn on `CONTACT_ACKNOWLEDGEMENT=true` to queue
an optional confirmation email to the prospect. No real emails are sent by
the automated tests.

Administrators can also write to any address from the dashboard ("Écrire un
e-mail"). The message joins the same queue, is sent from `CONTACT_FROM_EMAIL`,
and cannot be edited once queued.

To retry a failed job, first check delivery with the provider, then open the
record in the admin and choose "Réessayer l’envoi". In particular, a crash during an SMTP send leaves uncertain
delivery, so the worker marks interrupted records failed instead of blindly
resending. Run exactly one worker replica.

### Form abuse protection

Contact, comment and newsletter submissions need a signed token from
`/api/form-token` (requested by the browser when a visitor starts a form) and
are limited per visitor and per hour (5, 10 and 5; see `lib/form-guard.js`).
Counters are in memory, so run a single web process. The visitor address comes
from `CF-Connecting-IP`, otherwise the last `X-Forwarded-For` entry: keep the
site reachable only through the trusted proxy. The CMS sends at most one
acknowledgement per address and 30 in total per 24 hours; every inquiry is still
saved and notified to the team.

### Persistent storage and checks

The named `clevr-data` volume is shared by the CMS and worker and contains
`clevr.db`, SQLite journal files and uploaded media. It is not removed by
normal container recreation. **Do not use `docker compose down -v`** unless
you intend to delete the database and uploaded files. Arrange scheduled,
off-server backups: either stop the CMS and worker before copying the volume,
or use an online SQLite backup operation and a coordinated copy of the media
directory. Test restores.

For local checks:

```sh
npm test
cd cms
npm ci
npm run test:smoke
```

The smoke test creates and removes a temporary SQLite database; it checks
content changes, access control, lead creation, notification queueing,
comment approval and deletion without contacting an email provider.

The production security pass remains a separate deployment task: enforce
HTTPS, choose admin network/access policy, configure rate limits and abuse
protection for anonymous forms/comments, review authentication and email
configuration, secure backups and secrets, and monitor the host. Do not
expose a fresh installation to the internet before that pass.
