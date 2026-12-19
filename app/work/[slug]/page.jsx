import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import CaseStudyPage from '../../../components/portfolio/case-study-page.jsx';
import { getPublishedProject, getPublishedProjects } from '../../../lib/cms.js';
import { featuredCases } from '../../../content/featured-cases.js';
import { getPageMetadata, getProjectShareImage, getProjectTitle } from '../../../lib/page-seo.js';
import { getProjectGraph } from '../../../lib/structured-data.js';
import StructuredData from '../../../components/ui/structured-data.jsx';
import styles from '../../../styles/work.module.css';

export const dynamic = "force-dynamic";

// Projects written in the site have their own card sentence and share image;
// a project created in the CMS uses its SEO fields and the default image.
function describeProject(project) {
  const study = featuredCases[project.slug];
  if (!study) return { title: project.metadata.title, description: project.metadata.description, image: undefined };
  return {
    title: getProjectTitle(project.name, study.kind),
    description: `${project.name} : ${study.card.charAt(0).toLowerCase()}${study.card.slice(1)} Un projet de Clevr Agency, à La Marsa.`,
    image: getProjectShareImage(project.slug),
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) return {};
  const { title, description, image } = describeProject(project);
  return getPageMetadata({ path: `/work/${slug}`, title, description, image, imageAlt: `${project.name}, un projet de Clevr Agency` });
}

export default async function WorkProjectPage({ params }) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const { description, image = '/og-image.jpg' } = describeProject(project);
  return (
    <>
      <StructuredData data={getProjectGraph(project, { description, image })} />
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page={project.pageKey}>
        <CaseStudyPage project={project} projects={projects} />
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
