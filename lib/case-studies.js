import { caseStudies } from '../content/case-studies.js';
import { projectResults } from '../content/project-results.js';
import { projectNarratives } from '../content/project-narratives.js';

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
  return {
    ...editorial,
    intro,
    hero,
    results: projectResults[project.slug],
    takeaway: editorial?.takeaway ? {
      ...editorial.takeaway,
      status: editorial.takeaway.status ?? project.tags[0],
    } : (editorial?.delivered ? {
      title: 'Ce que ce travail apporte.',
      delivered: editorial.delivered,
      status: project.tags[0],
      note: project.sections.filter(section => section.type === 'result').flatMap(section => section.paragraphs).join(' '),
    } : null),
    challenge: editorial?.challenge ?? { title: 'Le défi.', paragraphs: [project.summary] },
    approach: project.paragraphs.filter(paragraph => paragraph !== project.summary),
    inquiryHref: getProjectInquiryHref(project),
    cta: editorial?.cta ?? { title: 'Vous avez un projet à construire ?', body: `Vous avez découvert notre contribution pour ${project.name}. Parlons maintenant de votre activité et de ce que vous aimeriez créer.`, label: 'Parlons de votre projet' },
  };
}
