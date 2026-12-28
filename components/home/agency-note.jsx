import { getT } from '../../lib/i18n.js';
import Link from '../i18n.jsx';

export default function AgencyNote() {
  const t = getT();
  return (
    <div className="home-cta-agency">
      <h3>{t('Pourquoi nous choisir ?')}</h3>
      <p>{t('Équipe efficace, accompagnement complet de l’idée à la publication.')}</p>
      <p>{t('Un seul interlocuteur. Devis gratuit. Réponse en moins de 24 h.')}</p>
      {/* Phones: the same reasons as a short list; the paragraphs are hidden there. */}
      <ul>{['Une équipe efficace', 'De l’idée à la publication', 'Un seul interlocuteur'].map(reason => <li key={reason}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>{t(reason)}</li>)}</ul>
      <Link className="home-text-link" href="/about">{t('Qui sommes-nous ?')}</Link>
    </div>
  );
}
