import { withBasePath } from '../../lib/paths.js';
export default function ProjectSummary({ project }) {
  return (
    <aside className="case-summary sticky top-[110px] [align-self:start] pr-[3vw] flex flex-col justify-between min-h-0 gap-[45px] mobile:relative mobile:top-[auto] mobile:pt-0 mobile:pb-[45px] mobile:px-[1vw] mobile:gap-[35px]">
      <a className="back-work w-max pb-[5px] text-[12px] [border-top-color:var(--line-dark-bg)] [border-right-color:var(--line-dark-bg)] [border-left-color:var(--line-dark-bg)] [border-bottom:1px_solid_var(--line-dark-bg)] [.blog-article>&]:inline-block [.blog-article>&]:mb-[50px]" href={withBasePath("/work")}>Retour aux projets</a>
      <div className="case-summary-main [&_h1]:mb-[25px] [&_h1]:font-semibold [&_h1]:text-[clamp(42px,4.8vw,76px)] [&_h1]:leading-[.96] [&_h1]:tracking-[-.06em] [&_h1]:[overflow-wrap:anywhere] [&_h1]:[hyphens:auto] mobile:[&_h1]:text-[clamp(40px,11vw,68px)] mobile:[&_h1]:leading-[1] [&_h2]:max-w-[520px] [&_h2]:font-semibold [&_h2]:tracking-[-.045em] [&_h2]:text-[clamp(25px,2.4vw,38px)] [&_h2]:leading-[1.12] mobile:[&_h2]:text-[28px] [&>p]:max-w-[500px] [&>p]:mb-[35px] [&>p]:text-muted [&>p]:text-[15px] [&>p]:leading-[1.65]">
        <h1>{project.name}</h1>
        <h2>{project.headline}</h2>
        <div className="case-tags flex-wrap flex my-[32px] mx-[0] gap-[8px] [&_span]:rounded-[999px] [&_span]:text-[10px] [&_span]:py-[8px] [&_span]:px-[12px] [&_span]:[border:1px_solid_var(--line-dark-bg)]">
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <p>{project.summary}</p>
        <a className="pill-cta dark inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0 [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.services_.pill-cta&_i]:[background:var(--black)] [.services_.pill-cta&_i]:text-ink [.home-news-head_.pill-cta&]:text-foreground [.home-news-head_.pill-cta&_i]:[background:var(--black)] [.home-news-head_.pill-cta&_i]:text-ink" href="mailto:professionalchedly@gmail.com">
          <span>Parlons de votre projet</span><i>Parlons-en</i>
        </a>
      </div>
    </aside>
  );
}
