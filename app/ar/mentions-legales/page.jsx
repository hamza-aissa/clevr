import LegalPage, { getLegalMetadata } from '../../../components/legal/legal-page.jsx';
import { setLocale } from '../../../lib/i18n.js';

export const metadata = getLegalMetadata('/mentions-legales', 'ar');

export default function Page() {
  setLocale('ar');
  return <LegalPage path="/mentions-legales" />;
}
