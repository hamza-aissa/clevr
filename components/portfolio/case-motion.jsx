import styles from '../../styles/project-detail.module.css';

export default function CaseMotion({ children, className = '' }) {
  return <div data-scroll-reveal className={`${styles.caseReveal} ${className}`}>{children}</div>;
}
