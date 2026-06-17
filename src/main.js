import gsap from 'gsap';
import slides from './slides.js';
import './styles.css';

// ── Constants ──
const TOTAL_SLIDES = slides.length; // 46
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;
const TRANSITION_DURATION = 0.55;
const TRANSITION_EASE = 'power2.inOut';
const COOLDOWN_MS = 80;

// ── State ──
let currentIndex = 0;
let isTransitioning = false;
let hiddenSlides = new Set();
let lastScale = -1;

// ── DOM refs ──
const scaler = document.getElementById('slide-scaler');
const container = document.getElementById('slide-container');
const counter = document.getElementById('slide-counter');
const sectionLabel = document.getElementById('section-label');
const progressFill = document.getElementById('progress-fill');
const adminToggle = document.getElementById('admin-toggle');
const adminOverlay = document.getElementById('admin-overlay');
const adminPanel = document.getElementById('admin-panel');
const themeSelect = document.getElementById('theme-select');
const gotoInput = document.getElementById('goto-input');
const gotoBtn = document.getElementById('goto-btn');
const slideChecklist = document.getElementById('slide-checklist');
const overviewGrid = document.getElementById('overview-grid');
const navPrev = document.getElementById('nav-prev');
const navNext = document.getElementById('nav-next');

// ── Build slides DOM ──
const slideElements = [];

slides.forEach((s, i) => {
  const article = document.createElement('article');
  article.className = 'slide';
  article.dataset.number = String(s.num);
  article.dataset.type = s.type;
  article.dataset.section = s.section;

  article.innerHTML = `
    <div class="slide-bg"></div>
    <div class="slide-content">
      <h1 class="slide-title">${s.title}</h1>
      ${s.body}
    </div>
  `;

  if (i === 0) article.classList.add('active');
  container.appendChild(article);
  slideElements.push(article);
});

// ── Viewport scaling ──
function fitToViewport() {
  const scaleX = window.innerWidth / DESIGN_WIDTH;
  const scaleY = window.innerHeight / DESIGN_HEIGHT;
  const scale = Math.min(scaleX, scaleY);
  if (scale !== lastScale) {
    scaler.style.transform = `translate(-50%, -50%) scale(${scale})`;
    lastScale = scale;
  }
}
fitToViewport();
window.addEventListener('resize', () => requestAnimationFrame(fitToViewport));

// ── Visible slides helpers ──
function getVisibleIndices() {
  return slides.map((_, i) => i).filter(i => !hiddenSlides.has(i));
}

function getVisiblePosition(absIdx) {
  const vis = getVisibleIndices();
  return vis.indexOf(absIdx);
}

function getAbsoluteFromVisible(visIdx) {
  const vis = getVisibleIndices();
  return vis[visIdx] ?? 0;
}

// ── Transition helpers ──
function getTransitionType(slideEl) {
  const t = slideEl?.dataset?.type || 'content';
  switch (t) {
    case 'title-slide': return 'zoom';
    case 'transition': case 'recap': return 'dissolve';
    case 'code-example': return 'fade-scale';
    default: return 'slide';
  }
}

function killAllTweens(el) {
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.killTweensOf(el.querySelectorAll('*'));
}

// ── Check reduced motion preference ──
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function transitionTo(newIndex, direction) {
  if (isTransitioning) return;
  if (newIndex === currentIndex) return;

  const oldSlide = slideElements[currentIndex];
  const newSlide = slideElements[newIndex];
  if (!oldSlide || !newSlide) return;

  isTransitioning = true;

  const transType = getTransitionType(newSlide);
  const xDir = direction === 'right' ? 1 : -1;

  killAllTweens(oldSlide);
  killAllTweens(newSlide);

  if (prefersReducedMotion) {
    // Instant switch
    oldSlide.classList.remove('active');
    gsap.set(oldSlide, { opacity: 0, visibility: 'hidden' });
    gsap.set(newSlide, { opacity: 1, visibility: 'visible', x: 0, y: 0, xPercent: 0, scale: 1 });
    newSlide.classList.add('active');
    currentIndex = newIndex;
    updateUI();
    setTimeout(() => { isTransitioning = false; }, COOLDOWN_MS);
    return;
  }

  // Set new slide position BEFORE making visible
  switch (transType) {
    case 'zoom':
      gsap.set(newSlide, { opacity: 0, scale: 0.92, xPercent: 0 }); break;
    case 'dissolve':
      gsap.set(newSlide, { opacity: 0, xPercent: 0 }); break;
    case 'fade-scale':
      gsap.set(newSlide, { opacity: 0, scale: 0.97, y: 12, xPercent: 0 }); break;
    default:
      gsap.set(newSlide, { opacity: 0, xPercent: 100 * xDir }); break;
  }

  newSlide.style.visibility = 'visible';
  newSlide.classList.add('active');

  const dur = TRANSITION_DURATION;
  const ease = TRANSITION_EASE;

  const tl = gsap.timeline({
    onComplete: () => {
      oldSlide.classList.remove('active');
      gsap.set(oldSlide, { opacity: 0, visibility: 'hidden', x: 0, y: 0, xPercent: 0, scale: 1 });
      currentIndex = newIndex;
      updateUI();
      setTimeout(() => { isTransitioning = false; }, COOLDOWN_MS);
    }
  });

  switch (transType) {
    case 'zoom':
      tl.to(oldSlide, { opacity: 0, scale: 1.05, duration: dur, ease, overwrite: 'auto' }, 0);
      tl.to(newSlide, { opacity: 1, scale: 1, duration: dur, ease, overwrite: 'auto' }, 0);
      break;
    case 'dissolve':
      tl.to(oldSlide, { opacity: 0, duration: dur * 0.8, ease: 'power1.out', overwrite: 'auto' }, 0);
      tl.to(newSlide, { opacity: 1, duration: dur, ease: 'power1.in', overwrite: 'auto' }, 0);
      break;
    case 'fade-scale':
      tl.to(oldSlide, { opacity: 0, scale: 1.02, duration: dur * 0.7, ease, overwrite: 'auto' }, 0);
      tl.to(newSlide, { opacity: 1, scale: 1, y: 0, duration: dur, ease, overwrite: 'auto' }, 0);
      break;
    default:
      tl.to(oldSlide, { opacity: 0, xPercent: -30 * xDir, duration: dur, ease, overwrite: 'auto' }, 0);
      tl.to(newSlide, { opacity: 1, xPercent: 0, duration: dur, ease, overwrite: 'auto' }, 0);
      break;
  }
}

// ── Navigation ──
function nextSlide() {
  const vis = getVisibleIndices();
  const pos = vis.indexOf(currentIndex);
  if (pos < vis.length - 1) transitionTo(vis[pos + 1], 'right');
}

function prevSlide() {
  const vis = getVisibleIndices();
  const pos = vis.indexOf(currentIndex);
  if (pos > 0) transitionTo(vis[pos - 1], 'left');
}

function goToSlide(absIndex) {
  if (absIndex < 0 || absIndex >= TOTAL_SLIDES) return;
  const direction = absIndex > currentIndex ? 'right' : 'left';
  transitionTo(absIndex, direction);
}

// ── UI update ──
function updateUI() {
  const vis = getVisibleIndices();
  const visPos = vis.indexOf(currentIndex);
  const totalVis = vis.length;
  counter.textContent = `${visPos + 1} / ${totalVis}`;

  const slide = slides[currentIndex];
  sectionLabel.textContent = slide.section.replace(/&amp;/g, '&').replace(/&mdash;/g, '—').replace(/&#x27;/g, "'");

  progressFill.style.width = `${((visPos + 1) / totalVis) * 100}%`;

  // Hash
  history.replaceState(null, '', `#slide-${currentIndex + 1}`);

  // LocalStorage
  localStorage.setItem('pres-current-slide', String(currentIndex));
}

// ── Admin panel ──

// ── Admin panel ──
function openAdmin() {
  adminPanel.classList.remove('hidden');
  adminOverlay.classList.remove('hidden');
}
function closeAdmin() {
  adminPanel.classList.add('hidden');
  adminOverlay.classList.add('hidden');
}

adminToggle.addEventListener('click', () => {
  adminPanel.classList.contains('hidden') ? openAdmin() : closeAdmin();
});
adminOverlay.addEventListener('click', closeAdmin);

// Theme
themeSelect.addEventListener('change', (e) => {
  document.documentElement.dataset.theme = e.target.value;
  localStorage.setItem('pres-theme', e.target.value);
});

// Go to slide
gotoBtn.addEventListener('click', () => {
  const n = parseInt(gotoInput.value, 10);
  if (n >= 1 && n <= TOTAL_SLIDES) {
    goToSlide(n - 1);
    closeAdmin();
  }
});
gotoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') gotoBtn.click();
});

// Slide checklist
function buildChecklist() {
  slideChecklist.innerHTML = '';
  slides.forEach((s, i) => {
    const titleText = s.title.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, (m) => {
      const map = {'&amp;':'&','&mdash;':'—','&rarr;':'→','&ne;':'≠','&#x27;':"'",'&ldquo;':'"','&rdquo;':'"'};
      return map[m] || m;
    });
    const display = titleText.length > 50 ? titleText.slice(0, 47) + '…' : titleText;
    const label = display ? `Slide ${i + 1}: ${display}` : `Slide ${i + 1}`;
    const row = document.createElement('div');
    row.className = 'admin-slide-row';
    row.innerHTML = `<label><input type="checkbox" data-idx="${i}" ${hiddenSlides.has(i) ? '' : 'checked'}> ${label}</label><button class="admin-goto" data-idx="${i}" title="Go to slide ${i + 1}">▶</button>`;
    slideChecklist.appendChild(row);
  });
}

slideChecklist.addEventListener('change', (e) => {
  const cb = e.target;
  if (cb.type !== 'checkbox') return;
  const idx = parseInt(cb.dataset.idx, 10);
  if (cb.checked) hiddenSlides.delete(idx);
  else hiddenSlides.add(idx);
  localStorage.setItem('pres-hidden-slides', JSON.stringify([...hiddenSlides]));
  updateUI();
});

slideChecklist.addEventListener('click', (e) => {
  const btn = e.target.closest('.admin-goto');
  if (!btn) return;
  const idx = parseInt(btn.dataset.idx, 10);
  goToSlide(idx);
  closeAdmin();
});

// ── Overview grid ──
let overviewOpen = false;
function toggleOverview() {
  overviewOpen = !overviewOpen;
  overviewGrid.classList.toggle('hidden', !overviewOpen);
  if (overviewOpen) buildOverview();
}
function buildOverview() {
  overviewGrid.innerHTML = '';
  slides.forEach((s, i) => {
    if (hiddenSlides.has(i)) return;
    const thumb = document.createElement('div');
    thumb.className = 'overview-thumb';
    const titleText = s.title.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, (m) => {
      const map = {'&amp;':'&','&mdash;':'—','&rarr;':'→','&ne;':'≠','&#x27;':"'",'&ldquo;':'"','&rdquo;':'"'};
      return map[m] || m;
    });
    thumb.innerHTML = `<div class="ot-num">${i + 1}</div><div class="ot-title">${titleText}</div>`;
    thumb.addEventListener('click', () => {
      overviewOpen = false;
      overviewGrid.classList.add('hidden');
      goToSlide(i);
    });
    overviewGrid.appendChild(thumb);
  });
}

// ── Keyboard ──
window.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;

  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case ' ': case 'PageDown':
      e.preventDefault();
      if (overviewOpen) return;
      nextSlide();
      break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault();
      if (overviewOpen) return;
      prevSlide();
      break;
    case 'Home':
      e.preventDefault();
      goToSlide(getVisibleIndices()[0] || 0);
      break;
    case 'End':
      e.preventDefault();
      const vis = getVisibleIndices();
      goToSlide(vis[vis.length - 1] || TOTAL_SLIDES - 1);
      break;
    case 'f': case 'F':
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
      break;
    case 'a': case 'A':
      adminPanel.classList.contains('hidden') ? openAdmin() : closeAdmin();
      break;
    case 'g': case 'G':
      toggleOverview();
      break;
    case 'Escape':
      if (!adminPanel.classList.contains('hidden')) closeAdmin();
      else if (overviewOpen) { overviewOpen = false; overviewGrid.classList.add('hidden'); }
      break;
  }
});

// ── Nav arrow buttons ──
navPrev.addEventListener('click', prevSlide);
navNext.addEventListener('click', nextSlide);

// ── Touch / swipe ──
let touchStartX = 0;
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    dx < 0 ? nextSlide() : prevSlide();
  }
}, { passive: true });

// ── Init from localStorage ──
function initState() {
  // Theme
  const savedTheme = localStorage.getItem('pres-theme');
  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
    themeSelect.value = savedTheme;
  }

  // Hidden slides
  const savedHidden = localStorage.getItem('pres-hidden-slides');
  if (savedHidden) {
    try { hiddenSlides = new Set(JSON.parse(savedHidden)); } catch { /* ignore */ }
  }

  // Current slide from hash or localStorage
  const hash = window.location.hash;
  const hashMatch = hash.match(/^#slide-(\d+)$/);
  if (hashMatch) {
    currentIndex = Math.min(Math.max(parseInt(hashMatch[1], 10) - 1, 0), TOTAL_SLIDES - 1);
  } else {
    const saved = localStorage.getItem('pres-current-slide');
    if (saved) currentIndex = Math.min(Math.max(parseInt(saved, 10), 0), TOTAL_SLIDES - 1);
  }

  // Activate correct slide
  slideElements.forEach((el, i) => {
    if (i === currentIndex) {
      el.classList.add('active');
      gsap.set(el, { opacity: 1, visibility: 'visible' });
    } else {
      el.classList.remove('active');
      gsap.set(el, { opacity: 0, visibility: 'hidden' });
    }
  });

  buildChecklist();
  updateUI();
}

initState();