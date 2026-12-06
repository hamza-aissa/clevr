import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const routesDirectory = join(process.cwd(), 'legacy', 'routes');
const projectDirectory = resolve(process.cwd(), 'legacy/project-pages');
const routePattern = /^[a-z0-9-]+\.html$/;

const footerVariants = {
  home: 'home',
  work: 'work',
  about: 'about',
  news: 'news',
  contact: 'contact'
};

function decodeHtmlEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

function getTagAttribute(tag, attribute) {
  const match = tag.match(new RegExp(`\\b${attribute}\\s*=\\s*(["'])(.*?)\\1`, 'i'));
  return match ? decodeHtmlEntities(match[2]) : '';
}

function resolvePageSource(route) {
  if (!routePattern.test(route)) return null;

  const routePath = join(routesDirectory, route);
  if (!existsSync(routePath)) return null;

  const routeHtml = readFileSync(routePath, 'utf8');
  const projectSource = routeHtml.match(/<!--\s*clevr:project-source:([a-z0-9-]+\.html)\s*-->/i)?.[1];
  if (!projectSource) return routeHtml;

  const projectPath = resolve(projectDirectory, projectSource);
  if (!projectPath.startsWith(`${projectDirectory}/`) || !existsSync(projectPath)) return null;
  return readFileSync(projectPath, 'utf8');
}

export function getLegacyRoutes() {
  return readdirSync(routesDirectory).filter(file => routePattern.test(file));
}

export function getLegacyPage(route) {
  const html = resolvePageSource(route);
  if (!html) return null;

  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  if (!body) return null;

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const descriptionTag = html.match(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/i)?.[0] ?? '';
  const description = getTagAttribute(descriptionTag, 'content');
  const pageType = body.match(/<main\b[^>]*\bdata-page=["']([^"']+)["']/i)?.[1] ?? '';

  return {
    body,
    description,
    footerVariant: footerVariants[pageType] ?? 'project',
    title: decodeHtmlEntities(title ?? 'Clevr Agency')
  };
}
