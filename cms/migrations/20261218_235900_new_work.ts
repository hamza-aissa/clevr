import { type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-sqlite'

// New work of December 2026: two clients are added, and recent videos and photos join
// nine existing projects. Media already listed are not repeated, and texts are replaced
// only when nobody has edited the project since (same card status as before).
type Item = { type: string; src: string; poster?: string; caption?: string; alt?: string; label?: string }
type Section = { heading: string; items: Item[] }
type Update = { slug: string; sections: Section[]; previousStatus?: string; text?: Record<string, unknown> }

// The Nexus screens are replaced as a whole: new captures, in a chosen order.
const nexusScreens: Section = {
  "heading": "L’application Nexus.",
  "items": [
    {
      "type": "image",
      "src": "/content/portfolio/nexus/tableau-de-bord.webp",
      "alt": "Le tableau de bord de Nexus : revenu net du jour, espèces et carte",
      "caption": "Le tableau de bord",
      "label": "Le tableau de bord"
    },
    {
      "type": "image",
      "src": "/content/portfolio/nexus/finances.webp",
      "alt": "La page Insight de Nexus : revenu, profit net, marge et ticket moyen",
      "caption": "Les finances",
      "label": "Les finances"
    },
    {
      "type": "image",
      "src": "/content/portfolio/nexus/ajouter.webp",
      "alt": "Le formulaire de Nexus pour ajouter un revenu, une dépense ou un crédit",
      "caption": "Ajouter une transaction",
      "label": "Ajouter une transaction"
    },
    {
      "type": "image",
      "src": "/content/portfolio/nexus/enregistrements.webp",
      "alt": "La liste des enregistrements de la semaine dans Nexus",
      "caption": "Les enregistrements",
      "label": "Les enregistrements"
    },
    {
      "type": "image",
      "src": "/content/portfolio/nexus/evolution.webp",
      "alt": "Les graphiques de Nexus : chiffre d’affaires et dépenses par catégorie",
      "caption": "L’évolution du chiffre d’affaires",
      "label": "L’évolution du chiffre d’affaires"
    }
  ]
}

const create: Record<string, unknown>[] = [
  {
    "slug": "defensy",
    "name": "Defensy",
    "headline": "Un événement cybersécurité, en photos et en interviews.",
    "summary": "Defensy est une entreprise de cybersécurité. Clevr a photographié son événement et filmé quatre interviews, des conférences sur scène aux échanges dans la salle.",
    "status": "published",
    "group": "Formation & événementiel",
    "sortOrder": 13,
    "tags": [
      {
        "value": "Reportage réalisé"
      },
      {
        "value": "Photos et quatre interviews"
      },
      {
        "value": "Photo · Interviews · Événement"
      }
    ],
    "paragraphs": [
      {
        "value": "Defensy est une entreprise de cybersécurité. Clevr a photographié son événement et filmé quatre interviews, des conférences sur scène aux échanges dans la salle."
      },
      {
        "value": "Le reportage suit toute la journée : les intervenants, les démonstrations, les questions du public et la photo de groupe."
      }
    ],
    "listingDescription": "Le reportage photo et les interviews d’un événement cybersécurité.",
    "listingStatus": "Reportage réalisé",
    "cover": "/content/covers/defensy.svg",
    "logo": "/content/logos/defensy.svg",
    "logoAlt": "Logo de Defensy",
    "seoTitle": "Defensy | Clevr Agency",
    "seoDescription": "Reportage photo et interviews d’un événement cybersécurité pour Defensy, par Clevr Agency.",
    "sections": [
      {
        "type": "deliverables",
        "heading": "Les photos.",
        "paragraphs": [],
        "items": [
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc01020.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "La photo de groupe à la fin de l’événement"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00857.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Une conférence sur scène, devant un écran bleu"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc01016.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant présente iGider Strike"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00828.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant au micro, à côté de la scène"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00907.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant pendant sa démonstration"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00963.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Deux intervenants sur scène devant l’écran iGider"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00885.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant au micro devant sa présentation"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00942.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Une question posée depuis la salle"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00920.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant au micro"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00988.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Une démonstration de la plateforme sur grand écran"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00938.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Un intervenant s’adresse à la salle"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00889.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Une participante attentive"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00852.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "La scène vue de côté"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc01001.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "La salle pendant une présentation"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00865.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Les tables des participants"
          },
          {
            "type": "image",
            "src": "/content/portfolio/defensy/dsc00991.webp",
            "caption": "Defensy — photographie événementielle",
            "alt": "Une vue d’ensemble de la salle"
          }
        ]
      },
      {
        "type": "deliverables",
        "heading": "Les interviews.",
        "paragraphs": [],
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/defensy/interview-2.mp4",
            "poster": "/content/portfolio/defensy/interview-2-poster.jpg",
            "caption": "Defensy — interview 2",
            "alt": "Un participant interviewé devant le panneau Defensy",
            "label": "Defensy — interview 2"
          },
          {
            "type": "video",
            "src": "/content/portfolio/defensy/interview-4.mp4",
            "poster": "/content/portfolio/defensy/interview-4-poster.jpg",
            "caption": "Defensy — interview 4",
            "alt": "Un participant interviewé devant le panneau Defensy",
            "label": "Defensy — interview 4"
          },
          {
            "type": "video",
            "src": "/content/portfolio/defensy/interview-1.mp4",
            "poster": "/content/portfolio/defensy/interview-1-poster.jpg",
            "caption": "Defensy — interview 1",
            "alt": "Un participant interviewé devant le panneau Defensy",
            "label": "Defensy — interview 1"
          },
          {
            "type": "video",
            "src": "/content/portfolio/defensy/interview-3.mp4",
            "poster": "/content/portfolio/defensy/interview-3-poster.jpg",
            "caption": "Defensy — interview 3",
            "alt": "Un participant interviewé devant le panneau Defensy",
            "label": "Defensy — interview 3"
          }
        ]
      }
    ],
    "story": {
      "intro": "Defensy est une entreprise de cybersécurité.",
      "challengeTitle": "Le défi.",
      "challengeParagraphs": [
        {
          "value": "Defensy est une entreprise de cybersécurité. Clevr a photographié son événement et filmé quatre interviews, des conférences sur scène aux échanges dans la salle."
        }
      ],
      "approachRows": [
        {
          "title": "",
          "body": "Le reportage suit toute la journée : les intervenants, les démonstrations, les questions du public et la photo de groupe."
        }
      ],
      "approachClosing": "Le reportage suit toute la journée : les intervenants, les démonstrations, les questions du public et la photo de groupe.",
      "takeawayTitle": "Ce que ce travail apporte.",
      "takeawayDelivered": "Le reportage suit toute la journée : les intervenants, les démonstrations, les questions du public et la photo de groupe.",
      "takeawayStatus": "Reportage réalisé",
      "takeawayNote": "",
      "ctaTitle": "Votre projet est le prochain ?",
      "ctaBody": "Devis gratuit, réponse en moins de 24 h.",
      "ctaLabel": "Demander un devis gratuit"
    },
    "sector": ["evenements"]
  },
  {
    "slug": "asia",
    "name": "Asia",
    "headline": "25 ans racontés par ceux qui les ont vécus.",
    "summary": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ? Clevr a aussi réalisé le teaser du forum du 26 novembre 2025 à la Cité des sciences.",
    "status": "published",
    "group": "Formation & événementiel",
    "sortOrder": 14,
    "tags": [
      {
        "value": "Vidéos réalisées"
      },
      {
        "value": "Reel, version longue et teaser"
      },
      {
        "value": "Interviews · Tournage · Montage"
      }
    ],
    "paragraphs": [
      {
        "value": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ?"
      },
      {
        "value": "Un reel court donne le rythme, une version longue laisse la place aux réponses. Le teaser du forum du 26 novembre 2025, à la Cité des sciences, complète la série."
      }
    ],
    "listingDescription": "Un reel pour les 25 ans et le teaser du forum.",
    "listingStatus": "Vidéos réalisées",
    "cover": "/content/covers/asia.svg",
    "logo": "/content/logos/asia-clair.svg",
    "logoAlt": "Logo d’Asia",
    "seoTitle": "Asia | Clevr Agency",
    "seoDescription": "Un reel pour les 25 ans et le teaser du forum à la Cité des sciences, réalisés par Clevr Agency.",
    "sections": [
      {
        "type": "deliverables",
        "heading": "Les vidéos.",
        "paragraphs": [],
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/asia/25-ans-intro.mp4",
            "poster": "/content/portfolio/asia/25-ans-intro-poster.jpg",
            "caption": "25 ans — le reel",
            "alt": "Une jeune femme face caméra dans le reel des 25 ans",
            "label": "25 ans — le reel"
          },
          {
            "type": "video",
            "src": "/content/portfolio/asia/25-ans-complet.mp4",
            "poster": "/content/portfolio/asia/25-ans-complet-poster.jpg",
            "caption": "25 ans — la version longue",
            "alt": "Une enseignante de l’ESSAI pendant son interview",
            "label": "25 ans — la version longue"
          },
          {
            "type": "video",
            "src": "/content/portfolio/asia/teaser-forum.mp4",
            "poster": "/content/portfolio/asia/teaser-forum-poster.jpg",
            "caption": "Le teaser du forum",
            "alt": "Une image du teaser du forum à la Cité des sciences",
            "label": "Le teaser du forum"
          }
        ]
      }
    ],
    "story": {
      "intro": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ?",
      "challengeTitle": "Le défi.",
      "challengeParagraphs": [
        {
          "value": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ? Clevr a aussi réalisé le teaser du forum du 26 novembre 2025 à la Cité des sciences."
        }
      ],
      "approachRows": [
        {
          "title": "",
          "body": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ?"
        },
        {
          "title": "",
          "body": "Un reel court donne le rythme, une version longue laisse la place aux réponses. Le teaser du forum du 26 novembre 2025, à la Cité des sciences, complète la série."
        }
      ],
      "approachClosing": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ?",
      "takeawayTitle": "Ce que ce travail apporte.",
      "takeawayDelivered": "Pour les 25 ans, des visages de l’ESSAI répondent face caméra à une même question : qu’avez-vous appris ici ?",
      "takeawayStatus": "Vidéos réalisées",
      "takeawayNote": "",
      "ctaTitle": "Votre projet est le prochain ?",
      "ctaBody": "Devis gratuit, réponse en moins de 24 h.",
      "ctaLabel": "Demander un devis gratuit"
    },
    "sector": ["evenements"]
  }
]

const updates: Update[] = [
  {
    "slug": "darkafe",
    "sections": [
      {
        "heading": "Les vidéos.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-1-showroom.mp4",
            "poster": "/content/portfolio/darkafe/reel-1-showroom-poster.jpg",
            "caption": "Darkafé — le showroom",
            "alt": "Une cliente au téléphone dans le showroom Darkafé",
            "label": "Darkafé — le showroom"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-2-a-la-maison.mp4",
            "poster": "/content/portfolio/darkafe/reel-2-a-la-maison-poster.jpg",
            "caption": "Darkafé — à la maison",
            "alt": "Une femme sourit avec sa machine et son sac Darkafé",
            "label": "Darkafé — à la maison"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-3-le-reveil.mp4",
            "poster": "/content/portfolio/darkafe/reel-3-le-reveil-poster.jpg",
            "caption": "Darkafé — le réveil",
            "alt": "Un café coule dans une tasse rouge",
            "label": "Darkafé — le réveil"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-5-machines-pro.mp4",
            "poster": "/content/portfolio/darkafe/reel-5-machines-pro-poster.jpg",
            "caption": "Darkafé — les machines professionnelles",
            "alt": "Le présentateur derrière une machine à café professionnelle",
            "label": "Darkafé — les machines professionnelles"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-8-anti-calcaire.mp4",
            "poster": "/content/portfolio/darkafe/reel-8-anti-calcaire-poster.jpg",
            "caption": "Darkafé — le kit anti-calcaire",
            "alt": "Le présentateur explique l’entretien d’une machine rouge",
            "label": "Darkafé — le kit anti-calcaire"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-7-dosettes.mp4",
            "poster": "/content/portfolio/darkafe/reel-7-dosettes-poster.jpg",
            "caption": "Darkafé — les dosettes",
            "alt": "Le présentateur dans la boutique Darkafé",
            "label": "Darkafé — les dosettes"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-6-saeco-royal.mp4",
            "poster": "/content/portfolio/darkafe/reel-6-saeco-royal-poster.jpg",
            "caption": "Darkafé — capsules ou grains ?",
            "alt": "Le présentateur compare deux machines à café",
            "label": "Darkafé — capsules ou grains ?"
          },
          {
            "type": "video",
            "src": "/content/portfolio/darkafe/reel-4-distributeurs.mp4",
            "poster": "/content/portfolio/darkafe/reel-4-distributeurs-poster.jpg",
            "caption": "Darkafé — les distributeurs",
            "alt": "Le présentateur devant des distributeurs de boissons chaudes",
            "label": "Darkafé — les distributeurs"
          }
        ]
      }
    ],
    "previousStatus": "Production et montage en cours",
    "text": {
      "group": "Contenus & campagnes",
      "headline": "Le café, de la machine à la tasse.",
      "summary": "Darkafé vend du café, des machines et des accessoires. Clevr conçoit, écrit, tourne et monte ses reels : des scènes de vie et des explications simples, un sujet par vidéo.",
      "tags": [
        {
          "value": "Reels réalisés"
        },
        {
          "value": "Depuis octobre 2026"
        },
        {
          "value": "Conception · Scripts · Tournage · Montage"
        }
      ],
      "paragraphs": [
        {
          "value": "Darkafé vend du café, des machines et des accessoires. Clevr conçoit, écrit, tourne et monte ses reels : des scènes de vie et des explications simples, un sujet par vidéo."
        },
        {
          "value": "La série alterne deux registres : des petites histoires au showroom et à la maison, et des conseils face caméra sur les machines, les dosettes et l’entretien."
        }
      ],
      "listingDescription": "Huit reels, des machines professionnelles au café du matin.",
      "listingStatus": "Reels réalisés"
    }
  },
  {
    "slug": "archigora",
    "sections": [
      {
        "heading": "Les vidéos.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/archigora/reel-ads.mp4",
            "poster": "/content/portfolio/archigora/reel-ads-poster.jpg",
            "caption": "Archigora — la publicité",
            "alt": "Une jeune femme face caméra, sur fond bleu",
            "label": "Archigora — la publicité"
          },
          {
            "type": "video",
            "src": "/content/portfolio/archigora/reel-2.mp4",
            "poster": "/content/portfolio/archigora/reel-2-poster.jpg",
            "caption": "Archigora — théorie ou pratique ?",
            "alt": "Une jeune femme explique Archigora face caméra",
            "label": "Archigora — théorie ou pratique ?"
          }
        ]
      }
    ],
    "previousStatus": "Production en cours",
    "text": {
      "group": "Contenus & campagnes",
      "headline": "Une marketplace qui parle aux futurs architectes.",
      "summary": "Archigora met en relation des étudiants en architecture et des agences, autour de missions courtes et rémunérées. Clevr a écrit, tourné et monté ses premiers reels.",
      "tags": [
        {
          "value": "Premiers reels réalisés"
        },
        {
          "value": "Depuis octobre 2026"
        },
        {
          "value": "Stratégie · Scripting · Vidéo"
        }
      ],
      "paragraphs": [
        {
          "value": "Archigora met en relation des étudiants en architecture et des agences, autour de missions courtes et rémunérées. Clevr a écrit, tourné et monté ses premiers reels."
        },
        {
          "value": "Les scripts partent de ce que vivent les étudiants : la théorie apprise à l’école et l’expérience que demande le métier."
        }
      ],
      "listingDescription": "Deux reels pour expliquer la plateforme et lancer la liste d’attente.",
      "listingStatus": "Premiers reels réalisés"
    }
  },
  {
    "slug": "electroshop",
    "sections": [
      {
        "heading": "Les vidéos.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/electroshop/reel-1.mp4",
            "poster": "/content/portfolio/electroshop/reel-1-poster.jpg",
            "caption": "Electroshop — la présentation",
            "alt": "Une femme assise dans un fauteuil, dans un reel Electroshop",
            "label": "Electroshop — la présentation"
          },
          {
            "type": "video",
            "src": "/content/portfolio/electroshop/reel-2.mp4",
            "poster": "/content/portfolio/electroshop/reel-2-poster.jpg",
            "caption": "Electroshop — la visite",
            "alt": "Une cliente en chemise jaune découvre le showroom",
            "label": "Electroshop — la visite"
          },
          {
            "type": "video",
            "src": "/content/portfolio/electroshop/reel-3-nettoyage.mp4",
            "poster": "/content/portfolio/electroshop/reel-3-nettoyage-poster.jpg",
            "caption": "Electroshop — le nettoyage du four",
            "alt": "Un conseil face caméra dans le showroom Electroshop",
            "label": "Electroshop — le nettoyage du four"
          }
        ]
      }
    ],
    "previousStatus": "Préparation du tournage",
    "text": {
      "group": "Contenus & campagnes",
      "headline": "Donner envie de passer au showroom.",
      "summary": "Electroshop est un showroom d’électroménager à La Marsa. Clevr a préparé la stratégie et réalisé trois reels qui mettent le conseil en avant.",
      "tags": [
        {
          "value": "Trois reels réalisés"
        },
        {
          "value": "Depuis octobre 2026"
        },
        {
          "value": "Stratégie · Scripts · Tournage · Montage"
        }
      ],
      "paragraphs": [
        {
          "value": "Electroshop est un showroom d’électroménager à La Marsa. Clevr a préparé la stratégie et réalisé trois reels qui mettent le conseil en avant."
        },
        {
          "value": "Deux petites histoires présentent l’enseigne, un troisième reel montre comment entretenir son four."
        }
      ],
      "listingDescription": "Trois reels, entre humour et conseils.",
      "listingStatus": "Trois reels réalisés"
    }
  },
  {
    "slug": "ishri",
    "sections": [
      {
        "heading": "Les vidéos.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/ishri/meta-pixel.mp4",
            "poster": "/content/portfolio/ishri/meta-pixel-poster.jpg",
            "caption": "Ishri — le pixel Meta",
            "alt": "Le fondateur d’Ishri face caméra",
            "label": "Ishri — le pixel Meta"
          }
        ]
      }
    ]
  },
  {
    "slug": "first-step-immobiliere",
    "sections": [
      {
        "heading": "Les vidéos.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/first-step/choisir-son-agence.mp4",
            "poster": "/content/portfolio/first-step/choisir-son-agence-poster.jpg",
            "caption": "Bien choisir son agence",
            "alt": "Une présentation devant une villa avec piscine",
            "label": "Bien choisir son agence"
          }
        ]
      }
    ]
  },
  {
    "slug": "le-scandinave",
    "sections": [
      {
        "heading": "Le contenu social.",
        "items": [
          {
            "type": "video",
            "src": "/content/portfolio/scandinave/barber-pod.mp4",
            "poster": "/content/portfolio/scandinave/barber-pod-poster.jpg",
            "caption": "Le Scandinave — Barber pod",
            "alt": "Un barbier discute avec son client pendant la coupe",
            "label": "Le Scandinave — Barber pod"
          }
        ]
      }
    ]
  },
  {
    "slug": "laffa",
    "sections": [
      {
        "heading": "Les photos.",
        "items": [
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-10.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Un chapati grillé et ses frites"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-1.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Plusieurs plats Laffa sur une table en bois"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-11.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Un malfouf coupé en deux"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-9.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Un chapati servi avec sa sauce"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-8.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Un chapati vu de près"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-7.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Des frites en sauce"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-6.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Des frites et un chapati"
          },
          {
            "type": "image",
            "src": "/content/portfolio/laffa/photo-3.webp",
            "caption": "Laffa — photographie culinaire",
            "alt": "Le fromage fondu d’un chapati"
          }
        ]
      }
    ]
  },
  {
    "slug": "remember-me",
    "sections": [
      {
        "heading": "Les photographies.",
        "items": [
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00422.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Deux t-shirts Remember Me de dos, face au coucher du soleil"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00164.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un t-shirt Remember Me noir, éclairé en rouge dans un parking"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00348.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Le t-shirt blanc de face, le noir de dos, au soleil couchant"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00405.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple en t-shirts Remember Me, en fin de journée"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00391.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple marche en t-shirts Remember Me"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00440.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Une jeune femme sourit en t-shirt blanc Remember Me"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00392.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un homme en t-shirt noir sur fond de ciel bleu"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00397.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple regarde au loin, en fin de journée"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00429.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Une jeune femme en t-shirt blanc regarde l’objectif"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00401.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Le t-shirt blanc vu de près"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00374.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Le dos du t-shirt noir dans une rue"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00387.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple de dos sur une route"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00406.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple debout sur un chemin"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00407.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Un couple dans les herbes hautes"
          },
          {
            "type": "image",
            "src": "/content/portfolio/remember-me/dsc00419.webp",
            "caption": "Dexon — photographie du produit Remember Me",
            "alt": "Le dos du t-shirt blanc au coucher du soleil"
          }
        ]
      }
    ]
  },
  {
    "slug": "sg-creations",
    "sections": [
      {
        "heading": "Les photographies.",
        "items": [
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00485.webp",
            "caption": "SG Creations — photographie",
            "alt": "Deux hommes en chemises blanches au bord de la mer"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00516.webp",
            "caption": "SG Creations — photographie",
            "alt": "Un homme en chemise rose"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00506.webp",
            "caption": "SG Creations — photographie",
            "alt": "Une chemise kaki, manche relevée"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00519.webp",
            "caption": "SG Creations — photographie",
            "alt": "Une chemise bleu clair vue de près"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00532.webp",
            "caption": "SG Creations — photographie",
            "alt": "Un homme en chemise blanche et lunettes de soleil"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00503.webp",
            "caption": "SG Creations — photographie",
            "alt": "Une chemise kaki portée avec un pantalon blanc"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00499.webp",
            "caption": "SG Creations — photographie",
            "alt": "Le col d’une chemise blanche"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00512.webp",
            "caption": "SG Creations — photographie",
            "alt": "Les boutons d’une chemise rose"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00525.webp",
            "caption": "SG Creations — photographie",
            "alt": "Une chemise bleu clair, manche ajustée"
          },
          {
            "type": "image",
            "src": "/content/portfolio/sg-creations/dsc00484.webp",
            "caption": "SG Creations — photographie",
            "alt": "Deux silhouettes en chemises blanches"
          }
        ]
      }
    ]
  }
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const find = async (slug: string) => (await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 0, req })).docs[0] as any
  for (const data of create) {
    if (await find(data.slug as string)) continue
    await payload.create({ collection: 'projects', data: data as never, req })
  }
  for (const update of updates) {
    const project = await find(update.slug)
    if (!project) continue
    const sections = [...(project.sections ?? [])]
    const known = new Set(sections.flatMap((section: any) => [...(section.items ?? []), ...(section.more?.items ?? [])]).map((item: any) => item.src))
    for (const { heading, items } of update.sections) {
      const missing = items.filter(item => !known.has(item.src))
      if (!missing.length) continue
      const index = sections.findIndex((section: any) => section.heading === heading)
      if (index < 0) sections.push({ type: 'deliverables', heading, items: missing })
      else sections[index] = { ...sections[index], items: [...(sections[index].items ?? []), ...missing] }
    }
    if (update.slug === 'le-scandinave') {
      const index = sections.findIndex((section: any) => section.heading === nexusScreens.heading)
      const section = { type: 'deliverables', heading: nexusScreens.heading, paragraphs: index < 0 ? [] : sections[index].paragraphs, items: nexusScreens.items }
      if (index < 0) sections.push(section)
      else sections[index] = section
    }
    const text = update.text && project.listingStatus === update.previousStatus ? update.text : {}
    await payload.update({ collection: 'projects', id: project.id, data: { ...text, sections } as never, req })
  }
}

// Content only: nothing is removed automatically.
export async function down(_: MigrateDownArgs): Promise<void> {}
