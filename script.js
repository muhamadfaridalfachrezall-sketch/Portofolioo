// Portfolio interactions: loader, reveal, typing, navigation, filters, theme, particles.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

window.addEventListener('load', () => {
  setTimeout(() => $('.page-loader')?.classList.add('hide'), 450);
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => revealObserver.observe(el));

// Typing animation
const roles = ['Web Developer', 'Creative Learner', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, deleting = false;
const typingEl = $('#typingText');
function typeRole() {
  if (!typingEl) return;
  const current = roles[roleIndex];
  typingEl.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++; setTimeout(typeRole, 85);
  } else if (deleting && charIndex > 0) {
    charIndex--; setTimeout(typeRole, 42);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1300 : 300);
  }
}
setTimeout(typeRole, 900);

// Mobile navigation
const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
$$('.nav-link').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

// Highlight current section
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
$$('main section[id]').forEach(section => sectionObserver.observe(section));

// Theme switch
$('#themeToggle')?.addEventListener('click', () => {
  document.body.classList.toggle('light');
  $('#themeToggle').innerHTML = document.body.classList.contains('light') ? '☾' : '◐';
});

// Project category filter
$$('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    $$('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    $$('.project-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

// Subtle pointer glow and magnetic buttons
const glow = $('.cursor-glow');
window.addEventListener('pointermove', event => {
  if (glow && matchMedia('(pointer:fine)').matches) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
});
$$('.magnetic').forEach(button => {
  button.addEventListener('pointermove', event => {
    if (!matchMedia('(pointer:fine)').matches) return;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * .08;
    const y = (event.clientY - rect.top - rect.height / 2) * .12;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });
  button.addEventListener('pointerleave', () => button.style.transform = '');
});

// Lightweight animated background particles
const canvas = $('#particles');
const ctx = canvas?.getContext('2d');
let particles = [];
function resizeCanvas() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(48, Math.floor(innerWidth / 25)) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.4 + .3, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22
  }));
}
function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  const light = document.body.classList.contains('light');
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = light ? 'rgba(145,112,30,.24)' : 'rgba(232,199,91,.32)'; ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
resizeCanvas(); drawParticles();
window.addEventListener('resize', resizeCanvas);
