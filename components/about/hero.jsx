export default function AboutHero() {
  return (
    <section className="page-hero about-hero min-h-[100svh] pt-[25vh] pb-[10vh] grid grid-cols-[1.25fr_.75fr] items-end [background:var(--black)] text-ink px-[7vw] gap-[8vw] mobile:min-h-[95svh] mobile:pt-[24vh] mobile:pb-[8vh] mobile:block mobile:px-[6vw] [&_h1]:text-[clamp(70px,10vw,160px)] [&_h1]:font-semibold [&_h1]:leading-[.84] [&_h1]:tracking-[-.075em] mobile:[&_h1]:text-[clamp(48px,12vw,66px)] [&_p]:max-w-[500px] [&_p]:pb-[18px] [&_p]:text-muted-dark [&_p]:text-[18px] [&_p]:leading-[1.65] mobile:[&_p]:text-[15px] mobile:[&_p]:mt-[12vh] [&_em]:text-sage">
      <h1>
        Votre réalité.
        <br />
        <em>Notre point de départ.</em>
      </h1>
      <p>Clevr Agency accompagne les experts et les entreprises établies dont la présence en ligne ne reflète pas encore la qualité du travail.</p>
    </section>
  );
}
