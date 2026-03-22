/* ============================================================
   CLÍNICA LA FUENTE — script.js
   ============================================================ */

const navbar      = document.getElementById('navbar');
const burger      = document.getElementById('burger');
const mobileNav   = document.getElementById('mobile-nav');
const navOverlay  = document.getElementById('nav-overlay');
const closeBtn    = document.getElementById('mobile-nav-close');

/* ── Navbar scroll state ── */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Open / close helpers ── */
function openMenu() {
  mobileNav.classList.add('open');
  navOverlay.classList.add('active');
  mobileNav.setAttribute('aria-hidden', 'false');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileNav.classList.remove('open');
  navOverlay.classList.remove('active');
  mobileNav.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ── Listeners ── */
burger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
navOverlay.addEventListener('click', closeMenu);

mobileNav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', closeMenu)
);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

/* ── Fade-in on scroll ── */
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  }),
  { threshold: 0.1 }
);

document.querySelectorAll('.service-card, .stat-card, .why-feature, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
