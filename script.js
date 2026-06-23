/* ===== JARVIS PORTFOLIO — script.js ===== */

// ===== LOADER =====
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderText = document.getElementById('loader-text');
const loaderSub = document.getElementById('loader-sub');

const bootMessages = [
  { text: 'INITIALIZING JARVIS...', sub: 'Booting neural systems' },
  { text: 'LOADING AI MODULES...', sub: 'Connecting to core intelligence' },
  { text: 'SCANNING PROFILE DATA...', sub: 'Abul Hasan Bin Omer identified' },
  { text: 'CALIBRATING HUD...', sub: 'Visual systems online' },
  { text: 'SYSTEM READY.', sub: 'Welcome, Mr. Hasan' },
];

let msgIdx = 0;
let progress = 0;
const loaderInterval = setInterval(() => {
  progress += 20;
  loaderBar.style.width = progress + '%';
  if (msgIdx < bootMessages.length) {
    loaderText.textContent = bootMessages[msgIdx].text;
    loaderSub.textContent = bootMessages[msgIdx].sub;
    msgIdx++;
  }
  if (progress >= 100) {
    clearInterval(loaderInterval);
    setTimeout(() => {
      loader.classList.add('fade-out');
      setTimeout(() => { loader.style.display = 'none'; startTyping(); }, 600);
    }, 400);
  }
}, 350);

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.5 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7 ? '#e03a3a' : '#4fc3f7';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

const particles = Array.from({ length: 120 }, () => new Particle());
const CONNECTION_DIST = 100;

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONNECTION_DIST) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        const alpha = (1 - dist / CONNECTION_DIST) * 0.08;
        ctx.strokeStyle = `rgba(79,195,247,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

// Grid overlay
function drawGrid() {
  const spacing = 80;
  ctx.strokeStyle = 'rgba(79,195,247,0.03)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x < canvas.width; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += spacing) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGrid();
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ===== TYPING ANIMATION =====
const typedLines = [
  'AI & ML Engineering Student',
  'Future AI Product Manager',
  'TEDxGNI Public Speaker',
  'MUN Enthusiast & Leader',
  'Tech Explorer & Builder',
];
let tLine = 0, tChar = 0, tDeleting = false;
const typedEl = document.getElementById('typed-text');

function startTyping() {
  if (!typedEl) return;
  typeLoop();
}

function typeLoop() {
  const current = typedLines[tLine];
  if (!tDeleting) {
    typedEl.textContent = current.slice(0, ++tChar);
    if (tChar === current.length) {
      tDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --tChar);
    if (tChar === 0) {
      tDeleting = false;
      tLine = (tLine + 1) % typedLines.length;
    }
  }
  setTimeout(typeLoop, tDeleting ? 40 : 75);
}

// ===== NAV =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const el = document.querySelector(a.getAttribute('href'));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.about-card, .timeline-item, .interest-item, .skill-hex, .edu-card, .vision-block, .contact-card, .about-quote, .contact-hud'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 80 * i);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// ===== SKILL TOOLTIP =====
const tooltip = document.getElementById('skill-tooltip');
document.querySelectorAll('.skill-hex').forEach(hex => {
  hex.addEventListener('mouseenter', (e) => {
    tooltip.textContent = hex.dataset.skill;
    tooltip.classList.add('visible');
  });
  hex.addEventListener('mousemove', (e) => {
    tooltip.style.left = (e.clientX + 14) + 'px';
    tooltip.style.top = (e.clientY - 30) + 'px';
  });
  hex.addEventListener('mouseleave', () => {
    tooltip.classList.remove('visible');
  });
});

// ===== VISION PROGRESS BAR =====
const visionProg = document.getElementById('vision-prog');
const visionObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => { visionProg.style.width = '28%'; }, 300);
      visionObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
if (visionProg) visionObs.observe(visionProg);

// ===== HUD METERS ANIMATE ON SCROLL =====
const meterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.meter-bar div').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = w; bar.style.transition = 'width 1.2s ease'; }, 100);
      });
      meterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
const hudPanel = document.querySelector('.hud-panel');
if (hudPanel) meterObs.observe(hudPanel);

// ===== MOUSE PARALLAX on PROFILE =====
document.addEventListener('mousemove', (e) => {
  const pfWrap = document.querySelector('.profile-frame-wrap');
  if (!pfWrap) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 12;
  pfWrap.style.transform = `translate(${x}px, ${y}px)`;
});
