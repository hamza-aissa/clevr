export default function ProjectStory({ paragraphs }) {
  return (
    <section className="case-copy [background:var(--surface-subtle)] rounded-[18px] text-foreground py-[10vh] px-[5vw] mobile:py-[9vh] mobile:px-[6vw] [&_h2]:text-[clamp(45px,5.5vw,88px)] [&_h2]:font-semibold [&_h2]:leading-[.95] [&_h2]:tracking-[-.06em] mobile:[&_h2]:text-[12vw] [&_h2_em]:text-green [&_p]:max-w-[560px] [&_p]:mt-[50px] [&_p]:mr-0 [&_p]:mb-0 [&_p]:ml-auto [&_p]:text-[17px] [&_p]:leading-[1.7] [&_p]:text-muted mobile:[&_p]:mt-[35px] mobile:[&_p]:text-[15px] [&_p+p]:mt-[24px]">
      <h2>Le projet.<br /><em>Notre contribution.</em></h2>
      {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </section>
  );
}
