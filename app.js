(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 800px)');
  const hero = document.querySelector('.hero');
  const intro = document.querySelector('.intro');
  const deck = document.querySelector('.project-deck');
  const paragraph = document.querySelector('.word-reveal');
  const words = paragraph.textContent.trim().split(/\s+/);
  paragraph.textContent = '';
  words.forEach((word, i) => {const span = document.createElement('span');span.textContent = word + (i < words.length - 1 ? ' ' : '');paragraph.append(span);});
  const clamp = x => Math.max(0, Math.min(1, x));
  let paused = reduced.matches;
  let frame = 0;
  const video = document.querySelector('#hero-video');
  const pause = document.querySelector('#pause');
  const update = () => {
    frame = 0;
    const h = innerHeight;
    const stop = paused || reduced.matches;
    const heroProgress = stop ? 0 : clamp(-hero.getBoundingClientRect().top / h);
    hero.style.setProperty('--hero', heroProgress);
    const progress = stop ? 1 : clamp((h * .8 - intro.getBoundingClientRect().top) / (h * .75));
    intro.style.setProperty('--intro', stop ? 0 : progress);
    [...paragraph.children].forEach((word, i) => word.style.setProperty('--word', stop ? 1 : .18 + .82 * clamp((progress * 1.4 - i / words.length) * 5)));
    const spread = stop || small.matches ? 1 : clamp((h - deck.getBoundingClientRect().top) / (h * .8));
    deck.style.setProperty('--spread', spread);
    document.querySelectorAll('.project-card').forEach(project => {
      const reveal = stop ? 1 : clamp((h - project.getBoundingClientRect().top) / (h * .6));
      project.style.setProperty('--reveal', reveal);
    });
    const visible = hero.getBoundingClientRect().bottom > 0;
    if (stop || !visible || document.hidden || document.querySelector('#project-dialog').open) video.pause();
    else if (video.getAttribute('src')) video.play().catch(() => {});
  };
  const schedule = () => {if(!frame) frame=requestAnimationFrame(update);};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{paused=reduced.matches;updatePause();schedule();});
  const updatePause=()=>{pause.textContent=paused?'Reprendre le mouvement':'Pause';pause.setAttribute('aria-pressed',String(paused));};
  pause.addEventListener('click',()=>{paused=!paused;updatePause();schedule();});
  updatePause();update();
  const craftImages = ['content/porto.png', 'content/idium.png', 'content/scandinave.png'];
  const craftPhoto = document.querySelector('#craft-photo');
  let craftTimer;
  document.querySelectorAll('.craft-step').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.craft-step').forEach(step => {
      const active = step === button;
      step.classList.toggle('active', active);
      step.setAttribute('aria-pressed', String(active));
    });
    clearTimeout(craftTimer);
    craftPhoto.classList.add('changing');
    craftTimer = setTimeout(() => {
      craftPhoto.src = craftImages[Number(button.dataset.craft)];
      craftPhoto.alt = ['Atmosphère du café Porto', 'Prise de parole pour Idium', 'Rencontre filmée pour Le Scandinave'][Number(button.dataset.craft)];
      craftPhoto.classList.remove('changing');
    }, reduced.matches ? 0 : 350);
  }));
  const clientImage = document.querySelector('.client-window img');
  document.querySelectorAll('.client-reel a').forEach((link, i) => {
    const show = () => { clientImage.src = ['content/porto.png','content/scandinave.png','content/idium.png'][i]; };
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
  });
  const projects = {
    porto:{title:'PORTO',type:'FILM DE MARQUE',image:'content/porto.png',copy:'Lumière, matières, ambiance : une réalisation pensée pour faire ressentir l’identité du lieu. Visuel extrait du film original.'},
    scandinave:{title:'LE SCANDINAVE',type:'CONTENU SOCIAL',image:'content/scandinave.png',copy:'Un format de rencontre qui place la conversation au centre. Visuel extrait de la réalisation originale.'},
    idium:{title:'IDIUM',type:'CRÉATION VIDÉO',image:'content/idium.png',copy:'Une prise de parole directe, un format pensé pour les réseaux. Visuel extrait de la réalisation originale.'}
  };
  const dialog = document.querySelector('#project-dialog');
  let opener;
  document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
    opener=button;const p=projects[button.dataset.project];
    document.querySelector('#project-title').textContent=p.title;
    document.querySelector('#project-type').textContent=p.type;
    document.querySelector('#project-copy').textContent=p.copy;
    const image=document.createElement('img');image.src=p.image;image.alt=p.title;
    document.querySelector('#project-media').replaceChildren(image);
    dialog.showModal();document.body.classList.add('locked');video.pause();
  }));
  const close=()=>dialog.close();
  dialog.querySelector('.close').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('locked');opener?.focus();schedule();});
  document.querySelector('#dialog-contact').addEventListener('click',close);
})();
