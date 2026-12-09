import project0 from '../content/projects/apex.js';
import project1 from '../content/projects/archigora.js';
import project2 from '../content/projects/archinest.js';
import project3 from '../content/projects/clevr-nexus-prototype.js';
import project4 from '../content/projects/darkafe.js';
import project5 from '../content/projects/electroshop.js';
import project6 from '../content/projects/first-step-immobiliere.js';
import project7 from '../content/projects/forum-orientation-oit.js';
import project8 from '../content/projects/idium.js';
import project9 from '../content/projects/ishri.js';
import project10 from '../content/projects/laffa.js';
import project11 from '../content/projects/landalucci.js';
import project12 from '../content/projects/le-cercle-ibiza.js';
import project13 from '../content/projects/le-scandinave-contenu.js';
import project14 from '../content/projects/le-scandinave-systeme-v1.js';
import project15 from '../content/projects/marwen-riahi.js';
import project16 from '../content/projects/melkart.js';
import project17 from '../content/projects/porto.js';
import project18 from '../content/projects/remember-me.js';
import project19 from '../content/projects/scandinave.js';
import project20 from '../content/projects/sg-creations.js';

export const projects = [
  project0,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  project7,
  project8,
  project9,
  project10,
  project11,
  project12,
  project13,
  project14,
  project15,
  project16,
  project17,
  project18,
  project19,
  project20
];

export function getProject(slug) {
  return projects.find(project => project.slug === slug) ?? null;
}

export const projectGroups = [
  {
    "title": "Contenus & campagnes",
    "slugs": [
      "marwen-riahi",
      "ishri",
      "laffa",
      "first-step-immobiliere",
      "remember-me",
      "landalucci",
      "porto",
      "apex",
      "sg-creations"
    ]
  },
  {
    "title": "Stratégie & projets en cours",
    "slugs": [
      "darkafe",
      "archigora",
      "electroshop",
      "le-cercle-ibiza"
    ]
  },
  {
    "title": "Solutions digitales",
    "slugs": [
      "clevr-nexus-prototype",
      "le-scandinave-systeme-v1"
    ]
  },
  {
    "title": "Parcours du fondateur",
    "slugs": [
      "idium",
      "le-scandinave-contenu",
      "forum-orientation-oit"
    ]
  },
  {
    "title": "Partenariats & transmission",
    "slugs": [
      "melkart"
    ]
  }
];
