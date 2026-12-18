// Translate editable CMS records into the website's existing content contract.
// Rendering, animations and design tokens remain owned by the public application.
import { getTopicId, getReadingMinutes } from './blog.js'
const values = rows => (rows ?? []).map(row => typeof row === 'string' ? row : row.value).filter(v => typeof v === 'string' && v.trim())
const rows = items => (items ?? []).map(value => ({value}))
const clean = value => Object.fromEntries(Object.entries(value ?? {}).filter(([k,v]) => k !== 'id' && v !== undefined && v !== null))
export const fileURL = (record, fallback) => record?.filename ? '/cms-media/' + encodeURIComponent(record.filename) : fallback || undefined
const isWebURL = value => typeof value === 'string' && /^https?:\/\//i.test(value)
const dateOnly = date => typeof date === 'string' ? date.slice(0,10) : ''

export function seedPost(post, sortOrder) {
  const {categoryId,readingMinutes,...original} = post
  return {...original,status:'published',original,sortOrder, tags:rows(post.tags),serviceIds:rows(post.serviceIds),
    publishedAt:post.publishedAt+'T12:00:00.000Z',
    sections:post.sections.map(s=>({...s,paragraphs:rows(s.paragraphs),items:rows(s.items)}))}
}
export function articleFromCMS(doc) {
  const original = doc.original ?? {}
  const article = {
    ...original,slug:doc.slug,title:doc.title,category:doc.category,excerpt:doc.excerpt,publishedAt:dateOnly(doc.publishedAt),
    updatedAt:doc.updatedAt && dateOnly(doc.updatedAt),tags:values(doc.tags),serviceIds:[...new Set(values(doc.serviceIds).map(id=>['analyse','amelioration'].includes(id)?'suivi-optimisation':id))],
    projectSlug:doc.projectSlug || undefined,image:fileURL(doc.coverUpload,doc.image),imageAlt:doc.imageAlt,
    imageCredit:doc.imageCredit?.name && isWebURL(doc.imageCredit.url) && isWebURL(doc.imageCredit.licenseUrl) ? clean(doc.imageCredit) : undefined,
    sources:(doc.sources??[]).filter(s=>s.label && /^https?:\/\//.test(s.href)).map(clean),
    sections:(doc.sections??[]).map(s=>({heading:s.heading,paragraphs:values(s.paragraphs),items:values(s.items)}))
  }
  // A new upload fills the existing cover frame rather than inheriting an old logo's fit.
  if (doc.coverUpload) { delete article.imageFit; delete article.imageBackground; delete article.imagePosition }
  return {...article,categoryId:getTopicId(article.category),readingMinutes:getReadingMinutes(article)}
}
function seedItem(item) {
  return {type:item.type,src:item.src,poster:item.poster,caption:item.caption,alt:item.alt,label:item.label}
}
export function seedProject(project, story, group, sortOrder) {
  return {
    original:project,slug:project.slug,name:project.name,headline:project.headline,summary:project.summary,status:'published',group,sortOrder,
    tags:rows(project.tags),paragraphs:rows(project.paragraphs),listingDescription:project.listing?.description,listingStatus:project.listing?.status,
    cover:project.listing?.cover,logo:project.brand?.logo?.src,logoAlt:project.brand?.logo?.alt,seoTitle:project.metadata?.title,seoDescription:project.metadata?.description,
    sections:project.sections.map(s=>({type:s.type,heading:s.heading,paragraphs:rows(s.paragraphs),items:(s.items??[]).map(seedItem),more:s.more ? {label:s.more.label,items:s.more.items.map(seedItem)}:undefined})),
    story:{intro:story.intro,challengeTitle:story.challenge.title,challengeParagraphs:rows(story.challenge.paragraphs),approachRows:story.approachRows.map(clean),approachClosing:story.approachClosing,
      takeawayTitle:story.takeaway.title,takeawayDelivered:story.takeaway.delivered,takeawayStatus:story.takeaway.status,takeawayNote:story.takeaway.note,
      ctaTitle:story.cta.title,ctaBody:story.cta.body,ctaLabel:story.cta.label}
  }
}
const mapItem = (doc,originals) => {
  const src=fileURL(doc.file,doc.src),poster=fileURL(doc.posterFile,doc.poster)
  if(!src)return null
  const original = originals.find(item=>item.src===src)??{}
  return {...original,type:doc.type,src,poster,caption:doc.caption||'',alt:doc.alt||doc.caption||'',label:doc.label||doc.caption||''}
}
export function projectFromCMS(doc) {
  const original=doc.original??{},originalSections=original.sections??[],originalItems=originalSections.flatMap(s=>[...(s.items??[]),...(s.more?.items??[])])
  const logo=fileURL(doc.logoUpload,doc.logo)
  const brand={background:original.brand?.background??'#f5f7f4',...(logo?{logo:{src:logo,alt:doc.logoAlt||doc.name}}:{placeholder:original.brand?.placeholder??{monogram:doc.name.slice(0,2).toUpperCase(),name:doc.name,label:doc.name,note:'Identité du projet'}})}
  const cover=fileURL(doc.coverUpload,doc.cover)||logo
  const story=doc.story??{}
  return {
    ...original,slug:doc.slug,pageKey:original.pageKey??doc.slug,name:doc.name,headline:doc.headline,summary:doc.summary,brand,tags:values(doc.tags),paragraphs:values(doc.paragraphs),
    metadata:{...original.metadata,title:doc.seoTitle||doc.name+' | Clevr Agency',description:doc.seoDescription||doc.summary},
    listing:doc.group!=='Non listé' ? {...original.listing,name:doc.name,description:doc.listingDescription||doc.headline,status:doc.listingStatus||values(doc.tags)[0]||'Projet Clevr',brand,cover} : null,
    sections:(doc.sections??[]).map(s=>({type:s.type,heading:s.heading,paragraphs:values(s.paragraphs),items:(s.items??[]).map(i=>mapItem(i,originalItems)).filter(Boolean),
      ...(s.more?.items?.length ? {more:{label:s.more.label||'Voir plus',items:s.more.items.map(i=>mapItem(i,originalItems)).filter(Boolean)}}:{})})),
    group:doc.group,sector:doc.sector?.length?doc.sector:undefined,sortOrder:doc.sortOrder??100,
    cmsStory:{
      ...(story.intro?{intro:story.intro}:{}),
      ...(story.challengeTitle||story.challengeParagraphs?.length?{challenge:{title:story.challengeTitle||'Le défi.',paragraphs:values(story.challengeParagraphs)}}:{}),
      ...(story.approachRows?.length?{approachRows:story.approachRows.map(clean)}:{}),
      ...(story.approachClosing?{approachClosing:story.approachClosing}:{}),
      ...(story.takeawayTitle||story.takeawayDelivered?{takeaway:{title:story.takeawayTitle||'Ce que ce travail apporte.',delivered:story.takeawayDelivered||doc.summary,status:story.takeawayStatus||values(doc.tags)[0],note:story.takeawayNote}}:{}),
      ...(story.ctaTitle&&story.ctaBody&&story.ctaLabel?{cta:{title:story.ctaTitle,body:story.ctaBody,label:story.ctaLabel}}:{})
    }
  }
}
