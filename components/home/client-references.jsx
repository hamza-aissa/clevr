import LogoMarquee from './logo-marquee.jsx';
import { clientReferences } from '../../content/home.js';
import { getProject } from '../../lib/projects.js';

export default function ClientReferences() {
  return (
    <section className="home-references" aria-label="Quelques clients de Clevr">
      <LogoMarquee>
        {[false, true].map(duplicate => (
          <div className="home-logo-list" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {clientReferences.map(slug => {
              const project = getProject(slug);
              const name = project?.name || 'Dexon';
              const logo = <img src={`/content/logos/bandeau/${slug}.svg`} alt={duplicate ? '' : name} width="360" height="156" loading="lazy" decoding="async" />;
              return duplicate || !project ? <span key={slug}>{logo}</span> : (
                <a key={slug} href={`/work/${slug}`} aria-label={`Voir le projet ${name}`}>{logo}</a>
              );
            })}
          </div>
        ))}
      </LogoMarquee>
    </section>
  );
}
