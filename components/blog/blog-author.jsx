import styles from '../../styles/blog.module.css';

export default function BlogAuthor({ compact = false }) {
  return <span className={compact ? styles.authorCompact : styles.author}>
    <span className={styles.authorMark}><img src="/brand/clevr-mark.png" alt="" width="96" height="96" /></span>
    <span><span className={styles.authorName}>Clevr Agency</span>{!compact && <span className={styles.authorRole}>Stratégie & création</span>}</span>
  </span>;
}
