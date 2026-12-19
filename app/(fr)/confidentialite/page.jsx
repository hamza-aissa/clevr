import LegalPage, { getLegalMetadata } from '../../../components/legal/legal-page.jsx';

export const metadata = getLegalMetadata('/confidentialite', 'fr');

export default function Page() {
  return <LegalPage path="/confidentialite" />;
}
