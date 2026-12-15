import CaseMotion from './case-motion.jsx';
import styles from '../../styles/project-detail.module.css';

export default function ProjectFrame({ notes, status }) {
  return (
    <CaseMotion className={styles.chapter}>
      <section className={styles.projectFrame} aria-labelledby="project-frame-title">
        <h2 id="project-frame-title">Un cadre clair pour cette référence.</h2>
        <p className={styles.frameStatus}>{status}</p>
        <div>{notes.map((note, index) => <p key={`${note}-${index}`}>{note}</p>)}</div>
      </section>
    </CaseMotion>
  );
}
