/* ===========================
   GameCards KE — script.js
   =========================== */

/* ─── Particle Background ─── */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 18000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.6
          ? `rgba(0, 114, 206, `
          : Math.random() > 0.5
          ? `rgba(255, 215, 0, `
          : `rgba(255, 255, 255, `,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    animId = requestAnimationFrame(drawParticles);
  }

  resize();
  createParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
})();

/* ─── Navbar Scroll Effect ─── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ─── Mobile Hamburger Menu ─── */
(function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();

/* ─── Hero Image Parallax on Mouse Move ─── */
(function () {
  const img = document.querySelector('.hero-ps-image');
  const wrap = document.querySelector('.hero-image-wrap');
  if (!img || !wrap) return;

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    img.style.transform = `translateY(var(--float-y, 0px)) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
  });
  document.addEventListener('mouseleave', () => {
    img.style.transform = '';
  });
})();

/* ─── Product Card 3D Tilt ─── */
(function () {
  const cards = document.querySelectorAll('.product-card, .gift-amount-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform =
        `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ─── Scroll Animations (Intersection Observer) ─── */
(function () {
  const elements = document.querySelectorAll(
    '.product-card, .step-card, .contact-card, .info-card, .gift-amount-card, .product-group-header, .section-header'
  );

  elements.forEach(el => {
    el.classList.add('fade-in-up');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    observer.observe(el);
  });
})();

/* ─── Product Selection → Fill Order Form ─── */
function selectProduct(productName) {
  const formSection = document.getElementById('order');
  const productSelect = document.getElementById('product');
  const whatsappFloat = document.getElementById('whatsappFloat');

  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Small delay to let scroll finish, then set value
  setTimeout(() => {
    if (productSelect) {
      // Find best matching option
      const options = productSelect.options;
      for (let i = 0; i < options.length; i++) {
        const val = options[i].value.toLowerCase();
        const target = productName.toLowerCase();
        if (val.includes(target) || target.includes(val.split('–')[0].trim().toLowerCase())) {
          productSelect.selectedIndex = i;
          productSelect.dispatchEvent(new Event('change'));
          break;
        }
      }
      // Highlight the select
      productSelect.closest('.input-wrapper').classList.add('highlight-input');
      setTimeout(() => {
        productSelect.closest('.input-wrapper').classList.remove('highlight-input');
      }, 2000);
    }
  }, 600);
}

/* Input highlight animation */
const style = document.createElement('style');
style.textContent = `
  .highlight-input input,
  .highlight-input select {
    border-color: #FFD700 !important;
    box-shadow: 0 0 0 3px rgba(255,215,0,0.2) !important;
    transition: all 0.3s ease !important;
  }
`;
document.head.appendChild(style);

/* ─── Order Form Handling ─── */
(function () {
  const form = document.getElementById('orderForm');
  const submitBtn = document.getElementById('submitBtn');
  const toast = document.getElementById('toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.closest('.input-wrapper, .form-agreement')?.classList.remove('field-error');
      if (!field.value || (field.type === 'checkbox' && !field.checked)) {
        field.closest('.input-wrapper, .form-agreement')?.classList.add('field-error');
        valid = false;
      }
    });
    if (!valid) {
      const firstError = form.querySelector('.field-error input, .field-error select, .field-error textarea');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError?.focus();
      return;
    }

    // Collect form values
    const name     = document.getElementById('fullName').value.trim();
    const email    = document.getElementById('email').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const product  = document.getElementById('product').value;
    const region   = document.getElementById('region').value;
    const quantity = document.getElementById('quantity').value;
    const notes    = document.getElementById('notes').value.trim();

    // Build email body
    const body = [
      '🎮 NEW ORDER — GameCards KE',
      '─────────────────────────────',
      `Name:        ${name}`,
      `Email:       ${email}`,
      `WhatsApp:    ${whatsapp}`,
      `Product:     ${product}`,
      `Region:      ${region}`,
      `Quantity:    ${quantity}`,
      notes ? `Notes:       ${notes}` : '',
      '─────────────────────────────',
      'Sent from GameCards KE website.',
    ].filter(Boolean).join('\n');

    const subject = encodeURIComponent(`🎮 New Order: ${product} — ${name}`);
    const bodyEnc = encodeURIComponent(body);
    const mailto  = `mailto:mhussein5477@gmail.com?subject=${subject}&body=${bodyEnc}`;

    // Animate button
    if (submitBtn) {
      const original = submitBtn.innerHTML;
      submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Opening Email...</span>`;
      submitBtn.disabled = true;
      setTimeout(() => {
        submitBtn.innerHTML = original;
        submitBtn.disabled = false;
      }, 3000);
    }

    // Open mail client
    window.location.href = mailto;

    // Show toast
    showToast();

    // Reset form after short delay
    setTimeout(() => form.reset(), 1500);
  });

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 6000);
  }
})();

/* ─── Smooth Active Nav Links ─── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle(
              'active-link',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => observer.observe(s));

  // Add active link style
  const activeStyle = document.createElement('style');
  activeStyle.textContent = `.active-link { color: #fff !important; background: rgba(255,255,255,0.08) !important; }`;
  document.head.appendChild(activeStyle);
})();

/* ─── WhatsApp Float Show/Hide on Scroll ─── */
(function () {
  const waFloat = document.getElementById('whatsappFloat');
  if (!waFloat) return;

  let lastY = 0;
  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (currentY > 300) {
      waFloat.style.opacity = '1';
      waFloat.style.pointerEvents = 'all';
    } else {
      waFloat.style.opacity = '0.7';
    }
    lastY = currentY;
  }, { passive: true });
})();

/* ─── Number Counter Animation ─── */
(function () {
  const stats = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          const num = parseFloat(text.replace(/[^0-9.]/g, ''));
          const suffix = text.replace(/[0-9.]/g, '');
          const isFloat = text.includes('.');

          if (isNaN(num)) return;

          let start = 0;
          const duration = 1200;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = isFloat
              ? (eased * num).toFixed(1)
              : Math.floor(eased * num);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  stats.forEach(s => observer.observe(s));
})();

