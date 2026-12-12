import { collaborationDetails } from '../../content/home.js';

export default function Collaboration() {
  return (
    <section className="home-collaboration home-section home-wrap" aria-labelledby="collaboration-title">
      <div className="home-section-heading">
        <h2 id="collaboration-title">Un projet ensemble.<br />Un cadre clair.</h2>
        <p>Le premier échange sert à comprendre votre besoin et à définir ce que nous pouvons construire ensemble.</p>
      </div>
      <ul className="home-process-list">
        {collaborationDetails.map(detail => <li key={detail.title}>
          <h3>{detail.title}</h3><p>{detail.description}</p>
        </li>)}
      </ul>
    </section>
  );
}
