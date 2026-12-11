import { withBasePath } from '../../lib/paths.js';
export default function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="hero h-[165svh] min-h-[960px] relative mobile:h-[145svh] mobile:min-h-[145svh] [&_h1]:static [&_h1]:w-full [&_h1]:[font-family:Anton,Impact,sans-serif] [&_h1]:text-[clamp(70px,10.5vw,175px)] [&_h1]:font-normal [&_h1]:leading-[1.1] [&_h1]:tracking-[-.025em] mobile:[&_h1]:text-[12.4vw]" id="top">
      <div className="hero-sticky sticky top-0 h-[100svh] min-h-[700px] isolate [background:var(--surface)] overflow-hidden mobile:min-h-0">
        <div className="hero-media absolute top-0 right-0 bottom-0 left-0 z-[-2] overflow-hidden [&_video]:w-full [&_video]:h-full [&_video]:object-cover">
          <video id="hero-video" loop muted playsInline poster={withBasePath("/content/portfolio/landalucci/landalucci-final-poster.jpg")} preload="metadata" src={withBasePath("/content/portfolio/landalucci/hero-excerpt.mp4")} />
          <div className="hero-shade absolute top-0 right-0 bottom-0 left-0 [background:linear-gradient(0deg,#fffffff2,transparent_62%),linear-gradient(90deg,#ffffffb8,#ffffff80_58%)]" />
        </div>
        <div className="hero-content absolute left-[3vw] right-[3vw] grid-cols-[1fr_auto] items-end top-0 bottom-[auto] h-full block gap-[4vw] mobile:left-[5vw] mobile:right-[5vw] mobile:bottom-0 [&>p]:max-w-[300px] [&>p]:text-muted [&>p]:text-[14px] [&>p]:leading-[1.6] [&>p]:absolute [&>p]:left-0 [&>p]:bottom-[48px] [&>p]:p-[0] mobile:[&>p]:text-[12px] mobile:[&>p]:bottom-[40px] mobile:[&>p]:m-[0]">
          <div className="hero-lockup absolute top-[27%] left-0 right-0 flex flex-col items-center mobile:top-[30%]">
            <h1 aria-label="Votre valeur. Rendue visible." id="hero-title">
              <span className="title-mask block pt-[.02em] pb-[.09em] px-[0] overflow-hidden [&>span]:block [.hero_h1_&:nth-child(2)]:mt-[20px] [.hero_h1_&:nth-child(2)]:text-right mobile:[.hero_h1_&:nth-child(2)]:mt-[35px]">
                <span>VOTRE VALEUR.</span>
              </span>
              <span className="title-mask block pt-[.02em] pb-[.09em] px-[0] overflow-hidden [&>span]:block [.hero_h1_&:nth-child(2)]:mt-[20px] [.hero_h1_&:nth-child(2)]:text-right mobile:[.hero_h1_&:nth-child(2)]:mt-[35px]">
                <span>RENDUE VISIBLE.</span>
              </span>
            </h1>
            <a className="hero-cta inline-flex items-center mt-[34px] pr-[8px] pl-[22px] rounded-[999px] [background:var(--surface)] text-black text-[13px] font-semibold [box-shadow:0_14px_45px_#0005] py-[8px] gap-[28px] mobile:mt-[28px] mobile:pl-[18px] mobile:text-[11px] mobile:gap-[18px] [&_i]:rounded-[999px] [&_i]:[background:var(--green)] [&_i]:text-[color:#fff] [&_i]:not-italic [&_i]:py-[12px] [&_i]:px-[16px] mobile:[&_i]:py-[10px] mobile:[&_i]:px-[13px] [&:hover]:[background:#fff]" href="#work">
              <span>Voir nos projets</span>
              <i>Découvrir</i>
            </a>
          </div>
          <p>
            Stratégie, structure, conversion.
            <br />
            Votre expertise devient du contenu vidéo.
          </p>
        </div>
        <button aria-pressed="false" className="motion-toggle absolute right-[3vw] bottom-[30px] [background:transparent] text-muted cursor-pointer text-[10px] py-[7px] px-[0] [border:0] mobile:right-[6vw] mobile:bottom-[35px] mobile:text-[9px]" type="button">Pause motion</button>
      </div>
    </section>
  );
}
