// ── CURSOR ──
const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
});
(function loop() {
  rx += (mx - rx) * .12;
  ry += (my - ry) * .12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();

function attachHover() {
  document.querySelectorAll('a, button, .faq-q, .sede-tab').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
  });
}
attachHover();

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 60);
}, { passive: true });

// ── NAV BURGER TOGGLE ──
const burger = document.getElementById('navBurger');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Close drawer when a drawer link is clicked
document.querySelectorAll('.nav-drawer-link, .nav-drawer-cta').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// ── ACTIVE SECTION HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAs.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(sec => sectionObserver.observe(sec));

// ── SEDE TABS ──
function switchSede(btn, id) {
  // tabs
  document.querySelectorAll('.sede-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // panels
  document.querySelectorAll('.sede-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(id);
  panel.classList.add('active');

  // 🔥 cargar imágenes solo si no están cargadas
  const imgs = panel.querySelectorAll('img[data-src]');
  
  imgs.forEach(img => {
    if (!img.src) {
      img.src = img.dataset.src;
    }
  });
}

// ── FAQ ACCORDION ──
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── SCROLL REVEAL ──
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => ro.observe(el));