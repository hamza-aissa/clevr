import SiteFooter from '../layout/site-footer.jsx';
import AgencyNote from './agency-note.jsx';

const barHeights = [28, 34, 41, 48, 57, 67, 81, 100];

export default function HomeContact() {
  return (
    <>
      <section className="home-cta home-section" aria-labelledby="contact-title" id="contact">
        <div className="home-cta-panel">
          <div className="home-cta-content">
            <div className="home-cta-invitation">
              <h2 id="contact-title">Et si on parlait<br />de votre projet ?</h2>
              <p>Votre activité, votre idée, ce que vous aimeriez créer. Le premier échange nous permet de comprendre votre besoin et les formats à envisager.</p>
              <a className="home-button" href="/contact">Parlons de votre projet</a>
              <a className="home-cta-email" href="mailto:professionalchedly@gmail.com">professionalchedly@gmail.com</a>
            </div>
            <AgencyNote />
          </div>
          <div className="home-cta-bars" aria-hidden="true">
            {barHeights.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
          </div>
        </div>
      </section>
      <SiteFooter variant="home" />
    </>
  );
}
