import { getLegacyPage } from '../lib/legacy-pages.js';
import LegacyPageContent from '../components/legacy-page-content.jsx';

export const dynamic = 'error';

export default function HomePage() {
  const page = getLegacyPage('index.html');

  return <LegacyPageContent page={page} />;
}
