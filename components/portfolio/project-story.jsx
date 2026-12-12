import styles from '../../styles/project-detail.module.css';

export default function ProjectStory({ paragraphs }) {
  return (
    <section className={styles.story} aria-labelledby="project-story-title">
      <h2 id="project-story-title">Le projet et<br />notre contribution.</h2>
      <div>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </section>
  );
}
