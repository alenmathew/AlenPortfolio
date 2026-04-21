document.addEventListener('DOMContentLoaded', () => {
  // ── Theme Toggle ──
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) htmlEl.setAttribute('data-theme', saved);

  themeToggle.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ── Mobile Menu ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('active'));
  document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('active'));
  });

  // ── Animated Tagline ──
  const taglines = [
    "Crafting seamless mobile experiences.",
    "6+ years building scalable cross-platform apps.",
    "Clean code. Beautiful interfaces.",
  ];
  const taglineEl = document.getElementById('animated-tagline');
  let tagIdx = 0, charIdx = 0, deleting = false;

  function typeTagline() {
    const current = taglines[tagIdx];
    if (!deleting) {
      taglineEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        setTimeout(() => { deleting = true; typeTagline(); }, 2500);
        return;
      }
      setTimeout(typeTagline, 60);
    } else {
      taglineEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        tagIdx = (tagIdx + 1) % taglines.length;
        setTimeout(typeTagline, 400);
        return;
      }
      setTimeout(typeTagline, 30);
    }
  }
  if (taglineEl) setTimeout(typeTagline, 1200);

  // ── Cinematic Hero Reveal ──
  document.querySelectorAll('.cinematic-reveal').forEach(el => {
    const delay = parseInt(el.dataset.delay || '0');
    setTimeout(() => el.classList.add('show'), 300 + delay);
  });

  // ── Scroll Progress ──
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / h * 100) + '%';
  }, { passive: true });

  // ── Scene Reveal (Intersection Observer) ──
  const scenes = document.querySelectorAll('.scene');
  const sceneObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  scenes.forEach(s => sceneObs.observe(s));

  // ── Counter Animation ──
  const counters = document.querySelectorAll('.stat-number[data-count]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current;
        }, 40);
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObs.observe(c));

  // ── Subtle parallax on scroll ──
  const heroOrbs = document.querySelectorAll('.hero-orb');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroOrbs.forEach((orb, i) => {
      const speed = (i + 1) * 0.08;
      orb.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });

  // ── Nav background on scroll ──
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
});
