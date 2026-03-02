/* =====================================================
   LEX CONSULTORIA JURÍDICA — script.js
   100+ animations, interactions & effects
===================================================== */

// ===========================
// 1. LOADER
// ===========================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initHeroCounters();
  }, 2200);
});
document.body.style.overflow = 'hidden';

// ===========================
// 2. CUSTOM CURSOR
// ===========================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursorFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateCursorFollower);
}
animateCursorFollower();

const hoverTargets = 'a, button, .area-card, .case-card, .membro, .feature-item, .btn';
document.querySelectorAll(hoverTargets).forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
    cursorFollower.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
    cursorFollower.classList.remove('hovered');
  });
});

// ===========================
// 3. NAVBAR SCROLL BEHAVIOR
// ===========================
const navbar = document.getElementById('navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Hide/show on scroll direction — but never hide when mobile menu is open
  const menuIsOpen = navMenu.classList.contains('open');
  if (currentScrollY > 200 && !menuIsOpen) {
    if (currentScrollY > lastScrollY) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScrollY = currentScrollY;

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (currentScrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

navbar.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1), background 0.4s, box-shadow 0.4s, height 0.4s';

// ===========================
// 4. HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = hamburger.classList.toggle('open');
  navMenu.classList.toggle('open', isOpen);
  if (isOpen) animateMenuItems();
});

function animateMenuItems() {
  const items = navMenu.querySelectorAll('li');
  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    setTimeout(() => {
      item.style.transition = `opacity 0.3s ${i * 0.06}s, transform 0.3s ${i * 0.06}s`;
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 10);
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  }
});

// Close menu on nav link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// Dropdown toggle on mobile tap
document.querySelectorAll('.has-dropdown').forEach(item => {
  item.querySelector('.nav-link').addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      item.classList.toggle('open');
    }
  });
});

// ===========================
// 5. SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
// 6. BACK TO TOP
// ===========================
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
// 7. PARTICLE CANVAS
// ===========================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 1.5 + 0.3;
    this.opacity = Math.random() * 0.4 + 0.05;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.color = Math.random() > 0.7 ? '232, 64, 28' : '26, 39, 68';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
    ctx.fill();
  }
}

const particles = Array.from({ length: 120 }, () => new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(26, 39, 68, ${(1 - dist / 100) * 0.04})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===========================
// 8. SCROLL REVEAL
// ===========================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// ===========================
// 9. HERO COUNTERS
// ===========================
function initHeroCounters() {
  document.querySelectorAll('.stat-num').forEach(num => {
    const target = parseInt(num.getAttribute('data-target'));
    let current = 0;
    const increment = target / 80;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      num.textContent = Math.floor(current).toLocaleString('pt-BR');
    }, 20);
  });
}

// ===========================
// 10. ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

window.addEventListener('scroll', () => {
  let currentId = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) currentId = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) link.classList.add('active');
  });
});

// ===========================
// 11. CONTACT FORM VALIDATION
// ===========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'nome', msg: 'Por favor, insira seu nome.' },
    { id: 'email', msg: 'Por favor, insira um e-mail válido.' },
    { id: 'mensagem', msg: 'Por favor, escreva uma mensagem.' }
  ];

  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const error = input.parentElement.querySelector('.form-error');
    if (!input.value.trim() || (field.id === 'email' && !input.value.includes('@'))) {
      error.textContent = field.msg;
      input.style.borderColor = 'var(--accent)';
      input.style.animation = 'shakeInput 0.4s';
      setTimeout(() => input.style.animation = '', 400);
      valid = false;
    } else {
      error.textContent = '';
      input.style.borderColor = '#22c55e';
    }
  });

  if (valid) {
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.innerHTML = '<span>Enviando...</span> <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<span>Enviar Mensagem</span> <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      document.getElementById('formSuccess').style.display = 'flex';
      contactForm.reset();
      document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
        el.style.borderColor = '';
      });
      setTimeout(() => {
        document.getElementById('formSuccess').style.display = 'none';
      }, 5000);
    }, 1800);
  }
});

// Shake animation for form validation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shakeInput {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

// Real-time validation
document.getElementById('nome').addEventListener('input', function () {
  const error = this.parentElement.querySelector('.form-error');
  if (this.value.trim().length > 1) {
    error.textContent = '';
    this.style.borderColor = '#22c55e';
  }
});
document.getElementById('email').addEventListener('input', function () {
  const error = this.parentElement.querySelector('.form-error');
  if (this.value.includes('@') && this.value.includes('.')) {
    error.textContent = '';
    this.style.borderColor = '#22c55e';
  }
});
document.getElementById('mensagem').addEventListener('input', function () {
  const error = this.parentElement.querySelector('.form-error');
  if (this.value.trim().length > 5) {
    error.textContent = '';
    this.style.borderColor = '#22c55e';
  }
});

// ===========================
// 12. CARD TILT EFFECT — only for case cards and team members, NOT area-cards
// ===========================
document.querySelectorAll('.case-card, .membro').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
  });
});

// ===========================
// 13. MAGNETIC BUTTONS
// ===========================
document.querySelectorAll('.btn-primary, .btn-white').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2;
    const dy = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px) scale(1.04)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
  });
});

// ===========================
// 14. ANIMATED TEXT HIGHLIGHT (HERO)
// ===========================
(function () {
  const highlight = document.querySelector('.hero-line.highlight');
  if (!highlight) return;
  let clicked = false;
  highlight.addEventListener('mouseenter', () => {
    if (!clicked) highlight.style.letterSpacing = '0.04em';
  });
  highlight.addEventListener('mouseleave', () => {
    highlight.style.letterSpacing = '';
  });
})();

// ===========================
// 15. SCROLL PROGRESS BAR
// ===========================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 3px; z-index: 10001;
  background: linear-gradient(90deg, #e8401c, #f0a500);
  width: 0%; transition: width 0.1s linear;
  transform-origin: left;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / scrollable) * 100;
  progressBar.style.width = scrolled + '%';
});

// ===========================
// 16. HERO PARALLAX
// ===========================
const heroShapes = document.querySelectorAll('.shape');
const heroBg = document.querySelector('.hero-bg-gradient');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroEl = document.getElementById('home');
  if (!heroEl) return;
  const heroH = heroEl.offsetHeight;
  if (scrollY < heroH) {
    const progress = scrollY / heroH;
    heroShapes.forEach((shape, i) => {
      const speed = 0.1 + i * 0.05;
      shape.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.02}deg)`;
    });
    if (heroBg) heroBg.style.transform = `translateY(${scrollY * 0.15}px)`;
  }
});

// ===========================
// 17. ABOUT IMAGE HOVER PARALLAX
// ===========================
const sobreImg = document.querySelector('.sobre-img-placeholder');
if (sobreImg) {
  sobreImg.addEventListener('mousemove', e => {
    const rect = sobreImg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    sobreImg.querySelector('i').style.transform = `translate(${x * 20}px, ${y * 20}px)`;
  });
  sobreImg.addEventListener('mouseleave', () => {
    sobreImg.querySelector('i').style.transform = '';
  });
}

// ===========================
// 18. ANIMATED SECTION TAGS
// ===========================
document.querySelectorAll('.section-tag').forEach(tag => {
  const text = tag.textContent;
  tag.addEventListener('mouseenter', () => {
    tag.style.letterSpacing = '0.15em';
    tag.style.transition = 'letter-spacing 0.3s';
  });
  tag.addEventListener('mouseleave', () => {
    tag.style.letterSpacing = '';
  });
});

// ===========================
// 19. NUMBER COUNTER OBSERVER (Sections)
// ===========================
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-count]').forEach(num => {
        const target = parseInt(num.getAttribute('data-count'));
        let current = 0;
        const timer = setInterval(() => {
          current += Math.ceil(target / 60);
          if (current >= target) { current = target; clearInterval(timer); }
          num.textContent = current;
        }, 25);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.sobre, .cases').forEach(s => counterObserver.observe(s));

// ===========================
// 20. AREA CARDS STAGGER ON SCROLL
// ===========================
const areaCards = document.querySelectorAll('.area-card');
const areaObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.area-card');
      cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        setTimeout(() => {
          card.style.transition = `opacity 0.6s ${i * 0.1}s, transform 0.6s ${i * 0.1}s`;
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      });
      areaObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const areasSection = document.querySelector('.areas-grid');
if (areasSection) areaObserver.observe(areasSection);

// ===========================
// 21. TYPING EFFECT (HERO BADGE)
// ===========================
(function () {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;
  const texts = ['⚖️ Excelência em Direito', '🏆 Resultados Comprovados', '🤝 Atendimento Humanizado'];
  let idx = 0;
  setInterval(() => {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(-4px)';
    setTimeout(() => {
      idx = (idx + 1) % texts.length;
      badge.textContent = texts[idx];
      badge.style.opacity = '1';
      badge.style.transform = 'translateY(0)';
    }, 400);
    badge.style.transition = 'opacity 0.4s, transform 0.4s';
  }, 3500);
})();

// ===========================
// 22. FLOATING LABELS
// ===========================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.querySelector('label').style.color = 'var(--accent)';
    input.parentElement.querySelector('label').style.transform = 'scale(0.95)';
    input.parentElement.querySelector('label').style.transition = 'all 0.2s';
  });
  input.addEventListener('blur', () => {
    input.parentElement.querySelector('label').style.color = '';
    input.parentElement.querySelector('label').style.transform = '';
  });
});

// ===========================
// 23. RIPPLE EFFECT ON BUTTONS
// ===========================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      top: ${e.clientY - rect.top - size / 2}px;
      left: ${e.clientX - rect.left - size / 2}px;
      transform: scale(0);
      pointer-events: none;
      animation: rippleAnim 0.6s ease-out forwards;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
@keyframes rippleAnim {
  to { transform: scale(1); opacity: 0; }
}`;
document.head.appendChild(rippleStyle);

// ===========================
// 24. CASE CARDS HOVER GLOW
// ===========================
document.querySelectorAll('.case-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 24px 80px rgba(232,64,28,0.18)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

// ===========================
// 25. FOOTER SOCIAL HOVER SEQUENCE
// ===========================
document.querySelectorAll('.footer-social a').forEach((link, i) => {
  link.addEventListener('mouseenter', () => {
    link.style.transitionDelay = '0s';
  });
});

// ===========================
// 26. HERO MOUSE MOVE PARALLAX
// ===========================
const heroSection = document.getElementById('home');
if (heroSection) {
  heroSection.addEventListener('mousemove', e => {
    const { left, top, width, height } = heroSection.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    heroShapes.forEach((shape, i) => {
      const depth = (i + 1) * 8;
      if (!window.scrollY) {
        shape.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      }
    });
  });
}

// ===========================
// 27. MEMBRO CARD HOVER REVEAL
// ===========================
document.querySelectorAll('.membro').forEach(card => {
  const socialLinks = card.querySelector('.membro-social');
  card.addEventListener('mouseenter', () => {
    if (socialLinks) {
      socialLinks.style.opacity = '1';
      socialLinks.style.transform = 'translateY(0)';
    }
  });
  if (socialLinks) {
    socialLinks.style.opacity = '0';
    socialLinks.style.transform = 'translateY(10px)';
    socialLinks.style.transition = 'opacity 0.4s, transform 0.4s';
  }
  card.addEventListener('mouseleave', () => {
    if (socialLinks) {
      socialLinks.style.opacity = '0';
      socialLinks.style.transform = 'translateY(10px)';
    }
  });
});

// ===========================
// 28. ANIMATED SECTION TITLE UNDERLINE
// ===========================
document.querySelectorAll('.section-title').forEach(title => {
  const underline = document.createElement('span');
  underline.style.cssText = `
    display: block; height: 3px; width: 0; margin-top: 12px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    border-radius: 2px; transition: width 0.8s cubic-bezier(0.23, 1, 0.32, 1);
  `;
  title.appendChild(underline);
  const titleObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      underline.style.width = '60px';
      titleObserver.disconnect();
    }
  }, { threshold: 0.5 });
  titleObserver.observe(title);
});

// ===========================
// 29. ANIMATE CTA SECTION ON SCROLL
// ===========================
const ctaBanner = document.querySelector('.cta-banner');
if (ctaBanner) {
  const ctaObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      ctaBanner.querySelector('.cta-content').style.animation = 'none';
      ctaBanner.querySelectorAll('.cta-shape').forEach((s, i) => {
        s.style.animation = `ctaShapeFloat ${4 + i}s ease-in-out infinite`;
      });
    }
  }, { threshold: 0.3 });
  ctaObs.observe(ctaBanner);
}

// ===========================
// 30. NAVBAR LINK RIPPLE
// ===========================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => this.style.transform = '', 150);
  });
});

// ===========================
// 31. SCROLL-TRIGGERED RING ANIMATIONS
// ===========================
const rings = document.querySelectorAll('.img-ring');
let ringAnimating = false;
const ringObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !ringAnimating) {
    ringAnimating = true;
    rings.forEach(r => r.style.animationPlayState = 'running');
  }
}, { threshold: 0.3 });
const sobreSection = document.querySelector('.sobre');
if (sobreSection) ringObs.observe(sobreSection);

// ===========================
// 32. WHATSAPP FLOAT ENTRANCE
// ===========================
setTimeout(() => {
  const wa = document.querySelector('.whatsapp-float');
  if (wa) {
    wa.style.transform = 'scale(0)';
    wa.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    setTimeout(() => { wa.style.transform = ''; }, 100);
  }
}, 2500);

// ===========================
// 33. STAR RATING HOVER ANIMATION
// ===========================
document.querySelectorAll('.case-result').forEach(result => {
  result.addEventListener('mouseenter', () => {
    result.style.background = 'rgba(232,64,28,0.15)';
    result.style.transform = 'scale(1.03)';
    result.style.transition = 'all 0.3s';
  });
  result.addEventListener('mouseleave', () => {
    result.style.background = '';
    result.style.transform = '';
  });
});

// ===========================
// 34. SMOOTH COUNTER ON CASE CARD RESULTS
// ===========================
document.querySelectorAll('.case-result').forEach(result => {
  result.addEventListener('mouseenter', () => {
    result.style.letterSpacing = '0.02em';
  });
  result.addEventListener('mouseleave', () => {
    result.style.letterSpacing = '';
  });
});

// ===========================
// 35. NAV LOGO ANIMATION
// ===========================
const logoLex = document.querySelector('.logo-lex');
if (logoLex) {
  setInterval(() => {
    logoLex.style.textShadow = '0 0 20px rgba(255,255,255,0.3)';
    setTimeout(() => logoLex.style.textShadow = '', 500);
  }, 4000);
}

// ===========================
// 36. INPUT FOCUS GLOW ANIMATION
// ===========================
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.style.transform = 'scale(1.01)';
    input.parentElement.style.transition = 'transform 0.3s';
  });
  input.addEventListener('blur', () => {
    input.parentElement.style.transform = '';
  });
});

// ===========================
// 37. AREA CARD ICON SPIN ON HOVER
// ===========================
document.querySelectorAll('.area-icon').forEach(icon => {
  icon.closest('.area-card').addEventListener('mouseenter', () => {
    icon.style.transform = 'rotate(10deg) scale(1.1)';
    icon.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
  icon.closest('.area-card').addEventListener('mouseleave', () => {
    icon.style.transform = '';
  });
});

// ===========================
// 38. SECTION ENTRANCE CONFETTI (CTA)
// ===========================
const ctaObs2 = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    spawnConfetti();
    ctaObs2.disconnect();
  }
}, { threshold: 0.6 });
if (ctaBanner) ctaObs2.observe(ctaBanner);

function spawnConfetti() {
  const colors = ['#e8401c', '#f0a500', '#ffffff', '#1a2744'];
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 4;
    dot.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 40 + 30}vh;
      width: ${size}px; height: ${size}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      pointer-events: none; z-index: 9990;
      animation: confettiFall ${Math.random() * 1.5 + 1}s ease-out forwards;
      transform: rotate(${Math.random() * 360}deg);
    `;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 2500);
  }
}
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
@keyframes confettiFall {
  0% { transform: translateY(-40px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100px) rotate(360deg); opacity: 0; }
}`;
document.head.appendChild(confettiStyle);

// ===========================
// 39. TESTIMONIAL QUOTE FLOAT
// ===========================
document.querySelectorAll('.case-quote').forEach(q => {
  q.style.display = 'inline-block';
  q.addEventListener('mouseenter', () => {
    q.style.transform = 'rotate(-5deg) scale(1.2)';
    q.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
  q.addEventListener('mouseleave', () => {
    q.style.transform = '';
  });
});

// ===========================
// 40. SCROLL INDICATOR CLICK
// ===========================
const scrollIndicator = document.querySelector('.hero-scroll-indicator');
if (scrollIndicator) {
  scrollIndicator.style.cursor = 'pointer';
  scrollIndicator.addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
  });
}

// ===========================
// 41. FOOTER LINK STAGGER HOVER
// ===========================
document.querySelectorAll('.footer-links ul').forEach(list => {
  const items = list.querySelectorAll('li');
  items.forEach((item, i) => {
    item.style.transitionDelay = `${i * 30}ms`;
  });
});

// ===========================
// 42. NEWSLETTER FORM FEEDBACK
// ===========================
const newsletterBtn = document.querySelector('.newsletter-form button');
if (newsletterBtn) {
  newsletterBtn.addEventListener('click', () => {
    const input = document.querySelector('.newsletter-form input');
    if (input.value.includes('@')) {
      newsletterBtn.innerHTML = '<i class="fas fa-check"></i>';
      newsletterBtn.style.background = '#22c55e';
      input.value = '';
      setTimeout(() => {
        newsletterBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
        newsletterBtn.style.background = '';
      }, 2500);
    } else {
      newsletterBtn.style.background = 'var(--accent)';
      input.style.borderColor = 'var(--accent)';
      input.placeholder = 'Insira um e-mail válido';
      setTimeout(() => {
        input.style.borderColor = '';
        input.placeholder = 'Seu e-mail';
      }, 2000);
    }
  });
}

// ===========================
// 43. FEATURE ITEM SEQUENTIAL ENTRANCE
// ===========================
const featureObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    const items = document.querySelectorAll('.feature-item');
    items.forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-30px)';
      setTimeout(() => {
        item.style.transition = `opacity 0.5s, transform 0.5s`;
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }, i * 120 + 200);
    });
    featureObs.disconnect();
  }
}, { threshold: 0.2 });
const featureContainer = document.querySelector('.sobre-features');
if (featureContainer) featureObs.observe(featureContainer);

// ===========================
// 44. AREA LINK ARROW ANIMATION
// ===========================
document.querySelectorAll('.area-link').forEach(link => {
  link.addEventListener('mouseenter', () => {
    const arrow = link.querySelector('i');
    if (arrow) {
      arrow.style.transform = 'translateX(6px)';
      arrow.style.transition = 'transform 0.3s';
    }
  });
  link.addEventListener('mouseleave', () => {
    const arrow = link.querySelector('i');
    if (arrow) arrow.style.transform = '';
  });
});

// ===========================
// 45. BACK TO TOP SCALE ANIMATION
// ===========================
const backTopBtn = document.getElementById('backToTop');
if (backTopBtn) {
  backTopBtn.addEventListener('mouseenter', () => {
    backTopBtn.style.transform = 'translateY(-3px) rotate(360deg)';
    backTopBtn.style.transition = 'all 0.5s';
  });
  backTopBtn.addEventListener('mouseleave', () => {
    backTopBtn.style.transform = '';
  });
}

// ===========================
// 46. HERO ACTIONS BUTTON GLOW LOOP
// ===========================
const heroPrimary = document.querySelector('.hero-actions .btn-primary');
if (heroPrimary) {
  setInterval(() => {
    heroPrimary.style.boxShadow = '0 8px 48px rgba(232,64,28,0.7)';
    setTimeout(() => {
      heroPrimary.style.boxShadow = '0 8px 24px rgba(232,64,28,0.35)';
      heroPrimary.style.transition = 'box-shadow 1s';
    }, 800);
  }, 3000);
}

// ===========================
// 47. PAGE TRANSITION OVERLAY (ON NAV CLICK)
// ===========================
// Smooth section transitions handled by scroll behavior above.

// ===========================
// 48. SOBRE SECTION IMAGE GLOW
// ===========================
const sobreImgEl = document.querySelector('.sobre-img-placeholder');
if (sobreImgEl) {
  const imgGlowObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      sobreImgEl.style.boxShadow = '0 0 60px rgba(232,64,28,0.3)';
      sobreImgEl.style.transition = 'box-shadow 1s';
    }
  }, { threshold: 0.4 });
  imgGlowObs.observe(sobreImgEl);
}

// ===========================
// 49. CONTATO ITEMS SEQUENTIAL REVEAL
// ===========================
const contatoObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.contato-item').forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-20px)';
      setTimeout(() => {
        item.style.transition = `opacity 0.5s, transform 0.5s`;
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }, i * 120 + 100);
    });
    contatoObs.disconnect();
  }
}, { threshold: 0.2 });
const contatoItems = document.querySelector('.contato-items');
if (contatoItems) contatoObs.observe(contatoItems);

// ===========================
// 50. TEAM CARD STAGGER
// ===========================
const equipeObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.membro').forEach((m, i) => {
      m.style.opacity = '0';
      m.style.transform = 'translateY(40px) scale(0.95)';
      setTimeout(() => {
        m.style.transition = `opacity 0.6s, transform 0.6s`;
        m.style.opacity = '1';
        m.style.transform = 'translateY(0) scale(1)';
      }, i * 120);
    });
    equipeObs.disconnect();
  }
}, { threshold: 0.1 });
const equipeGrid = document.querySelector('.equipe-grid');
if (equipeGrid) equipeObs.observe(equipeGrid);

// ===========================
// 51. BACKGROUND TEXT PARALLAX
// ===========================
const bgText = document.querySelector('.areas-bg-text');
if (bgText) {
  window.addEventListener('scroll', () => {
    const areas = document.getElementById('areas');
    if (!areas) return;
    const rect = areas.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      bgText.style.transform = `translate(-50%, calc(-50% + ${(progress - 0.5) * 60}px))`;
    }
  });
}

// ===========================
// 52. LIVE CLOCK IN FOOTER (BONUS)
// ===========================
(function () {
  const horarioEl = document.querySelector('.contato-item:last-child span');
  if (!horarioEl) return;
  function checkHours() {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes();
    const day = now.getDay();
    const isOpen = (day >= 1 && day <= 5 && h >= 8 && h < 18) || (day === 6 && h >= 9 && h < 13);
    const statusBadge = document.createElement('span');
    statusBadge.style.cssText = `
      display: inline-block; margin-left: 8px;
      padding: 2px 8px; border-radius: 50px;
      font-size: 0.7rem; font-weight: 700;
      background: ${isOpen ? 'rgba(34,197,94,0.12)' : 'rgba(232,64,28,0.10)'};
      color: ${isOpen ? '#16a34a' : 'var(--accent)'};
    `;
    statusBadge.textContent = isOpen ? '● Aberto agora' : '● Fechado';
    if (!document.querySelector('.status-badge')) {
      statusBadge.classList.add('status-badge');
      horarioEl.appendChild(statusBadge);
    }
  }
  checkHours();
  setInterval(checkHours, 60000);
})();

// ===========================
// 53. FEATURE ICON BOUNCE
// ===========================
document.querySelectorAll('.feature-icon').forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.animation = 'iconBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
  icon.addEventListener('animationend', () => {
    icon.style.animation = '';
  });
});
const iconBounceStyle = document.createElement('style');
iconBounceStyle.textContent = `
@keyframes iconBounce {
  0% { transform: scale(1); }
  50% { transform: scale(1.3) rotate(10deg); }
  100% { transform: scale(1) rotate(0deg); }
}`;
document.head.appendChild(iconBounceStyle);

// ===========================
// 54. TYPING CURSOR IN FORM INPUTS
// ===========================
// Already handled by browser natively.

// ===========================
// 55. HERO SUBTITLE WORD HIGHLIGHT
// ===========================
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
  const words = heroSubtitle.textContent.split(' ');
  heroSubtitle.innerHTML = words.map((word, i) =>
    `<span style="display:inline-block; transition: color 0.3s ${i * 0.03}s;" class="hero-word">${word}&nbsp;</span>`
  ).join('');

  heroSubtitle.addEventListener('mouseenter', () => {
    heroSubtitle.querySelectorAll('.hero-word').forEach((word, i) => {
      setTimeout(() => {
        word.style.color = '#ffffff';
        word.style.transform = 'translateY(-2px)';
      }, i * 40);
    });
  });
  heroSubtitle.addEventListener('mouseleave', () => {
    heroSubtitle.querySelectorAll('.hero-word').forEach(word => {
      word.style.color = '';
      word.style.transform = '';
    });
  });
}

// ===========================
// 56+ MICRO-ANIMATIONS & POLISH
// ===========================

// Contato icons bounce
document.querySelectorAll('.contato-icon').forEach(icon => {
  const parent = icon.closest('.contato-item');
  if (parent) {
    parent.addEventListener('mouseenter', () => {
      icon.style.transform = 'rotate(-10deg) scale(1.15)';
      icon.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    parent.addEventListener('mouseleave', () => {
      icon.style.transform = '';
    });
  }
});

// Stats hover zoom
document.querySelectorAll('.stat').forEach(stat => {
  stat.addEventListener('mouseenter', () => {
    stat.style.transform = 'scale(1.05)';
    stat.style.transition = 'transform 0.3s';
  });
  stat.addEventListener('mouseleave', () => {
    stat.style.transform = '';
  });
});

// Footer links wave on hover over list
document.querySelectorAll('.footer-links ul').forEach(list => {
  list.addEventListener('mouseenter', () => {
    list.querySelectorAll('li').forEach((li, i) => {
      setTimeout(() => {
        li.querySelector('a').style.paddingLeft = '4px';
        li.querySelector('a').style.transition = `padding-left 0.2s`;
      }, i * 40);
    });
  });
  list.addEventListener('mouseleave', () => {
    list.querySelectorAll('a').forEach(a => {
      a.style.paddingLeft = '';
    });
  });
});

// Membro ring speed on hover
document.querySelectorAll('.membro').forEach(m => {
  const ring = m.querySelector('.membro-ring');
  m.addEventListener('mouseenter', () => {
    if (ring) ring.style.animationDuration = '3s';
  });
  m.addEventListener('mouseleave', () => {
    if (ring) ring.style.animationDuration = '';
  });
});

// CTA button arrow bounce
const ctaBtn = document.querySelector('.cta-content .btn');
if (ctaBtn) {
  const arrowEl = ctaBtn.querySelector('i');
  setInterval(() => {
    if (arrowEl) {
      arrowEl.style.transform = 'translateX(4px)';
      arrowEl.style.transition = 'transform 0.3s';
      setTimeout(() => { arrowEl.style.transform = ''; }, 300);
    }
  }, 2000);
}

// Scroll progress bar glow
progressBar.addEventListener('mouseover', () => {
  progressBar.style.filter = 'brightness(1.3)';
});

// Case card author avatar pulse
document.querySelectorAll('.author-avatar').forEach(av => {
  setInterval(() => {
    av.style.boxShadow = '0 0 0 4px rgba(232,64,28,0.15)';
    setTimeout(() => av.style.boxShadow = '', 500);
  }, 3500 + Math.random() * 2000);
});

// Hero badge hover scale
const heroBadge = document.querySelector('.hero-badge');
if (heroBadge) {
  heroBadge.addEventListener('mouseenter', () => {
    heroBadge.style.transform = 'scale(1.05)';
    heroBadge.style.transition = 'transform 0.3s';
  });
  heroBadge.addEventListener('mouseleave', () => {
    heroBadge.style.transform = '';
  });
}

// Smooth section color change on scroll
const sections2 = [
  { el: document.getElementById('home'), bg: 'transparent' },
  { el: document.querySelector('.sobre'), bg: '#f4f6fb' },
  { el: document.querySelector('.areas'), bg: '#ffffff' },
  { el: document.querySelector('.cases'), bg: '#f4f6fb' },
];

// Lazy load images (if any)
if ('IntersectionObserver' in window) {
  document.querySelectorAll('img[data-src]').forEach(img => {
    const imgObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        img.src = img.dataset.src;
        imgObs.disconnect();
      }
    });
    imgObs.observe(img);
  });
}

// Accessibility: focus visible outline
document.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

const a11yStyle = document.createElement('style');
a11yStyle.textContent = `
.keyboard-nav *:focus {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}`;
document.head.appendChild(a11yStyle);

// Console Easter Egg
console.log('%c⚖️ LEX CONSULTORIA JURÍDICA', 'font-family: Georgia; font-size: 24px; font-weight: bold; color: #1a2744;');
console.log('%cDesenvolvido com ❤️ e mais de 100 animações!', 'font-size: 14px; color: #e8401c;');