import styles from './team.module.css';

const members = [
  {
    name: 'Hamza Aissa',
    roles: ['Développement'],
    image: '/content/team/hamza-aissa-placeholder.svg',
    description: 'Sites web et outils digitaux.',
  },
  {
    name: 'Hichem Oulmou',
    roles: ['Montage', 'Éditorial'],
    image: '/content/team/hichem-oulmou-placeholder.svg',
    description: 'Montage et narration.',
  },
  {
    name: 'Yassine Ghaoui',
    roles: ['Réalisation', 'Vidéo'],
    image: '/content/team/yassine-ghaoui-placeholder.svg',
    description: 'Caméra, cadre et lumière.',
  },
  {
    name: 'Hamza Ben Chaabene',
    roles: ['Direction artistique', 'Graphisme'],
    image: '/content/team/hamza-ben-chaabene-placeholder.svg',
    description: 'Direction artistique et graphisme.',
  },
];

export default function Team() {
  return (
    <section aria-labelledby="crew-title" className={styles.section} id="team">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="crew-title">L’équipe.</h2>
          <p>Stratégie, tournage, montage et design, réunis dans une même équipe.</p>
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
