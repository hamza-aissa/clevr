import LegalPage, { getLegalMetadata } from '../../../components/legal/legal-page.jsx';
import { setLocale } from '../../../lib/i18n.js';

export const metadata = getLegalMetadata('/confidentialite', 'ar');

export default function Page() {
  setLocale('ar');
  return <LegalPage path="/confidentialite" />;
}
