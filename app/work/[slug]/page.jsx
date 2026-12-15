import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import ProjectSummary from '../../../components/portfolio/project-summary.jsx';
import CaseStory from '../../../components/portfolio/case-story.jsx';
import ProjectEvidence from '../../../components/portfolio/project-evidence.jsx';
import NextProject from '../../../components/portfolio/next-project.jsx';
import ProjectInquiry from '../../../components/portfolio/project-inquiry.jsx';
import { projects, getProject } from '../../../lib/projects.js';
import { getCaseStudy } from '../../../lib/case-studies.js';
import styles from '../../../styles/project-detail.module.css';
import visualStyles from '../../../styles/project-visual.module.css';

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
      <main id="main-content" className={`page-frame ${styles.page} ${visualStyles.canvas}`} data-page={project.pageKey}
        style={{ '--project-color': story.visual?.color, '--project-tint': story.visual?.tint }}>
        <div className={styles.wrap}>
          <ProjectSummary project={project} story={story} />
        </div>
        <div className={styles.wrap}>
          <div className={styles.content}>
            <CaseStory story={story} />
            <ProjectEvidence sections={story.mediaSections} status={story.takeaway.status} visual={story.visual} project={project} results={story.results} />
          </div>
        </div>
        <ProjectInquiry story={story} />
        {project.next && <NextProject nextProject={project.next} />}
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
