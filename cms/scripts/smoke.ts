// Isolated integration test: never touches the deployment database or sends email.
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { getPayload } from 'payload'
import data from '../seed.json'

const dir = await mkdtemp(path.join(tmpdir(), 'clevr-cms-smoke-'))
process.env.PAYLOAD_SECRET = randomBytes(32).toString('hex')
process.env.CMS_SERVICE_KEY = randomBytes(32).toString('hex')
process.env.DATABASE_URI = 'file:' + path.join(dir, 'db.sqlite')
process.env.CMS_MEDIA_DIR = path.join(dir, 'media')
process.env.CMS_SCHEMA_PUSH = 'true'
process.env.CONTACT_TO_EMAILS = 'team@example.test'
process.env.CONTACT_ACKNOWLEDGEMENT = 'true'
const config = (await import('../payload.config')).default
const payload = await getPayload({ config })
try {
  const staff = await payload.create({ collection: 'users', data: { email: 'staff@example.test', password: randomBytes(16).toString('hex') } })
  const seed = data.posts[0]
  const post = await payload.create({ collection: 'posts', data: seed as never })
  const project = await payload.create({ collection: 'projects', data: data.projects[0] as never })
  assert.equal(post.status, 'published')
  assert.equal(project.status, 'published')
  const draft = await payload.update({ collection: 'posts', id: post.id, overrideAccess: false, user: staff, data: { status: 'draft' } })
  assert.equal(draft.status, 'draft')
  const visitorRequest = { headers: new Headers({}) }
  const serviceRequest = { headers: new Headers({ 'x-clevr-service-key': process.env.CMS_SERVICE_KEY! }) }
  await assert.rejects(() => payload.find({ collection: 'leads', overrideAccess: false, req: visitorRequest }))
  await assert.rejects(() => payload.create({ collection: 'posts', overrideAccess: false, req: serviceRequest, data: seed as never }))
  const lead = await payload.create({ collection: 'leads', overrideAccess: false, req: serviceRequest, data: { name: 'Example Prospect', email: 'visitor@example.test', message: 'Test inquiry only', status: 'converted' } })
  assert.equal(lead.status, 'new')
  const jobs = await payload.find({ collection: 'emails' })
  assert.equal(jobs.totalDocs, 2)
  assert.ok(jobs.docs.every(job => job.status === 'pending'))
  await payload.create({ collection: 'leads', overrideAccess: false, req: serviceRequest, data: { name: 'Example Prospect', email: 'visitor@example.test', message: 'Second inquiry' } as never })
  assert.equal((await payload.count({ collection: 'emails', where: { to: { equals: 'visitor@example.test' } } })).totalDocs, 1, 'one acknowledgement per address per day')
  assert.equal((await payload.count({ collection: 'emails', where: { to: { equals: 'team@example.test' } } })).totalDocs, 2, 'the team is notified of every inquiry')
  const written = { to: ' someone@example.test ', subject: 'Hello', body: 'Written by staff', status: 'sent', attempts: 4 }
  await assert.rejects(() => payload.create({ collection: 'emails', overrideAccess: false, req: visitorRequest, data: written as never }))
  await assert.rejects(() => payload.create({ collection: 'emails', overrideAccess: false, req: serviceRequest, data: written as never }))
  await assert.rejects(() => payload.create({ collection: 'emails', overrideAccess: false, user: staff, data: { ...written, to: 'a@example.test, b@example.test' } as never }))
  const outgoing = await payload.create({ collection: 'emails', overrideAccess: false, user: staff, data: written as never })
  assert.deepEqual([outgoing.to, outgoing.status, outgoing.attempts, outgoing.replyTo], ['someone@example.test', 'pending', 0, 'contact@clevr-agency.com'])
  const edited = await payload.update({ collection: 'emails', id: outgoing.id, overrideAccess: false, user: staff, data: { body: 'Changed' } })
  assert.equal(edited.body, 'Written by staff', 'a queued message cannot be rewritten')
  const comment = await payload.create({ collection: 'comments', overrideAccess: false, req: serviceRequest, data: { postSlug: seed.slug, name: 'Example Visitor', message: 'Test comment', status: 'approved' } })
  assert.equal(comment.status, 'pending')
  const moderated = await payload.update({ collection: 'comments', id: comment.id, overrideAccess: false, user: staff, data: { status: 'approved' } })
  assert.equal(moderated.status, 'approved')
  await payload.delete({ collection: 'projects', id: project.id, overrideAccess: false, user: staff })
  assert.equal((await payload.count({ collection: 'projects' })).totalDocs, 0)
  console.log('CMS smoke test passed: content CRUD, access, persistent leads, email queue, and moderation.')
} finally {
  await payload.destroy()
  await rm(dir, { recursive: true, force: true })
}

process.exit(0)
