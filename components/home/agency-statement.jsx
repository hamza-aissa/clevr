import { withBasePath } from '../../lib/paths.js';
export default function AgencyStatement() {
  return (
    <section aria-labelledby="statement-title" className="statement statement-about min-h-[115svh] pt-[16vh] pb-[12vh] grid grid-rows-[1fr_auto] items-center [background:var(--surface)] text-black px-[7vw] mobile:min-h-[100svh] mobile:pt-[12vh] mobile:pb-[9vh] mobile:px-[6vw] [&_h2]:w-auto [&_h2]:text-[clamp(42px,5.25vw,82px)] [&_h2]:font-semibold [&_h2]:leading-[1.03] [&_h2]:tracking-[-.065em] [&_h2]:text-left [&_h2]:[text-wrap:balance] [&_h2]:m-[0] mobile:[&_h2]:text-[clamp(38px,8vw,52px)] [&_h2_em]:text-green [&>p]:[justify-self:end] [&>p]:max-w-[440px] [&>p]:mr-[7vw] [&>p]:text-[17px] [&>p]:leading-[1.6] mobile:[&>p]:max-w-[320px] mobile:[&>p]:text-[15px] mobile:[&>p]:m-[0] [.statement&]:relative [.statement&]:min-h-[100svh] [.statement&]:grid [.statement&]:grid-cols-[1.04fr_.96fr] [.statement&]:grid-rows-[1fr] [.statement&]:items-center [.statement&]:[background:var(--surface)] [.statement&]:text-foreground [.statement&]:py-[12vh] [.statement&]:px-[7vw] [.statement&]:gap-[7vw] mobile:[.statement&]:min-h-0 mobile:[.statement&]:pt-[94px] mobile:[.statement&]:pb-[64px] mobile:[.statement&]:grid-cols-[1fr] mobile:[.statement&]:px-[6vw] mobile:[.statement&]:gap-[40px]" id="statement">
      <div className="statement-copy min-w-0">
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Notre conviction</span>
        <h2 id="statement-title">
          Nous ne cherchons pas seulement l’attention.
          <br />
          {"Nous construisons "}
          <em>l’élan.</em>
        </h2>
        <p className="statement-signature block font-medium mt-[24px] text-muted text-[16px] leading-[1.55] tracking-[-.02em]">Stratégie, création et diffusion pensées ensemble.</p>
        <div aria-label="Clevr en bref" className="statement-facts grid grid-cols-[repeat(3,minmax(0,1fr))] mt-[55px] pt-[18px] [border-right-color:var(--line-dark-bg)] [border-bottom-color:var(--line-dark-bg)] [border-left-color:var(--line-dark-bg)] gap-[16px] [border-top:1px_solid_var(--line-dark-bg)] mobile:mt-[34px] narrow:gap-[8px] [&_span]:flex [&_span]:flex-col [&_span]:text-muted [&_span]:text-[11px] [&_span]:leading-[1.45] [&_span]:gap-[8px] narrow:[&_span]:text-[10px] [&_strong]:text-green [&_strong]:text-[21px] [&_strong]:font-semibold [&_strong]:tracking-[-.04em] narrow:[&_strong]:text-[17px]">
          <span>
            <strong>+20</strong>
            {" clients accompagnés"}
          </span>
          <span>
            <strong>Tunis</strong>
            {" Tunisie"}
          </span>
          <span>
            <strong>De l’idée</strong>
            {" à la suite"}
          </span>
        </div>
      </div>
      <figure className="statement-frame relative min-w-0 h-[min(68vh,720px)] min-h-[390px] [background:var(--surface-accent)] overflow-hidden mobile:h-auto mobile:min-h-0 mobile:aspect-[4/3] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_figcaption]:absolute [&_figcaption]:z-[1] [&_figcaption]:right-[22px] [&_figcaption]:bottom-[20px] [&_figcaption]:left-[22px] [&_figcaption]:flex [&_figcaption]:justify-between [&_figcaption]:text-ink [&_figcaption]:text-[10px] [&_figcaption]:tracking-[.08em] [&_figcaption]:uppercase [&_figcaption]:gap-[15px] narrow:[&_figcaption]:right-[12px] narrow:[&_figcaption]:bottom-[12px] narrow:[&_figcaption]:left-[12px] narrow:[&_figcaption]:text-[8px]">
        <img alt="Image du film réalisé pour Landalucci" decoding="async" loading="lazy" src={withBasePath("/content/portfolio/landalucci/landalucci-final-poster.jpg")} />
        <figcaption>Landalucci · Image de campagne</figcaption>
      </figure>
    </section>
  );
}
