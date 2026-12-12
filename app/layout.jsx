import '../styles/globals.css';
import '../styles/home.css';
import PageTransition from '../components/layout/page-transition.jsx';
import MotionProvider from '../components/layout/motion-provider.jsx';
import { Inter } from 'next/font/google';

export const metadata = {
  title: 'Clevr Agency | Stratégie de contenu et production vidéo',
  description:
    'Clevr Agency structure l’expertise des professionnels et entreprises en contenus vidéo. Stratégie, tournage et montage pour rendre votre travail visible.'
};
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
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
