import { getT } from '../../lib/i18n.js';
import MetricCountUp from '../portfolio/metric-count-up.jsx';

export default function HomeKpis({ metrics }) {
  const t = getT();
  return <section className="home-kpis home-wrap home-section" aria-labelledby="kpis-title">
    <h2 id="kpis-title" className="home-kpis-title"><span>{t('Agence de croissance digitale')}</span><span className="home-kpis-sep" aria-hidden="true"> · </span><span>{t('La Marsa · Depuis 2024')}</span></h2>
    <dl>{metrics.map((metric, index) => <div key={index}>
      <dt>{metric.label}</dt>
      <dd><MetricCountUp value={metric.value} delay={index * .08} /></dd>
    </div>)}</dl>
  </section>;
}
