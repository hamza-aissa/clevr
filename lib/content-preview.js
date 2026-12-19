// New work is added to the CMS by a migration when the branch is deployed. Until then,
// the private preview (CLEVR_CONTENT_PREVIEW=1) merges the same records from the code,
// without touching the real CMS. Never enabled on the public site.
import { projects, projectGroups } from './projects.js'

const UPDATED = ['darkafe','archigora','electroshop','ishri','first-step-immobiliere','le-scandinave','laffa','remember-me','sg-creations','asia','defensy']
const REWRITTEN = ['darkafe','archigora','electroshop']
const REPLACED = { 'le-scandinave': 'L’application Nexus.' }
const key = item => item.src
// Deleted by a migration: hidden from the preview until it has run.
const DELETED = ['/content/portfolio/scandinave/le-scandinave.mp4']

export function withPendingContent(items) {
  const bySlug = new Map(items.map(project => [project.slug, project]))
  for (const slug of UPDATED) {
    const local = projects.find(project => project.slug === slug), current = bySlug.get(slug)
    const group = projectGroups.find(entry => entry.slugs.includes(slug))?.title
    if (!current) { bySlug.set(slug, { ...local, group }); continue }
    const known = new Set(current.sections.flatMap(section => [...(section.items ?? []), ...(section.more?.items ?? [])]).map(key))
    const added = local.sections.filter(section => section.type === 'deliverables' && section.heading !== REPLACED[slug])
      .map(section => ({ ...section, more: undefined, items: (section.items ?? []).filter(item => !known.has(key(item))) })).filter(section => section.items.length)
    const sections = current.sections.map(section => {
      if (REPLACED[slug] === section.heading) return local.sections.find(entry => entry.heading === section.heading)
      const index = added.findIndex(entry => entry.heading === section.heading)
      return index < 0 ? section : { ...section, items: [...(section.items ?? []), ...added.splice(index, 1)[0].items] }
    })
    const text = REWRITTEN.includes(slug) ? { headline: local.headline, tags: local.tags, summary: local.summary, paragraphs: local.paragraphs, group,
      listing: { ...current.listing, description: local.listing.description, status: local.listing.status } } : {}
    bySlug.set(slug, { ...current, ...text, sections: [...sections, ...added] })
  }
  const order = projectGroups.flatMap(entry => entry.slugs)
  const position = slug => { const index = order.indexOf(slug); return index < 0 ? order.length : index }
  return [...bySlug.values()].map(project => ({ ...project, sections: project.sections.map(section => section.items ? { ...section, items: section.items.filter(item => !DELETED.includes(key(item))) } : section) }))
    .sort((a, b) => position(a.slug) - position(b.slug))
}
