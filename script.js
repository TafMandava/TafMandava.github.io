const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');

function closeMenu() {
  links?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}

toggle?.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

// Close on link click
links?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMenu);
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!links?.classList.contains('open')) return;
  if (links.contains(e.target) || toggle.contains(e.target)) return;
  closeMenu();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// ===== Scroll-spy: highlight the active section =====
const navLinks = document.querySelectorAll('.nav-links a[data-section]');
const sections = [...navLinks].map(a => document.querySelector('#' + a.dataset.section)).filter(Boolean);

function setActive(id) {
  navLinks.forEach(a => {
    a.classList.toggle('active', a.dataset.section === id);
  });
}

// IntersectionObserver with rootMargin so the "active" zone is the middle of the viewport
const observer = new IntersectionObserver((entries) => {
  // Pick the entry most visible in the viewport
  const visible = entries
    .filter(e => e.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

  if (visible.length) {
    setActive(visible[0].target.id);
  }
}, {
  rootMargin: '-45% 0px -45% 0px',
  threshold: [0, 0.25, 0.5, 0.75, 1]
});

sections.forEach(s => observer.observe(s));

// Fallback for browsers without IntersectionObserver or short pages
if (!('IntersectionObserver' in window)) {
  window.addEventListener('scroll', () => {
    const fromTop = window.scrollY + 120;
    let current = sections[0]?.id;
    sections.forEach(s => {
      if (s.offsetTop <= fromTop) current = s.id;
    });
    if (current) setActive(current);
  });
}

// ===== Footer year =====
document.querySelector('#year').textContent = new Date().getFullYear();
