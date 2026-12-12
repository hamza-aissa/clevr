import SiteFooter from '../layout/site-footer.jsx';

export default function HomeContact() {
  return (
    <>
    <section className="home-inquiry" aria-labelledby="contact-title" id="contact">
      <div className="home-wrap">
        <div className="home-inquiry-content">
          <h2 id="contact-title">Et si on parlait<br />de votre projet ?</h2>
          <div>
            <p>Votre activité, votre idée, ce que vous aimeriez créer. Le premier échange nous permet de comprendre votre besoin et les formats à envisager.</p>
            <a className="home-button" href="/contact">Parlons de votre projet</a>
            <div className="home-inquiry-alternatives">
              <a href="mailto:professionalchedly@gmail.com">professionalchedly@gmail.com</a>
              <a href="tel:+21628762120">+216 28 762 120</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <SiteFooter variant="home" />
    </>
  );
}
