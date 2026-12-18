import styles from './about.module.css';

const rows = [
  ['Stratégie', 'Scripts', 'Tournage', 'Photo'],
  ['Montage', 'Publication', 'Reels', 'Films de marque'],
];

// Decorative strip: what we do, separated by the dot of the Clevr logo.
export default function AboutBand() {
  return (
    <section className={styles.band} aria-label="Ce que nous faisons">
      <p className="sr-only">Stratégie, scripts, tournage, photo, montage et publication.</p>
      {rows.map((row, index) => <div className={styles.bandRow} data-reverse={index === 1 || undefined} aria-hidden="true" key={index}>
        {[0, 1, 2, 3].map(copy => <div className={styles.bandGroup} key={copy}>
          {row.map(label => <span className={styles.bandItem} key={label}>{label}<i /></span>)}
        </div>)}
      </div>)}
    </section>
  );
}
