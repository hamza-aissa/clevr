// Cover of each article: a client logo or an illustration, on the green or white
// Clevr background. Tones alternate in publication order, like a chequerboard.
// A cover uploaded in the CMS always wins; a new article gets the default drawing.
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

export function getArticleCover(post) {
  if (!post.image || post.image.startsWith('/cms-media/')) return post.image ? null : { tone: 'vert', art: 'video' };
  return articleCovers[post.slug] ?? { tone: post.slug.length % 2 ? 'clair' : 'vert', art: 'video' };
}

// Picture sent to Google and to social networks, which cannot read the SVG covers.
export function getArticleShareImage(post) {
  return articleCovers[post.slug] && getArticleCover(post) ? `/content/covers/articles/${post.slug}.jpg` : post.image;
}
