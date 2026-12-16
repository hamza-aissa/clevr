import BlogReveal from './blog-reveal.jsx';
import styles from '../../styles/blog.module.css';

export default function BlogHero({ children }) {
  return <header className={styles.hero}>
    <div className={styles.wrap}>
      <BlogReveal><h1>Idées & actualités.</h1><p>Stratégie, création et retours de terrain : les idées derrière nos projets.</p></BlogReveal>
      {children}
    </div>
  </header>;
}
