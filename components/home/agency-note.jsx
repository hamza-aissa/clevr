import { getT } from '../../lib/i18n.js';
import Link from '../i18n.jsx';

export default function AgencyNote() {
  const t = getT();
  return (
    <div className="home-cta-agency">
      <h3>{t('Pourquoi nous choisir ?')}</h3>
      <p>{t('Équipe efficace, accompagnement complet de l’idée à la publication.')}</p>
      <p>{t('Un seul interlocuteur. Devis gratuit. Réponse en moins de 24 h.')}</p>
      <Link className="home-text-link" href="/about">{t('Qui sommes-nous ?')}</Link>
    </div>
  );
}
