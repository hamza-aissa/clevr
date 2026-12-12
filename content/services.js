export const servicePhases = [
  { id: 'preparer', title: 'Préparer', description: 'Stratégie & scénarios', firstService: 'strategie' },
  { id: 'produire', title: 'Produire', description: 'Tournage & montage', firstService: 'tournage' },
  { id: 'faire-evoluer', title: 'Faire évoluer', description: 'Publication, analyse & amélioration', firstService: 'publication' },
];

export const services = [
  {
    id: 'strategie', phase: 'preparer', title: 'Stratégie',
    benefit: 'Une direction claire avant de créer.',
    description: 'Nous partons de votre activité, de vos publics et de vos objectifs pour définir les messages, les formats et la direction créative.',
    deliverables: ['Positionnement & publics', 'Piliers de contenu', 'Direction créative & plan d’action'],
    cta: 'Parlons de vos objectifs',
    image: { src: '/content/portfolio/ishri/eni-rhouma-v2-0-poster.jpg', alt: 'Le fondateur d’Ishri dans une vidéo de présentation', position: 'center 28%' },
    project: { slug: 'ishri', name: 'Ishri', context: 'Du positionnement aux contenus du fondateur.' },
  },
  {
    id: 'scripts-scenarios', phase: 'preparer', title: 'Scripts & scénarios',
    benefit: 'La bonne idée, avec les mots justes.',
    description: 'Nous écrivons ce qui sera dit, montré et ressenti. Accroches, narration et scènes donnent une intention précise à chaque contenu.',
    deliverables: ['Accroches & messages', 'Scripts & scénarios', 'Déroulé des scènes'],
    cta: 'Parlons de votre message',
    art: { words: ['Ce que l’on dit.', 'Ce que l’on montre.', 'Ce que l’on retient.'] },
    project: { slug: 'ishri', name: 'Ishri', context: 'Des situations du quotidien aux scénarios des reels.' },
  },
  {
    id: 'tournage', phase: 'produire', title: 'Tournage',
    benefit: 'Votre univers prend forme à l’image.',
    description: 'Préparation, cadre, lumière et son : nous produisons les images photo et vidéo et accompagnons vos prises de parole.',
    deliverables: ['Préparation des scènes', 'Prises de vue photo & vidéo', 'Accompagnement face caméra'],
    cta: 'Parlons de vos images',
    image: { src: '/content/portfolio/landalucci/landalucci-final-poster.jpg', alt: 'Une image du film Qamraya réalisé pour Landalucci', position: 'center' },
    project: { slug: 'landalucci', name: 'Landalucci', context: 'Qamraya, un univers de marque mis en images.' },
  },
  {
    id: 'montage', phase: 'produire', title: 'Montage',
    benefit: 'Du rythme, du sens, une histoire.',
    description: 'Nous assemblons les prises et travaillons la narration, le son et les couleurs. Les finitions adaptent chaque vidéo à sa destination.',
    deliverables: ['Montage & narration', 'Son, couleurs & sous-titres', 'Exports aux formats prévus'],
    cta: 'Parlons de votre vidéo',
    image: { src: '/content/portfolio/first-step/expo-poster.jpg', alt: 'Une image de la vidéo immobilière First Step à Gammarth', position: 'center 35%' },
    project: { slug: 'first-step-immobiliere', name: 'First Step', context: 'Une vidéo pour faire découvrir un bien à Gammarth.' },
  },
  {
    id: 'publication', phase: 'faire-evoluer', title: 'Publication',
    benefit: 'Des contenus prêts à rencontrer leur public.',
    description: 'Nous organisons les publications, préparons les textes et adaptons les formats aux canaux définis ensemble.',
    deliverables: ['Calendrier de publication', 'Textes d’accompagnement', 'Adaptation & mise en ligne'],
    cta: 'Parlons de votre présence',
    art: { words: ['Le bon format.', 'Le bon canal.', 'Une présence cohérente.'] },
    project: { slug: 'ishri', name: 'Ishri', context: 'Une série de reels, produits et publiés.' },
  },
  {
    id: 'analyse', phase: 'faire-evoluer', title: 'Analyse',
    benefit: 'Comprendre ce qui mérite d’aller plus loin.',
    description: 'Nous relions les performances et les réactions de votre audience aux objectifs de départ pour identifier les pistes à travailler.',
    deliverables: ['Lecture des performances', 'Retours de l’audience', 'Pistes d’évolution'],
    cta: 'Parlons de vos contenus',
    art: { words: ['Observer les retours.', 'Comprendre les usages.', 'Éclairer la suite.'] },
  },
  {
    id: 'amelioration', phase: 'faire-evoluer', title: 'Amélioration',
    benefit: 'Chaque retour nourrit la prochaine création.',
    description: 'Nous ajustons les sujets, les accroches et les formats à partir de l’analyse. Votre accompagnement évolue avec les contenus.',
    deliverables: ['Messages affinés', 'Formats ajustés', 'Nouvelles pistes de création'],
    cta: 'Parlons de la suite',
    art: { words: ['Affiner le message.', 'Adapter le format.', 'Préparer la suite.'] },
  },
];

export const serviceOptions = [
  { id: 'accompagnement', title: 'Accompagnement complet' },
  ...services.map(({ id, title }) => ({ id, title })),
];

export function getServiceHref(service) {
  return `/services/${service.id}`;
}

export function getService(id) {
  return services.find(service => service.id === id);
}

export function getServiceOption(id) {
  return serviceOptions.find(option => option.id === id);
}
