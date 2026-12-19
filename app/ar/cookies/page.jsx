import LegalPage, { getLegalMetadata } from '../../../components/legal/legal-page.jsx';
import { setLocale } from '../../../lib/i18n.js';

export const metadata = getLegalMetadata('/cookies', 'ar');

export default function Page() {
  setLocale('ar');
  return <LegalPage path="/cookies" />;
}
