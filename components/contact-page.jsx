import Link from 'next/link';
import ContactForm from './contact-form.jsx';
import SiteFooter from './site-footer.jsx';
import SiteHeader from './site-header.jsx';

export default function ContactPage() {
  return (
    <main className="page-frame inner-page contact-page" data-page="contact">
      <SiteHeader />
      <section className="contact-page-intro">
        <div className="contact-page-copy">
          <span className="section-eyebrow">Contact</span>
          <h1>
            Parlons de
            <br />
            <em>votre projet.</em>
          </h1>
          <p>
            Une expertise à faire connaître, une idée à mettre en images ou simplement l’envie
            d’échanger ? Présentez-nous votre projet.
          </p>
          <div className="contact-methods" aria-label="Autres moyens de contacter Clevr Agency">
            <a className="contact-method" href="tel:+21628762120">
              <span>Appelez-nous</span>
              <strong>+216 28 762 120</strong>
            </a>
            <a
              className="contact-method"
              href="https://www.instagram.com/clevr.agency/"
              rel="noreferrer"
              target="_blank"
            >
              <span>Retrouvez-nous</span>
              <strong>Instagram</strong>
            </a>
            <Link className="contact-method" href="/work.html">
              <span>Pour vous inspirer</span>
              <strong>Voir nos projets</strong>
            </Link>
          </div>
        </div>
        <div className="contact-form-panel">
          <h2>Quelques mots suffisent.</h2>
          <ContactForm />
        </div>
      </section>
      <SiteFooter variant="contact" />
    </main>
  );
}
