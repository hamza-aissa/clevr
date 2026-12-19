import LegalPage, { getLegalMetadata } from '../../../components/legal/legal-page.jsx';

export const metadata = getLegalMetadata('/cookies', 'fr');

export default function Page() {
  return <LegalPage path="/cookies" />;
}
