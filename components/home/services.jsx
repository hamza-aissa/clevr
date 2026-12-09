import { serviceGroups } from '../../content/home.js';

export default function HomeServices() {
  return (
    <section className="home-services home-section" id="services" aria-labelledby="services-title">
      <div className="home-wrap">
        <div className="home-section-heading">
          <h2 id="services-title">De l’intention<br />à la création.</h2>
          <p>Un film, une campagne ou des contenus réguliers : nous relions la réflexion et la production.</p>
        </div>
        <div className="home-service-list">
          {serviceGroups.map(service => <article className="home-service" key={service.title}>
            <h3>{service.title}</h3><div><p>{service.description}</p><p className="home-service-formats">{service.items}</p></div>
          </article>)}
        </div>
        <a className="home-text-link" href="/contact">Trouvons le bon format pour votre projet</a>
      </div>
    </section>
  );
}
