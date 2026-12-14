import Link from 'next/link';
import CaseMotion from './case-motion.jsx';
import styles from '../../styles/project-detail.module.css';

export default function ProjectInquiry({ story }) {
  return (
    <section className={styles.inquiry} aria-labelledby="project-inquiry-title">
      <CaseMotion className={styles.wrap}>
        <div className={styles.inquiryInner}>
          <h2 id="project-inquiry-title">{story.cta.title}</h2>
          <div><p>{story.cta.body}</p>
            <Link className="home-button" href={story.inquiryHref}>{story.cta.label}</Link>
            <p className={styles.inquiryNote}>Présentez-nous votre besoin. Nous préciserons ensemble les formats et l’accompagnement.</p>
          </div>
        </div>
      </CaseMotion>
    </section>
  );
}
