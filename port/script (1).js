/* ==========================================================================
   NAVBAR: scroll state, mobile toggle, active link, smooth scroll
   ========================================================================== */
function initNavbar(){
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('navbarNav');
  const links = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

    const closeBtn = document.getElementById('navClose');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  links.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = [...links].map(l => document.querySelector(l.getAttribute('href')));
  const setActive = () => {
    let currentIndex = 0;
    sections.forEach((sec, i) => {
      if (sec && window.scrollY >= sec.offsetTop - 140) currentIndex = i;
    });
    links.forEach(l => l.classList.remove('is-active'));
    links[currentIndex].classList.add('is-active');
  };
  window.addEventListener('scroll', setActive, { passive:true });
  setActive();
}

/* ==========================================================================
   HERO: rotating role text (typewriter-lite)
   ========================================================================== */
function initRoleRotator(){
  const el = document.getElementById('roleText');
  const roles = ['Frontend Engineer', 'Web Designer', 'Computer Science Student'];
  let roleIndex = 0, charIndex = roles[0].length, deleting = false;

  const tick = () => {
    const current = roles[roleIndex];
    if (!deleting){
      charIndex++;
      if (charIndex > current.length){
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0){
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
      }
    }
    el.textContent = current.slice(0, charIndex);
    setTimeout(tick, deleting ? 35 : 65);
  };
  charIndex = 0;
  setTimeout(tick, 400);
}


function initConstellation(){
  const svg = document.getElementById('constellationSvg');
  if (!svg) return;
  const ns = 'http://www.w3.org/2000/svg';
  const W = 1200, H = 900, COUNT = 34;
  const points = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.6 + 1
  }));

  points.forEach((p, i) => {
    points.slice(i + 1).forEach(q => {
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 170){
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', p.x); line.setAttribute('y1', p.y);
        line.setAttribute('x2', q.x); line.setAttribute('y2', q.y);
        svg.appendChild(line);
      }
    });
  });

  points.forEach(p => {
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', p.x); circle.setAttribute('cy', p.y);
    circle.setAttribute('r', p.r);
    circle.style.opacity = (Math.random() * 0.5 + 0.4).toFixed(2);
    svg.appendChild(circle);
  });
}

/* ==========================================================================
   CURSOR GLOW: follow pointer
   ========================================================================== */
function initCursorGlow(){
  const glow = document.querySelector('.cursor-glow');
  if (!glow || window.matchMedia('(max-width: 900px)').matches) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  }, { passive:true });
}

/* ==========================================================================
   SCROLL REVEAL: IntersectionObserver fade/slide-up
   ========================================================================== */
function initScrollReveal(){
  const items = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting){
        setTimeout(() => entry.target.classList.add('is-visible'), (idx % 4) * 90);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  items.forEach(item => observer.observe(item));
}

/* ==========================================================================
   ABOUT: animated stat counters
   ========================================================================== */
function initStatCounters(){
  const stats = document.querySelectorAll('.stat-card__num');
  if (!stats.length) return;

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
}

/* ==========================================================================
   BACK TO TOP
   ========================================================================== */
function initBackToTop(){
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 600);
  }, { passive:true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   CONTACT FORM: validation + fake submit
   ========================================================================== */
function initContactForm(){
  const form = document.getElementById('contactForm');
  if (!form) return;
  const success = document.getElementById('formSuccess');
  const submitLabel = document.getElementById('submitLabel');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    subject: (v) => v.trim().length >= 3 || 'Subject is too short.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.'
  };

  const validateField = (field) => {
    const group = field.closest('.form-group');
    const errorEl = document.getElementById(field.id + 'Error');
    const result = validators[field.name](field.value);
    if (result === true){
      group.classList.remove('has-error');
      errorEl.textContent = '';
      return true;
    } else {
      group.classList.add('has-error');
      errorEl.textContent = result;
      return false;
    }
  };

  Object.keys(validators).forEach(name => {
    const field = form.elements[name];
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-group').classList.contains('has-error')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = Object.keys(validators).map(name => form.elements[name]);
    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) return;

    submitLabel.textContent = 'Sending...';
    setTimeout(() => {
      submitLabel.textContent = 'Send Message';
      success.classList.add('is-visible');
      form.reset();
      setTimeout(() => success.classList.remove('is-visible'), 4000);
    }, 900);
  });
}

/* ==========================================================================
   FOOTER YEAR
   ========================================================================== */
function initFooterYear(){
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ==========================================================================
   IMAGE FULLSCREEN VIEWER
   ========================================================================== */
function initImageViewer(){
  const modal = document.getElementById('imageModal');
  const fullImage = document.getElementById('fullImage');
  const images = document.querySelectorAll('.project-image');
  const closeBtn = document.querySelector('.image-close');

  if (!modal || !fullImage || !images.length) return;

  images.forEach(img => {
    img.addEventListener('click', () => {
      fullImage.src = img.src;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal(){
    modal.style.display = 'none';
    fullImage.src = '';
    document.body.style.overflow = '';
  }

  if (closeBtn){
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal){
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape'){
      closeModal();
    }
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initRoleRotator();
  initConstellation();
  initCursorGlow();
  initScrollReveal();
  initStatCounters();
  initBackToTop();
  initContactForm();
  initFooterYear();
   initImageViewer();
});
