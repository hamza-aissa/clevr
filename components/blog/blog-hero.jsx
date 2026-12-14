export default function BlogHero() {
  return (
    <header className="blog-hero min-h-[74svh] pt-[24vh] pb-[10vh] [background:var(--surface)] text-foreground px-[7vw] mobile:min-h-[65svh] mobile:pt-[20vh] mobile:pb-[8vh] mobile:px-[6vw] [&_h1]:mt-[24px] [&_h1]:text-[clamp(58px,9vw,140px)] [&_h1]:font-semibold [&_h1]:leading-[.9] [&_h1]:tracking-[-.07em] narrow:[&_h1]:text-[15vw] [&_h1_em]:text-green [&>p]:max-w-[510px] [&>p]:mt-[30px] [&>p]:text-muted [&>p]:text-[length:var(--copy-size)] [&>p]:leading-[1.7]">
      <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Actualités de Clevr</span>
      <h1>
        Idées, terrain
        <br />
        <em>et mouvement.</em>
      </h1>
      <p>Des réflexions sur la stratégie, les contenus et les projets que nous construisons.</p>
    </header>
  );
}
