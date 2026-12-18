import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import CaseStudyPage from '../../../components/portfolio/case-study-page.jsx';
import { getPublishedProject, getPublishedProjects } from '../../../lib/cms.js';
import styles from '../../../styles/work.module.css';

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return (await getPublishedProject(slug))?.metadata ?? {};
}

export default async function WorkProjectPage({ params }) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page={project.pageKey}>
        <CaseStudyPage project={project} projects={projects} />
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
