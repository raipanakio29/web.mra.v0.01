// Mobile navigation
const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navActions = document.querySelector('.nav-actions');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (menuToggle && header) {
  const setMobileCtaOffset = () => {
    if (!navLinks) return;
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    if (isMobile && header.classList.contains('open')) {
      header.style.setProperty('--mobile-cta-y', `${navLinks.offsetHeight + 8}px`);
    } else {
      header.style.removeProperty('--mobile-cta-y');
    }
  };

  const closeMenu = () => {
    header.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu');
    setMobileCtaOffset();
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    setMobileCtaOffset();
  });

  navLinks?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  navActions?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (e) => {
    if (header.classList.contains('open') && !header.contains(e.target)) closeMenu();
  });
  window.addEventListener('resize', setMobileCtaOffset);
}

// Header scroll state
const syncHeader = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 12);
};
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

// Reveal on scroll with stagger support
const revealEls = document.querySelectorAll('.reveal');
if (prefersReduced) {
  revealEls.forEach((el) => el.classList.add('visible'));
} else if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Subtle hero parallax
const heroMedia = document.querySelector('.hero-media-main img');
if (heroMedia && !prefersReduced) {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const offset = Math.min(y * 0.12, 60);
      heroMedia.style.transform = `translate3d(0, ${offset}px, 0) scale(1.03)`;
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Contact form -> WhatsApp
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    const lines = [
      'Halo Mitra Rapi Abadi, saya ingin konsultasi.',
      '',
      `Nama: ${name}`,
      phone ? `Telepon: ${phone}` : null,
      email ? `Email: ${email}` : null,
      `Layanan: ${service}`,
      `Pesan: ${message}`,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    const waUrl = `https://wa.me/6281382160104?text=${text}`;
    window.open(waUrl, '_blank', 'noopener');
  });
}