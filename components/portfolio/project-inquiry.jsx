import Link from 'next/link';
import CaseMotion from './case-motion.jsx';
import InquiryGrowth from './inquiry-growth.jsx';
import pageStyles from '../../styles/project-detail.module.css';
import styles from '../../styles/project-inquiry.module.css';

export default function ProjectInquiry({ story }) {
  return (
    <section className={styles.inquiry} aria-labelledby="project-inquiry-title">
      <CaseMotion className={pageStyles.wrap}>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <h2 id="project-inquiry-title">{story.cta.title}</h2>
            <p>{story.cta.body}</p>
            <Link className={`home-button ${styles.button}`} href={story.inquiryHref}>{story.cta.label}</Link>
          </div>
          <InquiryGrowth />
        </div>
      </CaseMotion>
    </section>
  );
}
