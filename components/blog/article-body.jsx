export default function ArticleBody({ sections }) {
  return (
    <div className="blog-article-body max-w-[720px] my-[0] mx-[auto] [&_section+section]:mt-[52px] [&_h2]:mb-[17px] [&_h2]:text-[clamp(26px,3.5vw,42px)] [&_h2]:font-semibold [&_h2]:tracking-[-.05em] [&_p]:text-[color:#424640] [&_p]:text-[length:var(--copy-size)] [&_p]:leading-[1.9] narrow:[&_p]:text-[length:var(--copy-size)] [&_p+p]:mt-[20px]">
      {sections.map(section => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
    </div>
  );
}
