import { Inter } from 'next/font/google';
import RootDocument, { siteMetadata } from '../../components/layout/root-document.jsx';

export const metadata = siteMetadata;
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export default function FrenchLayout({ children }) {
  return <RootDocument locale="fr" fonts={inter.variable}>{children}</RootDocument>;
}
