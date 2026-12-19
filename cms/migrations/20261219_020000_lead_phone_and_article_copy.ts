import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// 1. Two optional answers of the contact form are stored with each request.
// 2. Internal notes of caution are removed from five articles, and a typo from the key figures.
//    A text is replaced only where the old wording is still there: edits made in the CMS are kept.
const paragraphs: [string, string][] = [
  ["La production est en cours, avec une partie des vidéos en montage. Le travail éditorial et l’état d’avancement restent ainsi clairement distincts.",
   "Les premiers reels sont écrits, tournés et montés. Ils partent de ce que vivent les étudiants : la théorie apprise à l’école et l’expérience que demande le métier."],
  ["La stratégie guidait ainsi l’écriture et la préparation des contenus. Le film présenté dans le portfolio est la réalisation issue de ce travail.",
   "La stratégie a guidé l’écriture et la préparation. Le film Qamraya, à voir dans nos réalisations, en est le résultat."],
  ["Des carrousels sont documentés comme publiés. Des scripts face caméra complètent le travail d’écriture, sans être confondus avec les contenus déjà tournés ou diffusés.",
   "Le carrousel pose les idées clés, à lire à son rythme. Le reel apporte la voix, le ton et la présence de Marwen Riahi."],
  ["Cette distinction entre les différentes étapes fait partie d’un récit de projet précis : elle rend visible le travail réalisé sans attribuer aux contenus un statut qu’ils n’ont pas.",
   "Les deux partent du même sujet. On choisit le format selon ce qu’il faut faire comprendre, et chaque contenu garde son propre rôle."],
  ["La preuve doit rester proportionnée à ce qui a réellement été réalisé. Un prototype n’est pas un produit déployé et une intention de campagne n’est pas un résultat commercial. Cette précision protège la crédibilité du contenu.",
   "Montrez ce que vous avez vraiment fait, avec des exemples précis. C’est ce qui rend votre contenu crédible."],
  ["Dans le travail documenté pour Ishri, la parole du fondateur complète les contenus qui expliquent la plateforme aux vendeurs. Elle s’inscrit dans une direction éditoriale ; elle ne constitue pas, à elle seule, une preuve de résultats commerciaux.",
   "Pour Ishri, par exemple, la parole du fondateur complète les reels qui expliquent la plateforme aux vendeurs."],
  ["Ces retours ne garantissent pas davantage de demandes, mais ils permettent d’améliorer progressivement la précision de votre présentation et la préparation des échanges.",
   "Ces retours vous aident à améliorer peu à peu votre présentation et à mieux préparer les échanges."],
]
const headings: [string, string][] = [
  ["Distinguer ce qui est publié de ce qui est préparé", "Le carrousel et le reel se complètent"],
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`leads\` ADD \`phone\` text;`)
  await db.run(sql`ALTER TABLE \`leads\` ADD \`source\` text;`)
  for (const [before, after] of paragraphs) {
    await db.run(sql`UPDATE \`posts_sections_paragraphs\` SET \`value\` = replace(\`value\`, ${before}, ${after}) WHERE instr(\`value\`, ${before}) > 0;`)
  }
  for (const [before, after] of headings) {
    await db.run(sql`UPDATE \`posts_sections\` SET \`heading\` = ${after} WHERE \`heading\` = ${before};`)
  }
  await db.run(sql`UPDATE \`homepage_metrics\` SET \`label\` = 'Vues générées' WHERE \`label\` = 'Vues générés';`)
}

// The previous wording is not restored: only the columns are removed.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`leads\` DROP COLUMN \`phone\`;`)
  await db.run(sql`ALTER TABLE \`leads\` DROP COLUMN \`source\`;`)
}
