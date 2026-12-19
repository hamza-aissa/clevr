import * as migration_20261216_130708_initial from './20261216_130708_initial';
import * as migration_20261216_185753_homepage_newsletter from './20261216_185753_homepage_newsletter';
import * as migration_20261216_185900_agency_copy from './20261216_185900_agency_copy';
import * as migration_20261218_012910_homepage_media_settings from './20261218_012910_homepage_media_settings';
import * as migration_20261218_142106_project_sector from './20261218_142106_project_sector';
import * as migration_20261218_235900_new_work from './20261218_235900_new_work';
import * as migration_20261219_020000_lead_phone_and_article_copy from './20261219_020000_lead_phone_and_article_copy';
import * as migration_20261219_030000_articles_to_draft from './20261219_030000_articles_to_draft';
import * as migration_20261219_144832_lead_optional_email from './20261219_144832_lead_optional_email';
import * as migration_20261219_180000_remove_scandinave_video from './20261219_180000_remove_scandinave_video';

export const migrations = [
  {
    up: migration_20261216_130708_initial.up,
    down: migration_20261216_130708_initial.down,
    name: '20261216_130708_initial',
  },
  {
    up: migration_20261216_185753_homepage_newsletter.up,
    down: migration_20261216_185753_homepage_newsletter.down,
    name: '20261216_185753_homepage_newsletter',
  },
  {
    up: migration_20261216_185900_agency_copy.up,
    down: migration_20261216_185900_agency_copy.down,
    name: '20261216_185900_agency_copy',
  },
  {
    up: migration_20261218_012910_homepage_media_settings.up,
    down: migration_20261218_012910_homepage_media_settings.down,
    name: '20261218_012910_homepage_media_settings',
  },
  {
    up: migration_20261218_142106_project_sector.up,
    down: migration_20261218_142106_project_sector.down,
    name: '20261218_142106_project_sector',
  },
  {
    up: migration_20261218_235900_new_work.up,
    down: migration_20261218_235900_new_work.down,
    name: '20261218_235900_new_work',
  },
  {
    up: migration_20261219_020000_lead_phone_and_article_copy.up,
    down: migration_20261219_020000_lead_phone_and_article_copy.down,
    name: '20261219_020000_lead_phone_and_article_copy',
  },
  {
    up: migration_20261219_030000_articles_to_draft.up,
    down: migration_20261219_030000_articles_to_draft.down,
    name: '20261219_030000_articles_to_draft',
  },
  {
    up: migration_20261219_144832_lead_optional_email.up,
    down: migration_20261219_144832_lead_optional_email.down,
    name: '20261219_144832_lead_optional_email',
  },
  {
    up: migration_20261219_180000_remove_scandinave_video.up,
    down: migration_20261219_180000_remove_scandinave_video.down,
    name: '20261219_180000_remove_scandinave_video'
  },
];
