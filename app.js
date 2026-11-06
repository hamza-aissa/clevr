(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const body = document.body;
  const root = document.documentElement;
  const navShell = document.querySelector('.nav-shell');
  const navBar = document.querySelector('.nav-bar');
  let paused = reduced.matches;
  let frame = 0;
  let transitioning = false;
  let page = {};
  let activeWork = 0;
  let loadedPath = location.pathname;

  const updateNavigation = url => {
    const current = new URL(url || location.href, location.href);
    const path = current.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#site-nav a').forEach(link => {
      const linkPath = new URL(link.href, location.href).pathname.split('/').pop() || 'index.html';
      const active = linkPath === path && !link.hash;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const cta = document.querySelector('.nav-cta');
    if (cta) cta.href = path === 'index.html' ? '#contact' : 'index.html#contact';
  };

  const initPage = () => {
    loadedPath = location.pathname;
    page = {
      main: document.querySelector('main.page-frame'),
      hero: document.querySelector('.hero'),
      heroVideo: document.querySelector('#hero-video'),
      motionToggle: document.querySelector('.motion-toggle'),
      reveals: [...document.querySelectorAll('.reveal-section')],
      serviceCards: [...document.querySelectorAll('.service-card')],
      quote: document.querySelector('.quote'),
      quoteLines: [...document.querySelectorAll('.quote-line')],
      quoteAuthor: document.querySelector('.quote-author'),
      workStage: document.querySelector('.work-stage'),
      workItems: [...document.querySelectorAll('[data-work-item]')],
      workMedia: [...document.querySelectorAll('[data-work-media]')],
      workCount: document.querySelector('.work-stage-count b')
    };
    activeWork = 0;
    setActiveWork(0);
    updateNavigation();
    schedule();
  };

  const setActiveWork = index => {
    if (!page.workItems?.length) return;
    activeWork = Math.max(0, Math.min(page.workItems.length - 1, index));
    page.workItems.forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === activeWork));
    page.workMedia.forEach((media, mediaIndex) => media.classList.toggle('active', mediaIndex === activeWork));
    if (page.workCount) page.workCount.textContent = String(activeWork + 1).padStart(2, '0');
  };

  const syncVideo = () => {
    if (!page.heroVideo || !page.hero) return;
    const visible = page.hero.getBoundingClientRect().bottom > 0;
    if (paused || reduced.matches || document.hidden || !visible || body.classList.contains('is-loading')) page.heroVideo.pause();
    else page.heroVideo.play().catch(() => {});
  };

  const update = () => {
    frame = 0;
    const height = innerHeight;
    const staticMotion = paused || reduced.matches;
    navShell.classList.toggle('is-scrolled', scrollY > 70);

    if (page.hero) {
      const rect = page.hero.getBoundingClientRect();
      const progress = staticMotion ? 0 : clamp(-rect.top / Math.max(1, rect.height - height));
      page.hero.style.setProperty('--hero-progress', progress);
    }

    page.reveals.forEach(section => {
      const rect = section.getBoundingClientRect();
      const reveal = staticMotion ? 1 : clamp((height * .85 - rect.top) / (height * .62));
      section.style.setProperty('--reveal', reveal);
    });

    page.serviceCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const progress = staticMotion ? 1 : clamp((height - rect.top) / height);
      card.style.setProperty('--panel-progress', progress);
    });

    if (page.workItems.length && innerWidth > 800) {
      let nearest = activeWork;
      let distance = Infinity;
      page.workItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const current = Math.abs(rect.top + rect.height / 2 - height / 2);
        if (current < distance) { distance = current; nearest = index; }
      });
      setActiveWork(nearest);
    }

    if (page.quote) {
      const rect = page.quote.getBoundingClientRect();
      const progress = staticMotion ? 1 : clamp(-rect.top / Math.max(1, rect.height - height));
      page.quoteLines.forEach((line, index) => {
        const reveal = clamp((progress - index * .105) / .26);
        line.style.setProperty('--line-opacity', .13 + reveal * .87);
        line.style.setProperty('--line-blur', `${(1 - reveal) * 8}px`);
        line.style.setProperty('--line-shift', `${(1 - reveal) * 25}px`);
        if (line.classList.contains('quote-final')) line.style.setProperty('--final-scale', .96 + reveal * .04);
      });
      page.quoteAuthor?.style.setProperty('--author-opacity', clamp((progress - .72) / .18));
    }

    syncVideo();
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

  const finishLoader = () => {
    document.querySelector('.loader')?.classList.add('is-done');
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    syncVideo();
  };

  const transitionTo = async (href, push = true) => {
    if (transitioning) return;
    if (reduced.matches) { location.href = href; return; }
    transitioning = true;
    const destination = new URL(href, location.href);
    try {
      const response = await fetch(destination.href, { headers: { 'X-Clevr-Navigation': 'true' } });
      if (!response.ok) throw new Error(`Navigation failed: ${response.status}`);
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const incoming = doc.querySelector('main.page-frame');
      const outgoing = document.querySelector('main.page-frame');
      if (!incoming || !outgoing) throw new Error('Page frame missing');

      incoming.classList.add('is-next-page');
      body.append(incoming);
      root.classList.add('is-changing');
      outgoing.classList.add('is-previous-page');
      scrollTo(0, 0);
      requestAnimationFrame(() => requestAnimationFrame(() => incoming.classList.add('is-arriving')));

      await new Promise(resolve => setTimeout(resolve, 1400));
      outgoing.remove();
      incoming.classList.remove('is-next-page', 'is-arriving');
      root.classList.remove('is-changing');
      document.title = doc.title;
      const description = doc.querySelector('meta[name="description"]')?.content;
      if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      if (push) history.pushState({}, '', destination.href);
      initPage();
      if (destination.hash) document.querySelector(destination.hash)?.scrollIntoView({ behavior: 'auto' });
    } catch (error) {
      console.error(error);
      location.href = destination.href;
    } finally {
      transitioning = false;
    }
  };

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.classList.contains('menu-toggle')) {
      const open = !navBar.classList.contains('is-open');
      navBar.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.querySelector('span').textContent = open ? 'Fermer' : 'Menu';
      return;
    }
    if (button?.classList.contains('motion-toggle')) {
      paused = !paused;
      body.classList.toggle('motion-paused', paused);
      button.setAttribute('aria-pressed', String(paused));
      button.textContent = paused ? 'Reprendre motion' : 'Pause motion';
      schedule();
      return;
    }
    const link = event.target.closest('a');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || ['mailto:', 'tel:'].includes(url.protocol)) return;
    if (url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    navBar.classList.remove('is-open');
    transitionTo(url.href);
  });

  document.addEventListener('pointerover', event => {
    const item = event.target.closest('[data-work-item]');
    if (item) setActiveWork(Number(item.dataset.workItem));
  });
  document.addEventListener('focusin', event => {
    const item = event.target.closest('[data-work-item]');
    if (item) setActiveWork(Number(item.dataset.workItem));
  });

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', schedule);
  addEventListener('popstate', () => {
    // Let native fragment navigation scroll within the current document.
    if (location.pathname === loadedPath) return;
    transitionTo(location.href, false);
  });
  reduced.addEventListener('change', () => { paused = reduced.matches; body.classList.toggle('motion-paused', paused); schedule(); });

  initPage();
  const loader = document.querySelector('.loader');
  if (loader && !reduced.matches) setTimeout(finishLoader, 1900);
  else finishLoader();
})();
