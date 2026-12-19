import '../../styles/globals.css';
import '../../styles/home.css';
import PageTransition from './page-transition.jsx';
import Consent from '../tracking/consent.jsx';
import MotionProvider from './motion-provider.jsx';
import { LocaleProvider } from '../i18n.jsx';
import { interfaceTexts } from '../../content/ar/index.js';
import { directions, translate } from '../../lib/translate.js';
import { getSiteOrigin } from '../../lib/site-url.js';

const siteDescription =
  'Clevr Agency, agence de croissance digitale à La Marsa : stratégie, tournage et montage de vos reels. Devis gratuit, réponse en moins de 24 h.';
// Shared card for links posted on WhatsApp, LinkedIn, Instagram, X…
const shareImage = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Clevr Agency — Votre valeur. Rendue visible.' };

export const siteMetadata = {
  applicationName: 'Clevr Agency',
  // Phone numbers are already links: iPhones must not restyle other figures.
  formatDetection: { telephone: false },
  // Filled only if Search Console is verified with a tag instead of the DNS.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  metadataBase: new URL(getSiteOrigin() ?? 'https://clevr-agency.com'),
  title: 'Clevr Agency | Agence de croissance digitale à La Marsa',
  description: siteDescription,
  openGraph: { type: 'website', siteName: 'Clevr Agency', locale: 'fr_FR', images: [shareImage] },
  twitter: { card: 'summary_large_image', images: [shareImage] },
};

// The <html> of both languages. Each one is a root layout of its own (app/(fr), app/ar):
// going from one to the other loads a full page, with the right direction and font.
export default function RootDocument({ locale, fonts, children }) {
  const dictionary = locale === 'ar' ? interfaceTexts : null;
  return (
    // The script below adds a class before React starts: the difference is expected.
    <html lang={locale} dir={directions[locale]} className={fonts} suppressHydrationWarning>
      <head>
        {/* The logo is drawn by CSS: without this line it would only be requested after the styles. */}
        <link rel="preload" as="image" type="image/svg+xml" href="/brand/clevr-wordmark-mask.svg" crossOrigin="anonymous" />
        {/* The opening animation plays once per visit: later pages hide it before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('clevr-splash'))document.documentElement.classList.add('splash-seen')}catch(e){}" }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">{translate(dictionary, 'Aller au contenu')}</a>
        <PageTransition />
        <LocaleProvider locale={locale} dictionary={dictionary}><MotionProvider>{children}</MotionProvider><Consent /></LocaleProvider>
      </body>
    </html>
  );
}
