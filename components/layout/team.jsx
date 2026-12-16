import styles from './team.module.css';

const members = [
  {
    name: 'Hamza Aissa',
    roles: ['Développement'],
    image: '/content/team/hamza-aissa-placeholder.svg',
    description: 'Le développement au service des idées et des expériences digitales.',
  },
  {
    name: 'Hichem Oulmou',
    roles: ['Montage', 'Éditorial'],
    image: '/content/team/hichem-oulmou-placeholder.svg',
    description: 'Le rythme et la narration qui donnent leur force aux images.',
  },
  {
    name: 'Yassine Ghaoui',
    roles: ['Réalisation', 'Vidéo'],
    image: '/content/team/yassine-ghaoui-placeholder.svg',
    description: 'Le regard derrière la caméra, du cadre à la lumière.',
  },
  {
    name: 'Hamza Ben Chaabene',
    roles: ['Direction artistique', 'Graphisme'],
    image: '/content/team/hamza-ben-chaabene-placeholder.svg',
    description: 'Les formes, les couleurs et les détails qui donnent vie aux marques.',
  },
];

export default function Team() {
  return (
    <section aria-labelledby="crew-title" className={styles.section} id="team">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="crew-title">Une équipe à taille humaine.<br />Des idées qui voient grand.</h2>
          <p>Des regards complémentaires. Une même implication, de la première idée au dernier détail.</p>
        </header>
        <div className={styles.grid}>
          {members.map(member => <article className={styles.card} key={member.name}>
            <figure className={styles.portrait}>
              <img src={member.image} alt={`Emplacement du portrait de ${member.name}`} width="600" height="750" loading="lazy" decoding="async" />
              <figcaption>Portrait à venir</figcaption>
            </figure>
            <h3>{member.name}</h3>
            <ul className={styles.roles} aria-label={`Responsabilités de ${member.name}`}>
              {member.roles.map(role => <li key={role}>{role}</li>)}
            </ul>
            <p>{member.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
