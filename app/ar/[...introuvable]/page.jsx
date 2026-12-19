import { notFound } from 'next/navigation';
import { getMetadata } from '../../../components/pages/not-found-page.jsx';

// Any unknown address of this language: the 404 page, with its menu and its footer.
export const metadata = getMetadata('ar');
export default function Unknown() { notFound(); }
