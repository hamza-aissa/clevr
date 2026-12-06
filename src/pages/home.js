export const getHomePageElements = () => ({
  hero: document.querySelector('.hero'),
  heroVideo: document.querySelector('#hero-video'),
  motionToggle: document.querySelector('.motion-toggle'),
  reveals: [...document.querySelectorAll('.reveal-section')],
  serviceCards: [...document.querySelectorAll('.service-card')],
  quote: document.querySelector('.quote'),
  quoteLines: [...document.querySelectorAll('.quote-line')],
  quoteAuthor: document.querySelector('.quote-author')
});
