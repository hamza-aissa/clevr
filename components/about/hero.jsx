import { getT } from '../../lib/i18n.js';
import styles from './about.module.css';

export default function AboutHero() {
  const t = getT();
  return (
    <section className={styles.hero} aria-labelledby="about-hero-title">
      <p className={styles.eyebrow}>{t('Qui sommes-nous')}</p>
      <h1 id="about-hero-title">{t('On filme ce que vous faites de mieux.')}</h1>
      <p className={styles.intro}>{t('Clevr est une agence de croissance digitale à La Marsa, depuis 2024. On aide les experts et les entreprises à montrer leur travail, et à trouver leurs prochains clients.')}</p>
    </section>
  );
}
