// Legal pages. They describe what the site really does: update them with the forms,
// the hosting or any audience tool, then change the date.
// An item marked `blog: true` is shown only while articles are published. `when` follows the
// audience tools in use (content/tracking.js): 'tracking', 'noTracking', 'ga4', 'metaPixel'.
import { tracksVisits } from './tracking.js';

export const legalUpdated = '19 décembre 2026';

export const legalLinks = [
  ['/mentions-legales', 'Mentions légales'],
  ['/confidentialite', 'Confidentialité'],
  ['/cookies', 'Cookies'],
];

const email = { label: 'contact@clevr-agency.com', href: 'mailto:contact@clevr-agency.com' };
const phone = { label: '+216 28 762 120', href: 'tel:+21628762120' };

export const legalPages = {
  '/mentions-legales': {
    title: 'Mentions légales',
    description: 'Qui est derrière le site de Clevr Agency : éditeur, matricule fiscal, hébergement et droits sur les contenus.',
    lead: 'Qui est derrière ce site, en clair.',
    sections: [
      { title: 'L’éditeur', facts: [
        ['Nom commercial', 'Clevr Growth Agency (Clevr Agency)'],
        ['Responsable', 'Chedli Omrane, auto-entrepreneur'],
        ['Matricule fiscal', '1991248T'],
        ['Adresse', 'La Marsa, Tunisie'],
        ['Téléphone', phone],
        ['Email', email],
      ] },
      { title: 'La publication', paragraphs: ['Chedli Omrane est responsable de ce qu’on publie ici.'] },
      { title: 'L’hébergement', paragraphs: ['On héberge le site nous-mêmes, sur notre serveur en Tunisie. Cloudflare, Inc. (États-Unis) le distribue et le protège.'] },
      { title: 'Nos contenus', paragraphs: [
        'Les textes, les vidéos, les photos et le design de ce site sont à Clevr ou à ses clients. Les logos restent à leurs marques.',
        'Vous voulez en reprendre un ? Demandez-nous d’abord. Partager un lien, c’est toujours oui.',
      ] },
      { title: 'Les projets de nos clients', paragraphs: ['On montre le travail qu’on a fait. Vous êtes concerné et vous voulez retirer une image ou une vidéo ? Écrivez-nous, on s’en occupe.'] },
      { title: 'Une erreur, un lien cassé ?', paragraphs: ['On vérifie ce qu’on publie, mais on peut se tromper. Dites-le-nous, on corrige. Pour les sites vers lesquels on renvoie, ce sont leurs règles qui s’appliquent.'], contact: true },
    ],
  },
  '/confidentialite': {
    title: 'Confidentialité',
    description: 'Ce que Clevr Agency fait des informations que vous envoyez sur ce site, et comment les faire corriger ou supprimer.',
    lead: 'Vous nous confiez vos coordonnées. Voilà ce qu’on en fait, et ce qu’on n’en fait pas.',
    sections: [
      { title: 'Ce que vous nous envoyez', items: [
        'Le formulaire : votre nom, votre numéro et votre besoin. Le message est facultatif.',
        'La newsletter : votre email et la date de votre accord.',
        { blog: true, text: 'Un commentaire : votre nom et votre message, visibles par tous après validation.' },
        'Un appel ou un WhatsApp : votre numéro et ce que vous nous dites. Le formulaire ouvre WhatsApp, qui applique ses propres règles.',
      ] },
      { title: 'À quoi ça sert', paragraphs: ['À vous répondre ou à vous rappeler, à préparer votre devis et à vous envoyer nos conseils si vous les avez demandés. C’est tout. On ne vend rien à personne.'] },
      { title: 'Qui y a accès', paragraphs: [
        'L’équipe Clevr. Vos informations sont sur notre serveur, en Tunisie, avec une copie de sauvegarde chiffrée chez Google.',
        'Cloudflare fait passer les visites et Resend envoie nos emails. Ces services peuvent traiter des données hors de Tunisie, comme votre adresse IP.',
        { when: 'ga4', text: 'Google Analytics mesure les visites, seulement si vous acceptez les cookies. Il ne reçoit ni votre nom, ni votre numéro, ni votre message.' },
        { when: 'metaPixel', text: 'Meta (Facebook et Instagram) mesure nos publicités, seulement si vous acceptez les cookies.' },
      ] },
      { title: 'Combien de temps', paragraphs: ['La newsletter : jusqu’à votre désabonnement. Le reste : tant qu’on en a besoin pour vous répondre ou travailler ensemble.'] },
      { title: 'Vos droits', paragraphs: ['Vous voulez voir, corriger ou supprimer vos informations ? Un email suffit. La loi tunisienne (loi organique n° 2004-63) vous protège, et l’INPDP est l’autorité à contacter en cas de problème.'], contact: true },
    ],
  },
  '/cookies': {
    title: 'Cookies',
    description: 'Les cookies du site de Clevr Agency : à quoi ils servent, et comment les refuser ou les effacer.',
    lead: tracksVisits() ? 'Rien n’est mesuré sans votre accord. Et vous pouvez changer d’avis.' : 'Pas de pub, pas de suivi. Donc pas de bandeau à fermer.',
    sections: [
      { when: 'tracking', title: 'Si vous acceptez', items: [
        { when: 'ga4', text: 'Google Analytics : les pages vues, d’où vous venez, le type d’appareil. Ses cookies commencent par « _ga » et durent deux ans au plus.' },
        { when: 'metaPixel', text: 'Meta : les visites venues de nos publicités sur Facebook et Instagram. Son cookie « _fbp » dure trois mois.' },
      ] },
      { when: 'tracking', title: 'Si vous refusez', paragraphs: ['Aucun de ces outils n’est chargé, et le site marche pareil. Pour changer d’avis : « Gérer les cookies », tout en bas de chaque page. On vous repose la question après six mois.'] },
      { title: 'Ce que votre navigateur retient', paragraphs: ['Presque rien, et ça reste chez vous :'], items: [
        { when: 'tracking', text: 'Votre réponse sur les cookies. Gardée six mois.' },
        'L’animation d’ouverture a déjà été jouée. Effacé quand vous fermez l’onglet.',
        { blog: true, text: 'Les articles que vous enregistrez. Gardé jusqu’à ce que vous les retiriez.' },
      ] },
      { title: 'La sécurité', paragraphs: ['Cloudflare protège le site. Il peut poser un cookie technique pour reconnaître les robots. Il ne sert pas à la publicité.'] },
      { title: 'Tout effacer', paragraphs: ['Dans les réglages de votre navigateur, supprimez les données de clevr-agency.com. Le site marchera toujours.'] },
      { when: 'noTracking', title: 'Si ça change', paragraphs: ['Si on ajoute un jour un outil qui dépose des cookies de suivi, on vous demandera votre accord avant.'], contact: true },
    ],
  },
};
