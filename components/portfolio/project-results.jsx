import styles from '../../styles/project-detail.module.css';
import MetricCountUp from './metric-count-up.jsx';

const tagLabels = ['Statut', 'Période', 'Intervention'];

export default function ProjectResults({ project, results }) {
  const metrics = results?.metrics ?? [];
  const hasContext = results?.period || results?.source;

  return (
    <section className={styles.heroResults} aria-label="Repères et chiffres du projet"
      aria-describedby={hasContext ? 'project-results-context' : undefined}>
      <dl className={styles.metadata}>
        {project.tags.map((tag, index) => (
          <div key={tag}><dt>{tagLabels[index] ?? 'Le projet'}</dt><dd>{tag}</dd></div>
        ))}
      </dl>
      {!!metrics.length && <dl className={styles.metrics} aria-label="Indicateurs du projet">
        {metrics.map((metric, index) => (
          <div className={styles.metric} key={metric.label}>
            <dt>{metric.label}</dt>
            <dd className={styles.metricValue}><MetricCountUp value={metric.value} delay={index * .08} /></dd>
            <dd className={styles.metricDetail}>{metric.detail}</dd>
          </div>
        ))}
      </dl>}
      {hasContext && <p id="project-results-context" className={styles.resultsContext}>
        {[results.period, results.source].filter(Boolean).join(' · ')}
      </p>}
    </section>
  );
}
