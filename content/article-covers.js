// Cover of each article: a client logo or an illustration, on the green or white
// Clevr background. Tones alternate in publication order, like a chequerboard.
//
// A NEW ARTICLE NEEDS NOTHING: without an uploaded picture it gets a Clevr cover by itself.
//   - linked to a project: the client's logo;
//   - otherwise: the drawing matching its title, category or tags (see `subjects`).
// To choose by hand, add its slug to `articleCovers`. A cover uploaded in the CMS always wins.
export const articleCovers = {
  'archigora-deux-publics': { tone: 'vert', logo: 'archigora' },
  'landalucci-en-images': { tone: 'clair', logo: 'landalucci' },
  'prolonger-une-prise-de-parole': { tone: 'vert', logo: 'marwen-riahi' },
  'strategie-contenu-pme-croissance': { tone: 'clair', art: 'objectif' },
  'visibilite-commerce-local': { tone: 'vert', art: 'boutique' },
  'mesurer-performance-video': { tone: 'clair', art: 'mesure' },
  'contenu-demandes-qualifiees': { tone: 'vert', art: 'conversation' },
  'calendrier-editorial-pme': { tone: 'clair', art: 'calendrier' },
  'proposition-valeur-communication': { tone: 'vert', art: 'valeur' },
  'video-fondateur-confiance': { tone: 'clair', art: 'fondateur' },
  'formats-contenu-parcours-client': { tone: 'vert', art: 'parcours' },
  'decliner-video-contenus-utiles': { tone: 'clair', art: 'declinaison' },
  'brief-creatif-entreprise': { tone: 'vert', art: 'brief' },
};

// Projects whose logo exists in both colours (public/content/logos/<name>.svg and <name>-clair.svg).
export const coverLogos = {
  'apex': 'apex',
  'archigora': 'archigora',
  'asia': 'asia',
  'darkafe': 'darkafe',
  'defensy': 'defensy',
  'remember-me': 'dexon',
  'electroshop': 'electroshop',
  'first-step-immobiliere': 'first-step-immobiliere',
  'forum-orientation-oit': 'forum-orientation-oit',
  'idium': 'idium',
  'ishri': 'ishri',
  'laffa': 'laffa',
  'landalucci': 'landalucci',
  'le-cercle-ibiza': 'le-cercle-ibiza',
  'le-scandinave': 'le-scandinave',
  'marwen-riahi': 'marwen-riahi',
  'melkart': 'melkart',
  'porto': 'porto',
  'sg-creations': 'sg-creations',
};

// First match wins, so the most precise subjects come first.
const subjects = [
  ['fondateur', /fondateur|dirigeant|face camera|prise de parole|coaching/],
  ['calendrier', /calendrier|planning|rythme|regularite|publier/],
  ['mesure', /mesur|statisti|chiffre|performance|\bvues?\b|resultat|algorithme/],
  ['brief', /brief|preparer|script|scenario|hook|devis/],
  ['declinaison', /declin|format|recycl|montage|monter/],
  ['boutique', /boutique|commerce|local|restaurant|cafe|magasin|salon/],
  ['conversation', /client|demande|contact|message|question|whatsapp/],
  ['valeur', /valeur|positionnement|offre|marque|prix/],
  ['parcours', /parcours|etape|coulisse|lecon|appris|histoire/],
  ['objectif', /strategie|objectif|croissance|visibilite/],
];
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function getAutomaticCover(post) {
  const tone = post.coverTone ?? 'vert';
  const logo = coverLogos[post.projectSlug];
  if (logo) return { tone, logo };
  // The title says more about the article than its category or its tags.
  for (const text of [post.title, [post.category, ...(post.tags ?? [])].join(' ')]) {
    const subject = subjects.find(([, words]) => words.test(plain(text ?? '')));
    if (subject) return { tone, art: subject[0] };
  }
  return { tone, art: 'video' };
}

const isUpload = post => Boolean(post.image?.startsWith('/cms-media/'));

export function getArticleCover(post) {
  return isUpload(post) ? null : articleCovers[post.slug] ?? getAutomaticCover(post);
}

// From the oldest article to the newest, each automatic cover takes the other background.
// `posts` are sorted newest first, as on the site.
export function withCoverTones(posts) {
  let previous = 'clair';
  return posts.toReversed().map(post => {
    previous = articleCovers[post.slug]?.tone ?? (previous === 'vert' ? 'clair' : 'vert');
    return { ...post, coverTone: previous };
  }).toReversed();
}

// Picture sent to Google and to social networks, which cannot read the SVG covers.
export function getArticleShareImage(post) {
  if (isUpload(post)) return post.image;
  return articleCovers[post.slug] ? `/content/covers/articles/${post.slug}.jpg` : '/og-image.jpg';
}
