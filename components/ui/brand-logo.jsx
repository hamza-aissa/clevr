import styles from './brand-logo.module.css';

export default function BrandLogo({ outlined = false }) {
  return (
    <span className={`${styles.mark}${outlined ? ` ${styles.outlined}` : ''}`} aria-hidden="true">
      <span className={styles.word}>
        {'Clevr'.split('').map((letter, index) => <span key={index}>{letter}</span>)}
      </span>
      <span className={styles.dot} />
    </span>
  );
}
