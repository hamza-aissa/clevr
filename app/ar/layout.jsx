import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import RootDocument, { siteMetadata } from '../../components/layout/root-document.jsx';
import { setLocale } from '../../lib/i18n.js';
import '../../styles/arabic.css';

export const metadata = { ...siteMetadata, openGraph: { ...siteMetadata.openGraph, locale: 'ar_TN' } };
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--font-arabic' });

export default function ArabicLayout({ children }) {
  setLocale('ar');
  return <RootDocument locale="ar" fonts={`${inter.variable} ${arabic.variable}`}>{children}</RootDocument>;
}
