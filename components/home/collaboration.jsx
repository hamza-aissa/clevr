import { collaborationSteps } from '../../content/home.js';

export default function Collaboration() {
  return (
    <section className="home-collaboration home-section home-wrap" aria-labelledby="collaboration-title">
      <div className="home-section-heading">
        <h2 id="collaboration-title">Une direction claire.<br />À chaque étape.</h2>
        <p>Un cadre pour avancer ensemble, de la première conversation aux contenus livrés.</p>
      </div>
      <ol className="home-process-list">
        {collaborationSteps.map((step, index) => <li key={step.title}>
          <span className="home-process-number" aria-hidden="true">0{index + 1}</span>
          <h3>{step.title}</h3><p>{step.description}</p>
        </li>)}
      </ol>
    </section>
  );
}
