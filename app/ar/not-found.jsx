import NotFoundPage from '../../components/pages/not-found-page.jsx';
import { setLocale } from '../../lib/i18n.js';

export default function NotFound() {
  setLocale('ar');
  return <NotFoundPage />;
}
