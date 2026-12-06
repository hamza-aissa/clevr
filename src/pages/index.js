import { getHomePageElements } from './home.js';
import { getWorkPageElements } from './work.js';

export const collectPageElements = () => ({
  main: document.querySelector('main.page-frame'),
  ...getHomePageElements(),
  ...getWorkPageElements()
});
