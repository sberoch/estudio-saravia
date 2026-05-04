// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Mobile submenu toggle
document.querySelectorAll('.has-submenu > a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 767) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// Close mobile menu on link click
document.querySelectorAll('.nav a:not(.has-submenu > a)').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 767) {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
});

// Parallax scrolling
const parallaxElements = document.querySelectorAll('[data-parallax]');

function updateParallax() {
  const scrollY = window.scrollY;
  parallaxElements.forEach(el => {
    const speed = parseFloat(el.dataset.parallax);
    const rect = el.parentElement.getBoundingClientRect();
    const parentTop = rect.top + scrollY;
    const offset = (scrollY - parentTop) * speed;
    el.style.transform = `translate3d(0, ${offset}px, 0)`;
  });
}

window.addEventListener('scroll', updateParallax, { passive: true });
updateParallax();

// Scroll reveal
const revealElements = document.querySelectorAll('[data-reveal], [data-stagger]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Smooth scroll to anchor on page load
if (window.location.hash) {
  setTimeout(() => {
    const target = document.querySelector(window.location.hash);
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  }, 100);
}

// Counter animation for stats
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const text = el.textContent.trim();
    const match = text.match(/^([+]?)(\d+)([^\d]*)$/);
    if (!match) return;
    const prefix = match[1];
    const target = parseInt(match[2], 10);
    const suffix = match[3];
    let current = 0;
    const duration = 1800;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(target * eased);
      el.textContent = prefix + current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const statsSection = document.querySelector('.section-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const nombre = encodeURIComponent(data.get('nombre') || '');
    const servicio = encodeURIComponent(data.get('servicio') || '');
    const mensaje = encodeURIComponent(data.get('mensaje') || '');
    const subject = `Consulta - ${servicio || 'Estudio Saravia'}`;
    const body = `Nombre: ${decodeURIComponent(nombre)}%0D%0A%0D%0A${decodeURIComponent(mensaje)}`;
    window.location.href = `mailto:saraviamarcelo3059@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    document.getElementById('formSuccess').classList.add('visible');
  });
}
