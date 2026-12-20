// uitklapbare nieuws items
function toggleNews(summaryEl) {
  const item = summaryEl.closest('.news-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.news-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
  if (item.id) {
    history.replaceState(null, '', isOpen ? '#nieuws' : '#' + item.id);
  }
}

// deeplink naar een nieuwsartikel: open en scroll naar het artikel uit de URL-hash
function openNewsFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const item = id.startsWith('nieuws-') && document.getElementById(id);
  if (!item || !item.classList.contains('news-item')) return;
  document.querySelectorAll('.news-item.open').forEach(el => el.classList.remove('open'));
  item.classList.add('open');
  item.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
window.addEventListener('hashchange', openNewsFromHash);
window.addEventListener('load', openNewsFromHash);

// sticky nav
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// parallax hero background
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (heroBg) {
    heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.25}px)`;
  }
}, { passive: true });

// scroll-reveal
const revealEls = document.querySelectorAll(
  '.member-card, .news-card, .gallery-item, .about-text, .about-image'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// smooth active nav link highlight
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      link.style.color = 'var(--green)';
    } else {
      link.style.color = '';
    }
  });
}, { passive: true });
