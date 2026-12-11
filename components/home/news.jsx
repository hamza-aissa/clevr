import { withBasePath } from '../../lib/paths.js';
export default function HomeNews() {
  return (
    <section aria-labelledby="home-news-title" className="home-news home-news-refined pt-[15vh] pb-[17vh] [background:var(--surface)] text-foreground px-[6vw] mobile:py-[12vh] [[data-page=home]_&]:pt-[85px] [[data-page=home]_&]:pb-[100px] [[data-page=home]_&]:px-[max(6vw,calc((100vw_-_1280px)/2))] mobile:[[data-page=home]_&]:pt-[55px] mobile:[[data-page=home]_&]:pb-[65px]">
      <div className="home-news-head flex justify-between items-end mb-[10vh] gap-[30px] mobile:block mobile:mb-[7vh] [&_h2]:max-w-[780px] [&_h2]:text-[clamp(48px,7vw,110px)] [&_h2]:font-semibold [&_h2]:leading-[.92] [&_h2]:tracking-[-.06em] mobile:[&_h2]:text-[13vw] mobile:[&_h2]:mb-[28px] [.home-news-refined_&]:mb-[40px] [.home-news-refined_&_h2]:text-[clamp(36px,4.5vw,64px)] [.home-news-refined_&_h2]:font-medium mobile:[.home-news-refined_&_h2]:text-[42px]">
        <h2 id="home-news-title">Actualités</h2>
        <a className="pill-cta dark inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0 [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.services_.pill-cta&_i]:[background:var(--black)] [.services_.pill-cta&_i]:text-ink [.home-news-head_.pill-cta&]:text-foreground [.home-news-head_.pill-cta&_i]:[background:var(--black)] [.home-news-head_.pill-cta&_i]:text-ink" href={withBasePath("/blog")}>
          <span>Voir toutes les actualités</span>
          <i>Lire</i>
        </a>
      </div>
      <div className="home-news-grid grid grid-cols-[repeat(3,1fr)] gap-[2vw] mobile:grid-cols-[1fr] mobile:gap-[8vh] mobile:[.home-news-refined_&]:gap-[38px]">
        <a className="home-news-card [&_figure]:h-[58vh] [&_figure]:min-h-[430px] [&_figure]:rounded-[18px] [&_figure]:overflow-hidden mobile:[&_figure]:h-[55vh] mobile:[&_figure]:min-h-[380px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_h3]:mt-[25px] [&_h3]:text-[clamp(25px,2.5vw,42px)] [&_h3]:leading-[1.05] [&_h3]:tracking-[-.045em] [&_p]:mt-[14px] [&_p]:text-[16px] [&_p]:leading-[1.55] [&_p]:text-muted [.home-news-refined_&_figure]:h-auto [.home-news-refined_&_figure]:min-h-0 [.home-news-refined_&_figure]:aspect-[4/5] mobile:[.home-news-refined_&_figure]:aspect-[1.2] [.home-news-refined_&_h3]:text-[clamp(23px,2.1vw,32px)] [.home-news-refined_&_h3]:leading-[1.13] mobile:[.home-news-refined_&_h3]:text-[27px] [.home-news-refined_&_p]:text-[13px]" href={withBasePath("/blog/archigora-deux-publics")}>
          <figure>
            <img alt="Logo du projet Archigora" decoding="async" loading="lazy" src={withBasePath("/content/portfolio/archigora/logo-archigora.webp")} />
          </figure>
          <h3>Archigora : une offre, deux publics.</h3>
          <p>Comment adapter le récit d’une offre à ceux qui la découvrent.</p>
        </a>
        <a className="home-news-card [&_figure]:h-[58vh] [&_figure]:min-h-[430px] [&_figure]:rounded-[18px] [&_figure]:overflow-hidden mobile:[&_figure]:h-[55vh] mobile:[&_figure]:min-h-[380px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_h3]:mt-[25px] [&_h3]:text-[clamp(25px,2.5vw,42px)] [&_h3]:leading-[1.05] [&_h3]:tracking-[-.045em] [&_p]:mt-[14px] [&_p]:text-[16px] [&_p]:leading-[1.55] [&_p]:text-muted [.home-news-refined_&_figure]:h-auto [.home-news-refined_&_figure]:min-h-0 [.home-news-refined_&_figure]:aspect-[4/5] mobile:[.home-news-refined_&_figure]:aspect-[1.2] [.home-news-refined_&_h3]:text-[clamp(23px,2.1vw,32px)] [.home-news-refined_&_h3]:leading-[1.13] mobile:[.home-news-refined_&_h3]:text-[27px] [.home-news-refined_&_p]:text-[13px]" href={withBasePath("/blog/landalucci-en-images")}>
          <figure>
            <img alt="Image du film réalisé pour Landalucci" decoding="async" loading="lazy" src={withBasePath("/content/portfolio/landalucci/landalucci-final-poster.jpg")} />
          </figure>
          <h3>Landalucci : Qamraya en images.</h3>
          <p>Construire un univers de marque au-delà du produit.</p>
        </a>
        <a className="home-news-card [&_figure]:h-[58vh] [&_figure]:min-h-[430px] [&_figure]:rounded-[18px] [&_figure]:overflow-hidden mobile:[&_figure]:h-[55vh] mobile:[&_figure]:min-h-[380px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_h3]:mt-[25px] [&_h3]:text-[clamp(25px,2.5vw,42px)] [&_h3]:leading-[1.05] [&_h3]:tracking-[-.045em] [&_p]:mt-[14px] [&_p]:text-[16px] [&_p]:leading-[1.55] [&_p]:text-muted [.home-news-refined_&_figure]:h-auto [.home-news-refined_&_figure]:min-h-0 [.home-news-refined_&_figure]:aspect-[4/5] mobile:[.home-news-refined_&_figure]:aspect-[1.2] [.home-news-refined_&_h3]:text-[clamp(23px,2.1vw,32px)] [.home-news-refined_&_h3]:leading-[1.13] mobile:[.home-news-refined_&_h3]:text-[27px] [.home-news-refined_&_p]:text-[13px]" href={withBasePath("/blog/prolonger-une-prise-de-parole")}>
          <figure>
            <img alt="Image de la série vidéo de Marwen Riahi" decoding="async" loading="lazy" src={withBasePath("/content/portfolio/marwen/nodhj-3atifi-poster.jpg")} />
          </figure>
          <h3>Prolonger une prise de parole.</h3>
          <p>Décliner un même sujet sans perdre le sens du propos.</p>
        </a>
      </div>
    </section>
  );
}
