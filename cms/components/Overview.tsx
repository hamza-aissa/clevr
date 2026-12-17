import type { Payload } from 'payload'
export default async function Overview({ payload, user }: { payload: Payload; user?: unknown }) {
  if (!payload || !user) return null
  const count = async (collection: 'leads' | 'comments' | 'posts' | 'projects' | 'emails', status?: string) => {
    const response = await payload.count({ collection, ...(status ? { where: { status: { equals: status } } } : {}) })
    return response.totalDocs
  }
  const metrics = await Promise.all([
    count('leads', 'new'), count('comments', 'pending'), count('posts', 'published'), count('projects', 'published'), count('emails', 'failed')
  ])
  return <section className="clevr-overview"><h2>Vue d’ensemble</h2><div className="clevr-metrics">
    {['Nouvelles demandes', 'Commentaires à modérer', 'Articles publiés', 'Projets publiés', 'E-mails en échec'].map((label, i) => <article className="clevr-metric" key={label}><span>{label}</span><strong>{metrics[i]}</strong></article>)}
  </div><a className="clevr-compose" href="/admin/collections/emails/create">Écrire un e-mail</a></section>
}
