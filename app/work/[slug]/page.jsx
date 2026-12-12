import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import BrandPanel from '../../../components/portfolio/brand-panel.jsx';
import ProjectSummary from '../../../components/portfolio/project-summary.jsx';
import ProjectStory from '../../../components/portfolio/project-story.jsx';
import ProjectSection from '../../../components/portfolio/project-section.jsx';
import NextProject from '../../../components/portfolio/next-project.jsx';
import { projects, getProject } from '../../../lib/projects.js';
import styles from '../../../styles/project-detail.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return getProject(slug)?.metadata ?? {};
}

export default async function WorkProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page={project.pageKey}>
        <div className={styles.wrap}>
          <ProjectSummary project={project} />
          <BrandPanel as="figure" brand={project.brand} className={`brand-panel ${styles.cover}`} />
          <div className={styles.content}>
            <ProjectStory paragraphs={project.paragraphs} />
            {project.sections.map((section, index) => <ProjectSection section={section} key={index} />)}
          </div>
        </div>
        {project.next && <NextProject nextProject={project.next} />}
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
