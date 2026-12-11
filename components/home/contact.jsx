import { withBasePath } from '../../lib/paths.js';
import SiteFooter from '../layout/site-footer.jsx';

export default function HomeContact() {
  return (
    <section aria-labelledby="contact-title" className="home-contact [background:linear-gradient(180deg,var(--surface),var(--surface-accent))] text-foreground pt-[80px] mobile:pt-[50px]" id="contact">
      <div className="home-container [[data-page=home]_&]:w-full [[data-page=home]_&]:box-border [[data-page=home]_&]:px-[max(6vw,calc((100vw_-_1280px)/2))]">
        <div className="contact-top grid grid-cols-[1.2fr_1fr] items-center pb-[75px] gap-[8vw] mobile:grid-cols-[1fr] mobile:pb-[45px] mobile:gap-[32px] [&_h2]:text-[clamp(48px,7vw,100px)] [&_h2]:leading-[.98] [&_h2]:font-medium [&_h2]:tracking-[-.065em] mobile:[&_h2]:text-[64px] [&_h2_em]:font-normal">
          <div>
            <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">La suite commence ici</span>
            <h2 id="contact-title">
              Parlons de
              <br />
              <em>ton projet.</em>
            </h2>
          </div>
          <div className="contact-action [&>p]:text-[16px] [&>p]:leading-[1.65] [&>p]:text-muted [&>p]:mb-[28px] mobile:[&>p]:text-[14px]">
            <p>
              Une expertise à faire connaître,
              <br />
              une idée à mettre en images ?
            </p>
            <a className="contact-button inline-flex items-center justify-between rounded-[999px] text-[14px] font-medium [background:var(--surface)] text-green py-[17px] px-[23px] gap-[45px] [&:hover]:[background:white] [&>span]:text-[22px]" href={withBasePath("/contact")}>Écrivons la suite</a>
            <a className="contact-email block w-[fit-content] mt-[20px] text-[12px] text-muted [overflow-wrap:anywhere]" href="mailto:professionalchedly@gmail.com">professionalchedly@gmail.com</a>
          </div>
        </div>
        <SiteFooter variant="home" />
      </div>
    </section>
  );
}
