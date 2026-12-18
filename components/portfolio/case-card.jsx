import Link from 'next/link';
import styles from '../../styles/case-card.module.css';

// Case-study card: the client's logo on the green or white Clevr background.
// `tone` alternates along the row, so two neighbours never look the same.
export default function CaseCard({ slug, name, kind, text, tone = 'vert', action = 'Lire l’étude de cas' }) {
  return <Link className={styles.card} href={`/work/${slug}`} data-tone={tone} style={{ backgroundImage: `url(/content/covers/fonds/${tone}.svg)` }}>
    <span className={styles.logo}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/content/logos/${slug}${tone === 'vert' ? '-clair' : ''}.svg`} alt={`Logo de ${name}`} width="400" height="240" decoding="async" />
    </span>
    <span className={styles.text}>
      <span className={styles.kind}>{kind}</span>
      <span className={styles.name}>{name}</span>
      <span className={styles.body}>{text}</span>
      <span className={styles.action}>{action} <span aria-hidden="true">→</span></span>
    </span>
  </Link>;
}
