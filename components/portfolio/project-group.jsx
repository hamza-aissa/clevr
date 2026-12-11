import { withBasePath } from '../../lib/paths.js';
import BrandPanel from './brand-panel.jsx';
import { getProject } from '../../lib/projects.js';

export default function ProjectGroup({ group }) {
  return (
    <>
      <h2 className="work-category text-[clamp(24px,3vw,42px)] font-medium text-green mt-[75px] mb-[30px] tracking-[-.04em] mx-[0]">{group.title}</h2>
      {group.slugs.map(slug => {
        const { listing } = getProject(slug);
        return (
          <a className="work-row min-h-[40vh] grid grid-cols-[minmax(240px,.75fr)_1.25fr] items-center [border-right-color:var(--line-dark-bg)] [border-bottom-color:var(--line-dark-bg)] [border-left-color:var(--line-dark-bg)] py-[45px] px-[0] gap-[6vw] [border-top:1px_solid_var(--line-dark-bg)] mobile:min-h-[205px] mobile:grid-cols-[120px_1fr] mobile:gap-[20px] [&:last-child]:[border-top-color:var(--line-dark-bg)] [&:last-child]:[border-right-color:var(--line-dark-bg)] [&:last-child]:[border-left-color:var(--line-dark-bg)] [&:last-child]:[border-bottom:1px_solid_var(--line-dark-bg)] [&_h2]:text-[clamp(58px,8vw,130px)] [&_h2]:font-semibold [&_h2]:leading-[.84] [&_h2]:tracking-[-.07em] mobile:[&_h2]:text-[10vw] [&_p]:mt-[18px] [&_p]:mb-[34px] [&_p]:text-muted [&_p]:text-[14px] [&_p]:mx-[0] mobile:[&_p]:mt-[12px] mobile:[&_p]:mb-[20px] mobile:[&_p]:text-[12px] [&_h3]:text-[clamp(40px,5.5vw,88px)] [&_h3]:leading-[1] [&_h3]:tracking-[-.06em] [&_h3]:[overflow-wrap:anywhere] [&_h3]:text-foreground mobile:[&_h3]:text-[clamp(36px,9vw,64px)] [&_p>span]:inline-block [&_p>span]:text-[12px] [&_p>span]:mt-[14px]" href={withBasePath(`/work/${slug}`)} key={slug}>
            <BrandPanel brand={listing.brand} className="work-row-media brand-panel h-[32vh] min-h-[250px] rounded-[16px] flex items-center justify-center [background:var(--brand-background,#fff)] isolate p-[clamp(24px,4vw,64px)] overflow-hidden mobile:h-[155px] mobile:min-h-0 mobile:rounded-[10px] mobile:p-[28px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [.case-cover&]:aspect-[4/3]" />
            <div>
              <h3>{listing.name}</h3>
              <p>{listing.description}<br /><span>{listing.status}</span></p>
              <span className="row-cta inline-flex items-center justify-between w-max min-w-[210px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] mobile:min-w-0 mobile:text-[11px] mobile:p-[0] mobile:[border-width:0] mobile:[border-style:none]">Découvrir le projet</span>
            </div>
          </a>
        );
      })}
    </>
  );
}
