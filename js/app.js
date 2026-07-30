/* ——— Preloader ——— */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    // Trigger visible animations after load
    triggerFadeIn();
  }, 1800);
});

/* ——— Page Navigation ——— */
function showPage(id) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');

  // Update nav active states
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`.nav-link[data-page="${id}"]`);
  if (activeLink) activeLink.classList.add('active');

  // Close sidebar on mobile
  closeSidebar();

  // Scroll to top of main
  document.getElementById('main').scrollTop = 0;
  window.scrollTo(0, 0);

  // Trigger animations for newly visible page
  setTimeout(triggerFadeIn, 100);
  // Animate counters on home
  if (id === 'home') animateCounters();
}

/* ——— Sidebar toggle (mobile) ——— */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

/* ——— Dark/Light Mode ——— */
const themeBtn = document.getElementById('theme-toggle');
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.classList.toggle('dark', !isDark);
  localStorage.setItem('dlhs-theme', isDark ? 'light' : 'dark');
}
// Restore saved theme
const savedTheme = localStorage.getItem('dlhs-theme');
if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn.classList.add('dark');
}

/* ——— Topbar scroll effect ——— */
window.addEventListener('scroll', () => {
  document.getElementById('topbar').classList.toggle('scrolled', window.scrollY > 20);
  // Back to top
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 300);
  // Trigger fade-in
  triggerFadeIn();
});
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ——— Fade-in scroll animation ——— */
function triggerFadeIn() {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
// Initial trigger
setTimeout(triggerFadeIn, 200);

/* ——— Hero Slider ——— */
let heroIndex = 0;
let heroTimer;

function goToSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('#hero-dots .slider-dot');
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d  => d.classList.remove('active'));
  heroIndex = (n + slides.length) % slides.length;
  slides[heroIndex].classList.add('active');
  dots[heroIndex].classList.add('active');
}
function heroSlide(dir) {
  clearInterval(heroTimer);
  goToSlide(heroIndex + dir);
  startHeroAuto();
}
function startHeroAuto() {
  heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5000);
}
startHeroAuto();

/* ——— Testimonial Slider ——— */
let tIndex = 0;
let tTimer;

function goToTestimonial(n) {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('#t-dots .t-dot');
  tIndex = (n + slides.length) % slides.length;
  document.getElementById('t-track').style.transform = `translateX(-${tIndex * 100}%)`;
  dots.forEach(d => d.classList.remove('active'));
  dots[tIndex].classList.add('active');
}
function startTAuto() {
  tTimer = setInterval(() => goToTestimonial(tIndex + 1), 6000);
}
startTAuto();

/* ——— FAQ Accordion ——— */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  // Open clicked (if it was closed)
  if (!isOpen) item.classList.add('open');
}

/* ——— Category Pills (toggle active) ——— */
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', function() {
    const parent = this.closest('.category-pills');
    parent.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ——— Counter animation ——— */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    let current = 0;
    const step = Math.ceil(target / 60);
    const suffix = target === 98 ? '%' : '+';
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + (current === target ? suffix : '');
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

/* ——— Contact Form ——— */
function handleFormSubmit(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(80px)';
  }, 3500);
  e.target.reset();
}

/* ——— Initial page setup ——— */
// Animate counters on initial load (home page is default)
setTimeout(animateCounters, 2000);