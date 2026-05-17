/* ═══════════════════════════════════════════════════════════════
   CYBERPUNK PORTFOLIO — script.js
   Author: Your Name
   Features: GSAP animations, parallax, typed text, canvas particles,
             scroll reveal, cursor, loader, counters, form handling
═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── Wait for DOM ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  /* ═══════════════════════════════════════════
     1. LOADING SCREEN
  ═══════════════════════════════════════════ */
  const loader      = document.getElementById('loader');
  const loaderBar   = document.getElementById('loader-bar');
  const loaderPct   = document.getElementById('loader-percent');
  const loaderText  = document.getElementById('loader-text');

  const loadingPhrases = ['INITIALIZING', 'LOADING ASSETS', 'CALIBRATING', 'READY'];
  let progress = 0;
  let phraseIdx = 0;

  const loaderInterval = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress > 100) progress = 100;

    loaderBar.style.width = `${progress}%`;
    loaderPct.textContent = `${Math.floor(progress)}%`;

    const pIdx = Math.floor((progress / 100) * (loadingPhrases.length - 1));
    if (pIdx !== phraseIdx) {
      phraseIdx = pIdx;
      loaderText.textContent = loadingPhrases[phraseIdx];
    }

    if (progress >= 100) {
      clearInterval(loaderInterval);
      loaderText.textContent = 'READY';
      loaderPct.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        initAnimations();
      }, 500);
    }
  }, 80);


  /* ═══════════════════════════════════════════
     2. CUSTOM CURSOR
  ═══════════════════════════════════════════ */
  const cursor         = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursor-follower');

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top  = `${mouseY}px`;
    });

    // Smooth follower
    function animateCursor() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      cursorFollower.style.left = `${followerX}px`;
      cursorFollower.style.top  = `${followerY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover state
    const hoverTargets = document.querySelectorAll('a, button, .skill-category, .testi-card, .process-step__card');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorFollower.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorFollower.classList.remove('hover');
      });
    });
  }


  /* ═══════════════════════════════════════════
     3. MOUSE GLOW FOLLOW
  ═══════════════════════════════════════════ */
  const mouseGlow = document.createElement('div');
  mouseGlow.className = 'mouse-glow';
  document.body.appendChild(mouseGlow);

  let glowX = 0, glowY = 0;
  let targetX = 0, targetY = 0;

  document.addEventListener('mousemove', e => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animateGlow() {
    glowX += (targetX - glowX) * 0.06;
    glowY += (targetY - glowY) * 0.06;
    mouseGlow.style.left = `${glowX}px`;
    mouseGlow.style.top  = `${glowY}px`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();


  /* ═══════════════════════════════════════════
     4. SCROLL PROGRESS
  ═══════════════════════════════════════════ */
  const scrollProgress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled     = (window.scrollY / docHeight) * 100;
    scrollProgress.style.width = `${scrolled}%`;
  }, { passive: true });


  /* ═══════════════════════════════════════════
     5. STICKY NAVBAR
  ═══════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });


  /* ═══════════════════════════════════════════
     6. MOBILE NAVIGATION
  ═══════════════════════════════════════════ */
  const navToggle  = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openMenu() {
    navToggle.classList.add('active');
    mobileMenu.classList.add('open');
    mobileMenu.removeAttribute('aria-hidden');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  }

  function closeMenu() {
    navToggle.classList.remove('active');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  navToggle.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) closeMenu();
    else openMenu();
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  /* ═══════════════════════════════════════════
     7. HERO CANVAS — PARTICLE SYSTEM
  ═══════════════════════════════════════════ */
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resizeCanvas() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x     = Math.random() * canvas.width;
      this.y     = Math.random() * canvas.height;
      this.size  = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.7
        ? '#a855f7'
        : Math.random() > 0.5
          ? '#00d4ff'
          : '#06ffa5';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  // Create particles
  const PARTICLE_COUNT = window.innerWidth < 768 ? 60 : 140;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  // Draw connections
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 100)})`;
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
    animFrame = requestAnimationFrame(animateParticles);
  }

  animateParticles();


  /* ═══════════════════════════════════════════
     8. TYPED TEXT EFFECT
  ═══════════════════════════════════════════ */
  const typedEl = document.getElementById('typed-text');
  const roles   = [
    'Frontend Developer',
    'WordPress Specialist',
    'Content Writer',
    'UI Craftsman',
    'SEO Strategist'
  ];
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function typeText() {
    const current = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    typedEl.textContent = current.substring(0, charIdx);

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIdx === current.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 300;
    }

    setTimeout(typeText, delay);
  }

  setTimeout(typeText, 2000);


  /* ═══════════════════════════════════════════
     9. SCROLL REVEAL
  ═══════════════════════════════════════════ */
  const revealEls = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('[data-reveal]'));
        const idx = siblings.indexOf(entry.target);
        
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, idx * 80);

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ═══════════════════════════════════════════
     10. ANIMATED COUNTERS
  ═══════════════════════════════════════════ */
  const counterEls = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 2000;
        const start  = performance.now();

        function updateCounter(now) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased    = 1 - Math.pow(1 - progress, 4); // ease out quartic
          el.textContent = Math.floor(eased * target);

          if (progress < 1) requestAnimationFrame(updateCounter);
          else el.textContent = target;
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.6 });

  counterEls.forEach(el => counterObserver.observe(el));


  /* ═══════════════════════════════════════════
     11. SKILL BARS ANIMATION
  ═══════════════════════════════════════════ */
  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach(bar => skillObserver.observe(bar));


  /* ═══════════════════════════════════════════
     12. GSAP ANIMATIONS (if available)
  ═══════════════════════════════════════════ */
  function initAnimations() {
    if (typeof gsap === 'undefined') {
      // Fallback: simple reveal
      document.querySelectorAll('[data-reveal]').forEach(el => {
        el.style.transition = 'opacity 0.7s, transform 0.7s';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const heroTl = gsap.timeline({ delay: 0.2 });

    heroTl
      .fromTo('.hero__eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo('.hero__line', { opacity: 0, y: 60, skewY: 4 }, {
        opacity: 1, y: 0, skewY: 0,
        duration: 0.9, stagger: 0.12, ease: 'expo.out'
      }, '-=0.4')
      .fromTo('.hero__subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .fromTo('.hero__desc',    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero__cta',     { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero__scroll-hint', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

    // Override default reveal for elements already in viewport
    document.querySelectorAll('[data-reveal]').forEach(el => {
      if (!el.classList.contains('revealed')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
      }
    });

    // Parallax on hero orbs
    document.querySelectorAll('.hero__orb').forEach((orb, i) => {
      gsap.to(orb, {
        y: (i + 1) * -80,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Hero grid parallax
    gsap.to('.hero__grid', {
      backgroundPositionY: '40%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });

    // Section titles reveal
    document.querySelectorAll('.section-title').forEach(title => {
      gsap.fromTo(title,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: title, start: 'top 85%', toggleActions: 'play none none none' }
        }
      );
    });

    // Process steps stagger
    gsap.fromTo('.process-step', 
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process__timeline',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Testimonial cards
    gsap.fromTo('.testi-card',
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1, scale: 1, y: 0,
        duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.testimonials__track',
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Skill categories
    gsap.fromTo('.skill-category',
      { opacity: 0, x: -30 },
      {
        opacity: 1, x: 0,
        duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills__grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Tool badges
    gsap.fromTo('.tool-badge',
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0,
        duration: 0.5, stagger: 0.05, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills__tools',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    // About visual
    gsap.fromTo('.about__avatar',
      { opacity: 0, scale: 0.9, rotation: -3 },
      {
        opacity: 1, scale: 1, rotation: 0,
        duration: 1, ease: 'expo.out',
        scrollTrigger: {
          trigger: '.about__visual',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Contact section
    gsap.fromTo('.contact__info',
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact__grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    gsap.fromTo('.contact__form',
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact__grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    console.log('[Portfolio] GSAP animations initialized.');
  }


  /* ═══════════════════════════════════════════
     13. SMOOTH SCROLL
  ═══════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Update URL without jump
      history.pushState(null, '', link.getAttribute('href'));
    });
  });


  /* ═══════════════════════════════════════════
     14. LOGIN FORM
  ═══════════════════════════════════════════ */
  const loginForm      = document.getElementById('login-form');
  const loginPanel     = document.getElementById('login-panel');
  const loggedInState  = document.getElementById('logged-in-state');
  const logoutBtn      = document.getElementById('logout-btn');

  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();

      const email = loginForm.querySelector('#login-email').value.trim();
      const pass  = loginForm.querySelector('#login-pass').value.trim();

      if (!email || !pass) return;

      // Simulate login
      loginForm.hidden = true;
      loggedInState.hidden = false;
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      loggedInState.hidden = true;
      loginForm.hidden = false;
      loginForm.reset();
    });
  }


  /* ═══════════════════════════════════════════
     15. CONTACT FORM
  ═══════════════════════════════════════════ */
  const contactForm   = document.getElementById('contact-form');
  const formSuccess   = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const name    = contactForm.querySelector('#c-name').value.trim();
      const email   = contactForm.querySelector('#c-email').value.trim();
      const message = contactForm.querySelector('#c-message').value.trim();

      if (!name || !email || !message) return;

      // Simulate send
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.querySelector('.btn__text').textContent = 'Transmitting...';

      setTimeout(() => {
        contactForm.reset();
        formSuccess.hidden = false;
        btn.disabled = false;
        btn.querySelector('.btn__text').textContent = 'Transmit Message';

        setTimeout(() => { formSuccess.hidden = true; }, 5000);
      }, 1200);
    });
  }


  /* ═══════════════════════════════════════════
     16. NEON HOVER GLOW ON CARDS
  ═══════════════════════════════════════════ */
  document.querySelectorAll('.skill-category, .testi-card, .process-step__card, .stat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });


  /* ═══════════════════════════════════════════
     17. ACTIVE NAV LINK ON SCROLL
  ═══════════════════════════════════════════ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--clr-neon-blue)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => sectionObserver.observe(section));


  /* ═══════════════════════════════════════════
     18. TOOL BADGE HOVER — COLOR CYCLE
  ═══════════════════════════════════════════ */
  const toolColors = [
    'var(--clr-neon-blue)',
    'var(--clr-neon-purple)',
    'var(--clr-neon-cyan)',
    'var(--clr-neon-pink)'
  ];

  document.querySelectorAll('.tool-badge').forEach((badge, i) => {
    const color = toolColors[i % toolColors.length];
    badge.addEventListener('mouseenter', () => {
      badge.style.color = color;
      badge.style.borderColor = color;
      badge.style.boxShadow = `0 0 16px ${color}40`;
    });
    badge.addEventListener('mouseleave', () => {
      badge.style.color = '';
      badge.style.borderColor = '';
      badge.style.boxShadow = '';
    });
  });


  /* ═══════════════════════════════════════════
     19. FLOAT TAGS — MOUSE PARALLAX
  ═══════════════════════════════════════════ */
  const hero = document.getElementById('hero');
  const floatTags = document.querySelectorAll('.float-tag');

  if (hero && floatTags.length) {
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width  - 0.5;
      const cy = (e.clientY - rect.top)  / rect.height - 0.5;

      floatTags.forEach((tag, i) => {
        const depth = (i + 1) * 8;
        tag.style.transform = `translateY(${-cy * depth}px) translateX(${cx * depth * 0.5}px)`;
      });
    });

    hero.addEventListener('mouseleave', () => {
      floatTags.forEach(tag => { tag.style.transform = ''; });
    });
  }


  /* ═══════════════════════════════════════════
     20. KEYBOARD ACCESSIBILITY
  ═══════════════════════════════════════════ */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  console.log('[Portfolio] Cyberpunk Portfolio Initialized ✓');
});
