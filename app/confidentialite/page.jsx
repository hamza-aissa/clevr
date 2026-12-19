import LegalPage, { getLegalMetadata } from '../../components/legal/legal-page.jsx';

export const metadata = getLegalMetadata('/confidentialite');

export default function Page() {
  return <LegalPage path="/confidentialite" />;
}
