import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import ProjectSummary from '../../../components/portfolio/project-summary.jsx';
import CaseStory from '../../../components/portfolio/case-story.jsx';
import ProjectSection from '../../../components/portfolio/project-section.jsx';
import NextProject from '../../../components/portfolio/next-project.jsx';
import ProjectTakeaway from '../../../components/portfolio/project-takeaway.jsx';
import ProjectInquiry from '../../../components/portfolio/project-inquiry.jsx';
import ProjectResults from '../../../components/portfolio/project-results.jsx';
import { projects, getProject } from '../../../lib/projects.js';
import { getCaseStudy } from '../../../lib/case-studies.js';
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
  const story = getCaseStudy(project);
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page={project.pageKey}>
        <div className={styles.wrap}>
          <ProjectSummary project={project} story={story} />
        </div>
        <ProjectResults project={project} results={story.results} />
        <div className={styles.wrap}>
          <div className={styles.content}>
            <CaseStory story={story} />
            {project.sections.filter(section => !story.takeaway || section.type !== 'result').map((section, index) => (
              <ProjectSection section={section.type === 'deliverables' ? {
                ...section,
                heading: story.evidenceTitle ?? section.heading,
                paragraphs: index === project.sections.findIndex(item => item.type === 'deliverables') && story.evidenceIntro
                  ? [story.evidenceIntro, ...section.paragraphs] : section.paragraphs,
              } : section}
                inquiry={{ href: story.inquiryHref, label: story.cta.label }} key={index} />
            ))}
            {story.takeaway && <ProjectTakeaway takeaway={story.takeaway} />}
          </div>
        </div>
        <ProjectInquiry story={story} />
        {project.next && <NextProject nextProject={project.next} />}
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
