/* Ready2Learn – Media Kit JS */

/* ----- Nav scroll shadow ----- */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ----- Mobile burger menu ----- */
const burger = document.querySelector('.nav__burger');
const navLinks = document.querySelector('.nav__links');

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ----- Scroll reveal ----- */
const revealTargets = document.querySelectorAll(
  '.stat-card, .service-card, .tool-card, .process__step, .about__text, .contact__form, .contact__info'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach(el => observer.observe(el));

/* ----- Contact form validation ----- */
const form = document.getElementById('contactForm');

function showError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name').value.trim();
  const org = document.getElementById('org').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  clearError('name', 'nameError');
  clearError('org', 'orgError');
  clearError('email', 'emailError');
  clearError('message', 'messageError');

  if (!name) { showError('name', 'nameError', 'Please enter your full name.'); valid = false; }
  if (!org) { showError('org', 'orgError', 'Please enter your organisation.'); valid = false; }
  if (!email) {
    showError('email', 'emailError', 'Please enter your email address.'); valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', 'emailError', 'Please enter a valid email address.'); valid = false;
  }
  if (!message) { showError('message', 'messageError', 'Please enter a message.'); valid = false; }

  if (valid) {
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      document.getElementById('formSuccess').textContent =
        '✓ Message sent! We\'ll be in touch within one business day.';
      setTimeout(() => {
        document.getElementById('formSuccess').textContent = '';
      }, 6000);
    }, 1200);
  }
});

/* ----- Download button placeholder ----- */
document.getElementById('downloadBtn').addEventListener('click', e => {
  e.preventDefault();
  alert('The downloadable PDF media kit will be linked here once available.');
});
