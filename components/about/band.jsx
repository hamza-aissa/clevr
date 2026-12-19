import { getT } from '../../lib/i18n.js';
import styles from './about.module.css';

const rows = [
  ['Stratégie', 'Scripts', 'Tournage', 'Photo'],
  ['Montage', 'Publication', 'Reels', 'Films de marque'],
];

// Decorative strip: what we do, separated by the dot of the Clevr logo.
export default function AboutBand() {
  const t = getT();
  return (
    <section className={styles.band} dir="ltr" aria-label={t('Ce que nous faisons')}>
      <p className="sr-only">{t('Stratégie, scripts, tournage, photo, montage et publication.')}</p>
      {rows.map((row, index) => <div className={styles.bandRow} data-reverse={index === 1 || undefined} aria-hidden="true" key={index}>
        {[0, 1, 2, 3].map(copy => <div className={styles.bandGroup} key={copy}>
          {row.map(label => <span className={styles.bandItem} key={label}>{t(label)}<i /></span>)}
        </div>)}
      </div>)}
    </section>
  );
}
