/* =============================================
   PORTFOLIO - FANOMEZANTSOA Andriniaina Laurent
   script.js - Animations & Interactivité
============================================= */

// ==============================
// 1. PARTICULES ANIMÉES (Canvas)
// ==============================
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x   = Math.random() * W;
      this.y   = Math.random() * H;
      this.r   = Math.random() * 1.5 + 0.3;
      this.vx  = (Math.random() - 0.5) * 0.3;
      this.vy  = (Math.random() - 0.5) * 0.3;
      this.a   = Math.random() * 0.6 + 0.1;
      this.col = Math.random() > 0.7 ? '#00d4ff' : '#1557f5';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col;
      ctx.globalAlpha = this.a;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function drawLines() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#00d4ff';
          ctx.globalAlpha = (1 - d / maxDist) * 0.12;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animId = requestAnimationFrame(loop);
  }

  function init() {
    resize();
    particles = [];
    const count = Math.floor((W * H) / 10000);
    for (let i = 0; i < Math.min(count, 120); i++) particles.push(new Particle());
    cancelAnimationFrame(animId);
    loop();
  }

  window.addEventListener('resize', init);
  init();
})();


// ==============================
// 2. SCROLL REVEAL (Intersection Observer)
// ==============================
(function initScrollReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');

        // Lancer les barres de compétences
        const fills = e.target.querySelectorAll('.skill-fill');
        fills.forEach(f => {
          const pct = f.getAttribute('data-pct');
          setTimeout(() => { f.style.width = pct + '%'; }, 200);
        });

        // Lancer les cercles soft skills
        const circles = e.target.querySelectorAll('.soft-circle');
        circles.forEach(c => {
          const val = parseInt(c.getAttribute('data-val'));
          setTimeout(() => {
            const deg = (val / 100) * 360;
            c.style.background = `conic-gradient(#00d4ff ${deg}deg, rgba(0,212,255,0.12) ${deg}deg)`;
          }, 300);
        });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.card-reveal').forEach(el => io.observe(el));
})();


// ==============================
// 3. BARRE DE COMPÉTENCES GLOBALE
// ==============================
(function initSkillBars() {
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(f => {
          const pct = f.getAttribute('data-pct');
          f.style.width = pct + '%';
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-group').forEach(el => sectionObs.observe(el));
})();


// ==============================
// 4. NAVBAR - Effet au scroll
// ==============================
(function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.style.background = 'rgba(2, 12, 46, 0.97)';
      nav.style.boxShadow  = '0 4px 30px rgba(0, 212, 255, 0.1)';
    } else {
      nav.style.background = 'rgba(2, 12, 46, 0.85)';
      nav.style.boxShadow  = 'none';
    }
  });
})();


// ==============================
// 5. SMOOTH SCROLL & ACTIVE LINK
// ==============================
(function initSmoothNav() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => io.observe(s));
})();


// ==============================
// 6. CURSOR GLOW EFFECT (mouse)
// ==============================
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    background: radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();


// ==============================
// 7. TYPING EFFECT sur le tagline
// ==============================
(function initTyping() {
  const el = document.querySelector('.hero-subtitle');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(type, 60);
    }
  }
  setTimeout(type, 600);
})();


// ==============================
// 8. COMPTEUR ANIMÉ (âge, etc.)
// ==============================
function animateNumber(el, from, to, duration) {
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(from + (to - from) * p);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}


// ==============================
// 9. ACTIVE NAV LINK STYLE
// ==============================
const navStyle = document.createElement('style');
navStyle.textContent = `.nav-link.active { color: #00d4ff; } .nav-link.active::after { width: 100%; }`;
document.head.appendChild(navStyle);


// ==============================
// 10. TILT EFFECT sur les cartes
// ==============================
(function initTilt() {
  document.querySelectorAll('.apropos-card, .skills-group').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
})();

console.log('%c PORTFOLIO - FANOMEZANTSOA Andriniaina Laurent 🚀', 'color:#00d4ff; font-size:14px; font-weight:bold;');
