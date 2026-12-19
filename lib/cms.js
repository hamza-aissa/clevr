// Server-only HTTP client. Never import this module from a client component.
import { withCoverTones } from '../content/article-covers.js'
import { blogPosts } from './blog.js'
import { projects, projectGroups } from './projects.js'
import { withPendingContent } from './content-preview.js'
import { articleFromCMS, projectFromCMS, fileURL } from './cms-model.js'

export function cmsEnabled(env=process.env) { return Boolean(env.CMS_INTERNAL_URL && env.CMS_SERVICE_KEY) }
export async function cmsRequest(endpoint, options={}, env=process.env) {
  if (!cmsEnabled(env)) throw new Error('CMS not configured')
  const response=await fetch(new URL(endpoint,env.CMS_INTERNAL_URL), {
    ...options,cache:'no-store',signal:options.signal??AbortSignal.timeout(10000),
    headers:{...options.headers,'x-clevr-service-key':env.CMS_SERVICE_KEY,...(options.body ? {'Content-Type':'application/json'}:{})}
  })
  if(!response.ok) throw new Error('CMS request failed: '+response.status)
  return response.json()
}
async function listPublished(collection, where={}) {
  const docs=[]
  for(let page=1;page<=100;page++) {
    const params=new URLSearchParams({limit:'100',page:String(page),depth:'2','where[status][equals]':'published',...where})
    const result=await cmsRequest('/api/'+collection+'?'+params)
    if(!Array.isArray(result.docs))throw new Error('Invalid CMS list')
    docs.push(...result.docs)
    if(!result.hasNextPage)return docs
  }
  throw new Error('CMS pagination limit exceeded')
}
// French punctuation never starts a line: its space does not break.
const typographic=text=>typeof text==='string'?text.replace(/ ([:;?!%»])/g,'\u00a0$1'):text
export async function getPublishedBlogPosts() {
  const posts=cmsEnabled()?(await listPublished('posts',{sort:'-publishedAt,sortOrder'})).map(articleFromCMS):blogPosts
  return withCoverTones(posts).map(post=>({...post,title:typographic(post.title),excerpt:typographic(post.excerpt)}))
}
export async function getPublishedBlogPost(slug) { return (await getPublishedBlogPosts()).find(p=>p.slug===slug)??null }
// Archinest was renamed Archigora: its old page redirects (next.config.js).
const isCurrent=project=>project.slug!=='archinest'
export async function getPublishedProjects() {
  if(!cmsEnabled())return projects.filter(isCurrent)
  const stored=(await listPublished('projects',{sort:'sortOrder'})).map(projectFromCMS)
  const items=(process.env.CLEVR_CONTENT_PREVIEW==='1'?withPendingContent(stored):stored).filter(isCurrent)
  const all=new Set(items.map(p=>p.slug))
  return items.map(p=>({...p,next:p.next&&all.has(p.next.href.split('/').pop())?p.next:null}))
}
export async function getPublishedProject(slug) { return (await getPublishedProjects()).find(p=>p.slug===slug)??null }
export function getListedProjects(items) {
  if(!cmsEnabled())return projectGroups.flatMap(g=>g.slugs).map(slug=>items.find(p=>p.slug===slug)).filter(Boolean)
  return items.filter(p=>p.listing)
}
export async function submitLead({email,...details}) { await cmsRequest('/api/leads',{method:'POST',body:JSON.stringify(email?{...details,email}:details)}) }

export async function getHomepageContent() {
  const [{ homeMetrics, homeArticleSlugs }, posts] = await Promise.all([import('../content/home.js'), getPublishedBlogPosts()])
  const settings = cmsEnabled() ? await cmsRequest('/api/globals/homepage?depth=1') : null
  const selected = settings?.featuredArticles ? ['one','two','three'].map(key => settings.featuredArticles[key]).map(item => typeof item === 'object' && item ? posts.find(post => post.slug === item.slug) : null).filter(Boolean) : []
  const defaults = homeArticleSlugs.map(slug => posts.find(post => post.slug === slug)).filter(Boolean)
  const articles = [...new Map([...selected,...defaults,...posts].map(post => [post.slug,post])).values()].slice(0,3)
  // Carousel and "Voir nos créations" visuals chosen in the CMS; an empty list keeps the site defaults.
  const reels = (settings?.reels ?? []).map(row => ({ label: row.label, src: fileURL(row.video, row.src), poster: fileURL(row.posterFile, row.poster) })).filter(reel => reel.src)
  const creations = (settings?.creations ?? []).map(row => ({ type: row.type === 'video' ? 'video' : 'image', src: fileURL(row.file, row.src), alt: row.alt || '' })).filter(item => item.src)
  return {
    metrics: Array.isArray(settings?.metrics) && settings.metrics.length === 3 ? settings.metrics : homeMetrics,
    articles,
    reels: reels.length ? reels : null,
    creations: creations.length ? creations : null,
  }
}

export async function subscribeToNewsletter(email, source, consentText) {
  const params = new URLSearchParams({'where[email][equals]':email,limit:'1',depth:'0'})
  const existing = await cmsRequest('/api/subscribers?'+params)
  const data = {email,source,consentText,consentedAt:new Date().toISOString(),status:'subscribed'}
  if(existing.docs?.[0]) {
    if(existing.docs[0].status !== 'subscribed') await cmsRequest('/api/subscribers/'+existing.docs[0].id,{method:'PATCH',body:JSON.stringify(data)})
    return
  }
  try { await cmsRequest('/api/subscribers',{method:'POST',body:JSON.stringify(data)}) }
  catch(error) {
    // Concurrent signups for the same email must still produce a successful response.
    const result = await cmsRequest('/api/subscribers?'+params)
    if(!result.docs?.some(doc=>doc.status==='subscribed'))throw error
  }
}
