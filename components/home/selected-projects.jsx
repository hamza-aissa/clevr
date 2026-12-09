export default function SelectedProjects() {
  return (
    <section aria-labelledby="selected-title" className="portfolio-section home-container [[data-page=home]_&]:w-full [[data-page=home]_&]:box-border [[data-page=home]_&]:px-[max(6vw,calc((100vw_-_1280px)/2))] pt-[85px] pb-[110px] text-ink [background:var(--black)] mobile:pt-[64px] mobile:pb-[72px]" id="work">
      <div className="home-section-head flex justify-between items-end mb-[55px] gap-[30px] mobile:block mobile:gap-[20px] [&_h2]:font-semibold [&_h2]:tracking-[-.065em] [&_h2]:text-[clamp(44px,6.1vw,88px)] [&_h2]:leading-[.98] mobile:[&_h2]:text-[clamp(42px,9vw,52px)] [&>div>p]:mt-[18px] [&>div>p]:text-muted-dark [&>div>p]:text-[14px] [&>div>p]:leading-[1.6]">
        <div>
          <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Collaborations sélectionnées</span>
          <h2 id="selected-title">
            Des histoires
            <br />
            singulières.
          </h2>
          <p>Quelques collaborations qui ont compté, chacune avec son intention.</p>
        </div>
        <a className="quiet-link [[data-page=home]_&]:inline-flex [[data-page=home]_&]:items-center [[data-page=home]_&]:w-[fit-content] [[data-page=home]_&]:py-[10px] [[data-page=home]_&]:px-[0] [[data-page=home]_&]:[border-bottom:1px_solid_currentColor] mobile:[.home-section-head>&]:mt-[24px] mobile:[.home-section-head>&]:whitespace-nowrap" href="/work">Tous les projets</a>
      </div>
      <div className="portfolio-grid grid grid-cols-[repeat(2,minmax(0,1fr))] gap-y-[54px] gap-x-[30px] narrow:grid-cols-[1fr]">
        <a aria-label="Découvrir le projet Marwen Riahi" className="portfolio-tile block min-w-0 [&>p]:leading-[1.55] [&>p]:text-muted-dark [&>p]:mt-[7px] [&>p]:text-[16px] mobile:[&>p]:text-[14px]" href="/work/marwen-riahi">
          <div aria-hidden="true" className="project-cover cover-marwen-riahi has-media aspect-[1.5] relative rounded-[14px] flex items-center justify-center [background:#dce3de] text-green p-[30px] overflow-hidden mobile:aspect-[1.1] mobile:p-[15px] narrow:aspect-[1.5] [.project-cover&]:isolate [.project-cover&]:[background:var(--black)] [.project-cover&]:text-ink">
            <img alt="" className="project-cover-image absolute top-0 right-0 bottom-0 left-0 z-[-2] w-full h-full object-cover" src="/content/portfolio/marwen/nodhj-3atifi-poster.jpg" />
            <span className="cover-kicker absolute left-[26px] text-[9px] tracking-[.12em] uppercase font-medium top-[23px] mobile:left-[16px] mobile:text-[7px] mobile:top-[16px] mobile:max-w-[75%] mobile:leading-[1.5]">CLEVR — Éditorial · Montage</span>
            <span className="cover-word text-center [.project-cover.has-media_&]:text-ink [.project-cover.has-media_&]:[text-shadow:0_2px_24px_#0005]">MR</span>
          </div>
          <div className="tile-heading flex [align-items:baseline] justify-between mt-[20px] gap-[16px] mobile:block mobile:mt-[15px] [&_h3]:font-semibold [&_h3]:text-[clamp(26px,2.4vw,36px)] [&_h3]:tracking-[-.055em] [&>span]:text-muted-dark [&>span]:text-right [&>span]:leading-[1.5] [&>span]:text-[12px] mobile:[&>span]:text-left mobile:[&>span]:block mobile:[&>span]:mt-[5px] mobile:[&>span]:text-[11px]">
            <h3>Marwen Riahi</h3>
            <span>Contenus publiés</span>
          </div>
          <p>Donner une seconde vie aux prises de parole.</p>
        </a>
        <a aria-label="Découvrir le projet Dexon" className="portfolio-tile block min-w-0 [&>p]:leading-[1.55] [&>p]:text-muted-dark [&>p]:mt-[7px] [&>p]:text-[16px] mobile:[&>p]:text-[14px]" href="/work/remember-me">
          <div aria-hidden="true" className="project-cover cover-remember-me has-media aspect-[1.5] relative rounded-[14px] flex items-center justify-center [background:#202321] text-[color:#f2f0e9] p-[30px] overflow-hidden mobile:aspect-[1.1] mobile:p-[15px] narrow:aspect-[1.5] [&_em]:font-normal [.project-cover&]:isolate [.project-cover&]:[background:var(--black)] [.project-cover&]:text-ink">
            <img alt="" className="project-cover-image absolute top-0 right-0 bottom-0 left-0 z-[-2] w-full h-full object-cover" src="/content/portfolio/remember-me/remember-me-teaser-v2-0-poster.jpg" />
            <span className="cover-kicker absolute left-[26px] text-[9px] tracking-[.12em] uppercase font-medium top-[23px] mobile:left-[16px] mobile:text-[7px] mobile:top-[16px] mobile:max-w-[75%] mobile:leading-[1.5]">CLEVR — Direction créative · Photo</span>
            <span className="cover-word text-center [.project-cover.has-media_&]:text-ink [.project-cover.has-media_&]:[text-shadow:0_2px_24px_#0005]">
              Dexon
              <span className="cover-caption block font-sans text-[9px] tracking-[.2em] mt-[22px] mobile:text-[6px] mobile:mt-[15px]">PRODUIT REMEMBER ME</span>
            </span>
          </div>
          <div className="tile-heading flex [align-items:baseline] justify-between mt-[20px] gap-[16px] mobile:block mobile:mt-[15px] [&_h3]:font-semibold [&_h3]:text-[clamp(26px,2.4vw,36px)] [&_h3]:tracking-[-.055em] [&>span]:text-muted-dark [&>span]:text-right [&>span]:leading-[1.5] [&>span]:text-[12px] mobile:[&>span]:text-left mobile:[&>span]:block mobile:[&>span]:mt-[5px] mobile:[&>span]:text-[11px]">
            <h3>Dexon</h3>
            <span>Shooting et teaser réalisés</span>
          </div>
          <p>Un univers photo et vidéo pour Remember Me, un produit Dexon.</p>
        </a>
        <a aria-label="Découvrir le projet Landalucci" className="portfolio-tile block min-w-0 [&>p]:leading-[1.55] [&>p]:text-muted-dark [&>p]:mt-[7px] [&>p]:text-[16px] mobile:[&>p]:text-[14px]" href="/work/landalucci">
          <div aria-hidden="true" className="project-cover cover-landalucci has-media aspect-[1.5] relative rounded-[14px] flex items-center justify-center [background:#b5b7a2] text-[color:#24362a] p-[30px] overflow-hidden mobile:aspect-[1.1] mobile:p-[15px] narrow:aspect-[1.5] [.project-cover&]:isolate [.project-cover&]:[background:var(--black)] [.project-cover&]:text-ink">
            <img alt="" className="project-cover-image absolute top-0 right-0 bottom-0 left-0 z-[-2] w-full h-full object-cover" src="/content/portfolio/landalucci/landalucci-final-poster.jpg" />
            <span className="cover-kicker absolute left-[26px] text-[9px] tracking-[.12em] uppercase font-medium top-[23px] mobile:left-[16px] mobile:text-[7px] mobile:top-[16px] mobile:max-w-[75%] mobile:leading-[1.5]">CLEVR — Positionnement · Production</span>
            <span className="cover-word text-center [.project-cover.has-media_&]:text-ink [.project-cover.has-media_&]:[text-shadow:0_2px_24px_#0005]">LANDALUCCI</span>
          </div>
          <div className="tile-heading flex [align-items:baseline] justify-between mt-[20px] gap-[16px] mobile:block mobile:mt-[15px] [&_h3]:font-semibold [&_h3]:text-[clamp(26px,2.4vw,36px)] [&_h3]:tracking-[-.055em] [&>span]:text-muted-dark [&>span]:text-right [&>span]:leading-[1.5] [&>span]:text-[12px] mobile:[&>span]:text-left mobile:[&>span]:block mobile:[&>span]:mt-[5px] mobile:[&>span]:text-[11px]">
            <h3>Landalucci</h3>
            <span>Film réalisé</span>
          </div>
          <p>Construire un univers de marque autour de Qamraya.</p>
        </a>
        <a aria-label="Découvrir le projet Darkafé" className="portfolio-tile block min-w-0 [&>p]:leading-[1.55] [&>p]:text-muted-dark [&>p]:mt-[7px] [&>p]:text-[16px] mobile:[&>p]:text-[14px]" href="/work/darkafe">
          <div aria-hidden="true" className="project-cover cover-darkafe aspect-[1.5] relative rounded-[14px] flex items-center justify-center [background:#e4dbca] text-[color:#43372c] p-[30px] overflow-hidden mobile:aspect-[1.1] mobile:p-[15px] narrow:aspect-[1.5]">
            <span className="cover-kicker absolute left-[26px] text-[9px] tracking-[.12em] uppercase font-medium top-[23px] mobile:left-[16px] mobile:text-[7px] mobile:top-[16px] mobile:max-w-[75%] mobile:leading-[1.5]">CLEVR — Stratégie · Scripts</span>
            <span className="cover-word text-center [.project-cover.has-media_&]:text-ink [.project-cover.has-media_&]:[text-shadow:0_2px_24px_#0005]">
              darkafé
              <span className="cover-caption block font-sans text-[9px] tracking-[.2em] mt-[22px] mobile:text-[6px] mobile:mt-[15px]">LA MAISON DU CAFÉ</span>
            </span>
          </div>
          <div className="tile-heading flex [align-items:baseline] justify-between mt-[20px] gap-[16px] mobile:block mobile:mt-[15px] [&_h3]:font-semibold [&_h3]:text-[clamp(26px,2.4vw,36px)] [&_h3]:tracking-[-.055em] [&>span]:text-muted-dark [&>span]:text-right [&>span]:leading-[1.5] [&>span]:text-[12px] mobile:[&>span]:text-left mobile:[&>span]:block mobile:[&>span]:mt-[5px] mobile:[&>span]:text-[11px]">
            <h3>Darkafé</h3>
            <span>Production et montage en cours</span>
          </div>
          <p>L’univers du café, au plus près de ses usages.</p>
        </a>
      </div>
      <aside aria-labelledby="other-clients-title" className="client-directory mt-[86px] pt-[58px] pb-[68px] w-[100vw] ml-[calc(50%_-_50vw)] [background:var(--black)] text-ink px-[0] [border:0] mobile:pt-[42px] mobile:pb-[50px] mobile:mt-[60px]" id="references">
        <div className="directory-intro flex items-start justify-between mb-[42px] gap-[32px] mobile:block mobile:mb-[25px] [&_h2]:text-[22px] [&_h2]:leading-[1.3] [&_h2]:tracking-[-.035em] [&_h2]:font-medium mobile:[&_h2]:text-[20px] [&_p]:text-[13px] [&_p]:leading-[1.6] [&_p]:text-muted mobile:[&_p]:mt-[14px] [.client-directory_&]:items-end [.client-directory_&]:mb-[25px] [.client-directory_&]:max-w-[1280px] [.client-directory_&]:px-[6vw] [.client-directory_&]:mx-[auto] mobile:[.client-directory_&]:grid mobile:[.client-directory_&]:gap-[10px] [&_h3]:mt-[10px] [&_h3]:text-[clamp(25px,3vw,40px)] [&_h3]:font-medium [&_h3]:tracking-[-.05em] [.client-directory_&_p]:max-w-[380px] [.client-directory_&_p]:text-muted-dark mobile:[.client-directory_&_p]:text-[12px] [.client-directory_&_h3]:text-ink">
          <div>
            <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Le reste du carnet</span>
            <h3 id="other-clients-title">D’autres belles rencontres.</h3>
          </div>
          <p>Certaines collaborations ont commencé avant la création de Clevr et font partie de l’expérience qui a façonné l’agence.</p>
        </div>
        <div aria-label="Logos des collaborations" className="client-marquee py-[14px] px-[0] overflow-hidden" role="group">
          <div className="client-marquee-track flex">
            <div className="client-marquee-group [flex:none] items-center pr-[clamp(28px,5vw,76px)] gap-[clamp(28px,5vw,76px)] mobile:pr-[24px] mobile:gap-[24px] [&_a]:[flex:none] [&_a]:h-[68px] [&_a]:items-center [&_a]:[justify-items:center] mobile:[&_a]:h-[58px] [&_span]:[flex:none] [&_span]:h-[68px] [&_span]:items-center [&_span]:[justify-items:center] mobile:[&_span]:h-[58px] [&_img]:h-full [&_img]:max-h-[58px] [&_img]:object-contain mobile:[&_img]:max-h-[48px]">
              <a aria-label="Ishri" href="/work/ishri">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/ishri.png" />
              </a>
              <a aria-label="Laffa" href="/work/laffa">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/laffa.png" />
              </a>
              <a aria-label="First Step Immobilière" href="/work/first-step-immobiliere">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/first-step-immobiliere.png" />
              </a>
              <a aria-label="Apex Luxury Recruitment" href="/work/apex">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/apex.png" />
              </a>
              <a aria-label="SG Creations" href="/work/sg-creations">
                <img alt="" decoding="async" loading="lazy" className="client-logo-light" src="/content/logos/transparent/sg-creations.png" />
              </a>
              <a aria-label="Archigora" href="/work/archigora">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/archigora.png" />
              </a>
              <a aria-label="Electroshop" href="/work/electroshop">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/electroshop.png" />
              </a>
              <a aria-label="Le Cercle Ibiza" href="/work/le-cercle-ibiza">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/le-cercle-ibiza.png" />
              </a>
              <a aria-label="Le Scandinave" href="/work/le-scandinave-contenu">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/le-scandinave-contenu.png" />
              </a>
              <a aria-label="Ordre des Ingénieurs Tunisiens" href="/work/forum-orientation-oit">
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/forum-orientation-oit.png" />
              </a>
            </div>
            <div aria-hidden="true" className="client-marquee-group [flex:none] items-center pr-[clamp(28px,5vw,76px)] gap-[clamp(28px,5vw,76px)] mobile:pr-[24px] mobile:gap-[24px] [&_a]:[flex:none] [&_a]:h-[68px] [&_a]:items-center [&_a]:[justify-items:center] mobile:[&_a]:h-[58px] [&_span]:[flex:none] [&_span]:h-[68px] [&_span]:items-center [&_span]:[justify-items:center] mobile:[&_span]:h-[58px] [&_img]:h-full [&_img]:max-h-[58px] [&_img]:object-contain mobile:[&_img]:max-h-[48px]">
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/ishri.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/laffa.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/first-step-immobiliere.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/apex.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" className="client-logo-light" src="/content/logos/transparent/sg-creations.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/archigora.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/electroshop.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/le-cercle-ibiza.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/le-scandinave-contenu.png" />
              </span>
              <span>
                <img alt="" decoding="async" loading="lazy" src="/content/logos/transparent/forum-orientation-oit.png" />
              </span>
            </div>
          </div>
        </div>
      </aside>
    </section>
  );
}
