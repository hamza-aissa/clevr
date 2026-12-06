export const updateNavigation = (url = location.href) => {
  const current = new URL(url, location.href);
  const path = current.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(link => {
    const linkPath = new URL(link.href, location.href).pathname.split('/').pop() || 'index.html';
    const active = linkPath === path && !link.hash;
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const cta = document.querySelector('.nav-cta');
  if (cta) cta.href = 'contact.html';
};

export const toggleNavigation = (navBar, button) => {
  const open = !navBar.classList.contains('is-open');
  navBar.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('span').textContent = open ? 'Fermer' : 'Menu';
};

export const closeNavigation = navBar => navBar.classList.remove('is-open');
