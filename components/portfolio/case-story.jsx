import CaseMotion from './case-motion.jsx';
import VisualExplorer from './visual-explorer.jsx';
import ProjectStoryArrow from './project-story-arrow.jsx';
import ProjectApproach from './project-approach.jsx';
import styles from '../../styles/project-detail.module.css';

export default function CaseStory({ story }) {
  return (
    <>
      <CaseMotion className={styles.chapter}>
        <section className={styles.story} aria-labelledby="project-challenge-title">
          <h2 id="project-challenge-title">{story.challenge.title}</h2>
          <ProjectStoryArrow />
          <div>{story.challenge.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>
      </CaseMotion>
      <ProjectApproach rows={story.approachRows} closing={story.approachClosing} />
      {story.resultEvidence && <VisualExplorer evidence={story.resultEvidence} />}
    </>
  );
}
