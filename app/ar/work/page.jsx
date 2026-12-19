import Page, { getMetadata } from '../../../components/pages/work-page.jsx';
import { setLocale } from '../../../lib/i18n.js';

export const metadata = getMetadata('ar');
export const dynamic = 'force-dynamic';

export default function ArabicPage(props) {
  setLocale('ar');
  return <Page {...props} />;
}
