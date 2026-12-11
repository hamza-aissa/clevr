import { withBasePath } from '../../lib/paths.js';
export default function AboutStory() {
  return (
    <section className="about-story min-h-[110svh] grid grid-cols-[.85fr_1.15fr] items-center [background:var(--surface)] text-foreground py-[12vh] px-[8vw] gap-[9vw] mobile:min-h-[95svh] mobile:flex mobile:flex-col mobile:px-[6vw] narrow:min-h-0 narrow:py-[80px] narrow:gap-[0] [&_h2]:mb-[55px] [&_h2]:font-semibold [&_h2]:leading-[.95] [&_h2]:tracking-[-.06em] [&_h2]:text-[clamp(43px,5.3vw,80px)] mobile:[&_h2]:mb-[7vh] mobile:[&_h2]:mt-[4vh] mobile:[&_h2]:mx-[0] narrow:[&_h2]:mb-[28px] narrow:[&_h2]:mt-[35px] narrow:[&_h2]:text-[11vw] [&_p]:max-w-[600px] [&_p]:mb-[28px] [&_p]:text-[17px] [&_p]:leading-[1.7] [&_p]:text-muted mobile:[&_p]:text-[15px] [&_h2_em]:text-green">
      <div className="about-image h-[76vh] relative rounded-0 overflow-hidden mobile:h-[65vh] mobile:w-full narrow:h-auto narrow:aspect-[4/5] [&_img]:w-full [&_img]:h-full [&_img]:object-cover">
        <img alt="Détail d’une réalisation photo pour Dexon" decoding="async" loading="lazy" src={withBasePath("/content/portfolio/remember-me/dsc00365.webp")} />
        <span className="about-image-caption absolute z-[1] left-[20px] bottom-[18px] text-[10px] tracking-[.1em] uppercase text-foreground">Détail de projet · Dexon / Remember Me</span>
      </div>
      <div>
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Une implication directe</span>
        <h2>Du premier échange au dernier détail.</h2>
        <p>Chedly Omrane, fondateur de Clevr, relie la stratégie, le tournage et le montage. Il reste votre interlocuteur direct, avec des collaborateurs choisis selon le projet.</p>
        <p>Basée à Tunis, l’agence transforme la compréhension de votre activité en sujets et contenus vidéo conçus pour expliquer votre savoir-faire, montrer votre travail ou répondre aux questions de vos clients.</p>
      </div>
    </section>
  );
}
