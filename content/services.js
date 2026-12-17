export const servicePhases = [
  { id: 'preparer', title: 'Préparer', description: 'Stratégie & scénarios', firstService: 'strategie' },
  { id: 'produire', title: 'Produire', description: 'Tournage & montage', firstService: 'tournage' },
  { id: 'faire-evoluer', title: 'Faire évoluer', description: 'Publication & suivi', firstService: 'publication' },
];

export const services = [
  {
    id: 'strategie', phase: 'preparer', title: 'Stratégie',
    benefit: 'Savoir quoi dire, à qui, et sur quel format.',
    description: 'On choisit vos cibles, vos messages et les vidéos à faire en premier.',
    deliverables: ['Positionnement et cibles', 'Sujets de contenu', 'Plan de publication'],
    cta: 'Demander un devis gratuit',
    image: { src: '/content/portfolio/ishri/eni-rhouma-v2-0-poster.jpg', alt: 'Le fondateur d’Ishri dans une vidéo de présentation', position: 'center 28%' },
    project: { slug: 'ishri', name: 'Ishri', context: '' },
  },
  {
    id: 'scripts-scenarios', phase: 'preparer', title: 'Scripts & scénarios',
    benefit: 'Des scripts prêts à tourner, accroche comprise.',
    description: 'On écrit l’accroche, le texte et le découpage de chaque vidéo.',
    deliverables: ['Accroches', 'Textes et dialogues', 'Découpage des scènes'],
    cta: 'Demander un devis gratuit',
    art: { words: ['Ce que l’on dit.', 'Ce que l’on montre.', 'Ce que l’on retient.'] },
    project: { slug: 'ishri', name: 'Ishri', context: '' },
  },
  {
    id: 'tournage', phase: 'produire', title: 'Tournage',
    benefit: 'Photos et vidéos pour vos produits, vos lieux et vos équipes.',
    description: 'Tournage chez vous ou en extérieur, avec notre propre matériel.',
    deliverables: ['Repérage et préparation', 'Tournage photo et vidéo', 'Coaching face caméra'],
    cta: 'Demander un devis gratuit',
    image: { src: '/content/portfolio/landalucci/landalucci-final-poster.jpg', alt: 'Une image du film Qamraya réalisé pour Landalucci', position: 'center' },
    project: { slug: 'landalucci', name: 'Landalucci', context: '' },
  },
  {
    id: 'montage', phase: 'produire', title: 'Montage',
    benefit: 'Des vidéos montées pour chaque réseau.',
    description: 'Nos tournages ou vos rushes, montés et prêts à publier.',
    deliverables: ['Montage et rythme', 'Son, couleurs, sous-titres', 'Formats Reels, TikTok, YouTube'],
    cta: 'Demander un devis gratuit',
    image: { src: '/content/portfolio/first-step/expo-poster.jpg', alt: 'Une image de la vidéo immobilière First Step à Gammarth', position: 'center 35%' },
    project: { slug: 'first-step-immobiliere', name: 'First Step', context: '' },
  },
  {
    id: 'publication', phase: 'faire-evoluer', title: 'Publication',
    benefit: 'Vos contenus publiés au bon moment, sur les bons réseaux.',
    description: 'Vous validez, on publie.',
    deliverables: ['Calendrier', 'Légendes et hashtags', 'Mise en ligne'],
    cta: 'Demander un devis gratuit',
    art: { words: ['Le bon format.', 'Le bon canal.', 'Une présence cohérente.'] },
    project: { slug: 'ishri', name: 'Ishri', context: '' },
  },
  {
    id: 'suivi-optimisation', phase: 'faire-evoluer', title: 'Suivi & optimisation',
    benefit: 'On lit les chiffres, on améliore les prochaines vidéos.',
    description: 'On vous explique ce qui marche, et ce qu’on change ensuite.',
    deliverables: ['Statistiques expliquées', 'Ce qui marche, ce qui ne marche pas', 'Prochaines vidéos ajustées'],
    cta: 'Demander un devis gratuit',
    art: { words: ['Observer les retours.', 'Ajuster les contenus.', 'Préparer la suite.'] },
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
  return services.find(service => service.id === (['analyse', 'amelioration'].includes(id) ? 'suivi-optimisation' : id));
}

export function getServiceOption(id) {
  return serviceOptions.find(option => option.id === (['analyse', 'amelioration'].includes(id) ? 'suivi-optimisation' : id));
}
