import parse from 'html-react-parser';
import SiteFooter from './site-footer.jsx';
import SiteHeader from './site-header.jsx';

export default function LegacyPageContent({ page }) {
  return parse(page.body, {
    replace(node) {
      if (node.type !== 'comment') return;

      const marker = node.data.trim();
      if (marker === 'clevr:header') return <SiteHeader />;
      if (marker === 'clevr:footer') return <SiteFooter variant={page.footerVariant} />;
    }
  });
}
