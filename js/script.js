/* ===== PORTFOLIO JAVASCRIPT ===== */
(function () {
  'use strict';

  /* ----- LOADER ----- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1200);
  });

  /* ----- NAVBAR SCROLL ----- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a, .mobile-nav a');

  function onScroll() {
    const sy = window.scrollY;
    navbar.classList.toggle('scrolled', sy > 60);

    // Active link
    let current = '';
    sections.forEach(s => {
      if (sy >= s.offsetTop - 200) current = s.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });

    // Back to top
    document.getElementById('backToTop').classList.toggle('visible', sy > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- MOBILE MENU ----- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  function toggleMenu(open) {
    hamburger.classList.toggle('active', open);
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  hamburger.addEventListener('click', () => toggleMenu(!mobileNav.classList.contains('open')));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ----- BACK TO TOP ----- */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ----- TYPING ANIMATION ----- */
  const phrases = [
    'Building Responsive Websites',
    'Crafting Modern UI/UX',
    'Creating Smooth Animations',
    'Turning Ideas Into Reality',
    'Pixel-Perfect Development'
  ];
  let pi = 0, ci = 0, deleting = false;
  const typingEl = document.getElementById('typingText');

  function typeLoop() {
    const phrase = phrases[pi];
    if (!deleting) {
      typingEl.textContent = phrase.substring(0, ci + 1);
      ci++;
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 70);
    } else {
      typingEl.textContent = phrase.substring(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 40);
    }
  }
  typeLoop();

  /* ----- SCROLL REVEAL ----- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ----- SKILL CIRCLES ANIMATION ----- */
  const skillItems = document.querySelectorAll('.skill-item');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const pct = parseInt(item.dataset.percent);
        const circle = item.querySelector('.progress');
        const r = circle.getAttribute('r');
        const circumference = 2 * Math.PI * parseFloat(r);
        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;
        setTimeout(() => {
          circle.style.strokeDashoffset = circumference - (circumference * pct / 100);
        }, 200);
        skillObserver.unobserve(item);
      }
    });
  }, { threshold: 0.3 });
  skillItems.forEach(item => skillObserver.observe(item));

  /* ----- COUNTER ANIMATION ----- */
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current + '+';
        }, 50);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ----- PARTICLES ----- */
  const canvas = document.getElementById('particlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        // Mouse influence
        const dx = mouseX - this.x, dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          this.x -= dx * 0.008;
          this.y -= dy * 0.008;
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(74,222,128,${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(74,222,128,${0.06 * (1 - dist / 100)})`;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    animateParticles();

    document.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    });
  }

  /* ----- MOUSE PARALLAX (Hero) ----- */
  const hero = document.querySelector('.hero');
  
  function handleParallax(e) {
    const { clientX, clientY } = e;
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    const dx = (clientX - cx) / cx, dy = (clientY - cy) / cy;
    document.querySelectorAll('.hero-gradient').forEach((g, i) => {
      g.style.transform = `translate(${dx * (i + 1) * 15}px, ${dy * (i + 1) * 15}px)`;
    });
    const orbit = document.querySelector('.orbit-container');
    if (orbit) {
      orbit.style.transform = `translate(${dx * 10}px, ${dy * 10}px)`;
    }
  }

  if (hero) hero.addEventListener('mousemove', handleParallax);

  /* ----- CUSTOM CURSOR ----- */
  const customCursor = document.getElementById('customCursor');
  if (customCursor) {
    document.addEventListener('mousemove', (e) => {
      customCursor.style.left = e.clientX + 'px';
      customCursor.style.top = e.clientY + 'px';
    });

    const clickableElements = document.querySelectorAll('a, button, input, textarea, .hamburger, .orbit-item, .skill-item, .project-overlay .btn-sm, .back-to-top');
    clickableElements.forEach(el => {
      el.addEventListener('mouseenter', () => customCursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => customCursor.classList.remove('hover'));
    });
  }

  /* ----- CONTACT FORM ----- */
  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const form = this;
    const btn = form.querySelector('button');
    const originalBtnHTML = btn.innerHTML;
    
    // Setup or get status container
    let statusEl = document.getElementById('form-status');
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.id = 'form-status';
      statusEl.style.marginTop = '15px';
      statusEl.style.fontSize = '0.9rem';
      statusEl.style.textAlign = 'center';
      statusEl.style.fontWeight = '500';
      form.appendChild(statusEl);
    }
    
    // Set loading state
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    statusEl.style.display = 'none';

    // TODO: Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual EmailJS IDs
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
      .then(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
        statusEl.textContent = 'Message sent successfully!';
        statusEl.style.color = 'var(--accent)';
        statusEl.style.display = 'block';
        form.reset();
        
        // Reset form UI after 5 seconds
        setTimeout(() => {
          btn.innerHTML = originalBtnHTML;
          btn.style.background = '';
          btn.disabled = false;
          statusEl.style.display = 'none';
        }, 5000);
      }, (error) => {
        console.error('EmailJS Error:', error);
        btn.innerHTML = originalBtnHTML;
        btn.disabled = false;
        statusEl.textContent = 'Oops! Something went wrong. Please try again.';
        statusEl.style.color = '#ff4d4d';
        statusEl.style.display = 'block';
      });
  });

  /* ----- SMOOTH SECTION ENTRY ----- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

})();
