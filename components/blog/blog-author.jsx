import styles from '../../styles/blog.module.css';

export default function BlogAuthor({ compact = false }) {
  return <span className={compact ? styles.authorCompact : styles.author}>
    <span className={styles.authorMark}><img src="/clevr-logo-dark.svg" alt="" width="48" height="22" /></span>
    <span><span className={styles.authorName}>Clevr Agency</span>{!compact && <span className={styles.authorRole}>Stratégie & création</span>}</span>
  </span>;
}
