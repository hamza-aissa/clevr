// Visual readings of the documented work. Diagram copy explains the strategy;
// it is not a reproduction of client scripts or a claim of measured results.
const slide = (label, title, body, match, words) => ({ label, title, body, match, words });

const scandinave = {
  kind: 'film', color: '#17342e', tint: '#e7eeea', word: 'Le salon, en images.',
  title: 'Un commerce. Une présence à construire.',
  slides: [
    slide('Le lieu', 'Rendre le salon visible.', 'Un contenu social pour faire découvrir un établissement de proximité.', 'le-scandinave.mp4'),
    slide('La contribution', 'Un travail partagé.', 'L’apport éditorial et vidéo de Chedly s’inscrit dans une création collective.', 'le-scandinave.mp4'),
  ],
};

export const projectVisuals = {
  landalucci: {
    kind: 'film', color: '#5b493a', tint: '#e9e2d7', word: 'Qamraya, en liberté.',
    title: 'Le vêtement devient un moment de vie.',
    heroFrames: ['/content/portfolio/landalucci/case-study/qamraya-scene.jpg', '/content/portfolio/landalucci/case-study/qamraya-en-mouvement.webp', '/content/portfolio/landalucci/case-study/qamraya-moment.jpg'],
    slides: [
      slide('Le mouvement', 'Un pantalon fait pour être vécu.', 'Le jeu et le mouvement mettent Qamraya en situation. Le vêtement se découvre dans les gestes.', '/content/portfolio/landalucci/case-study/qamraya-en-mouvement.webp'),
      slide('Les moments', 'Une atmosphère partagée.', 'Les sourires et les moments de vie donnent une continuité à l’univers du film.', '/content/portfolio/landalucci/case-study/qamraya-moment.jpg'),
      slide('Le film', 'Réunir la pièce et son univers.', 'Le film final relie le vêtement, les lieux et les gestes dans une même direction créative.', 'landalucci-final.mp4'),
    ],
  },
  laffa: {
    kind: 'reels', color: '#8b2e18', tint: '#f7e4c8', word: 'Du goût. Du caractère.',
    title: 'Trois façons de donner envie de découvrir Laffa.',
    slides: [
      slide('Le produit', 'Donner faim, dès l’image.', 'La mise en scène du chapati garde le produit au centre de l’attention.', 'chappati-mahdia.mp4'),
      slide('L’humour', 'Une enseigne qui a du répondant.', 'Les saynètes et les situations humoristiques donnent une personnalité aux contenus.', 'ena-l-boss.mp4'),
      slide('L’image', 'Laisser le produit parler.', 'Une réalisation centrée sur le produit complète les formats de divertissement.', 'laffa-final-product-conematique.mp4'),
    ],
  },
  ishri: {
    kind: 'reels', color: '#38592f', tint: '#eaf0d9', word: 'Partir du quotidien.',
    title: 'Un besoin reconnu. Une solution comprise.',
    slides: [
      slide('Le quotidien', 'Commencer par une situation familière.', 'Les commandes au quotidien donnent un point d’entrée concret aux vendeurs.', 'rush-hour-versio-arab.mp4'),
      slide('La solution', 'Expliquer à quoi sert Ishri.', 'La présentation de la plateforme relie ses usages aux besoins des vendeurs tunisiens.', 'reel-c-est-quoi-ishri-vf.mp4'),
      slide('Le fondateur', 'Mettre un visage sur le projet.', 'La parole du fondateur complète la pédagogie et incarne la plateforme.', 'eni-rhouma-v2-0.mp4'),
    ],
  },
  'first-step-immobiliere': {
    kind: 'reels', color: '#264c5e', tint: '#e3edf0', word: 'Se projeter, déjà.',
    title: 'Montrer un lieu. Accompagner une décision.',
    slides: [
      slide('La visite', 'Faire découvrir un cadre de vie.', 'La visite d’un bien au Lac met les lieux au premier plan avant une prise de contact.', '12-milliards-video-100k-lac.mp4'),
      slide('Le conseil', 'Répondre aux questions avant l’achat.', 'Le sujet sur l’investissement complète la découverte des biens par une information utile.', 'comment-investir.mp4'),
      slide('La projection', 'Donner une autre lecture du lieu.', 'Le penthouse à Gammarth prolonge la mise en valeur des biens par la vidéo.', 'expo.mp4'),
    ],
  },
  'remember-me': {
    kind: 'fashion', color: '#33323d', tint: '#e9e6ee', word: 'Remember Me.',
    title: 'Une collection. Un même langage photo et vidéo.',
    heroFrames: ['/content/portfolio/remember-me/dsc00358.webp', '/content/portfolio/remember-me/dsc00411.webp', '/content/portfolio/remember-me/dsc00437.webp'],
    slides: [
      slide('Les silhouettes', 'Le noir et le blanc, portés.', 'Les poses solo et duo inscrivent les pièces dans un univers commun.', 'dsc00358.webp'),
      slide('La série', 'Construire une cohérence d’images.', 'La préparation des références et des poses guide les prises de vue du shooting.', 'dsc00411.webp'),
      slide('Le teaser', 'Prolonger la direction en mouvement.', 'Le décor de garage et la transition entre noir et blanc relient le film aux vêtements.', 'remember-me-teaser-v2-0.mp4'),
    ],
  },
  'sg-creations': {
    kind: 'fashion', color: '#3a5357', tint: '#e2eded', word: 'De près. En situation.',
    title: 'Changer de distance pour mieux voir la pièce.',
    slides: [
      slide('La silhouette', 'Découvrir le vêtement porté.', 'Le portrait en situation montre la présence de la pièce dans son ensemble.', 'dsc00481.webp'),
      slide('Le portrait', 'Une autre lecture de la silhouette.', 'Les images de la série associent le vêtement aux gestes de la personne qui le porte.', 'dsc00497.webp'),
      slide('Le détail', 'Se rapprocher de la matière.', 'Le cadrage sur la manche et le geste invite à regarder les particularités de la pièce.', 'dsc00523.webp'),
    ],
  },
  'clevr-nexus-prototype': {
    kind: 'screens', color: '#174c38', tint: '#dcece4', word: 'Le métier, à portée de main.',
    title: 'Une interface se comprend par ce qu’elle permet de faire.',
    slides: [
      slide('Les services', 'Choisir ce qui a été réalisé.', 'La sélection des services du salon se fait dans une vue dédiée, au sein du parcours de revenu.', 'img-0344.webp'),
      slide('Les dépenses', 'Renseigner une dépense.', 'Le formulaire réunit le montant, la catégorie et la date de la dépense.', 'img-0345.webp'),
      slide('Les revenus', 'Enregistrer un revenu.', 'Le choix du service, le paiement et la date structurent la saisie.', 'img-0343.webp'),
      slide('Les crédits', 'Relier un crédit à un client.', 'La vue Kridi associe le service, le client et la date dans un même formulaire.', 'img-0346.webp'),
    ],
  },
  archigora: {
    kind: 'audience', color: '#19314f', tint: '#e5ecf4', word: 'Deux publics. Un lien.',
    title: 'La même offre, expliquée depuis deux points de vue.',
    slides: [
      slide('Les étudiants', 'Comprendre les missions proposées.', 'Le contenu présente le rôle des étudiants en architecture préqualifiés dans des micro-missions rémunérées.', null, ['Étudiants en architecture', 'Micro-missions rémunérées', 'Agences']),
      slide('Les agences', 'Comprendre à qui confier une mission.', 'L’écriture part du point de vue des agences qui font appel à des étudiants préqualifiés.', null, ['Agences', 'Étudiants préqualifiés', 'Micro-missions']),
    ],
  },
  electroshop: {
    kind: 'scripts', color: '#164778', tint: '#e7eef7', word: 'Le conseil fait la différence.',
    title: 'Quatre angles, une même raison de venir en showroom.',
    slides: [
      slide('Présentation', 'Faire connaître l’enseigne.', 'Présenter le showroom de La Marsa et donner une place à la prise de parole du dirigeant.', null, ['Découvrir', 'Le showroom', 'La Marsa']),
      slide('Pédagogie', 'Aider à comprendre avant de choisir.', 'Expliquer les produits et leurs usages en mettant le conseil au premier plan.', null, ['Comprendre', 'Les usages', 'Le conseil']),
      slide('Humour', 'Varier la façon de prendre la parole.', 'Un registre humoristique complète les contenus de présentation et d’explication.', null, ['Sourire', 'Un autre registre', 'La même enseigne']),
      slide('Démonstration', 'Montrer le produit en usage.', 'Le scénario de démonstration prépare une lecture concrète du produit, avec les appels et visites comme objectif.', null, ['Voir', 'Le produit en usage', 'Venir en showroom']),
    ],
  },
  darkafe: {
    kind: 'coffee', color: '#594535', tint: '#ede6db', word: 'Le café a ses moments.',
    title: 'Deux lieux de découverte. Plusieurs façons de raconter.',
    slides: [
      slide('Au showroom', 'Découvrir l’offre sur place.', 'L’axe showroom prépare des contenus de découverte de l’offre et de l’univers Darkafé.', null, ['Découvrir', 'Au showroom', 'L’offre et son univers']),
      slide('À la maison', 'Relier le café à ses usages.', 'L’axe domestique explore les situations de café à la maison, en complément de la découverte sur place.', null, ['Se projeter', 'À la maison', 'Le café au quotidien']),
      slide('L’écriture', 'Trouver l’entrée dans le sujet.', 'Variantes d’accroche et voix off préparent plusieurs manières d’expliquer l’offre dans les reels en production.', null, ['Accroche', 'Images & voix off', 'Reel en production']),
    ],
  },
  'le-scandinave-systeme-v1': {
    kind: 'system', color: '#173f35', tint: '#e2ede7', word: 'Saisir. Réunir. Comprendre.',
    title: 'Du geste quotidien à la lecture de l’activité.',
    slides: [
      slide('La saisie', 'Organiser l’information à la source.', 'Des fichiers individuels accueillent les services et les dépenses du salon.', null, ['Services & dépenses', 'Fichiers individuels', 'Google Sheets']),
      slide('La consolidation', 'Réunir les informations.', 'Google Apps Script automatise leur consolidation dans un fichier maître.', null, ['Fichiers individuels', 'Consolidation automatique', 'Fichier maître']),
      slide('La lecture', 'Consulter l’activité du salon.', 'Looker Studio restitue les données dans un tableau de bord. Ce système constitue la base de Nexus.', null, ['Fichier maître', 'Tableau de bord', 'Looker Studio']),
    ],
  },
  melkart: {
    kind: 'training', color: '#3d4074', tint: '#ececf6', word: 'Apprendre. Appliquer. Ajuster.',
    title: 'Une formation pensée pour se prolonger dans la pratique.',
    slides: [
      slide('Construire', 'Donner une structure à la communication.', 'Le programme envisagé commence par la construction d’une stratégie médiatique pour l’association.', null, ['Les notions', 'Une stratégie médiatique', 'Un plan à appliquer']),
      slide('Revenir sur la pratique', 'Analyser les choix et les ajuster.', 'Le suivi ou l’audit prévu revient sur la mise en œuvre. Le partenariat est signé ; les formations sont en préparation.', null, ['Mise en application', 'Suivi ou audit', 'Ajustements']),
    ],
  },
  'le-cercle-ibiza': {
    kind: 'document', color: '#344f70', tint: '#e6edf5', word: 'La confiance, avant tout.',
    title: 'Du positionnement aux sujets de communication.',
    slides: [
      slide('Les publics', 'Préciser à qui l’on s’adresse.', 'La réflexion étudie les clientèles internationales, notamment les publics du Golfe et du Moyen-Orient.', null, ['Clientèles internationales', 'Attentes & parcours', 'Positionnement']),
      slide('Les messages', 'Faire percevoir le niveau de service.', 'Confiance, discrétion et qualité de service guident les piliers éditoriaux et les plans de contenu.', null, ['Confiance', 'Discrétion', 'Qualité de service']),
      slide('La direction', 'Donner une forme à l’univers.', 'La couverture du dossier illustre la recherche d’un univers méditerranéen premium.', 'dossier-cover.webp'),
    ],
  },
  'marwen-riahi': {
    kind: 'reels', color: '#4a4b68', tint: '#e9e8f0', word: 'Une parole. Plusieurs vies.',
    title: 'Du propos de fond au format court.',
    slides: [
      slide('Sélectionner', 'Isoler une idée sans perdre le sens.', 'La maturité affective devient un sujet à découvrir dans un extrait court.', 'nodhj-3atifi.mp4'),
      slide('Adapter', 'Donner une forme au propos.', 'Le montage de l’extrait adapte la prise de parole à une découverte sur mobile.', 'reel-psy-khiyena-v1-0.mp4'),
      slide('Décliner', 'Ouvrir plusieurs portes vers les sujets.', 'Les clips courts s’inscrivent dans une organisation éditoriale comprenant aussi des carrousels.', 'enti-lghalet-wena-dima-shih.mp4'),
    ],
  },
  apex: {
    kind: 'film', color: '#293a59', tint: '#e7eaf0', word: 'La confiance se prépare.',
    title: 'Rendre visible la valeur de la préparation.',
    slides: [
      slide('Le positionnement', 'Préparer au-delà de l’entretien.', 'Confiance, posture et attentes des recruteurs structurent le positionnement Cabin Crew.', null, ['Confiance', 'Posture', 'Attentes des recruteurs']),
      slide('Le film', 'Donner une image à l’accompagnement.', 'Le film de présentation complète le diagnostic et les orientations de communication.', 'final-apex-expo.mp4'),
    ],
  },
  porto: {
    kind: 'film', color: '#513d38', tint: '#ede4df', word: 'Le premier rendez-vous.',
    title: 'Un premier film pour amorcer la présence sociale.',
    slides: [
      slide('Le pilote', 'Commencer par quelque chose à montrer.', 'Le reel pilote constitue la première expérimentation vidéo pour le café.', 'porto-version-final.mp4'),
      slide('Le démarrage', 'Associer le contenu aux espaces de publication.', 'La création des comptes sociaux accompagne cette intervention ponctuelle.', null, ['Un reel pilote', 'Des comptes créés', 'Une présence amorcée']),
    ],
  },
  idium: {
    kind: 'film', color: '#3b5671', tint: '#e4edf4', word: 'Les premiers formats.',
    title: 'Un compte neuf, une première matière vidéo.',
    slides: [
      slide('Le format court', 'Donner à découvrir le centre.', 'Un reel conservé illustre le travail de création pour le centre de langues.', 'idium.mp4'),
      slide('Le périmètre', 'Une expérience du fondateur.', 'Deux reels sont mentionnés dans les archives, avant le lancement de Clevr.', null, ['Centre de langues', 'Formats courts', 'Présence sociale']),
    ],
  },
  'forum-orientation-oit': {
    kind: 'reels', color: '#40516b', tint: '#e7ebf1', word: 'Donner la parole.',
    title: 'Recueillir les voix. Conserver les moments.',
    slides: [
      slide('La captation', 'Les responsables au premier plan.', 'Le film donne la parole aux établissements dans le contexte du forum d’orientation.', 'oit.mp4'),
      slide('La photographie', 'Une autre référence événementielle.', 'Cette sélection photographique relève d’autres réalisations pour l’OIT et reste distincte de la captation du forum.', 'dsc00736.webp'),
    ],
  },
  'le-scandinave-contenu': scandinave,
  scandinave,
};
projectVisuals.archinest = projectVisuals.archigora;

export function getProjectVisual(project) {
  const config = projectVisuals[project.slug];
  if (!config) return null;
  const media = project.sections.flatMap(section => [...(section.items ?? []), ...(section.more?.items ?? [])]);
  const slides = config.slides.map(item => ({
    ...item,
    media: item.match ? media.find(asset => asset.src.endsWith(item.match)) ?? (item.match.startsWith('/') ? {
      type: 'image', src: item.match, alt: item.title, caption: item.title,
    } : null) : null,
  }));
  const frames = config.heroFrames ?? slides.filter(item => item.media).map(item => item.media.type === 'video' ? item.media.poster : item.media.src);
  return { ...config, slides, frames, heroMedia: media.find(item => item.type === 'video') ?? media[0] ?? null };
}
