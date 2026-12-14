import CaseMotion from './case-motion.jsx';
import styles from '../../styles/project-detail.module.css';

const tagLabels = ['Statut', 'Période', 'Intervention'];

export default function ProjectResults({ project, results }) {

  return (
    <CaseMotion>
      <section className={styles.results} aria-labelledby="project-results-title" aria-describedby={!results?.isPlaceholder && (results?.period || results?.source) ? 'project-results-context' : undefined}>
        <div className={styles.wrap}>
        <div className={styles.resultsHeading}>
          <h2 id="project-results-title">Le projet en bref.</h2>
        </div>
        <dl className={styles.metadata}>
          {project.tags.map((tag, index) => (
            <div key={tag}><dt>{tagLabels[index] ?? 'Le projet'}</dt><dd>{tag}</dd></div>
          ))}
        </dl>
        {!results?.isPlaceholder && !!results?.metrics?.length && <>
          <dl className={styles.metrics} aria-label="Résultats du projet">
          {results.metrics.map(metric => (
            <div className={styles.metric} key={metric.label}>
              <dt>{metric.label}</dt>
              <dd className={styles.metricValue}>{metric.value}</dd>
              <dd className={styles.metricDetail}>{metric.detail}</dd>
            </div>
          ))}
          </dl>
          {!results.isPlaceholder && (results.period || results.source) && <p id="project-results-context" className={styles.resultsContext}>
            {[results.period, results.source].filter(Boolean).join(' · ')}
          </p>}
        </>}
        </div>
      </section>
    </CaseMotion>
  );
}
