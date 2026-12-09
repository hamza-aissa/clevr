import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import BrandPanel from '../../../components/portfolio/brand-panel.jsx';
import ProjectSummary from '../../../components/portfolio/project-summary.jsx';
import ProjectStory from '../../../components/portfolio/project-story.jsx';
import ProjectSection from '../../../components/portfolio/project-section.jsx';
import NextProject from '../../../components/portfolio/next-project.jsx';
import { projects, getProject } from '../../../lib/projects.js';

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
      <main id="main-content" className="page-frame case-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page={project.pageKey}>
        <section className="case-layout grid pt-[15vh] pb-[12vh] [background:var(--surface)] grid-cols-[minmax(0,.36fr)_minmax(0,.64fr)] text-foreground px-[5vw] gap-[4vw] mobile:block mobile:pt-[16vh] mobile:pb-[10vh]">
          <ProjectSummary project={project} />
          <div className="case-visual-rail flex flex-col min-w-0 gap-[4vw]">
            <BrandPanel as="figure" brand={project.brand} className="case-cover real-case-cover brand-panel rounded-[18px] [background:var(--brand-background,#fff)] h-auto min-h-0 aspect-[4/3] flex items-center justify-center isolate p-[clamp(24px,4vw,64px)] overflow-hidden mobile:p-[28px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [.case-cover&]:aspect-[4/3]" />
            <ProjectStory paragraphs={project.paragraphs} />
            {project.sections.map((section, index) => <ProjectSection section={section} key={index} />)}
          </div>
        </section>
        {project.next && <NextProject nextProject={project.next} />}
        <SiteFooter variant="project" />
      </main>
    </>
  );
}
