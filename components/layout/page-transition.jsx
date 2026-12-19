'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { getViewportClarity } from '../../lib/viewport-clarity.js';

const clamp = value => Math.max(0, Math.min(1, value));

export default function PageTransition() {
  const pathname = usePathname();

  useEffect(() => {
    // This controller supplies state and progress values; animations.css owns
    // the corresponding transforms, transitions, filters, and keyframes.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const body = document.body;
    const navShell = document.querySelector('.nav-shell');
    const hero = document.querySelector('.hero');
    const heroVideo = document.querySelector('#hero-video');
    const reveals = [...document.querySelectorAll('.reveal-section, [data-scroll-reveal]')];
    const revealItems = [...new Set(reveals.flatMap(section => [...section.querySelectorAll('h2, h3, p, dt, dd, figcaption')]))];
    const clarityValues = new Float64Array(revealItems.length);
    const shiftValues = new Float64Array(revealItems.length);
    const previousShift = new Float64Array(revealItems.length);
    const previousClarity = new Float64Array(revealItems.length).fill(-1);
    for (const item of revealItems) item.setAttribute('data-reveal-item', '');
    const serviceCards = [...document.querySelectorAll('.service-card')];
    const workItems = [...document.querySelectorAll('[data-work-item]')];
    const workMedia = [...document.querySelectorAll('[data-work-media]')];
    const workCount = document.querySelector('.work-stage-count b');
    const quote = document.querySelector('.quote');
    const quoteLines = [...document.querySelectorAll('.quote-line')];
    const quoteAuthor = document.querySelector('.quote-author');
    const loader = document.querySelector('.loader');
    let paused = reducedMotion.matches || body.classList.contains('motion-paused');
    let frame = 0;
    let activeWork = 0;

    const showEntrance = Boolean(loader) && !reducedMotion.matches && !document.documentElement.classList.contains('splash-seen');
    body.classList.toggle('is-loading', showEntrance);
    body.classList.toggle('is-ready', !showEntrance);
    body.classList.toggle('motion-paused', paused);

    const setActiveWork = index => {
      // Keep the optional selected-work list, media rail, and counter in sync.
      if (!workItems.length) return;

      activeWork = Math.max(0, Math.min(workItems.length - 1, index));
      workItems.forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === activeWork));
      workMedia.forEach((media, mediaIndex) => media.classList.toggle('active', mediaIndex === activeWork));
      if (workCount) workCount.textContent = String(activeWork + 1).padStart(2, '0');
    };

    const syncVideo = () => {
      // Pause the hero when it is offscreen, loading, hidden, or motion is paused.
      if (!heroVideo || !hero) return;

      const visible = hero.getBoundingClientRect().bottom > 0;
      if (heroVideo.dataset.userPaused || paused || reducedMotion.matches || document.hidden || !visible || body.classList.contains('is-loading')) {
        heroVideo.pause();
      } else {
        heroVideo.play().catch(error => {
          if (!(error instanceof DOMException && error.name === 'NotAllowedError')) {
            console.error(error);
          }
        });
      }
    };

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const staticMotion = paused || reducedMotion.matches;

      navShell?.classList.toggle('is-scrolled', window.scrollY > 70);

      if (hero) {
        // Normalize progress over the sticky hero's scrollable distance.
        const rect = hero.getBoundingClientRect();
        const progress = staticMotion ? 0 : clamp(-rect.top / Math.max(1, rect.height - height));
        hero.style.setProperty('--hero-progress', progress);
      }

      for (let index = 0; index < revealItems.length; index++) {
        const rect = revealItems[index].getBoundingClientRect();
        const top = rect.top - previousShift[index];
        const bottom = rect.bottom - previousShift[index];
        const clarity = staticMotion ? 1 : Math.round(getViewportClarity(top, bottom, height) * 1000) / 1000;
        clarityValues[index] = clarity;
        shiftValues[index] = (1 - clarity) * 28 * (top + bottom < height ? -1 : 1);
      }
      for (let index = 0; index < revealItems.length; index++) {
        const clarity = clarityValues[index];
        const shift = shiftValues[index];
        if (previousClarity[index] === clarity && previousShift[index] === shift) continue;
        previousClarity[index] = clarity;
        previousShift[index] = shift;
        const item = revealItems[index];
        item.style.setProperty('--edge-filter', clarity === 1 ? 'none' : `blur(${(1 - clarity) * 12}px)`);
        item.style.setProperty('--edge-opacity', String(.4 + clarity * .6));
        item.style.setProperty('--edge-translate', shift === 0 ? 'none' : `0 ${shift}px`);
      }

      serviceCards.forEach(card => {
        // Each panel receives its own 0..1 artwork aperture/scale progress.
        const rect = card.getBoundingClientRect();
        const progress = staticMotion ? 1 : clamp((height - rect.top) / height);
        card.style.setProperty('--panel-progress', progress);
      });

      if (workItems.length && window.innerWidth > 800) {
        let nearest = activeWork;
        let distance = Infinity;
        workItems.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          const current = Math.abs(rect.top + rect.height / 2 - height / 2);
          if (current < distance) {
            distance = current;
            nearest = index;
          }
        });
        setActiveWork(nearest);
      }

      if (quote) {
        // Optional quote scenes stagger individual lines; blur/shift include
        // pixel units, while opacity and scale are unitless.
        const rect = quote.getBoundingClientRect();
        const progress = staticMotion ? 1 : clamp(-rect.top / Math.max(1, rect.height - height));
        quoteLines.forEach((line, index) => {
          const reveal = clamp((progress - index * 0.105) / 0.26);
          line.style.setProperty('--line-opacity', 0.13 + reveal * 0.87);
          line.style.setProperty('--line-blur', `${(1 - reveal) * 8}px`);
          line.style.setProperty('--line-shift', `${(1 - reveal) * 25}px`);
          if (line.classList.contains('quote-final')) {
            line.style.setProperty('--final-scale', 0.96 + reveal * 0.04);
          }
        });
        quoteAuthor?.style.setProperty('--author-opacity', clamp((progress - 0.72) / 0.18));
      }

      syncVideo();
    };

    const schedule = () => {
      // Coalesce scroll, resize, and visibility events into one animation frame.
      if (!frame) frame = requestAnimationFrame(update);
    };

    const finishLoader = () => {
      loader?.classList.add('is-done');
      loader?.setAttribute('aria-hidden', 'true');
      body.classList.remove('is-loading');
      body.classList.add('is-ready');
      if (loader) {
        document.documentElement.classList.add('splash-seen');
        try { sessionStorage.setItem('clevr-splash', '1'); } catch { /* Private mode: the animation simply plays again. */ }
      }
      window.dispatchEvent(new Event('clevr:ready'));
      syncVideo();
    };

    const onClick = event => {
      const button = event.target.closest('.motion-toggle');
      if (!button) return;

      paused = !paused;
      body.classList.toggle('motion-paused', paused);
      button.setAttribute('aria-pressed', String(paused));
      button.textContent = paused ? 'Reprendre motion' : 'Pause motion';
      schedule();
    };

    const onWorkItem = event => {
      const item = event.target.closest('[data-work-item]');
      if (item) setActiveWork(Number(item.dataset.workItem));
    };

    const onMotionChange = () => {
      // Follow operating-system motion preferences while the page is open.
      paused = reducedMotion.matches;
      body.classList.toggle('motion-paused', paused);
      schedule();
    };

    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', onWorkItem);
    document.addEventListener('focusin', onWorkItem);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('clevr:reveal', schedule);
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', onMotionChange);

    setActiveWork(0);
    schedule();
    // Restore the original logo/progress entrance; reduced motion skips it.
    const loaderTimeout = window.setTimeout(finishLoader, showEntrance ? 1900 : 0);

    return () => {
      // Route changes must not leave listeners or scheduled frames behind.
      window.clearTimeout(loaderTimeout);
      body.classList.remove('is-loading');
      if (frame) cancelAnimationFrame(frame);
      for (const item of revealItems) {
        item.removeAttribute('data-reveal-item');
        item.style.removeProperty('--edge-filter');
        item.style.removeProperty('--edge-opacity');
        item.style.removeProperty('--edge-translate');
      }
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', onWorkItem);
      document.removeEventListener('focusin', onWorkItem);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('clevr:reveal', schedule);
      document.removeEventListener('visibilitychange', schedule);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [pathname]);

  return null;
}
