// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); }
    else el.textContent = Math.floor(start);
  }, 16);
}
const counters = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, parseInt(entry.target.dataset.count));
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => countObserver.observe(el));

// ===== SMOOTH ACTIVE NAV =====
const navAnchors = document.querySelectorAll('.nav-links a');
navAnchors.forEach(a => {
  if (a.href === window.location.href) a.classList.add('active');
});

// ===== FORM SUBMIT =====
const form = document.getElementById('leadForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Submitted! We\'ll call you within 1 hour.';
    btn.style.background = '#25D366';
    btn.disabled = true;
    // WhatsApp redirect
    const name = form.querySelector('[name="name"]')?.value || '';
    const phone = form.querySelector('[name="phone"]')?.value || '';
    const goal = form.querySelector('[name="goal"]')?.value || '';
    const msg = encodeURIComponent(`Hi ELEV8! I'm ${name} (${phone}). I'm interested in joining for: ${goal}. Please contact me.`);
    setTimeout(() => {
      window.open(`https://wa.me/919363403339?text=${msg}`, '_blank');
    }, 1500);
  });
}
