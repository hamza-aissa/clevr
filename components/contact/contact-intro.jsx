import Link from 'next/link';
import { Suspense } from 'react';
import ContactForm from './contact-form.jsx';
import { contactDeliveryEnabled } from '../../lib/contact.js';

export default function ContactIntro() {
  return (
    <section className="contact-page-intro min-h-[calc(100svh_-_140px)] pt-[22vh] pb-[10vh] grid grid-cols-[1.15fr_.85fr] [background:var(--surface)] text-foreground items-start px-[7vw] gap-[8vw] mobile:min-h-0 mobile:pt-[20vh] mobile:grid-cols-[1fr] mobile:px-[6vw] mobile:gap-[48px] narrow:pt-[18vh] narrow:pb-[9vh]">
      <div className="contact-page-copy [&_h1]:text-[clamp(62px,7vw,110px)] [&_h1]:font-semibold [&_h1]:leading-[.88] [&_h1]:tracking-[-.075em] mobile:[&_h1]:text-[clamp(58px,13vw,100px)] [&_h1_em]:text-green [&>p]:max-w-[480px] [&>p]:mt-[30px] [&>p]:text-muted [&>p]:text-[17px] [&>p]:leading-[1.65]">
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">Contact</span>
        <h1>
          Parlons de
          <br />
          <em>votre projet.</em>
        </h1>
        <p>
          Une expertise à faire connaître, une idée à mettre en images ou simplement l’envie
          d’échanger ? Présentez-nous votre projet.
        </p>
        <div className="contact-methods grid gap-[12px] mobile:grid-cols-[1fr_1fr] narrow:grid-cols-[1fr]" aria-label="Autres moyens de contacter Clevr Agency">
          <a className="contact-method grid rounded-[12px] [background:var(--surface-subtle)] py-[24px] px-[26px] gap-[12px] narrow:p-[21px] [&:hover]:[background:var(--surface-accent)] [&_span]:text-muted [&_span]:text-[11px] [&_span]:tracking-[.08em] [&_span]:uppercase [&_strong]:text-[clamp(16px,1.5vw,20px)] [&_strong]:font-medium [&_strong]:[overflow-wrap:anywhere] mobile:[&:last-child]:col-[1/-1] narrow:[&:last-child]:col-[auto]" href="tel:+21628762120">
            <span>Appelez-nous</span>
            <strong>+216 28 762 120</strong>
          </a>
          <a
            className="contact-method grid rounded-[12px] [background:var(--surface-subtle)] py-[24px] px-[26px] gap-[12px] narrow:p-[21px] [&:hover]:[background:var(--surface-accent)] [&_span]:text-muted [&_span]:text-[11px] [&_span]:tracking-[.08em] [&_span]:uppercase [&_strong]:text-[clamp(16px,1.5vw,20px)] [&_strong]:font-medium [&_strong]:[overflow-wrap:anywhere] mobile:[&:last-child]:col-[1/-1] narrow:[&:last-child]:col-[auto]"
            href="https://www.instagram.com/clevr.agency/"
            rel="noreferrer"
            target="_blank"
          >
            <span>Retrouvez-nous</span>
            <strong>Instagram</strong>
          </a>
          <Link className="contact-method grid rounded-[12px] [background:var(--surface-subtle)] py-[24px] px-[26px] gap-[12px] narrow:p-[21px] [&:hover]:[background:var(--surface-accent)] [&_span]:text-muted [&_span]:text-[11px] [&_span]:tracking-[.08em] [&_span]:uppercase [&_strong]:text-[clamp(16px,1.5vw,20px)] [&_strong]:font-medium [&_strong]:[overflow-wrap:anywhere] mobile:[&:last-child]:col-[1/-1] narrow:[&:last-child]:col-[auto]" href="/work">
            <span>Pour vous inspirer</span>
            <strong>Voir nos projets</strong>
          </Link>
        </div>
      </div>
      <div className="contact-form-panel rounded-[18px] [background:#fff] text-black p-[clamp(24px,4vw,48px)] [border:1px_solid_var(--line-dark)] mobile:p-[24px] narrow:p-[20px] [&_h2]:mb-[28px] [&_h2]:text-[clamp(25px,3vw,38px)] [&_h2]:font-medium [&_h2]:tracking-[-.04em]">
        <h2>Quelques mots suffisent.</h2>
        <Suspense fallback={<p className="inquiry-notice" role="status">Chargement du formulaire…</p>}>
          <ContactForm deliveryEnabled={contactDeliveryEnabled()} />
        </Suspense>
      </div>
    </section>
  );
}
