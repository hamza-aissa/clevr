// Draft figures only. Replace each project's complete entry with verified data,
// including its measurement period and source, before setting isPlaceholder to false.
const profiles = {
  content: [
    { value: '125 k', label: 'Vues cumulées', detail: 'Sur les contenus de la campagne' },
    { value: '6,8 %', label: 'Taux d’engagement', detail: 'Interactions rapportées à la portée' },
    { value: '+24 %', label: 'Croissance de l’audience', detail: 'Évolution du nombre d’abonnés' },
  ],
  acquisition: [
    { value: '85 k', label: 'Personnes touchées', detail: 'Portée des contenus de la campagne' },
    { value: '+32 %', label: 'Visites du site', detail: 'Par rapport à la période précédente' },
    { value: '48', label: 'Demandes qualifiées', detail: 'Contacts liés à la campagne' },
  ],
  operations: [
    { value: '8 h', label: 'Gagnées par semaine', detail: 'Sur les tâches de gestion' },
    { value: '−40 %', label: 'Temps de saisie', detail: 'Par rapport au processus précédent' },
    { value: '−60 %', label: 'Erreurs de saisie', detail: 'Par rapport au processus précédent' },
  ],
  training: [
    { value: '30', label: 'Participants formés', detail: 'Sur l’ensemble des ateliers' },
    { value: '92 %', label: 'Taux de satisfaction', detail: 'Parmi les répondants au questionnaire' },
    { value: '+35 %', label: 'Progression des acquis', detail: 'Entre les évaluations avant et après' },
  ],
};

const profileByProject = {
  apex: 'acquisition',
  archigora: 'acquisition',
  archinest: 'acquisition',
  'clevr-nexus-prototype': 'operations',
  darkafe: 'content',
  electroshop: 'acquisition',
  'first-step-immobiliere': 'acquisition',
  'forum-orientation-oit': 'content',
  idium: 'acquisition',
  ishri: 'acquisition',
  laffa: 'content',
  landalucci: 'content',
  'le-cercle-ibiza': 'acquisition',
  'le-scandinave-contenu': 'content',
  'le-scandinave-systeme-v1': 'operations',
  'marwen-riahi': 'content',
  melkart: 'training',
  porto: 'content',
  'remember-me': 'content',
  scandinave: 'content',
  'sg-creations': 'content',
};

export const projectResults = Object.fromEntries(
  Object.entries(profileByProject).map(([slug, profile]) => [slug, {
    profile,
    isPlaceholder: true,
    period: null,
    source: null,
    metrics: profiles[profile].map(metric => ({ ...metric })),
  }]),
);
