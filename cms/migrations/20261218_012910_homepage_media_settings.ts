import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`homepage_reels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`src\` text,
  	\`video_id\` integer,
  	\`poster\` text,
  	\`poster_file_id\` integer,
  	FOREIGN KEY (\`video_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`poster_file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_reels_order_idx\` ON \`homepage_reels\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_reels_parent_id_idx\` ON \`homepage_reels\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_reels_video_idx\` ON \`homepage_reels\` (\`video_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_reels_poster_file_idx\` ON \`homepage_reels\` (\`poster_file_id\`);`)
  await db.run(sql`CREATE TABLE \`homepage_creations\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`type\` text DEFAULT 'image' NOT NULL,
  	\`src\` text,
  	\`file_id\` integer,
  	\`alt\` text,
  	FOREIGN KEY (\`file_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`homepage\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`homepage_creations_order_idx\` ON \`homepage_creations\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`homepage_creations_parent_id_idx\` ON \`homepage_creations\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`homepage_creations_file_idx\` ON \`homepage_creations\` (\`file_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`homepage_reels\`;`)
  await db.run(sql`DROP TABLE \`homepage_creations\`;`)
}
