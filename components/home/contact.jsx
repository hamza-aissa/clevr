import { getT } from '../../lib/i18n.js';
import Link, { Lines } from '../i18n.jsx';
import AgencyNote from './agency-note.jsx';

const barHeights = [28, 34, 41, 48, 57, 67, 81, 100];

export default function HomeContact() {
  const t = getT();
  return (
    <>
      <section className="home-cta home-section" aria-labelledby="contact-title" id="contact">
        <div className="home-cta-panel">
          <div className="home-cta-content">
            <div className="home-cta-invitation">
              <h2 id="contact-title"><Lines text={t('Parlons de\nvotre projet.')} /></h2>
              <p>{t('Quelques lignes suffisent. Devis gratuit, réponse en moins de 24 h.')}</p>
              <Link className="home-button" href="/contact">{t('Demander un devis gratuit')}</Link>
              <a className="home-text-link" href="#newsletter">{t('Recevoir nos conseils par email')}</a>
              <a className="home-cta-email" href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a>
            </div>
            <AgencyNote />
          </div>
          <div className="home-cta-bars" aria-hidden="true">
            {barHeights.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
          </div>
        </div>
      </section>
    </>
  );
}
