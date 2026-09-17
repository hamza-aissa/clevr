(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const body = document.body;
  const loader = document.querySelector('.loader');
  const navShell = document.querySelector('.nav-shell');
  const navBar = document.querySelector('.nav-bar');
  const menuToggle = document.querySelector('.menu-toggle');
  const motionToggle = document.querySelector('.motion-toggle');
  const hero = document.querySelector('.hero');
  const heroVideo = document.querySelector('#hero-video');
  const projects = [...document.querySelectorAll('.project')];
  const revealSections = [...document.querySelectorAll('.reveal-section')];
  const services = document.querySelector('.services');
  const servicePanels = [...document.querySelectorAll('.service-panel')];
  const quote = document.querySelector('.quote');
  const quoteLines = [...document.querySelectorAll('.quote-line')];
  const quoteAuthor = document.querySelector('.quote-author');
  let paused = reduced.matches;
  let frame = 0;

  const syncVideo = () => {
    const visible = hero.getBoundingClientRect().bottom > 0;
    if (paused || reduced.matches || document.hidden || !visible || body.classList.contains('is-loading')) heroVideo.pause();
    else heroVideo.play().catch(() => {});
  };

  const finishLoader = () => {
    loader.classList.add('is-done');
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    syncVideo();
  };

  if (reduced.matches) finishLoader();
  else window.setTimeout(finishLoader, 1900);

  const update = () => {
    frame = 0;
    const height = innerHeight;
    const staticMotion = paused || reduced.matches;
    const heroRect = hero.getBoundingClientRect();
    const heroProgress = staticMotion ? 0 : clamp(-heroRect.top / Math.max(1, heroRect.height - height));
    hero.style.setProperty('--hero-progress', heroProgress);
    navShell.classList.toggle('is-scrolled', scrollY > 70);

    revealSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const reveal = staticMotion ? 1 : clamp((height * .85 - rect.top) / (height * .62));
      section.style.setProperty('--reveal', reveal);
    });

    projects.forEach(project => {
      const rect = project.getBoundingClientRect();
      const progress = staticMotion ? 1 : clamp((height * .92 - rect.top) / (height * .72));
      project.style.setProperty('--project-progress', progress);
    });

    const servicesRect = services.getBoundingClientRect();
    const servicesProgress = clamp(-servicesRect.top / Math.max(1, servicesRect.height - height));
    const servicePosition = servicesProgress * (servicePanels.length - 1);
    const staticIndex = Math.round(servicePosition);
    servicePanels.forEach((panel, index) => {
      const distance = servicePosition - index;
      const presence = staticMotion ? Number(index === staticIndex) : clamp(1 - Math.abs(distance) * 1.08);
      const travel = staticMotion ? 0 : (index - servicePosition) * 90;
      const blur = staticMotion ? 0 : Math.min(18, Math.abs(distance) * 14);
      const scale = staticMotion ? 1 : 1 - Math.min(.025, Math.abs(distance) * .018);
      const imageScale = 1.075 - presence * .035;
      panel.style.setProperty('--presence', presence);
      panel.style.setProperty('--travel', `${travel}px`);
      panel.style.setProperty('--blur', `${blur}px`);
      panel.style.setProperty('--panel-scale', scale);
      panel.style.setProperty('--image-scale', imageScale);
      panel.classList.toggle('active', presence > .5);
    });

    const quoteRect = quote.getBoundingClientRect();
    const quoteProgress = staticMotion ? 1 : clamp(-quoteRect.top / Math.max(1, quoteRect.height - height));
    quoteLines.forEach((line, index) => {
      const reveal = clamp((quoteProgress - index * .105) / .26);
      line.style.setProperty('--line-opacity', .13 + reveal * .87);
      line.style.setProperty('--line-blur', `${(1 - reveal) * 8}px`);
      line.style.setProperty('--line-shift', `${(1 - reveal) * 25}px`);
      if (line.classList.contains('quote-final')) line.style.setProperty('--final-scale', .96 + reveal * .04);
    });
    quoteAuthor.style.setProperty('--author-opacity', clamp((quoteProgress - .72) / .18));
    syncVideo();
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.textContent = paused ? 'Reprendre motion' : 'Pause motion';
    schedule();
  });

  motionToggle.addEventListener('click', () => {
    paused = !paused;
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.textContent = paused ? 'Reprendre motion' : 'Pause motion';
    schedule();
  });

  menuToggle.addEventListener('click', () => {
    const open = !navBar.classList.contains('is-open');
    navBar.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.querySelector('span').textContent = open ? 'Fermer' : 'Menu';
  });

  document.querySelectorAll('#site-nav a').forEach(link => link.addEventListener('click', () => {
    navBar.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.querySelector('span').textContent = 'Menu';
  }));

  update();
})();
