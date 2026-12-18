import styles from './about.module.css';

const principles = [
  { title: 'Comprendre avant de filmer', body: 'On part de votre métier et de vos clients. Les idées viennent après.' },
  { title: 'Montrer le réel', body: 'Vos lieux, vos équipes, vos produits. Ce que l’on voit à l’écran existe vraiment chez vous.' },
  { title: 'Regarder les résultats', body: 'Une belle vidéo doit aussi servir. On lit les chiffres et on améliore la suivante.' },
];

export default function AboutMission() {
  return (
    <section className={styles.mission} aria-labelledby="about-mission-title">
      <div className={styles.missionGrid}>
        <div>
          <h2 id="about-mission-title">Notre mission.</h2>
          <p>Beaucoup d’entreprises font un excellent travail que personne ne voit en ligne. Notre métier, c’est de le rendre visible.</p>
          <p>Une seule équipe s’occupe de tout, avec son propre matériel : stratégie, scripts, tournage, montage et publication. Vous gardez un seul interlocuteur, du premier appel à la mise en ligne.</p>
        </div>
        <ol>
          {principles.map((item, index) => <li key={item.title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
