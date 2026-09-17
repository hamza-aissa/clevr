(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const body = document.body;
  const loader = document.querySelector('.loader');
  const loaderCount = document.querySelector('.loader-count');
  const navShell = document.querySelector('.nav-shell');
  const hero = document.querySelector('.hero');
  const heroVideo = document.querySelector('#hero-video');
  const services = document.querySelector('.services');
  const serviceTitle = document.querySelector('.service-copy h2');
  const serviceDescription = document.querySelector('.service-description');
  const serviceCounter = document.querySelector('.service-counter');
  const serviceFrames = [...document.querySelectorAll('.service-frame')];
  const serviceLabels = [...document.querySelectorAll('.service-nav span')];
  const quote = document.querySelector('.quote');
  const quoteLines = [...document.querySelectorAll('.quote-line')];
  const projects = [...document.querySelectorAll('.project')];
  const revealSections = [...document.querySelectorAll('.reveal-section')];
  const motionToggle = document.querySelector('.motion-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const navBar = document.querySelector('.nav-bar');
  const servicesData = [
    ['STRATÉGIE', 'Trouver l’angle juste, le message clair et le chemin qui transforme l’attention en action.'],
    ['PRODUCTION', 'Capter les gestes, la matière et l’énergie qui rendent votre marque impossible à confondre.'],
    ['SOCIAL', 'Créer une présence vivante, régulière et pensée pour les codes de chaque plateforme.'],
    ['CROISSANCE', 'Diffuser, mesurer et apprendre pour que chaque campagne fasse avancer la suivante.']
  ];
  let paused = reduced.matches;
  let frame = 0;
  let currentService = 0;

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

  if (reduced.matches) {
    finishLoader();
  } else {
    const started = performance.now();
    const loadTick = now => {
      const progress = clamp((now - started) / 1450);
      const eased = 1 - Math.pow(1 - progress, 3);
      loaderCount.textContent = String(Math.round(eased * 100)).padStart(2, '0');
      loader.style.setProperty('--load', `${eased * 100}%`);
      if (progress < 1) requestAnimationFrame(loadTick);
      else finishLoader();
    };
    requestAnimationFrame(loadTick);
  }

  const setService = index => {
    if (index === currentService) return;
    currentService = index;
    serviceTitle.classList.add('is-changing');
    serviceDescription.classList.add('is-changing');
    window.setTimeout(() => {
      serviceTitle.textContent = servicesData[index][0];
      serviceDescription.textContent = servicesData[index][1];
      serviceCounter.textContent = `${String(index + 1).padStart(2,'0')} — 04`;
      serviceTitle.classList.remove('is-changing');
      serviceDescription.classList.remove('is-changing');
    }, reduced.matches ? 0 : 220);
    serviceFrames.forEach((item, i) => item.classList.toggle('active', i === index));
    serviceLabels.forEach((item, i) => item.classList.toggle('active', i === index));
  };

  const update = () => {
    frame = 0;
    const height = innerHeight;
    const heroRect = hero.getBoundingClientRect();
    const heroProgress = reduced.matches || paused ? 0 : clamp(-heroRect.top / Math.max(1, heroRect.height - height));
    hero.style.setProperty('--hero-progress', heroProgress);
    navShell.classList.toggle('is-scrolled', scrollY > 60);

    revealSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const reveal = reduced.matches ? 1 : clamp((height * .86 - rect.top) / (height * .65));
      section.style.setProperty('--reveal', reveal);
    });

    projects.forEach(project => {
      const rect = project.getBoundingClientRect();
      const reveal = reduced.matches ? 1 : clamp((height * .92 - rect.top) / (height * .68));
      project.style.setProperty('--project-reveal', reveal);
    });

    const servicesRect = services.getBoundingClientRect();
    const servicesProgress = clamp(-servicesRect.top / Math.max(1, servicesRect.height - height));
    services.style.setProperty('--services-progress', `${servicesProgress * 100}%`);
    services.style.setProperty('--service-scale', 1 + Math.sin((servicesProgress % .25) * Math.PI * 4) * .025);
    setService(Math.min(3, Math.floor(servicesProgress * 4)));

    const quoteRect = quote.getBoundingClientRect();
    const quoteProgress = clamp(-quoteRect.top / Math.max(1, quoteRect.height - height));
    quote.style.setProperty('--quote-progress', quoteProgress);
    quoteLines.forEach((line, index) => {
      const lineReveal = reduced.matches ? 1 : .12 + .88 * clamp((quoteProgress - index * .11) / .24);
      line.style.setProperty('--line-reveal', lineReveal);
    });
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
