import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import CaseStudyPage from '../../../components/portfolio/case-study-page.jsx';
import { getPublishedProject, getPublishedProjects } from '../../../lib/cms.js';
import { featuredCases } from '../../../content/featured-cases.js';
import styles from '../../../styles/work.module.css';

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) return {};
  // The card sentence is kept up to date with the page; the stored description is the fallback.
  const card = featuredCases[slug]?.card;
  return {
    ...project.metadata,
    ...(card ? { description: `${project.name} : ${card.charAt(0).toLowerCase()}${card.slice(1)} Un projet de Clevr Agency, à La Marsa.` } : {}),
    alternates: { canonical: `/work/${slug}` },
  };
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
