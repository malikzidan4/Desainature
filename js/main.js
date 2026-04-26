/* ================================================================
   DESAINATURE CIPTAKREASI INDONESIA
   Main JavaScript — main.js
   ================================================================ */

'use strict';

// ── Navbar scroll behaviour ──────────────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = y;
}, { passive: true });


// ── Mobile nav toggle ────────────────────────────────────────────
const hamburger   = document.getElementById('hamburger');
const mobileNav   = document.getElementById('nav-mobile');

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

window.closeMobileNav = function () {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
};


// ── Reveal on scroll (IntersectionObserver) ──────────────────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

reveals.forEach(el => revealObserver.observe(el));


// ── Animated counters ────────────────────────────────────────────
function animateCounter(el, target, duration = 1600) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.floor(eased * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.count), 1800);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));


// ── WhatsApp form handler ─────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = this.querySelector('[name="name"]').value.trim();
    const phone   = this.querySelector('[name="phone"]').value.trim();
    const service = this.querySelector('[name="service"]').value;
    const message = this.querySelector('[name="message"]').value.trim();

    if (!name || !message) {
      alert('Please fill in your name and message.');
      return;
    }

    const wa_number = '628159763368'; // Indonesian format, no +
    const text = encodeURIComponent(
`Halo PT. Desainature Ciptakreasi Indonesia,

Nama: ${name}
No. Telp: ${phone || '-'}
Layanan: ${service || '-'}

${message}

Terima kasih.`
    );

    const url = `https://wa.me/${wa_number}?text=${text}`;
    window.open(url, '_blank');
  });
}


// ── Smooth active nav link on scroll ─────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.classList.add('active');
          }
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => sectionObserver.observe(s));
