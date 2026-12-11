import { withBasePath } from '../../lib/paths.js';
const services = [
  {
    "id": "etape-1",
    "className": "service-card service-strategy sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface)] text-black overflow-hidden [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Stratégie",
    "description": "Comprendre ton activité, tes besoins et tes objectifs. Nous construisons une stratégie complète : positionnement, publics, messages, formats et plan d’action. Une réponse précise à ton besoin, avant de passer à la création.",
    "cta": {
      "className": "pill-cta dark inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0 [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.services_.pill-cta&_i]:[background:var(--black)] [.services_.pill-cta&_i]:text-ink [.home-news-head_.pill-cta&]:text-foreground [.home-news-head_.pill-cta&_i]:[background:var(--black)] [.home-news-head_.pill-cta&_i]:text-ink",
      "label": "Construisons ta direction",
      "action": "Parlons-en"
    },
    "image": {
      "src": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
      "alt": "Équipe réunie autour d’un atelier stratégique"
    }
  },
  {
    "id": "etape-2",
    "className": "service-card service-scripting sticky top-0 h-[100svh] min-h-[680px] [background:#dce3de] text-black overflow-hidden [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Scripting",
    "description": "Faire de chaque idée un message qui compte. Nous écrivons les accroches, les scripts et les scénarios : ce qui sera dit, montré et ressenti. Chaque contenu prend forme autour d’une intention claire.",
    "cta": {
      "className": "pill-cta dark inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0 [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.services_.pill-cta&_i]:[background:var(--black)] [.services_.pill-cta&_i]:text-ink [.home-news-head_.pill-cta&]:text-foreground [.home-news-head_.pill-cta&_i]:[background:var(--black)] [.home-news-head_.pill-cta&_i]:text-ink",
      "label": "Écrivons ton message",
      "action": "Parlons-en"
    },
    "art": {
      "label": "CLEVR",
      "words": [
        "L’idée.",
        "Les mots.",
        "L’impact."
      ]
    }
  },
  {
    "id": "etape-3",
    "className": "service-card service-production sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface-accent)] overflow-hidden [.services_&]:[background:var(--surface-accent)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Tournage",
    "description": "Donner vie aux scripts. Nous préparons les scènes et accompagnons tes prises de parole, puis soignons le cadre, la lumière et le son. Ton expertise devient une matière visuelle fidèle à ton univers.",
    "cta": {
      "className": "pill-cta light inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0",
      "label": "Passons à l’image",
      "action": "Parlons-en"
    },
    "image": {
      "src": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85",
      "alt": "Caméra professionnelle pendant une production"
    }
  },
  {
    "id": "etape-4",
    "className": "service-card service-social sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface-subtle)] overflow-hidden [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Montage",
    "description": "Donner au contenu son rythme et sa force. Nous sélectionnons les prises, travaillons la narration, le son, les couleurs et les sous-titres. Chaque vidéo est adaptée au format et à la plateforme prévus.",
    "cta": {
      "className": "pill-cta light inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0",
      "label": "Donnons du rythme",
      "action": "Parlons-en"
    },
    "image": {
      "src": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
      "alt": "Équipe créative travaillant ensemble"
    }
  },
  {
    "id": "etape-5",
    "className": "service-card service-publishing sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface-accent)] text-foreground overflow-hidden [&_h3]:text-[clamp(54px,7.4vw,118px)] mobile:[&_h3]:text-[12.5vw] [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Publication",
    "description": "Faire vivre les contenus au bon endroit. Nous organisons le calendrier, préparons les textes et les formats, puis publions sur les canaux définis ensemble. Une présence cohérente, dans la durée.",
    "cta": {
      "className": "pill-cta light inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0",
      "label": "Organisons ta présence",
      "action": "Parlons-en"
    },
    "art": {
      "label": "CLEVR",
      "words": [
        "Le bon contenu.",
        "Au bon endroit.",
        "Au bon moment."
      ]
    }
  },
  {
    "id": "etape-6",
    "className": "service-card service-growth sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface-accent)] text-[color:#08120f] overflow-hidden [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Analyse",
    "description": "Comprendre ce qui fonctionne. Nous suivons les performances et les réactions de ton audience en lien avec les objectifs de départ. Ces résultats nous aident à identifier les sujets, les formats et les messages à faire évoluer.",
    "cta": {
      "className": "pill-cta dark inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0 [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.services_.pill-cta&_i]:[background:var(--black)] [.services_.pill-cta&_i]:text-ink [.home-news-head_.pill-cta&]:text-foreground [.home-news-head_.pill-cta&_i]:[background:var(--black)] [.home-news-head_.pill-cta&_i]:text-ink",
      "label": "Lisons les résultats",
      "action": "Parlons-en"
    },
    "image": {
      "src": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
      "alt": "Session collaborative consacrée à la croissance"
    }
  },
  {
    "id": "etape-7",
    "className": "service-card service-improvement sticky top-0 h-[100svh] min-h-[680px] [background:var(--surface-subtle)] text-foreground overflow-hidden [&_h3]:text-[clamp(54px,7.4vw,118px)] mobile:[&_h3]:text-[12.5vw] [.services_&]:[background:var(--surface-subtle)] [.services_&]:text-foreground mobile:[.services_&]:min-h-[650px] [.service-card+&]:[border-top:1px_solid_#17191620] [.services_.service-card+&]:[border-color:var(--line-dark-bg)]",
    "title": "Amélioration",
    "description": "Faire mieux, contenu après contenu. Nous ajustons les accroches, les sujets, les formats et la diffusion à partir de l’analyse. L’accompagnement continue : chaque retour nourrit la prochaine création.",
    "cta": {
      "className": "pill-cta light inline-flex items-center justify-between w-max min-w-[220px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:not-italic [&_i]:whitespace-nowrap [&_i]:py-[11px] [&_i]:px-[15px] [.pill-cta&_i]:[background:var(--black)] [.pill-cta&_i]:text-ink [.service-text_&]:ml-[7vw] mobile:[.service-text_&]:ml-0",
      "label": "Faisons évoluer la suite",
      "action": "Parlons-en"
    },
    "art": {
      "label": "CLEVR",
      "words": [
        "Créer.",
        "Apprendre.",
        "Affiner."
      ]
    }
  }
];

export default function HomeServices() {
  return (
    <section aria-labelledby="services-title" className="services [background:var(--surface)]" id="services">
      <div className="services-intro services-intro-compact h-[100svh] grid items-center [justify-items:center] relative p-[7vw] [&_h2]:text-[clamp(54px,8vw,130px)] [&_h2]:font-semibold [&_h2]:leading-[.92] [&_h2]:tracking-[-.07em] [&_h2]:text-center mobile:[&_h2]:text-[14vw] [&_em]:text-green [[data-page=home]_&]:h-auto [[data-page=home]_&]:[background:var(--surface)] [[data-page=home]_&]:text-foreground [[data-page=home]_&]:min-h-[65svh] [[data-page=home]_&]:flex [[data-page=home]_&]:items-center [[data-page=home]_&]:justify-center [[data-page=home]_&]:text-center [[data-page=home]_&]:py-[100px] [[data-page=home]_&]:px-[6vw] [[data-page=home]_&]:gap-[36px] mobile:[[data-page=home]_&]:min-h-[55svh] mobile:[[data-page=home]_&]:py-[80px] [&>p]:text-[14px] [&>p]:leading-[1.65] [&>p]:text-muted [&>p]:pb-[5px] mobile:[&>p]:mt-[25px] [[data-page=home]_&_h2]:text-[clamp(58px,8.5vw,132px)] [[data-page=home]_&_h2]:text-center [[data-page=home]_&_h2]:leading-[.96] [[data-page=home]_&_h2]:tracking-[-.065em] mobile:[[data-page=home]_&_h2]:text-[clamp(48px,10vw,80px)]">
        <div>
          <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Nos services</span>
          <h2 id="services-title">À tes côtés.<br /><em>À chaque étape.</em></h2>
        </div>
      </div>
      {services.map(service => <ServiceCard service={service} key={service.id} />)}
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <article className={service.className} id={service.id}>
      <div className="service-card-inner h-full grid grid-cols-[1.05fr_.95fr] items-center py-[8vh] px-[7vw] gap-[6vw] mobile:block mobile:py-[12vh] mobile:px-[6vw]">
        <div className="service-text relative z-[2] [&_h3]:text-[clamp(66px,10.5vw,168px)] [&_h3]:font-semibold [&_h3]:leading-[.82] [&_h3]:tracking-[-.075em] mobile:[&_h3]:text-[17vw] [&_p]:max-w-[520px] [&_p]:mt-[45px] [&_p]:mr-0 [&_p]:mb-[35px] [&_p]:ml-[7vw] [&_p]:text-[18px] [&_p]:leading-[1.55] [&_p]:text-[color:#3f423c] mobile:[&_p]:mt-[28px] mobile:[&_p]:ml-0 mobile:[&_p]:text-[15px] [.services_&_p]:text-muted">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <a className={service.cta.className} href={withBasePath("/contact")}>
            <span>{service.cta.label}</span><i>{service.cta.action}</i>
          </a>
        </div>
        {service.image ? (
          <div className="service-art relative h-[72vh] max-h-[680px] rounded-[22px] overflow-hidden mobile:absolute mobile:h-[48vh] mobile:z-[-1] mobile:left-[38vw] mobile:right-[5vw] mobile:bottom-[5vh] [&_img]:w-full [&_img]:h-full [&_img]:object-cover"><img alt={service.image.alt} src={withBasePath(service.image.src)} /></div>
        ) : (
          <div aria-hidden="true" className="service-art service-art-type relative h-[72vh] max-h-[680px] rounded-[22px] flex flex-col justify-center [background:var(--surface-accent)] p-[3.5vw] overflow-hidden [border:1px_solid_var(--line-dark)] mobile:absolute mobile:h-[48vh] mobile:z-[-1] mobile:left-[26vw] mobile:right-[5vw] mobile:bottom-[5vh] mobile:p-[24px] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [.service-scripting_&]:[background:var(--surface-subtle)] [.service-scripting_&]:text-foreground">
            <span className="art-label absolute top-[30px] text-[11px] tracking-[.2em] mobile:top-[22px] mobile:[.service-art-type_&]:hidden">{service.art.label}</span>
            <div className="art-words flex flex-col text-[clamp(34px,4.1vw,64px)] font-medium leading-[1] tracking-[-.065em] gap-[15px] mobile:text-[8vw] [&_span:last-child]:font-serif [&_span:last-child]:italic [&_span:last-child]:text-green">{service.art.words.map(word => <span key={word}>{word}</span>)}</div>
          </div>
        )}
      </div>
    </article>
  );
}
