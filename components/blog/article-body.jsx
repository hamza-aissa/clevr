import styles from '../../styles/blog.module.css';

export default function ArticleBody({ sections }) {
  return <div className={styles.articleBody}>
    {sections.map((section, index) => <section key={section.heading} aria-labelledby={`article-section-${index}`}>
      <h2 id={`article-section-${index}`}>{section.heading}</h2>
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
    </section>)}
  </div>;
}
