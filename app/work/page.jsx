import { withBasePath } from '../../lib/paths.js';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import ProjectGroup from '../../components/portfolio/project-group.jsx';
import { projectGroups } from '../../lib/projects.js';

export const metadata = {
  title: 'Projets de contenu vidéo et photo | Clevr Agency',
  description: 'Explorez les projets de Clevr Agency : des contenus vidéo et photo qui donnent à voir le travail des professionnels, leurs produits et leur savoir-faire.'
};

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-frame inner-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page="work">
        <section className="page-hero min-h-[100svh] pt-[25vh] pb-[10vh] grid grid-cols-[1.25fr_.75fr] items-end [background:var(--surface)] text-foreground px-[7vw] gap-[8vw] mobile:min-h-[95svh] mobile:pt-[24vh] mobile:pb-[8vh] mobile:block mobile:px-[6vw] [&_h1]:text-[clamp(70px,10vw,160px)] [&_h1]:font-semibold [&_h1]:leading-[.84] [&_h1]:tracking-[-.075em] mobile:[&_h1]:text-[clamp(48px,12vw,66px)] [&_p]:max-w-[500px] [&_p]:pb-[18px] [&_p]:text-muted [&_p]:text-[18px] [&_p]:leading-[1.65] mobile:[&_p]:text-[15px] mobile:[&_p]:mt-[12vh] [&_em]:text-green">
          <h1>Notre travail.<br /><em>Ce qui reste.</em></h1>
          <p>Films, photographies, stratégies et outils métier. Chaque projet présente notre contribution, ses réalisations et son état d’avancement.</p>
        </section>
        <section className="work-index pt-[2vh] pb-[15vh] [background:var(--surface)] text-foreground px-[6vw] mobile:pt-0 mobile:pb-[10vh] mobile:px-[5vw]">
          {projectGroups.map(group => (
            <ProjectGroup group={group} key={group.title} />
          ))}
        </section>
        <PageCta prompt="Votre projet peut être le prochain." href={withBasePath("/contact")} title="Construisons la suite" action="Nous écrire" />
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
