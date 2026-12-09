import ProjectMedia from './project-media.jsx';

export default function ProjectSection({ section }) {
  return (
    <section className={section.type === 'result' ? 'case-result' : 'project-deliverables'}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
      {section.type === 'deliverables' && (
        <>
          <div className="real-media-grid grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[28px] gap-x-[18px] mobile:gap-y-[24px] mobile:gap-x-[14px] narrow:grid-cols-[1fr]">
            {section.items.map(item => <ProjectMedia item={item} key={item.src} />)}
          </div>
          {section.more && (
            <details className="more-deliverables mt-[30px] [border-right-color:var(--line-dark-bg)] [border-bottom-color:var(--line-dark-bg)] [border-left-color:var(--line-dark-bg)] [border-top:1px_solid_var(--line-dark-bg)] [&_summary]:text-[15px] [&_summary]:cursor-pointer [&_summary]:font-medium [&_summary]:py-[22px] [&_summary]:px-[0]">
              <summary>{section.more.label}</summary>
              <div className="real-media-grid grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[28px] gap-x-[18px] mobile:gap-y-[24px] mobile:gap-x-[14px] narrow:grid-cols-[1fr]">
                {section.more.items.map(item => <ProjectMedia item={item} key={item.src} />)}
              </div>
            </details>
          )}
        </>
      )}
    </section>
  );
}
