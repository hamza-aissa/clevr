import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// Update existing editorial records as well as their original JSON fallbacks.
// No leads, subscribers, internal notes or user records are touched.
const replacements: [string, string][] = [
  [
    "Avant de lancer Clevr, Chedly a réalisé",
    "L’équipe Clevr a réalisé"
  ],
  [
    "pour lequel Chedly a créé des formats courts avant le lancement de Clevr",
    "pour lequel l’équipe Clevr a créé des formats courts"
  ],
  [
    "Cette référence appartient au parcours du fondateur avant la création de l’agence. Elle témoigne d’une expérience de création de contenu pour le secteur de la formation, avec un périmètre ciblé sur la présence sociale de l’établissement.",
    "Cette référence présente notre expérience de création de contenu pour le secteur de la formation, avec un périmètre ciblé sur la présence sociale de l’établissement."
  ],
  [
    "Cette référence appartient au parcours du fondateur.",
    "Cette référence présente notre travail dans le secteur de la formation."
  ],
  [
    "Une réalisation personnelle de Chedly ; cette référence ne constitue pas un partenariat institutionnel de Clevr.",
    "Cette captation ne constitue pas un partenariat institutionnel avec l’organisateur."
  ],
  [
    "Il s’agit d’une réalisation personnelle de Chedly, et non d’un partenariat institutionnel de Clevr.",
    "Cette captation ne constitue pas un partenariat institutionnel avec l’organisateur."
  ],
  [
    "Réalisation personnelle de Chedly.",
    "Captation événementielle."
  ],
  [
    "Réalisation de Chedly",
    "Captation événementielle"
  ],
  [
    "Réalisation du fondateur",
    "Création de contenu"
  ],
  [
    "Avant le lancement de Clevr",
    "Formats courts pour les réseaux sociaux"
  ],
  [
    "Parcours du fondateur",
    "Formation & événementiel"
  ],
  [
    "Premier client de Chedly",
    "Premier client de Clevr"
  ],
  [
    "premier client de Chedly",
    "premier client de Clevr"
  ],
  [
    "Une expérience du fondateur.",
    "Des contenus pour la formation."
  ],
  [
    "Deux reels sont mentionnés dans les archives, avant le lancement de Clevr.",
    "Deux reels sont mentionnés dans les archives du projet."
  ],
  [
    "cette réalisation du fondateur",
    "ce projet de création de contenu"
  ],
  [
    "réalisée par Chedly",
    "réalisée par l’équipe Clevr"
  ],
  [
    "Chedly a encouragé",
    "L’équipe Clevr a encouragé"
  ],
  [
    "Chedly a créé",
    "L’équipe Clevr a créé"
  ],
  [
    "Chedly a réalisé",
    "L’équipe Clevr a réalisé"
  ],
  [
    "Chedly a conçu",
    "L’équipe Clevr a conçu"
  ],
  [
    "Chedly a proposé",
    "L’équipe Clevr a proposé"
  ],
  [
    "décrite comme fonctionnelle par Chedly",
    "décrite comme fonctionnelle par notre équipe"
  ]
]
const columns: Record<string,string[]> = {
  "posts_tags": [
    "value"
  ],
  "posts_service_ids": [
    "value"
  ],
  "posts_sources": [
    "label",
    "href"
  ],
  "posts_sections_paragraphs": [
    "value"
  ],
  "posts_sections_items": [
    "value"
  ],
  "posts_sections": [
    "heading"
  ],
  "posts": [
    "slug",
    "status",
    "title",
    "category",
    "excerpt",
    "published_at",
    "project_slug",
    "image",
    "image_alt",
    "image_credit_name",
    "image_credit_url",
    "image_credit_license_url",
    "original"
  ],
  "projects_tags": [
    "value"
  ],
  "projects_paragraphs": [
    "value"
  ],
  "projects_sections_paragraphs": [
    "value"
  ],
  "projects_sections_items": [
    "type",
    "src",
    "poster",
    "caption",
    "alt",
    "label"
  ],
  "projects_sections_more_items": [
    "type",
    "src",
    "poster",
    "caption",
    "alt",
    "label"
  ],
  "projects_sections": [
    "type",
    "heading",
    "more_label"
  ],
  "projects_story_challenge_paragraphs": [
    "value"
  ],
  "projects_story_approach_rows": [
    "title",
    "body",
    "note"
  ],
  "projects": [
    "slug",
    "status",
    "name",
    "headline",
    "summary",
    "group",
    "listing_description",
    "listing_status",
    "cover",
    "logo",
    "logo_alt",
    "seo_title",
    "seo_description",
    "story_intro",
    "story_challenge_title",
    "story_approach_closing",
    "story_takeaway_title",
    "story_takeaway_delivered",
    "story_takeaway_status",
    "story_takeaway_note",
    "story_cta_title",
    "story_cta_body",
    "story_cta_label",
    "original"
  ]
}

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const [table, names] of Object.entries(columns)) {
    for (const name of names) {
      const field = sql.identifier(name)
      for (const [before, after] of replacements) {
        await db.run(sql`UPDATE ${sql.identifier(table)} SET ${field} = replace(${field}, ${before}, ${after}) WHERE instr(${field}, ${before}) > 0`)
      }
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Retain editorial copy on schema rollback so later content edits are preserved.
}
