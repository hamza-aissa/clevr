import Page, { createMetadata, generateStaticParams } from '../../../../components/pages/service-page.jsx';

export const generateMetadata = createMetadata('fr');
export const dynamic = 'force-dynamic';
export const dynamicParams = false;
export { generateStaticParams };

export default Page;
