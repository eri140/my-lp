// ===== Header: scroll effect =====
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Hamburger menu =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  mobileNav.setAttribute('aria-hidden', !open);
});

document.querySelectorAll('.mobile-nav__link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    mobileNav.setAttribute('aria-hidden', true);
  });
});

// ===== Fade-in on scroll (staggered per group) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    // siblings in the same parent get staggered delays
    const siblings = Array.from(el.parentElement.querySelectorAll('.fade-in'));
    const idx = siblings.indexOf(el);
    el.style.transitionDelay = `${idx * 90}ms`;
    el.classList.add('visible');
    observer.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== Contact form =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.textContent = '送信が完了しました';
  btn.disabled = true;
  btn.style.background = 'rgba(74,222,128,0.9)';
  btn.style.color = '#fff';
  btn.style.cursor = 'default';
});

// ===== Smooth active nav highlight =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__list a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav__list a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--gold-mid)';
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));
