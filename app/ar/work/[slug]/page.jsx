import Page, { createMetadata } from '../../../../components/pages/project-page.jsx';
import { setLocale } from '../../../../lib/i18n.js';

export const generateMetadata = createMetadata('ar');
export const dynamic = 'force-dynamic';

export default function ArabicPage(props) {
  setLocale('ar');
  return <Page {...props} />;
}
