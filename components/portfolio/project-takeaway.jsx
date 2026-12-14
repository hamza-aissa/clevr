import CaseMotion from './case-motion.jsx';
import styles from '../../styles/project-detail.module.css';

export default function ProjectTakeaway({ takeaway }) {
  return (
    <CaseMotion className={styles.chapter}>
      <section className={styles.takeaway} aria-labelledby="project-takeaway-title">
        <h2 id="project-takeaway-title">{takeaway.title}</h2>
        <div>
          <p>{takeaway.delivered}</p>
          <p className={styles.takeawayStatus}>{takeaway.status}</p>
          {takeaway.note && <p className={styles.scopeNote}>{takeaway.note}</p>}
        </div>
      </section>
    </CaseMotion>
  );
}
