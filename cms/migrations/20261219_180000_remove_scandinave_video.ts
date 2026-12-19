import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// This video was not made by Clevr: it leaves the project, and its files leave the website.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`DELETE FROM \`projects_sections_items\` WHERE \`src\` = '/content/portfolio/scandinave/le-scandinave.mp4';`)
}

// Nothing to restore: the files no longer exist on the website.
export async function down(_args: MigrateDownArgs): Promise<void> {}
