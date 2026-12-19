import '../styles/globals.css';
import '../styles/home.css';
import PageTransition from '../components/layout/page-transition.jsx';
import MotionProvider from '../components/layout/motion-provider.jsx';
import { Inter } from 'next/font/google';
import { getSiteOrigin } from '../lib/site-url.js';

const siteDescription =
  'Clevr Agency, agence de croissance digitale à La Marsa : stratégie, tournage et montage de vos reels. Devis gratuit, réponse en moins de 24 h.';
// Shared card for links posted on WhatsApp, LinkedIn, Instagram, X…
const shareImage = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Clevr Agency — Votre valeur. Rendue visible.' };

export const metadata = {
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
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export default function RootLayout({ children }) {
  return (
    // The script below adds a class before React starts: the difference is expected.
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* The opening animation plays once per visit: later pages hide it before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('clevr-splash'))document.documentElement.classList.add('splash-seen')}catch(e){}" }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Aller au contenu</a>
        <PageTransition />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
