import styles from './brand-logo.module.css';

export default function BrandLogo({ outlined = false, animated = false }) {
  return (
    <span className={`${styles.mark}${outlined ? ` ${styles.outlined}` : ''}${animated ? ' loader-mark' : ''}`} aria-hidden="true">
      {outlined && <svg className={styles.filters} width="0" height="0" aria-hidden="true"><defs>
        <filter id="clevr-wordmark-outline" x="-5%" y="-5%" width="110%" height="110%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="expanded" />
          <feComposite in="expanded" in2="SourceAlpha" operator="out" result="edge" />
          <feFlood floodColor="var(--sage)" />
          <feComposite in2="edge" operator="in" />
        </filter>
      </defs></svg>}
      <span className={`${styles.word}${animated ? ' loader-word' : ''}`}>
        {'Clevr'.split('').map((letter, index) => <span className={`${styles.letter}${animated ? ' loader-letter' : ''}`} key={index} />)}
      </span>
      <span className={`${styles.dot}${animated ? ' loader-capsule' : ''}`}>{animated && <i />}</span>
    </span>
  );
}
