// The three full case studies. Every sentence comes from the project records.
// `results` stays empty until the client's real figures are available: each entry is
// { value: '×4', label: '…' } and `resultsSource` names the tool and the period.
// The results block appears on the page as soon as it is filled in.
export const featuredCases = {
  ishri: {
    kind: 'Startup e-commerce',
    title: 'Une plateforme e-commerce, expliquée en reels.',
    highlight: 'expliquée en reels.',
    card: 'Stratégie, scripts, production et publication de reels pour les vendeurs tunisiens.',
    intro: 'Ishri permet aux vendeurs tunisiens de créer leur boutique ou leur catalogue, et de suivre leurs commandes au même endroit. Nos reels partent de leur quotidien pour leur montrer à quoi ça sert.',
    image: '/content/portfolio/ishri/reel-c-est-quoi-ishri-vf-poster.jpg',
    heroVideo: '/content/portfolio/ishri/reel-c-est-quoi-ishri-vf.mp4',
    facts: [
      { label: 'Client', value: 'Ishri, plateforme e-commerce' },
      { label: 'Période', value: 'Depuis avril 2026' },
      { label: 'Notre rôle', value: 'De la stratégie à la publication' },
    ],
    results: [], resultsSource: '',
    startTitle: 'Un outil utile, à rendre évident.',
    start: [
      { title: 'Une offre à expliquer', body: 'Boutique, catalogue, commandes : la plateforme fait plusieurs choses. Il fallait les rendre concrètes.' },
      { title: 'Des vendeurs déjà sur les réseaux', body: 'Ils vendent sur Instagram et WhatsApp. C’est donc là, et de ça, qu’il fallait leur parler.' },
      { title: 'Pas de liste de fonctions', body: 'Un vendeur retient une situation qu’il vit, pas une fiche technique.' },
    ],
    workTitle: 'Partir des problèmes des vendeurs.',
    work: [
      { title: 'Le positionnement', body: 'On a fixé le message et les sujets à partir de l’usage réel des vendeurs.' },
      { title: 'Les scripts', body: 'Une vidéo, une situation : les commandes qui s’accumulent, une question qui revient, une boutique à créer.' },
      { title: 'Le fondateur face caméra', body: 'Il raconte son projet lui-même. On sait tout de suite qui est derrière Ishri.' },
      { title: 'Production et publication', body: 'Les reels sont tournés, montés, puis publiés avec la même ligne du premier au dernier.' },
    ],
    mediaTitle: 'Les reels.',
    services: ['strategie', 'scripts-scenarios', 'tournage', 'publication'],
    ctaTitle: 'Votre produit mérite d’être compris.',
  },
  'first-step-immobiliere': {
    kind: 'Agence immobilière',
    title: 'Visiter un bien avant même d’appeler.',
    highlight: 'avant même d’appeler.',
    card: 'Visites vidéo, conseils d’investissement et photos pour une agence immobilière.',
    intro: 'First Step Immobilière voulait que la qualité de ses biens se voie dès la première vidéo. On a écrit et produit des visites, des présentations avec voix off et des conseils pour les acheteurs.',
    image: '/content/portfolio/first-step/comment-investir-poster.jpg',
    heroVideo: '/content/portfolio/first-step/12-milliards-video-100k-lac.mp4',
    facts: [
      { label: 'Client', value: 'First Step Immobilière' },
      { label: 'Période', value: 'Janvier à mai 2026' },
      { label: 'Notre rôle', value: 'Stratégie, scripts, vidéo et photo' },
    ],
    results: [], resultsSource: '',
    startTitle: 'Des biens haut de gamme, à montrer comme tels.',
    start: [
      { title: 'Une annonce ne suffit pas', body: 'Surface, pièces, prix : ces informations ne disent pas ce que l’on ressent en entrant.' },
      { title: 'Des acheteurs à rassurer', body: 'Avant d’appeler une agence, on veut savoir à qui l’on a affaire.' },
      { title: 'Des questions qui reviennent', body: 'Comment investir ? Comment choisir son agence ? Autant de sujets de vidéos.' },
    ],
    workTitle: 'Montrer le lieu, puis répondre aux questions.',
    work: [
      { title: 'Les visites vidéo', body: 'Lac, Gammarth, La Marsa : chaque visite suit la lumière, les volumes et les détails du lieu.' },
      { title: 'La voix off', body: 'Elle guide la visite et laisse toute la place aux images.' },
      { title: 'Les conseils face caméra', body: 'Investir dans l’immobilier, choisir son agence : des réponses courtes et utiles.' },
      { title: 'Photos et carrousels', body: 'Ils complètent les vidéos et gardent les biens visibles entre deux visites.' },
    ],
    mediaTitle: 'Les vidéos.',
    services: ['strategie', 'scripts-scenarios', 'tournage', 'montage'],
    ctaTitle: 'Vos biens méritent mieux qu’une annonce.',
  },
  'le-scandinave': {
    kind: 'Barbershop',
    title: 'Du premier site web à l’application du salon.',
    highlight: 'l’application du salon.',
    card: 'Site web, réseaux sociaux, puis une application de gestion sur mesure.',
    intro: 'Le Scandinave est notre premier client. On a commencé par son site et ses réseaux sociaux, puis on a remplacé son cahier de comptes par une application faite pour lui : Nexus.',
    image: '/content/portfolio/scandinave/le-scandinave-poster.jpg',
    heroVideo: '/content/portfolio/scandinave/le-scandinave.mp4',
    facts: [
      { label: 'Client', value: 'Le Scandinave, barbershop' },
      { label: 'Période', value: 'Gestion en 2025, Nexus depuis juin 2026' },
      { label: 'Notre rôle', value: 'Site, réseaux sociaux, application' },
    ],
    results: [], resultsSource: '',
    startTitle: 'Un bon salon, peu visible en ligne.',
    start: [
      { title: 'Pas de site', body: 'Le salon n’avait pas encore d’adresse en ligne à donner à ses clients.' },
      { title: 'Des réseaux à lancer', body: 'Il fallait oser publier, puis tenir le rythme.' },
      { title: 'Un cahier pour tout noter', body: 'Recettes et dépenses étaient écrites à la main : difficile à relire, difficile à partager.' },
    ],
    workTitle: 'Une étape après l’autre.',
    work: [
      { title: 'Le site web', body: 'Le salon, sa galerie, ses avis clients et la prise de rendez-vous en ligne.' },
      { title: 'Les réseaux sociaux', body: 'On a géré les comptes du salon et participé à la création des contenus.' },
      { title: 'La fin du cahier', body: 'Un premier système de gestion avec Google Sheets et un tableau de bord Looker Studio.' },
      { title: 'L’application Nexus', body: 'Revenus, dépenses, crédits clients et paie, depuis le téléphone. Elle évolue encore avec le salon.' },
    ],
    mediaTitle: 'Le site, la vidéo et l’application.',
    services: ['tournage', 'publication'],
    ctaTitle: 'Votre commerce est le prochain ?',
  },
};

export const featuredSlugs = Object.keys(featuredCases);
