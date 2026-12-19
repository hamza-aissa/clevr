import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// The 13 launch articles were generated and never reviewed: they become drafts, nothing is deleted.
// While no article is published the website hides « Actualités » everywhere.
const slugs = [
  'archigora-deux-publics',
  'landalucci-en-images',
  'prolonger-une-prise-de-parole',
  'strategie-contenu-pme-croissance',
  'visibilite-commerce-local',
  'mesurer-performance-video',
  'contenu-demandes-qualifiees',
  'calendrier-editorial-pme',
  'proposition-valeur-communication',
  'video-fondateur-confiance',
  'formats-contenu-parcours-client',
  'decliner-video-contenus-utiles',
  'brief-creatif-entreprise',
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const slug of slugs) await db.run(sql`UPDATE \`posts\` SET \`status\` = 'draft' WHERE \`slug\` = ${slug};`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const slug of slugs) await db.run(sql`UPDATE \`posts\` SET \`status\` = 'published' WHERE \`slug\` = ${slug};`)
}
