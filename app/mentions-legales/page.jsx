import LegalPage, { getLegalMetadata } from '../../components/legal/legal-page.jsx';

export const metadata = getLegalMetadata('/mentions-legales');

export default function Page() {
  return <LegalPage path="/mentions-legales" />;
}
