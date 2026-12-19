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
  metadataBase: new URL(getSiteOrigin() ?? 'https://clevr-agency.com'),
  title: 'Clevr Agency | Stratégie de contenu et production vidéo',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=EB+Garamond:ital,wght@1,800&family=Inter:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Aller au contenu</a>
        <PageTransition />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
