import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));
const header = readFileSync(resolve(root, 'src/components/site-header.html'), 'utf8').trim();
const footers = Object.fromEntries(
  ['about', 'contact', 'home', 'news', 'project', 'work'].map(name => [
    name,
    readFileSync(resolve(root, `src/components/footers/${name}.html`), 'utf8').trim()
  ])
);
const pages = readdirSync(root)
  .filter(file => file.endsWith('.html'))
  .map(file => [file.slice(0, -5), resolve(root, file)]);

export default defineConfig({
  plugins: [{
    name: 'clevr-classic-script-entry',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const projectSource = html.match(/<!-- clevr:project-source:([a-z0-9-]+\.html) -->/)?.[1];
        if (projectSource) {
          html = readFileSync(resolve(root, 'src/pages/projects', projectSource), 'utf8');
        }
        const page = html.match(/<main\b[^>]*\bdata-page="([^"]+)"/)?.[1];
        const footer = footers[page] || footers.project;
        return html
          .replace('<!-- clevr:header -->', header)
          .replace('<!-- clevr:footer -->', footer)
          .replace(
            /<script\b(?=[^>]*\bsrc=["']app\.js(?:\?[^"']*)?["'])[^>]*>\s*<\/script>/g,
            '<script type="module" src="/src/main.js"></script>'
          );
      }
    }
  }],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages)
    }
  }
});
