import { growthArticles } from './growth-articles.js';
import { businessArticles } from './business-articles.js';

export const blogPosts = [
  {
    slug: 'archigora-deux-publics',
    title: 'Archigora : une offre, deux publics.',
    category: 'Stratégie éditoriale',
    publishedAt: '2026-12-16',
    tags: ['Stratégie éditoriale', 'Positionnement', 'Publics', 'Écriture'],
    projectSlug: 'archigora',
    excerpt:
      'Comment rendre une marketplace compréhensible pour les étudiants comme pour les agences.',
    image: '/content/logos/archigora.png',
    imageFit: 'contain',
    imageBackground: '#11213d',
    imageAlt: 'Identité visuelle du projet Archigora',
    sections: [
      {
        heading: 'Une offre, deux points de vue',
        paragraphs: [
          'Une marketplace ne s’adresse pas toujours à un seul public. Pour Archigora, les étudiants et les agences n’abordent pas l’offre avec les mêmes questions ni les mêmes attentes.',
          'Le travail de stratégie de contenu commence par cette distinction. Chaque prise de parole doit expliquer la même offre depuis le point de vue du public auquel elle s’adresse.'
        ]
      },
      {
        heading: 'Faire de la stratégie un guide d’écriture',
        paragraphs: [
          'Cette double lecture a guidé la préparation d’un dossier de scripts pour quatre vidéos. Les contenus sont pensés pour rendre l’offre plus claire, plutôt que de présenter une marketplace de façon générique.',
          'La production est en cours, avec une partie des vidéos en montage. Le travail éditorial et l’état d’avancement restent ainsi clairement distincts.'
        ]
      }
    ]
  },
  {
    slug: 'landalucci-en-images',
    title: 'Landalucci : Qamraya en images.',
    category: 'Direction créative',
    publishedAt: '2026-12-16',
    tags: ['Direction créative', 'Film de marque', 'Narration', 'Tournage'],
    projectSlug: 'landalucci',
    excerpt: 'Construire un univers de marque autour de Qamraya, au-delà de la seule présentation du produit.',
    image: '/content/portfolio/landalucci/case-study/qamraya-scene.jpg',
    imagePosition: 'center 20%',
    imageAlt: 'Extrait du film réalisé pour Landalucci',
    sections: [
      {
        heading: 'Partir de l’univers, pas seulement du produit',
        paragraphs: [
          'Le travail stratégique autour de Qamraya a consisté à clarifier l’univers de la marque et les occasions d’usage, au-delà de la seule présentation d’un pantalon.',
          'Cette direction a donné un fil conducteur à la préparation des contenus : montrer des moments de vie et une atmosphère qui donnent du contexte au produit.'
        ]
      },
      {
        heading: 'Préparer les images avant le tournage',
        paragraphs: [
          'La préparation créative associait un trailer, des reels et un shooting. Les intentions de tournage comprenaient notamment des scènes dans les dunes et sur la plage, avec du jeu, des rires et des moments de vie.',
          'La stratégie guidait ainsi l’écriture et la préparation des contenus. Le film présenté dans le portfolio est la réalisation issue de ce travail.'
        ]
      }
    ]
  },
  {
    slug: 'prolonger-une-prise-de-parole',
    title: 'Prolonger une prise de parole.',
    category: 'Contenu éditorial',
    publishedAt: '2026-12-16',
    tags: ['Contenu éditorial', 'Formats courts', 'Prise de parole', 'Écriture'],
    projectSlug: 'marwen-riahi',
    excerpt: 'Décliner un même sujet dans plusieurs formats tout en préservant le sens du propos.',
    image: '/content/portfolio/marwen/nodhj-3atifi-poster.jpg',
    imageAlt: 'Extrait d’une vidéo de Marwen Riahi',
    sections: [
      {
        heading: 'Un sujet, plusieurs façons de le découvrir',
        paragraphs: [
          'Les thèmes abordés par Marwen Riahi sont également déclinés en carrousels. Cela propose plusieurs façons de découvrir un même sujet, sans réduire la prise de parole à une simple succession de formats.',
          'La réutilisation éditoriale cherche à préserver le sens du propos tout en l’adaptant à des formats plus courts et à une lecture sur mobile.'
        ]
      },
      {
        heading: 'Distinguer ce qui est publié de ce qui est préparé',
        paragraphs: [
          'Des carrousels sont documentés comme publiés. Des scripts face caméra complètent le travail d’écriture, sans être confondus avec les contenus déjà tournés ou diffusés.',
          'Cette distinction entre les différentes étapes fait partie d’un récit de projet précis : elle rend visible le travail réalisé sans attribuer aux contenus un statut qu’ils n’ont pas.'
        ]
      }
    ]
  },
  ...growthArticles,
  ...businessArticles,
];

