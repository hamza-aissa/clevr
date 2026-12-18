import Link from 'next/link';
import BlurTextScroller from '../ui/blur-text-scroller.jsx';
import styles from './values.module.css';

export default function AgencyValues() {
  return (
    <section className={styles.section} aria-label="Vos idées, notre accompagnement">
      <div className={styles.layout}>
        <div className={styles.left}>
          <h2>Un projet en tête ?</h2>
          <p>Devis gratuit, réponse en moins de 24 h.</p>
          <Link className="home-button" href="/contact">Demander un devis gratuit</Link>
        </div>
        <BlurTextScroller className={styles.wheel} />
        <div className={styles.right}>
          <h2>Nos réalisations.</h2>
          <p>Reels, films et photos pour nos clients.</p>
          <Link className={styles.secondary} href="/work">Toutes nos réalisations</Link>
        </div>
      </div>
    </section>
  );
}
