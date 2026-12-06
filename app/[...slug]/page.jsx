import { notFound } from 'next/navigation';
import ContactPage from '../../components/contact-page.jsx';
import LegacyPageContent from '../../components/legacy-page-content.jsx';
import { getLegacyPage, getLegacyRoutes } from '../../lib/legacy-pages.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegacyRoutes()
    .filter(route => route !== 'index.html')
    .map(route => ({ slug: [route] }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getLegacyPage(slug.join('/'));

  if (!page) return {};

  return {
    title: page.title,
    description: page.description
  };
}

export default async function LegacyRoutePage({ params }) {
  const { slug } = await params;
  if (slug.join('/') === 'contact.html') return <ContactPage />;

  const page = getLegacyPage(slug.join('/'));

  if (!page) notFound();

  return <LegacyPageContent page={page} />;
}
