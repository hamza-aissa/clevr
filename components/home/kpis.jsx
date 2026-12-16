import MetricCountUp from '../portfolio/metric-count-up.jsx';

export default function HomeKpis({ metrics }) {
  return <section className="home-kpis home-wrap home-section" aria-label="Clevr en chiffres">
    <dl>{metrics.map((metric, index) => <div key={index}>
      <dt>{metric.label}</dt>
      <dd><MetricCountUp value={metric.value} delay={index * .08} /></dd>
    </div>)}</dl>
  </section>;
}
