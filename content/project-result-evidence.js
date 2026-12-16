import { projectResults } from './project-results.js';

const screenshots = [
  {
    src: '/content/results/visitor-analytics-placeholder.jpg', width: 1514, height: 847,
    alt: 'Capture d’exemple d’un tableau de bord Visitor Analytics ; ces chiffres ne sont pas ceux du client.',
    author: 'Visitor analytics', source: 'https://commons.wikimedia.org/wiki/File:Visitor_Analytics_Dashboard.jpg',
  },
  {
    src: '/content/results/engagement-dashboard-placeholder.png', width: 1183, height: 846,
    alt: 'Capture d’exemple d’un tableau de bord timeonsite.js ; ces chiffres ne sont pas ceux du client.',
    author: 'Saleemkce', source: 'https://commons.wikimedia.org/wiki/File:Chart_view_in_timeonsite.js_with_date_filter_applied_to_analytics_dashboard.png',
  },
  {
    src: '/content/results/traffic-dashboard-placeholder.png', width: 3152, height: 2226,
    alt: 'Capture d’exemple d’un tableau de bord Apache Superset ; ces chiffres ne sont pas ceux du client.',
    author: 'MPopov (WMF)', source: 'https://commons.wikimedia.org/wiki/File:Reading_metrics_dashboard_in_Superset.png',
  },
];

const profiles = {
  content: [
    ['Visibilité', 'Mesurer la découverte des contenus.', name => `Pour ${name}, le bilan réunira les vues et les comptes touchés sur une période définie. Ces données permettront de distinguer la diffusion des contenus de la taille de la communauté.`],
    ['Engagement', 'Comprendre les réactions du public.', name => `Les partages, les enregistrements et les commentaires aideront à identifier les contenus de ${name} qui suscitent une réaction. Le suivi rapprochera ces interactions de la portée de chaque publication.`],
    ['Audience', 'Suivre la communauté dans la durée.', name => `L’évolution des abonnés et les visites du profil compléteront la lecture des contenus de ${name}. La comparaison entre deux périodes permettra de situer cette évolution dans le temps.`],
  ],
  acquisition: [
    ['Portée', 'Faire connaître l’offre.', name => `Pour ${name}, le suivi de la portée montrera combien de personnes découvrent l’offre à travers les contenus. Les captures du bilan préciseront les comptes touchés et la période de diffusion.`],
    ['Trafic', 'Relier les contenus à la visite.', name => `Les visites du profil, les clics et les sessions sur le site permettront de suivre l’intérêt pour ${name} au-delà du visionnage. Le bilan comparera ces indicateurs sur une même période.`],
    ['Contacts', 'Suivre les prises de contact.', name => `Pour ${name}, les messages et les demandes qualifiées compléteront les indicateurs de visibilité. Les données du client permettront de distinguer les interactions avec un contenu des démarches liées à son offre.`],
  ],
  operations: [
    ['Temps', 'Mesurer le temps consacré aux tâches.', name => `Pour ${name}, le suivi comparera le temps nécessaire aux principales tâches avant et après l’utilisation du système. Les relevés devront préciser les opérations observées et la période de mesure.`],
    ['Saisie', 'Suivre l’usage au quotidien.', name => `Le nombre de saisies et la durée des parcours permettront d’observer l’utilisation du système de ${name}. Ces données relieront les fonctions réalisées à leur usage effectif par l’équipe.`],
    ['Fiabilité', 'Vérifier la qualité des données.', name => `Le suivi des corrections, des doublons et des écarts aidera à évaluer la fiabilité des données de ${name}. Le bilan documentera les différences entre les processus, sans déduire de gain avant mesure.`],
  ],
  training: [
    ['Participation', 'Documenter les ateliers réalisés.', name => `Pour ${name}, le bilan réunira les sessions tenues et les participants présents. Les feuilles de présence et les comptes rendus permettront de documenter le déroulement du programme.`],
    ['Satisfaction', 'Recueillir le retour des participants.', name => `Les questionnaires après les ateliers de ${name} permettront de recueillir les appréciations et les pistes d’amélioration. Les résultats préciseront le nombre de répondants et les questions posées.`],
    ['Acquis', 'Observer la progression des connaissances.', name => `La comparaison des évaluations avant et après les ateliers aidera à suivre la progression des participants de ${name}. Cette lecture sera complétée par les exercices et les retours sur la mise en pratique.`],
  ],
};

export function getProjectResultEvidence(project) {
  const profile = projectResults[project.slug]?.profile;
  if (!profile || !profiles[profile]) return null;
  return {
    title: 'Les résultats du projet.',
    isPlaceholder: true,
    slides: profiles[profile].map(([label, title, body], index) => ({
      label, title, body: body(project.name),
      screenshot: { ...screenshots[index], type: 'image', caption: `Capture d’exemple — données externes à ${project.name}` },
    })),
  };
}
