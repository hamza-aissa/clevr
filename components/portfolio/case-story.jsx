import CaseMotion from './case-motion.jsx';
import ProjectMedia from './project-media.jsx';
import Link from 'next/link';
import styles from '../../styles/project-detail.module.css';

export default function CaseStory({ story }) {
  return (
    <>
      <CaseMotion className={styles.chapter}>
        <section className={styles.story} aria-labelledby="project-challenge-title">
          <h2 id="project-challenge-title">{story.challenge.title}</h2>
          <div>{story.challenge.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>
      </CaseMotion>
      <CaseMotion className={styles.chapter}>
        <section className={styles.approach} aria-labelledby="project-approach-title">
          <h2 id="project-approach-title">{story.decisions ? 'Notre parti pris.' : 'Notre contribution.'}</h2>
          {story.decisions ? (
            <div className={styles.decisions}>
              {story.decisions.map(decision => <article key={decision.title} className={styles.decision}>
                <h3>{decision.title}</h3><p>{decision.body}</p>
                {decision.image && <ProjectMedia item={{ ...decision.image, type: 'image' }} />}
              </article>)}
            </div>
          ) : <div className={styles.approachCopy}>{story.approach.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>}
          <Link className={styles.mediaInquiry} href={story.inquiryHref}>{story.cta.label}</Link>
        </section>
      </CaseMotion>
    </>
  );
}
