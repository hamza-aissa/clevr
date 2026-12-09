import { clientReferences } from '../../content/home.js';
import { getProject } from '../../lib/projects.js';

export default function ClientReferences() {
  return (
    <section className="home-references home-wrap" aria-label="Quelques clients de Clevr">
      <p>Des projets construits ensemble.</p>
      <div className="home-logo-list">
        {clientReferences.map(slug => {
          const project = getProject(slug);
          return <a key={slug} href={`/work/${slug}`} aria-label={`Voir le projet ${project.name}`}>
            <img src={`/content/logos/transparent/${slug}.png`} alt={project.name} width="140" height="56" loading="lazy" decoding="async" />
          </a>;
        })}
      </div>
    </section>
  );
}
