import Link from '../i18n.jsx';
import { getT } from '../../lib/i18n.js';
import BlurTextScroller from '../ui/blur-text-scroller.jsx';
import styles from './values.module.css';

export default function AgencyValues() {
  const t = getT();
  return (
    <section className={styles.section} aria-label={t('Vos idées, notre accompagnement')}>
      <div className={styles.layout}>
        <div className={styles.left}>
          <h2>{t('Un projet en tête ?')}</h2>
          <p>{t('Devis gratuit, réponse en moins de 24 h.')}</p>
          <Link className="home-button" href="/contact">{t('Demander un devis gratuit')}</Link>
        </div>
        <BlurTextScroller className={styles.wheel} />
        <div className={styles.right}>
          <h2>{t('Nos réalisations.')}</h2>
          <p>{t('Reels, films et photos pour nos clients.')}</p>
          <Link className={styles.secondary} href="/work">{t('Toutes nos réalisations')}</Link>
        </div>
      </div>
    </section>
  );
}
