import LogoMarquee from './logo-marquee.jsx';
import { clientReferences } from '../../content/home.js';
import { getPublishedProjects } from '../../lib/cms.js';

const half = Math.ceil(clientReferences.length / 2);
const rows = [clientReferences.slice(0, half), clientReferences.slice(half)];
// Four copies per row: the loop moves by two, so wide screens never show a gap.
const copies = [0, 1, 2, 3];

export default async function ClientReferences() {
  const projects = await getPublishedProjects();
  return (
    <section className="home-references" aria-label="Quelques clients de Clevr">
      <LogoMarquee>
        {rows.map((slugs, row) => (
          <div className="home-logo-track" key={row}>
            {copies.map(copy => {
              const duplicate = copy > 0;
              return (
                <div className="home-logo-list" key={copy} aria-hidden={duplicate || undefined}>
                  {slugs.map(slug => {
                    const project = projects.find(p => p.slug === slug);
                    if (!project && slug !== "dexon") return null;
                    const name = project?.name || 'Dexon';
                    const logo = <img src={`/content/logos/bandeau/${slug}.svg`} alt={duplicate ? '' : name} width="360" height="156" loading="lazy" decoding="async" />;
                    return project ? (
                      <a key={slug} href={`/work/${slug}`} aria-label={`Voir le projet ${name}`} tabIndex={duplicate ? -1 : undefined}>{logo}</a>
                    ) : <span key={slug}>{logo}</span>;
                  })}
                </div>
              );
            })}
          </div>
        ))}
      </LogoMarquee>
    </section>
  );
}
