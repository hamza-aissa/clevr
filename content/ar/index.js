// Arabic texts of the website, by their French sentence.
// `interface.js` is the only file sent to the browser: it holds the menu, the forms and
// the texts of the animated sections. The rest is translated on the server.
import { interfaceTexts } from './interface.js';
import { pageTexts } from './pages.js';
import { serviceTexts } from './services.js';
import { caseTexts } from './cases.js';
import { projectTexts } from './projects.js';

export const arabic = { ...projectTexts, ...caseTexts, ...serviceTexts, ...pageTexts, ...interfaceTexts };
export { interfaceTexts };
