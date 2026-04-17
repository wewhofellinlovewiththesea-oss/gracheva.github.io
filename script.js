const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));

function setActiveById(id) {
  navLinks.forEach((a) => {
    const isActive = a.getAttribute('href') === `#${id}`;
    a.classList.toggle('is-active', isActive);
  });
}

function setExpanded(isExpanded) {
  navToggle?.setAttribute('aria-expanded', String(isExpanded));
  nav?.classList.toggle('is-open', isExpanded);
}

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('is-open');
    setExpanded(!isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('is-open')) return;
    const target = e.target;
    if (!(target instanceof Node)) return;
    const clickedInside = nav.contains(target) || navToggle.contains(target);
    if (!clickedInside) setExpanded(false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setExpanded(false);
  });
}

// Close menu after clicking a link (mobile)
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href') ?? '';
    const id = href.startsWith('#') ? href.slice(1) : '';
    if (id) setActiveById(id);
    setExpanded(false);
  });
});

// Active link highlighting based on scroll position
const sections = ['menu', 'works', 'about', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateActiveLink() {
  // If user is at the very bottom, consider "contact" active.
  const nearBottom =
    window.innerHeight + window.scrollY >=
    (document.documentElement?.scrollHeight ?? document.body.scrollHeight) - 2;
  if (nearBottom) {
    setActiveById('contact');
    return;
  }

  const y = window.scrollY + 90; // account for sticky header
  let activeId = 'menu';

  for (const s of sections) {
    if (s.offsetTop <= y) activeId = s.id;
  }

  setActiveById(activeId);
}

updateActiveLink();
window.addEventListener('scroll', updateActiveLink, { passive: true });

// Also react to hash changes (clicks on menu / manual hash edits)
window.addEventListener('hashchange', () => {
  const id = (window.location.hash || '').replace('#', '');
  if (id) setActiveById(id);
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// To top (more reliable than anchor with sticky header)
const toTop = document.querySelector('a.to-top');
if (toTop instanceof HTMLAnchorElement) {
  toTop.addEventListener('click', (e) => {
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

// "mailto" submit
const form = document.getElementById('contact-form');
if (form instanceof HTMLFormElement) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const to = 'your.email@example.com';
    const subject = encodeURIComponent(`Сообщение с портфолио от: ${name || 'Без имени'}`);
    const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

