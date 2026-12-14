export default function AboutManifesto() {
  return (
    <section className="about-manifesto reveal-section grid grid-cols-[1.3fr_.7fr] items-center text-foreground [background:var(--surface)] min-h-[84svh] py-[14vh] px-[8vw] gap-[10vw] mobile:block mobile:py-[12vh] mobile:px-[6vw] narrow:min-h-0 narrow:py-[80px] [&_h2]:font-semibold [&_h2]:leading-[1] [&_h2]:tracking-[-.06em] [&_h2]:text-[clamp(43px,5.8vw,88px)] mobile:[&_h2]:mb-[14vh] narrow:[&_h2]:text-[11vw] [&>p]:text-[length:var(--copy-size)] [&>p]:leading-[1.65] [&>p]:max-w-[460px] [&>p]:text-muted mobile:[&>p]:text-[length:var(--copy-size)] narrow:[&>div]:mb-[34px] [&_h2_em]:text-green">
      <div>
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Le point de départ</span>
        <h2>
          Comprendre votre métier.
          <br />
          Puis trouver ce qui mérite d’être vu.
        </h2>
      </div>
      <p>Vous connaissez votre métier. Pourtant, expliquer votre différence en ligne peut être difficile quand votre activité occupe déjà vos journées. Notre travail commence par comprendre ce que vos clients apprécient chez vous.</p>
    </section>
  );
}
