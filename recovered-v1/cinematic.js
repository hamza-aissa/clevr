(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 800px)');
  const section = document.querySelector('.manifesto');
  const lines = [...section.querySelectorAll('.mask > span')];
  const clamp = value => Math.min(1, Math.max(0, value));
  let frame = 0;
  const update = () => {
    frame = 0;
    const staticView = reduced.matches || compact.matches;
    const rect = section.getBoundingClientRect();
    const progress = staticView ? 1 : clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
    section.style.setProperty('--progress', progress);
    lines.forEach((line, i) => line.style.setProperty('--line', staticView ? 1 : clamp((progress - i * .09) / .26)));
    section.classList.add('motion-ready');
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  compact.addEventListener('change', schedule);
  update();
  const videos = [...document.querySelectorAll('video[data-preview]')];
  const visible = new Set();
  const sync = () => videos.forEach(video => {
    const active = video.closest('.film')?.classList.contains('is-playing');
    if (!document.hidden && visible.has(video) && (active || !reduced.matches)) video.play().catch(() => {});
    else video.pause();
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
    sync();
  }, { threshold: .2 });
  videos.forEach(video => observer.observe(video));
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  document.querySelectorAll('.film-toggle').forEach(button => button.addEventListener('click', () => {
    const film = button.closest('.film');
    const video = film.querySelector('video');
    videos.forEach(other => { if (other !== video) other.muted = true; });
    video.controls = true;
    video.muted = false;
    film.classList.add('is-playing');
    video.play().catch(() => {});
    video.focus();
  }));
})();
