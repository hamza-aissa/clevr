import { withBasePath } from '../../lib/paths.js';
export default function AgencyNote() {
  return (
    <section aria-labelledby="agency-note-title" className="agency-note home-container [[data-page=home]_&]:w-full [[data-page=home]_&]:box-border [[data-page=home]_&]:px-[max(6vw,calc((100vw_-_1280px)/2))] grid grid-cols-[1.3fr_1fr] pt-[15vh] pb-[90px] relative isolate [background:linear-gradient(180deg,var(--surface),var(--surface-subtle)_100%)] text-foreground gap-[10vw] mobile:grid-cols-[1fr] mobile:pt-[12vh] mobile:pb-[50px] mobile:gap-[24px] [&_h2]:font-medium [&_h2]:text-[clamp(36px,4.2vw,64px)] [&_h2]:leading-[1.02] [&_h2]:tracking-[-.06em] [&_p]:leading-[1.7] [&_p]:text-muted [&_p]:max-w-[420px] [&_p]:mt-0 [&_p]:mb-[24px] [&_p]:text-[18px] [&_p]:mx-[0] mobile:[&_p]:text-[16px]">
      <div>
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Clevr Agency · Tunis</span>
        <h2 id="agency-note-title">
          Une relation directe.
          <br />
          Du premier échange au dernier détail.
        </h2>
      </div>
      <div>
        <p>Chedly relie la stratégie, le tournage et le montage. Un interlocuteur impliqué, des collaborateurs choisis selon le projet.</p>
        <a className="quiet-link [[data-page=home]_&]:inline-flex [[data-page=home]_&]:items-center [[data-page=home]_&]:w-[fit-content] [[data-page=home]_&]:py-[10px] [[data-page=home]_&]:px-[0] [[data-page=home]_&]:[border-bottom:1px_solid_currentColor] mobile:[.home-section-head>&]:mt-[24px] mobile:[.home-section-head>&]:whitespace-nowrap" href={withBasePath("/about")}>Rencontrer Clevr</a>
      </div>
    </section>
  );
}
