import { caseStudies } from '../content/case-studies.js';
import { projectResults } from '../content/project-results.js';
import { projectNarratives } from '../content/project-narratives.js';
import { getProjectVisual } from '../content/project-visuals.js';
import { getProjectResultEvidence } from '../content/project-result-evidence.js';
import { projectApproachCopy } from '../content/project-approach-copy.js';

// Provisional (invented) figures are never shown on the public site: only
// results marked isPlaceholder: false, with a period and a source, appear.
function verified(entry) {
  return entry && !entry.isPlaceholder ? entry : undefined;
}

export function getProjectInquiryHref(project) {
  return `/contact?project=${encodeURIComponent(project.slug)}`;
}

export function getCaseStudy(project) {
  const editorial = {
    ...(caseStudies[project.slug] ?? (project.slug === 'archinest' ? caseStudies.archigora : {})),
    ...projectNarratives[project.slug],
  };
  const items = project.sections.flatMap(section => section.items ?? []);
  const hero = items.find(item => item.type === 'video' && item.poster) ?? items.find(item => item.type === 'image') ?? null;
  const intro = editorial?.intro ?? project.summary.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.[0]?.trim() ?? project.summary;
  const sections = project.sections ?? [];
  const mediaSections = sections.filter(section => section.type === 'deliverables');
  const frameNotes = sections.filter(section => section.type === 'result').flatMap(section => section.paragraphs ?? []);
  const fallbackDelivered = project.paragraphs.find(paragraph => paragraph !== project.summary) ?? project.summary;
  const takeaway = editorial?.takeaway ? {
    ...editorial.takeaway,
    delivered: editorial.takeaway.delivered ?? editorial.delivered ?? fallbackDelivered,
    status: editorial.takeaway.status ?? project.tags[0],
  } : (editorial?.delivered ? {
    title: 'Ce que ce travail apporte.',
    delivered: editorial.delivered,
    status: project.tags[0],
    note: frameNotes.join(' '),
  } : {
    title: 'Ce que ce travail apporte.',
    delivered: fallbackDelivered,
    status: project.tags[0],
    note: frameNotes.join(' '),
  });
  const challenge = editorial?.challenge ?? { title: 'Le défi.', paragraphs: [project.summary] };
  const approach = project.paragraphs.filter(paragraph => paragraph !== project.summary);
  const normalize = text => text.replace(/\s+/g, ' ').trim().toLocaleLowerCase('fr');
  const existingCopy = [intro, ...challenge.paragraphs, ...(editorial.decisions?.map(decision => decision.body) ?? approach)].map(normalize);
  const conclusion = [...new Set([takeaway.delivered, ...frameNotes, takeaway.note].filter(Boolean))]
    .filter(paragraph => paragraph !== 'Cette référence présente les éléments documentés pour la mission.')
    .filter((paragraph, index, paragraphs) => {
      const text = normalize(paragraph);
      return !existingCopy.some(copy => copy.includes(text))
        && !paragraphs.some((other, otherIndex) => otherIndex !== index && normalize(other).includes(text)
          && (normalize(other) !== text || otherIndex < index));
    });
  const approachCopy = projectApproachCopy[project.slug];
  const approachRows = (editorial.decisions ?? approach.map(body => ({ title: '', body })))
    .map((decision, index, decisions) => ({
      title: decision.title,
      body: approachCopy?.bodies?.[index] ?? decision.body,
      note: index === decisions.length - 1 ? approachCopy?.note : undefined,
    }));
  return {
    ...editorial,
    intro,
    hero,
    visual: getProjectVisual(project),
    results: verified(projectResults[project.slug]),
    resultEvidence: verified(getProjectResultEvidence(project)) ?? null,
    mediaSections,
    frameNotes: [...frameNotes, takeaway.note].filter(Boolean).length
      ? [...frameNotes, takeaway.note].filter(Boolean)
      : ['Cette référence présente les éléments documentés pour la mission.'],
    takeaway,
    challenge,
    approach,
    approachConclusion: conclusion,
    approachRows,
    approachClosing: approachCopy?.closing ?? takeaway.delivered,
    inquiryHref: getProjectInquiryHref(project),
    cta: editorial?.cta ?? { title: 'Vous avez un projet à construire ?', body: `Vous avez découvert notre contribution pour ${project.name}. Parlons maintenant de votre activité et de ce que vous aimeriez créer.`, label: 'Parlons de votre projet' },
    ...(project.cmsStory ?? {}),
  };
}
