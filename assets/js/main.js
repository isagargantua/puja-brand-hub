/**
 * main.js — Public Site
 * Handles: AOS, nav, theme, typed.js, data loading, rendering
 * NO admin code here — admin lives on a separate protected site
 */

/* ==========================================================================
   1. AOS
   ========================================================================== */
AOS.init({ duration: 700, once: true, offset: 60 });

/* ==========================================================================
   2. Navbar
   ========================================================================== */
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  });

  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  document.querySelectorAll('.mobile-menu a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
  );
})();

/* ==========================================================================
   3. Theme Toggle
   ========================================================================== */
(function initTheme() {
  const html      = document.documentElement;
  const themeBtn  = document.getElementById('theme-btn');
  const themeIcon = document.getElementById('theme-icon');

  const saved = localStorage.getItem('puja_theme') || 'dark';
  html.setAttribute('data-theme', saved);
  themeIcon.className = saved === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';

  themeBtn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.className = next === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    localStorage.setItem('puja_theme', next);
  });
})();

/* ==========================================================================
   4. Typed.js
   ========================================================================== */
new Typed('#typed-text', {
  strings: ['FP&A Professional', 'Finance Creator', "McKinsey Forward '25", 'Favikon Top 100 Creator', 'MIS & Forecasting Expert'],
  typeSpeed: 55, backSpeed: 35, backDelay: 1800, loop: true,
});

/* ==========================================================================
   5. Load stats.json & Render Everything
   ========================================================================== */
fetch('./data/stats.json')
  .then(res => res.json())
  .then(data => {
    applyStats(data);
    renderTimeline(data.timeline);
    renderPosts(data.posts);
    renderAchievements(data.achievements);
    renderCertifications(data.certifications);
    renderTestimonials(data.testimonials);
    renderCollaborations(data.collaborations);
    window.siteData = data;
    if (typeof initCharts  === 'function') initCharts(data);
    if (typeof initCounters === 'function') initCounters();
    if (typeof initFilter  === 'function') initFilter();
  })
  .catch(() => {
    // Static fallback if fetch fails
    if (typeof initCounters === 'function') initCounters();
  });

/* --------------------------------------------------------------------------
   Apply Stats
   -------------------------------------------------------------------------- */
function applyStats(data) {
  const map = {
    'hero-reach':   data.monthlyImpressions,
    'imp-stat':     data.monthlyImpressions,
    'eng-stat':     data.engagementRate,
    'posts-count':  data.totalPosts,
    'footer-year':  new Date().getFullYear(),
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  // Update counter targets from data
  document.querySelectorAll('[data-target="15769"]').forEach(el => {
    el.dataset.target = data.followers;
  });
}

/* --------------------------------------------------------------------------
   Render Timeline
   -------------------------------------------------------------------------- */
function renderTimeline(items) {
  const el = document.getElementById('timeline-container');
  if (!el || !items) return;
  el.innerHTML = items.map(i => `
    <div class="timeline-item">
      <div class="tl-date">${i.date}</div>
      <div class="tl-role">${i.role}</div>
      <div class="tl-company">${i.company}</div>
      <div class="tl-desc">${i.desc}</div>
    </div>`).join('');
}

/* --------------------------------------------------------------------------
   Render Posts
   -------------------------------------------------------------------------- */
function renderPosts(posts) {
  const el = document.getElementById('posts-container');
  if (!el || !posts) return;
  const icons = { finance: 'fa-chart-line', fpa: 'fa-road', career: 'fa-award', tools: 'fa-table-cells' };
  el.innerHTML = posts.map((p, i) => `
    <div class="post-card" data-cat="${p.category}" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
      <div class="post-thumb">
        <i class="fa-solid ${icons[p.category] || 'fa-file'}"></i>
        <span class="post-category">${p.category.toUpperCase()}</span>
      </div>
      <div class="post-body">
        <h4>${p.title}</h4>
        <div class="post-meta">
          <span><i class="fa-solid fa-heart"></i> ${p.reactions || 'Trending'}</span>
          <span><i class="fa-solid fa-comment"></i> ${p.comments || '—'}</span>
          ${p.badge ? `<span><i class="fa-solid fa-fire"></i> ${p.badge}</span>` : ''}
        </div>
      </div>
    </div>`).join('');
  if (typeof initFilter === 'function') initFilter();
}

/* --------------------------------------------------------------------------
   Render Achievements
   -------------------------------------------------------------------------- */
function renderAchievements(items) {
  const el = document.getElementById('achievements-container');
  if (!el || !items) return;
  el.innerHTML = items.map((a, i) => `
    <div class="achievement-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
      <div class="achievement-icon"><i class="fa-solid ${a.icon}"></i></div>
      <h4>${a.title}</h4>
      <div class="org">${a.org}</div>
      <p>${a.desc}</p>
    </div>`).join('');
}

/* --------------------------------------------------------------------------
   Render Certifications
   -------------------------------------------------------------------------- */
function renderCertifications(items) {
  const el = document.getElementById('cert-container');
  if (!el || !items) return;
  el.innerHTML = items.map((c, i) => `
    <div class="cert-card" data-aos="${i % 2 === 0 ? 'fade-right' : 'fade-left'}">
      <div class="cert-icon"><i class="${c.icon}"></i></div>
      <div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-org">${c.org}</div>
        <div class="cert-date">${c.date}</div>
      </div>
    </div>`).join('');
}

/* --------------------------------------------------------------------------
   Render Testimonials
   -------------------------------------------------------------------------- */
function renderTestimonials(items) {
  const el = document.getElementById('testimonials-container');
  if (!el || !items) return;
  el.innerHTML = items.map((t, i) => `
    <div class="testimonial-card" data-aos="${i === 0 ? 'fade-right' : 'fade-left'}">
      <div class="quote-mark">"</div>
      <div class="stars">★★★★★</div>
      <p>${t.text}</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.initials}</div>
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-role">${t.role}</div>
        </div>
      </div>
    </div>`).join('');
}

/* --------------------------------------------------------------------------
   Render Collaborations
   -------------------------------------------------------------------------- */
function renderCollaborations(items) {
  const el = document.getElementById('collaborate-container');
  if (!el || !items) return;
  el.innerHTML = items.map((c, i) => `
    <div class="collaborate-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
      <div class="collaborate-icon"><i class="${c.icon}"></i></div>
      <h4>${c.title}</h4>
      <p>${c.desc}</p>
    </div>`).join('');
}

/* ==========================================================================
   6. Footer Year & Media Kit Button
   ========================================================================== */
document.getElementById('footer-year').textContent = new Date().getFullYear();
document.getElementById('download-kit')?.addEventListener('click', e => {
  e.preventDefault();
  alert('Media Kit coming soon! Reach out via LinkedIn in the meantime.');
});
