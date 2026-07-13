/* CarNova07 - E-Commerce Parts Store & Direct WhatsApp Purchasing Integration */
gsap.registerPlugin(ScrollTrigger);

// Loader Animation & Site Header Reveal
window.addEventListener('load', () => {
  gsap.timeline()
    .to('.loader', { opacity: 0, duration: 0.45, delay: 0.4 })
    .set('.loader', { display: 'none' })
    .from('.site-header', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.hero-copy .reveal, .hero-copy .reveal-line', {
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 1.0,
      ease: 'power3.out'
    }, '-=0.4');
});

// Sticky Header Glassmorphism Scroll State
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}, { passive: true });

// Mobile Navigation Drawer Controls
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const drawerCloseBtn = document.getElementById('drawerCloseBtn');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerLinks = document.querySelectorAll('.drawer-link');

function openDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.add('active');
  mobileDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
}

function closeDrawer() {
  if (!mobileDrawer) return;
  mobileDrawer.classList.remove('active');
  mobileDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

drawerLinks.forEach(link => {
  link.addEventListener('click', closeDrawer);
});

// Custom Cursor (Fine pointer devices only)
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

if (dot && ring && matchMedia('(pointer:fine)').matches) {
  window.addEventListener('mousemove', e => {
    dot.style.left = ring.style.left = e.clientX + 'px';
    dot.style.top = ring.style.top = e.clientY + 'px';
  }, { passive: true });

  document.querySelectorAll('a, button, input').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = '#38bdf8';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '38px';
      ring.style.height = '38px';
      ring.style.borderColor = 'rgba(56, 189, 248, 0.8)';
    });
  });
}

// Three.js ambient particles
function sceneParticles(canvasId, color, count) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const geo = new THREE.BufferGeometry();
  const pos = [];
  for (let i = 0; i < count; i++) {
    pos.push((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 5);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));

  const material = new THREE.PointsMaterial({ color, size: 0.025, transparent: true, opacity: 0.85 });
  const points = new THREE.Points(geo, material);
  scene.add(points);

  function resize() {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  let targetX = 0, targetY = 0;
  if (matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', e => {
      targetX = (e.clientX / innerWidth - 0.5) * 0.2;
      targetY = (e.clientY / innerHeight - 0.5) * 0.2;
    }, { passive: true });
  }

  (function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.0006;
    points.rotation.x += (targetY - points.rotation.x) * 0.01;
    points.rotation.y += (targetX - points.rotation.y) * 0.008;
    renderer.render(scene, camera);
  })();
}

sceneParticles('heroCanvas', 0x38bdf8, matchMedia('(max-width:600px)').matches ? 80 : 220);
sceneParticles('orbCanvas', 0x0284c7, matchMedia('(max-width:600px)').matches ? 250 : 650);

// Product Tilt Card Interaction
document.querySelectorAll('.tilt-card').forEach(card => {
  if (matchMedia('(pointer:fine)').matches) {
    card.addEventListener('mousemove', e => {
      let r = card.getBoundingClientRect();
      let x = (e.clientX - r.left) / r.width - 0.5;
      let y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 7}deg)`;
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }
});

// Magnetic Buttons
document.querySelectorAll('.magnetic').forEach(el => {
  if (matchMedia('(pointer:fine)').matches) {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.14}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
    }, { passive: true });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  }
});

// Direct WhatsApp Buy Now Integration
const whatsappNumber = '919269442916';
document.querySelectorAll('.quick-buy').forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.dataset.product || 'Car Nova Part';
    const price = btn.dataset.price || '';
    const textMsg = `Hello CarNova07! 🚗\n\nI want to BUY the following car decor part:\n📦 *Product:* ${product}\n💰 *Price:* ${price}\n\nPlease confirm fitment for my car model and share ordering details.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMsg)}`, '_blank', 'noopener');
  });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.elements[0].value;
    const details = contactForm.elements[1].value;
    const textMsg = `Hello CarNova07! 🚗\n\nI would like to order car parts:\n👤 Name: ${name}\n🚘 Car Model & Desired Parts: ${details}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMsg)}`, '_blank', 'noopener');
  });
}

// FAQ Accordion
document.querySelectorAll('.faq-item button').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    document.querySelectorAll('.faq-item').forEach(x => {
      if (x !== item) x.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});

// Swiper Testimonials Initialization
new Swiper('.review-swiper', {
  slidesPerView: 1.1,
  spaceBetween: 20,
  loop: true,
  breakpoints: {
    640: { slidesPerView: 1.8 },
    1024: { slidesPerView: 2.3 }
  },
  navigation: {
    nextEl: '.swiper-nav .next',
    prevEl: '.swiper-nav .prev'
  },
  autoplay: {
    delay: 4500,
    disableOnInteraction: false
  }
});

// Scroll Trigger Animations - Guaranteed 100% visibility on all devices
gsap.utils.toArray('.section, .stats, .faq-contact').forEach(section => {
  gsap.from(section.querySelectorAll('h2, .process-track article, .contact-card'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 92%'
    },
    y: 20,
    duration: 0.6,
    ease: 'power2.out'
  });
});

// Refresh ScrollTrigger on window load to calculate exact layout heights
window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  }, 300);
});
