export default function AgencyPhilosophy() {
  return (
    <section className="philosophy text-foreground [background:var(--surface)] py-[15vh] px-[7vw] mobile:py-[12vh] mobile:px-[6vw]">
      <div className="philosophy-head grid grid-cols-[1.2fr_.8fr] items-end mb-[12vh] gap-[8vw] mobile:block mobile:mb-[10vh] [&_h2]:text-[clamp(55px,7vw,112px)] [&_h2]:font-semibold [&_h2]:leading-[.9] [&_h2]:tracking-[-.065em] mobile:[&_h2]:text-[14vw] mobile:[&_h2]:mb-[7vh] [&_p]:max-w-[520px] [&_p]:text-muted [&_p]:text-[length:var(--copy-size)] [&_p]:leading-[1.65]">
        <h2>Notre philosophie</h2>
        <p>Comprendre votre activité, définir la direction, préparer les contenus, produire et finaliser, puis observer et ajuster lorsque le suivi fait partie de la mission.</p>
      </div>
      <div className="philosophy-list grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[4vw] mobile:grid-cols-[1fr] mobile:gap-[24px] [&_article]:min-h-0 [&_h3]:text-[clamp(38px,5vw,78px)] [&_h3]:font-semibold [&_h3]:leading-[.95] [&_h3]:tracking-[-.05em]">
        <article>
          <h3>Comprendre avant de produire.</h3>
        </article>
        <article>
          <h3>Montrer le réel.</h3>
        </article>
        <article>
          <h3>Partager la méthode.</h3>
        </article>
      </div>
    </section>
  );
}
