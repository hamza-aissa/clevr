import Link from 'next/link';
import BlurTextScroller from '../ui/blur-text-scroller.jsx';
import styles from './values.module.css';

export default function AgencyValues() {
  return (
    <section className={styles.section} aria-label="Vos idées, notre accompagnement">
      <div className={styles.layout}>
        <div className={styles.left}>
          <h2>Une idée à concrétiser ?</h2>
          <p>Partons de votre activité pour construire la bonne direction.</p>
          <Link className="home-button" href="/contact">Parlons de votre projet</Link>
        </div>
        <BlurTextScroller className={styles.wheel} />
        <div className={styles.right}>
          <h2>Découvrez ce que nous créons.</h2>
          <p>Des projets qui relient stratégie, création et production.</p>
          <Link className={styles.secondary} href="/work">Voir nos projets</Link>
        </div>
      </div>
    </section>
  );
}
