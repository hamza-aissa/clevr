import Page, { getMetadata } from '../../../components/pages/about-page.jsx';
import { setLocale } from '../../../lib/i18n.js';

export const metadata = getMetadata('ar');

export default function ArabicPage(props) {
  setLocale('ar');
  return <Page {...props} />;
}
