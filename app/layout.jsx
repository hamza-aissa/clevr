import '../style.css';
import PageEffects from '../components/page-effects.jsx';

export const metadata = {
  title: 'Clevr Agency | Stratégie de contenu et production vidéo',
  description:
    'Clevr Agency structure l’expertise des professionnels et entreprises en contenus vidéo. Stratégie, tournage et montage pour rendre votre travail visible.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=EB+Garamond:ital,wght@1,800&family=Inter:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="is-loading">
        <PageEffects />
        {children}
      </body>
    </html>
  );
}
