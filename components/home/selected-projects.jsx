import { featuredProjects } from '../../content/home.js';
import { getPublishedProjects } from '../../lib/cms.js';
import ProjectCard from './project-card.jsx';

export default async function SelectedProjects() {
  const projects = await getPublishedProjects();
  return (
    <section className="home-work home-wrap home-section" aria-labelledby="selected-title" id="work">
      <div className="home-section-heading">
        <h2 id="selected-title">Les idées prennent forme.</h2>
        <div><p>Trois univers. Des besoins précis.<br />Du travail que vous pouvez voir.</p>
          <a className="home-text-link" href="/work">Toutes nos réalisations</a>
        </div>
      </div>
      <div className="home-project-grid">
        {featuredProjects.map(item => {
          const project = projects.find(p => p.slug === item.slug);
          if (!project?.listing) return null;
          return <ProjectCard key={item.slug} {...item} name={project.name} status={project.listing.status} />;
        })}
      </div>
    </section>
  );
}
