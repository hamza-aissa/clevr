// Editorial selections from Content from laptop/CLEVR_Portfolio_Developpeur_Contenu_Integral.md
// and projects/*.js. Describe intentions as intentions, not measured outcomes.
const narrative = (title, context, decisions, delivered, cta, evidenceIntro) => ({
  challenge: { title, paragraphs: context },
  decisions: decisions.map(([title, body]) => ({ title, body })),
  delivered,
  cta: { title: cta[0], body: cta[1], label: cta[2] },
  evidenceIntro,
});

const scandinaveContent = narrative(
  'Faire exister le salon au-delà de sa vitrine.',
  ['Le Scandinave est un barbershop dirigé par Oussema. Pour un commerce de proximité, les réseaux sociaux offrent une autre façon de faire découvrir son activité. Chedly a proposé de contribuer au contenu du salon, dans une collaboration partagée avec d’autres créateurs.', 'L’enjeu de cette référence est concret : donner une forme éditoriale et visuelle à la présence du salon. Cette expérience précède Clevr et a nourri la compréhension des besoins de communication des commerces locaux.'],
  [
    ['Associer réflexion et création.', 'La contribution réunit un apport éditorial et de la création de contenu. Penser les sujets et leur mise en images dans un même travail permet de relier ce que le commerce souhaite raconter à ce que les visiteurs peuvent découvrir à l’écran.'],
    ['S’inscrire dans un travail collectif.', 'Le contenu présenté fait partie d’une présence sociale alimentée par plusieurs créateurs. Le périmètre retenu ici porte sur la contribution de Chedly, sans attribuer l’ensemble du compte ou de son évolution à cette intervention.'],
  ],
  'Une contribution éditoriale et vidéo à la présence sociale du salon. Cette référence illustre le lien entre compréhension d’un commerce local et création de contenus pour ses réseaux.',
  ['Votre commerce a une histoire à montrer.', 'Parlons de votre établissement, de vos clients et des sujets qui méritent leur place dans votre communication.', 'Parlons de vos contenus'],
  'Un contenu social réalisé pour le salon, présenté comme une contribution au sein d’un travail collectif.',
);

export const projectNarratives = {
  apex: narrative(
    'Rendre visible la valeur d’une préparation.',
    ['Apex accompagne les candidats aux entretiens et aux carrières Cabin Crew. La communication devait préciser ce positionnement et donner à comprendre ce que la préparation apporte : confiance, posture et compréhension des attentes des recruteurs.', 'Le travail de conception part du diagnostic de l’activité. Il cherche à organiser une prise de parole cohérente autour de l’accompagnement, au-delà d’une simple présentation du centre.'],
    [
      ['Relier l’image au positionnement.', 'La stratégie proposait un univers visuel premium pour soutenir la présentation du centre. Cette direction donne un cadre aux contenus : la manière de montrer l’activité doit rester cohérente avec le niveau d’accompagnement que le centre souhaite faire percevoir.'],
      ['Donner une place à l’expertise.', 'Les concepts associent prises de parole de l’équipe et sujets éducatifs. L’intention est de rendre les attentes du métier et la préparation plus compréhensibles, en donnant une place aux personnes qui accompagnent les candidats.'],
    ],
    'Un diagnostic, des orientations de positionnement et des concepts éditoriaux, accompagnés d’un film de présentation conservé dans le portfolio.',
    ['Votre expertise mérite d’être comprise.', 'Identifions ce que votre accompagnement change pour vos clients, puis les sujets et les formats qui permettront de l’expliquer.', 'Parlons de votre positionnement'],
    'Le film de présentation complète les orientations de communication préparées pour le centre.',
  ),
  darkafe: narrative(
    'Passer du produit aux usages du café.',
    ['L’offre de Darkafé doit pouvoir se découvrir dans des situations concrètes. La réflexion créative relie les produits à deux contextes complémentaires : le showroom et le café à la maison.', 'L’enjeu est de préparer des reels qui expliquent l’offre et donnent un sens aux images. Le travail réunit conception, écriture et production, avec des montages encore en finalisation.'],
    [
      ['Travailler l’entrée dans le sujet.', 'Le premier reel a fait l’objet de variantes d’accroche. Ces propositions explorent plusieurs façons d’introduire le même sujet. Un autre contenu s’appuie sur une voix off, pour faire avancer l’explication tout en laissant les images montrer l’univers du café.'],
      ['Construire plusieurs contextes éditoriaux.', 'Les axes autour du showroom et des usages à la maison permettent d’aborder l’offre sous des angles différents. Les premiers montages sont en finalisation ; un troisième reel est en production, avec un travail de montage et d’étalonnage.'],
    ],
    'Des concepts, des accroches et des reels en cours de production. Les axes showroom et café à la maison constituent une base pour poursuivre les contenus sans répéter une seule présentation produit.',
    ['Vos produits ont des usages à raconter.', 'Partons des situations de vos clients pour préparer des contenus qui expliquent votre offre et donnent envie de la découvrir.', 'Préparons vos prochains reels'],
  ),
  electroshop: narrative(
    'Montrer la qualité sans créer de distance.',
    ['Le showroom Electroshop, à La Marsa, doit faire percevoir la qualité de son offre sans sembler inaccessible. La direction retenue place le service et le conseil au centre de la communication.', 'L’objectif préparé pour les contenus est d’encourager les appels et les visites physiques. Le travail porte à ce stade sur la stratégie, les concepts et les scénarios, avant la livraison de vidéos finales.'],
    [
      ['Faire du conseil un sujet de contenu.', 'La prise de parole du dirigeant doit rendre les produits et leurs usages plus concrets. Ce choix donne une place à l’accompagnement proposé en showroom et permet de préparer une communication fondée sur le service, plutôt que sur une comparaison de prix.'],
      ['Organiser quatre angles complémentaires.', 'Quatre scripts de reels ont été préparés : présentation de l’enseigne, pédagogie, humour et démonstration produit. Cette diversité relie découverte du showroom et explication de l’offre, tout en préparant plusieurs façons de prendre la parole.'],
    ],
    'Une stratégie et quatre scripts de reels pour préparer le tournage. La direction créative relie les futurs contenus à un objectif de contact et de visite en showroom.',
    ['Votre conseil peut faire la différence.', 'Parlons des questions de vos clients et de ce que votre équipe apporte avant l’achat. Nous en ferons des sujets de contenu.', 'Construisons vos sujets de communication'],
  ),
  'first-step-immobiliere': narrative(
    'Donner envie de visiter avant le premier contact.',
    ['Pour First Step Immobilière, la qualité des biens devait se percevoir dès la découverte en ligne. Montrer des caractéristiques techniques ne suffit pas à raconter un lieu : les contenus devaient aussi permettre de se projeter dans un cadre de vie.', 'La stratégie associe donc la découverte des biens à une information utile. L’intention est de rassurer et d’aider à comprendre avant la prise de contact avec l’agence.'],
    [
      ['Faire ressentir les lieux.', 'Visites vidéo, présentation avec voix off, photographies et carrousels donnent plusieurs lectures d’un même univers immobilier. La lumière, l’atmosphère et les détails servent la mise en valeur : ils racontent un cadre de vie au-delà d’une liste de pièces ou de surfaces.'],
      ['Accompagner la réflexion des prospects.', 'Des sujets sur l’investissement immobilier et le choix d’une agence complètent les visites. La stratégie éditoriale et les scénarios relient ainsi présentation de l’offre et pédagogie, pour donner aux visiteurs d’autres raisons de s’intéresser à l’expertise de l’agence.'],
    ],
    'Un ensemble de visites et de contenus éducatifs, accompagné d’un travail photo et éditorial. Les formats donnent à l’agence plusieurs façons de présenter ses biens et son expertise.',
    ['Vos biens méritent plus qu’une annonce.', 'Présentez-nous votre agence et vos biens. Nous définirons les images et les sujets qui aideront vos futurs clients à se projeter.', 'Parlons de vos contenus immobiliers'],
    'Les visites au Lac et à Gammarth montrent le travail sur les lieux ; le contenu consacré à l’investissement illustre le volet pédagogique.',
  ),
  'forum-orientation-oit': narrative(
    'Mettre les explications des établissements au premier plan.',
    ['Le forum d’orientation du 27 juin 2026 accueillait notamment de nouveaux bacheliers, des stands d’écoles publiques et privées et une conférence. La captation réalisée par Chedly se construit au contact de ces établissements.', 'Le sujet central est l’orientation : présenter les écoles, leurs spécialités et les perspectives de carrière en donnant la parole aux responsables présents sur place.'],
    [
      ['Aller chercher les prises de parole.', 'Le travail de terrain consiste à passer d’un stand à l’autre pour filmer les responsables. Le contexte du forum reste présent dans la captation, tandis que les explications de chaque intervenant portent le contenu.'],
      ['Garder les références distinctes.', 'La captation du forum et les autres photographies événementielles de l’OIT sont présentées séparément. Cette organisation permet de découvrir les deux types de réalisation sans les confondre dans une seule couverture d’événement.'],
    ],
    'Une captation de prises de parole au forum d’orientation, complétée dans ce portfolio par une sélection distincte de photographies événementielles. Réalisation personnelle de Chedly.',
    ['Votre événement réunit des voix à faire entendre.', 'Parlons des intervenants, des échanges et des moments que vous souhaitez conserver et partager après votre événement.', 'Parlons de votre captation'],
    'La vidéo restitue les prises de parole du forum. La sélection photo correspond à d’autres réalisations événementielles pour l’OIT.',
  ),
  idium: narrative(
    'Donner ses premiers contenus à un compte neuf.',
    ['Idium Tomorrow est un centre de langues pour lequel Chedly a créé des formats courts avant le lancement de Clevr. Le compte de l’établissement était alors neuf.', 'Le périmètre était ciblé : produire du contenu pour les réseaux sociaux du centre. Les archives mentionnent deux reels, dans une expérience consacrée au secteur de la formation.'],
    [
      ['Commencer par des formats courts.', 'Les reels constituent le format retenu pour cette première présence sociale. La contribution se concentre sur la création vidéo pour l’établissement, avec un périmètre adapté à ce démarrage.'],
      ['Présenter une expérience à son juste périmètre.', 'Cette référence appartient au parcours du fondateur. Le film conservé permet de découvrir ce travail concret sans le transformer en promesse d’accompagnement complet ou en campagne dont les résultats ne sont pas documentés.'],
    ],
    'Une expérience de création vidéo pour un centre de langues : deux reels mentionnés dans les archives, dont un format court présenté ici.',
    ['Votre activité démarre sur les réseaux ?', 'Définissons les premiers sujets à montrer et un périmètre de production adapté à votre établissement.', 'Préparons vos premiers contenus'],
    'Un format court conservé dans les archives de cette réalisation du fondateur.',
  ),
  ishri: narrative(
    'Faire comprendre la solution à partir du quotidien.',
    ['Ishri permet aux vendeurs tunisiens de présenter une boutique ou un catalogue et de centraliser leurs commandes. Le défi de communication était de rendre cette utilité concrète pour des vendeurs habitués à Instagram et WhatsApp.', 'Le point de départ n’est donc pas une liste de fonctionnalités. Le contenu part des situations vécues par les vendeurs pour relier la plateforme à des besoins qu’ils reconnaissent.'],
    [
      ['Écrire à partir des problèmes de terrain.', 'Le positionnement et la stratégie de contenu organisent les sujets autour des usages des vendeurs. La pédagogie explique la solution à partir de ces situations ; le storytelling et les scénarios donnent une forme courte et compréhensible à chaque message.'],
      ['Associer la solution à la parole du fondateur.', 'Le récit du fondateur complète les contenus pédagogiques et la présentation de la plateforme. La production et la publication de reels traduisent ces axes en plusieurs entrées : découvrir Ishri, comprendre son utilité et rencontrer la personne qui porte le projet.'],
    ],
    'Des reels produits et publiés, reliés par une direction éditoriale commune. Le contenu présente la plateforme à travers son fondateur, les situations des vendeurs et les usages de la solution.',
    ['Votre solution est utile. Rendons-le évident.', 'Parlons de vos utilisateurs et des problèmes que votre produit résout. Nous construirons les sujets qui rendent cette valeur compréhensible.', 'Parlons de votre solution'],
    'La présentation du fondateur et le reel « C’est quoi Ishri ? » illustrent les deux dimensions de la stratégie : incarner le projet et expliquer la solution.',
  ),
  laffa: narrative(
    'Montrer l’offre et donner une personnalité à l’enseigne.',
    ['Laffa souhaitait construire une présence sociale reconnaissable pour son enseigne de restauration rapide. La réflexion portait à la fois sur la présentation de la marque et sur la manière de faire vivre ses produits dans des contenus courts.', 'L’objectif créatif était de sortir d’une succession de présentations commerciales. Chapati, mlewi et malfouf restent au cœur des sujets, avec un langage qui laisse aussi une place au divertissement.'],
    [
      ['Faire cohabiter produit et humour.', 'Les concepts associent mise en avant des produits, challenges et saynètes. Cette alternance permet de préparer plusieurs façons de montrer l’offre, en conservant les codes et les usages des réseaux sociaux.'],
      ['Relier les idées à une présence reconnaissable.', 'La stratégie, les concepts et l’écriture des scénarios précèdent la production des vidéos. La réflexion sur le nom de marque et la présentation de l’enseigne accompagne ce travail pour donner une direction commune aux contenus.'],
    ],
    'Des vidéos courtes qui alternent présentation produit, accroches et divertissement. La stratégie et les scénarios donnent un cadre à cette variété de formats.',
    ['Votre enseigne a du caractère.', 'Partons de vos produits et de votre personnalité pour imaginer des contenus qui donnent envie de vous découvrir.', 'Créons vos prochains contenus'],
    'La sélection rapproche des contenus centrés sur les produits et des formats humoristiques. Les autres vidéos prolongent ces différents registres.',
  ),
  'le-cercle-ibiza': narrative(
    'Faire percevoir la confiance avant le service.',
    ['Le Cercle Ibiza propose une offre de conciergerie de luxe à une clientèle internationale. La réflexion a notamment étudié les publics des pays du Golfe et du Moyen-Orient.', 'L’enjeu était de construire une communication capable de transmettre confiance, discrétion et qualité de service. Cette référence porte sur la stratégie et la direction créative, plutôt que sur une production filmée à Ibiza.'],
    [
      ['Préciser les publics et le parcours.', 'Les documents structurent le positionnement, les clientèles cibles et le parcours de communication. Cette base permet d’organiser ce que la marque doit exprimer selon les attentes des personnes auxquelles elle s’adresse.'],
      ['Transformer la direction en sujets.', 'Une recherche visuelle autour d’un univers méditerranéen premium accompagne la définition des piliers éditoriaux. Les orientations sont ensuite organisées dans des plans de contenu : la stratégie prépare ainsi la manière de prendre la parole, au-delà d’une intention esthétique.'],
    ],
    'Des documents de positionnement, une direction visuelle et des plans de contenu. L’ensemble forme une base de communication pour présenter une offre de service fondée sur la confiance.',
    ['Votre image doit porter votre niveau de service.', 'Clarifions votre positionnement, vos publics et les messages qui leur permettront de comprendre votre différence.', 'Parlons de votre stratégie de marque'],
    'La couverture du dossier de mai 2026 présente la direction créative préparée pour la marque, sans constituer une photographie de production à Ibiza.',
  ),
  'le-scandinave-contenu': scandinaveContent,
  scandinave: scandinaveContent,
  'le-scandinave-systeme-v1': narrative(
    'Passer du cahier à une organisation commune.',
    ['La gestion du Scandinave reposait sur un cahier. Le système conçu par Chedly organise une autre façon de saisir les services et les dépenses, puis de consulter les informations du salon.', 'Le besoin relie deux usages : enregistrer l’activité au quotidien et réunir les données pour la gestion. Le travail associe Google Sheets, Google Apps Script et Looker Studio.'],
    [
      ['Structurer la saisie au plus près de l’activité.', 'Des fichiers individuels accueillent les services et les dépenses. La structuration des données donne un cadre commun à ces saisies, pour que les informations puissent ensuite être regroupées dans un fichier maître.'],
      ['Relier consolidation et lecture de l’activité.', 'Google Apps Script intervient dans l’automatisation de la consolidation ; Looker Studio permet la restitution sous forme de tableau de bord. Cette première version fonctionnelle constitue la base de la reconstruction ultérieure en application web, Nexus.'],
    ],
    'Un système fonctionnel associant saisie, consolidation et tableau de bord. Réalisé par le fondateur pour le salon, il a servi de point de départ au développement de Nexus.',
    ['Vos informations sont encore dispersées ?', 'Décrivons votre saisie quotidienne et les décisions que vous devez prendre. Nous chercherons l’organisation et les outils adaptés à votre activité.', 'Parlons de votre gestion quotidienne'],
  ),
  'marwen-riahi': narrative(
    'Prolonger une prise de parole sans perdre son sens.',
    ['La matière existe déjà : les interventions et les prises de parole de Marwen Riahi. L’enjeu éditorial consiste à les adapter aux réseaux sociaux tout en préservant le sens du propos.', 'Un même thème peut se découvrir de plusieurs façons. Le travail réunit sélection d’extraits, montage de clips courts et organisation des publications, avec une attention à la lecture sur mobile.'],
    [
      ['Choisir les extraits avant de monter.', 'La sélection des passages constitue le point de départ des clips courts. Le montage adapte la prise de parole à un format plus bref, en gardant comme repère le sens du sujet plutôt que la seule réduction de sa durée.'],
      ['Décliner les idées dans plusieurs formats.', 'Les thèmes sont également adaptés en carrousels, dont des publications sont documentées. Des scripts face caméra complètent le travail d’écriture ; ils restent distincts des contenus déjà tournés ou diffusés.'],
    ],
    'Des extraits montés et une déclinaison éditoriale en carrousels. Cette organisation offre plusieurs points d’entrée vers les sujets de Marwen Riahi à partir d’une matière existante.',
    ['Vous avez déjà une matière à valoriser.', 'Conférences, entretiens ou prises de parole : identifions les passages et les idées qui peuvent devenir vos prochains contenus.', 'Valorisons vos prises de parole'],
    'Ces extraits montrent le travail d’adaptation de prises de parole longues en clips pour les réseaux sociaux.',
  ),
  melkart: narrative(
    'Relier la formation à une application concrète.',
    ['Le partenariat signé avec Melkart Junior Entreprise, association étudiante à ENICarthage, prévoit deux formations autour du marketing et de la communication.', 'Le programme envisagé ne s’arrête pas à la présentation de notions. Il cherche à donner aux membres une stratégie médiatique qu’ils pourront mettre en œuvre, puis analyser et ajuster. Les formations sont en préparation.'],
    [
      ['Partir de la construction d’une stratégie.', 'La première logique du programme est d’organiser un plan de communication. Le travail de transmission relie les notions de marketing aux choix que les membres auront à faire pour leur association.'],
      ['Prévoir un retour sur l’application.', 'Un suivi ou un audit de la mise en œuvre est envisagé pour prolonger la formation. Cette seconde lecture doit permettre de revenir sur les choix effectués et d’ajuster le plan à partir de son application.'],
    ],
    'Un partenariat signé et un engagement portant sur deux formations. Le programme en préparation associe construction d’une stratégie et retour sur son application.',
    ['Votre équipe veut passer de la théorie à la pratique.', 'Parlons de vos besoins en communication et des compétences que vous souhaitez développer au sein de votre organisation.', 'Échangeons sur votre besoin de formation'],
  ),
  porto: narrative(
    'Commencer avec un premier contenu concret.',
    ['Porto souhaitait développer sa présence sur les réseaux sociaux. Le travail a pris la forme d’une première expérimentation : un reel pilote, accompagné de la création des comptes du café.', 'Le périmètre est celui d’un démarrage ponctuel. Cette première réalisation permet de présenter un travail vidéo et les bases d’une présence sociale, sans le confondre avec un accompagnement mensuel.'],
    [
      ['Associer création et mise en place.', 'Le contenu test et l’ouverture des comptes sont pensés dans le même démarrage. La contribution réunit ainsi un premier objet à montrer et les espaces sociaux destinés à accueillir la présence de l’établissement.'],
      ['Donner une forme à la première intention.', 'Le reel pilote constitue une réalisation concrète pour ce café. Il sert ici de référence de création vidéo sur un périmètre défini ; il ne présume pas la réalisation d’une campagne récurrente.'],
    ],
    'Un reel pilote réalisé et des comptes sociaux créés. Une intervention ponctuelle pour amorcer la présence digitale du café.',
    ['Votre présence sociale commence par une première idée.', 'Définissons un premier contenu et les bases dont votre établissement a besoin pour se présenter en ligne.', 'Parlons de votre premier reel'],
    'Le reel pilote réalisé pour le café illustre cette première étape de création de contenu.',
  ),
  'remember-me': narrative(
    'Faire parler le vêtement dans un univers cohérent.',
    ['Pour Dexon, le produit Remember Me associe un registre streetwear à une inspiration old money. Les t-shirts oversize noirs et blancs donnent le point de départ de la direction créative.', 'Le travail relie photographie et teaser dans un même langage de marque. L’enjeu est de préparer les poses, les détails et la mise en scène pour que les pièces restent au centre des images.'],
    [
      ['Préparer les images avant le shooting.', 'Les références visuelles, les poses solo et duo et l’attention aux détails des vêtements guident le travail photographique. La préparation donne une direction aux prises de vue, du vêtement porté aux cadrages qui en montrent les particularités.'],
      ['Donner un rôle narratif au noir et au blanc.', 'Le teaser utilise un décor de garage et une transition entre le noir et le blanc. L’écriture et les prises de vue relient cette mise en scène aux pièces de la collection, afin de prolonger la direction photo dans un format vidéo.'],
    ],
    'Un shooting et un teaser réunis par une même direction créative. La sélection permet de découvrir les vêtements à travers des poses, des détails et une mise en scène vidéo.',
    ['Votre collection mérite son propre univers.', 'Parlons de vos pièces, de leurs détails et de la direction photo et vidéo qui donnera une cohérence à leur présentation.', 'Imaginons votre prochain shooting'],
    'Le teaser et les photographies montrent deux traductions de la même direction créative autour du produit Remember Me.',
  ),
  'sg-creations': narrative(
    'Faire découvrir les pièces et leurs détails.',
    ['La série réalisée pour SG Creations montre les vêtements portés et leurs détails. Le travail photographique associe deux distances de lecture : la silhouette en situation et les cadrages rapprochés.', 'Cette sélection donne à voir les matières, les manches et les gestes. Le périmètre de la référence est celui de la photographie produit portée, sans lui attribuer une campagne plus large.'],
    [
      ['Montrer le vêtement dans une silhouette.', 'Les portraits en situation permettent de découvrir les pièces portées. Ils donnent une place à la silhouette et à la présence du vêtement, en complément des images consacrées aux détails.'],
      ['Se rapprocher de ce qui distingue la pièce.', 'Les cadrages rapprochés portent l’attention sur les matières, les manches et les gestes. Cette alternance compose une lecture de la série qui va de l’ensemble aux particularités du vêtement.'],
    ],
    'Une série photographique associant portraits en situation et vues rapprochées. Les images donnent plusieurs façons de découvrir les vêtements, de la silhouette aux détails.',
    ['Vos pièces méritent qu’on s’y attarde.', 'Identifions les silhouettes, les matières et les détails à montrer dans votre prochaine série photographique.', 'Parlons de votre shooting photo'],
    'La sélection alterne vêtements portés et cadrages rapprochés pour présenter l’ensemble et les détails des pièces.',
  ),
};
