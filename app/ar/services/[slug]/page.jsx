import Page, { createMetadata, generateStaticParams } from '../../../../components/pages/service-page.jsx';
import { setLocale } from '../../../../lib/i18n.js';

export const generateMetadata = createMetadata('ar');
export const dynamic = 'force-dynamic';
export const dynamicParams = false;
export { generateStaticParams };

export default function ArabicPage(props) {
  setLocale('ar');
  return <Page {...props} />;
}
