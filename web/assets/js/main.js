/**
 * Virtual Chemistry Lab - Main Application Entry Point
 * Handles navigation, language, theme, search, quiz, modals, and all interactivity
 */

import CONFIG from './data/config.js';

// ============================================================================
// State Management
// ============================================================================

const state = {
  language: 'en', // 'en' or 'hi'
  theme: 'light', // 'light' or 'dark'
  currentBoard: 'cbse',
  currentClass: 10,
  currentChapter: 'all',
  selectedPractical: null,
  quizState: {
    questions: [],
    currentIndex: 0,
    answers: [],
    score: 0,
    started: false,
    finished: false
  },
  focusTimer: {
    duration: 25 * 60, // 25 minutes in seconds
    remaining: 25 * 60,
    running: false,
    interval: null
  }
};

// ============================================================================
// DOM Element References
// ============================================================================

const elements = {};

// Cache DOM elements
function cacheElements() {
  elements.html = document.documentElement;
  elements.body = document.body;

  // Navigation
  elements.navLinks = document.getElementById('navLinks');
  elements.menuToggle = document.getElementById('menuToggle');
  elements.langToggle = document.getElementById('langToggle');
  elements.themeToggle = document.getElementById('themeToggle');
  elements.langCurrent = document.querySelector('.lang-current');

  // Hero stats
  elements.statNumbers = document.querySelectorAll('.stat__number[data-count]');

  // Features
  elements.featuresGrid = document.getElementById('featuresGrid');

  // Classes
  elements.classesTabs = document.querySelectorAll('.classes__tab');
  elements.classesPanels = document.getElementById('classesPanels');

  // Demo
  elements.demoSearch = document.getElementById('demoSearch');
  elements.demoFilterClass = document.getElementById('demoFilterClass');
  elements.demoFilterChapter = document.getElementById('demoFilterChapter');
  elements.demoPracticalList = document.getElementById('demoPracticalList');
  elements.demoViewer = document.getElementById('demoViewer');

  // Modals
  elements.practicalModal = document.getElementById('practicalModal');
  elements.quizModal = document.getElementById('quizModal');
  elements.modalTitle = document.getElementById('modalTitle');
  elements.modalBody = document.getElementById('modalBody');
  elements.quizModalTitle = document.getElementById('quizModalTitle');
  elements.quizModalBody = document.getElementById('quizModalBody');

  // Toast
  elements.toastContainer = document.getElementById('toastContainer');

  // Focus timer (in dashboard preview)
  elements.focusTime = document.querySelector('.focus-preview__time');
  elements.focusBar = document.querySelector('.focus-preview__bar');
}

// ============================================================================
// Internationalization (i18n)
// ============================================================================

function t(key, lang = state.language) {
  const keys = key.split('.');
  let value = CONFIG.i18n[lang];
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return key; // fallback
    }
  }
  return value;
}

function translatePage(lang = state.language) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key, lang);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = translation;
    } else {
      el.textContent = translation;
    }
  });

  // Update language toggle button
  if (elements.langCurrent) {
    elements.langCurrent.textContent = lang === 'en' ? 'EN' : 'हि';
    elements.langCurrent.setAttribute('data-en', 'EN');
    elements.langCurrent.setAttribute('data-hi', 'हि');
  }

  // Update HTML lang attribute
  elements.html.lang = lang;

  // Re-render dynamic content
  renderFeatures();
  renderClasses();
  renderPracticalList();
  updateDemoFilters();
}

function toggleLanguage() {
  state.language = state.language === 'en' ? 'hi' : 'en';
  elements.langToggle.setAttribute('aria-pressed', state.language === 'hi');
  translatePage(state.language);
  showToast(state.language === 'hi' ? 'भाषा हिंदी में बदल दी गई' : 'Language changed to English', 'info');
}

// ============================================================================
// Theme Management
// ============================================================================

function initTheme() {
  const savedTheme = localStorage.getItem('vcl-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  state.theme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(state.theme);
}

function applyTheme(theme) {
  state.theme = theme;
  elements.html.setAttribute('data-theme', theme);
  elements.themeToggle.setAttribute('aria-pressed', theme === 'dark');
  localStorage.setItem('vcl-theme', theme);
}

function toggleTheme() {
  const newTheme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
  showToast(newTheme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'info');
}

// ============================================================================
// Navigation
// ============================================================================

function initNavigation() {
  // Mobile menu toggle
  elements.menuToggle.addEventListener('click', () => {
    const isOpen = elements.navLinks.classList.toggle('nav__links--open');
    elements.menuToggle.setAttribute('aria-expanded', isOpen);
    elements.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  elements.navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      elements.navLinks.classList.remove('nav__links--open');
      elements.menuToggle.setAttribute('aria-expanded', 'false');
      elements.body.style.overflow = '';
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // Active nav link on scroll
  window.addEventListener('scroll', throttle(updateActiveNavLink, 100));
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const headerHeight = document.querySelector('.header').offsetHeight;
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - headerHeight - 100;
    const sectionHeight = section.offsetHeight;
    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.removeAttribute('aria-current');
    if (link.getAttribute('href') === `#${current}`) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

// ============================================================================
// Hero Stats Animation
// ============================================================================

function animateStats() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        animateNumber(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  elements.statNumbers.forEach(el => observer.observe(el));
}

function animateNumber(el, target) {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutQuart(progress);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

// ============================================================================
// Features Rendering
// ============================================================================

function renderFeatures() {
  if (!elements.featuresGrid) return;

  elements.featuresGrid.innerHTML = CONFIG.modules.map((module, index) => `
    <article class="feature-card" style="animation-delay: ${index * 100}ms">
      <div class="feature-card__icon" style="background: var(--color-primary-soft); color: var(--color-primary);" aria-hidden="true">${module.icon}</div>
      <h3 class="feature-card__title">${t(`modules.${module.id}.title`) || module.title[state.language]}</h3>
      <p class="feature-card__description">${t(`modules.${module.id}.description`) || module.description[state.language]}</p>
      <div class="feature-card__tags">
        ${(module.tags[state.language] || module.tags.en).map(tag => `<span class="feature-tag">${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

// We need to add module translations to i18n
function addModuleTranslations() {
  CONFIG.modules.forEach(module => {
    if (!CONFIG.i18n.en[`modules.${module.id}.title`]) {
      CONFIG.i18n.en[`modules.${module.id}.title`] = module.title.en;
      CONFIG.i18n.en[`modules.${module.id}.description`] = module.description.en;
      CONFIG.i18n.hi[`modules.${module.id}.title`] = module.title.hi;
      CONFIG.i18n.hi[`modules.${module.id}.description`] = module.description.hi;
    }
  });
}

// ============================================================================
// Classes Rendering
// ============================================================================

function renderClasses() {
  if (!elements.classesPanels) return;

  CONFIG.boards.forEach(board => {
    if (!board.available) return;

    const panelId = `panel-${board.id}`;
    let panel = document.getElementById(panelId);

    if (!panel) {
      panel = document.createElement('div');
      panel.id = panelId;
      panel.className = `classes__panel ${board.id === state.currentBoard ? 'classes__panel--active' : ''}`;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', `tab-${board.id}`);
      elements.classesPanels.appendChild(panel);
    }

    panel.innerHTML = renderClassGrid(board.id);
  });

  // Update tab states
  elements.classesTabs.forEach(tab => {
    const boardId = tab.getAttribute('data-board');
    const isActive = boardId === state.currentBoard;
    tab.setAttribute('aria-selected', isActive);
    if (isActive) {
      tab.classList.add('classes__tab--active');
    } else {
      tab.classList.remove('classes__tab--active');
    }
  });
}

function renderClassGrid(boardId) {
  return `
    <div class="class-grid" role="list">
      ${CONFIG.classes.map(classLevel => {
        const classData = getClassData(boardId, classLevel);
        const accentColor = CONFIG.colors[`class${classLevel}`];
        return `
          <article class="class-card class-card--${classLevel}" role="listitem" style="--class-accent: ${accentColor};">
            <header class="class-card__header">
              <div class="class-card__level">Class ${classLevel}</div>
              <div class="class-card__board">${boardId.toUpperCase()}</div>
            </header>
            <div class="class-card__body">
              <div class="class-card__stats">
                <div class="class-stat">
                  <span class="class-stat__value">${classData.chapters}</span>
                  <span class="class-stat__label" data-i18n="classes.chapters">Chapters</span>
                </div>
                <div class="class-stat">
                  <span class="class-stat__value">${classData.topics}</span>
                  <span class="class-stat__label" data-i18n="classes.topics">Topics</span>
                </div>
                <div class="class-stat">
                  <span class="class-stat__value">${classData.practicals}</span>
                  <span class="class-stat__label" data-i18n="classes.practicals">Practicals</span>
                </div>
              </div>
              <div class="class-card__chapters">
                ${classData.chapterList.map(ch => `
                  <div class="class-chapter">
                    <span class="class-chapter__name">${ch.name[state.language]}</span>
                    <span class="class-chapter__topics">${ch.topics} topics</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <footer class="class-card__footer">
              <button class="btn btn--primary btn--sm class-card__btn" data-i18n="classes.explore" data-class="${classLevel}" data-board="${boardId}">Explore Class ${classLevel}</button>
            </footer>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function getClassData(boardId, classLevel) {
  // Return mock data based on actual syllabus structure
  const data = {
    9: { chapters: 4, topics: 28, practicals: 8, chapterList: CONFIG.chapters[9].slice(0, 4) },
    10: { chapters: 5, topics: 35, practicals: 12, chapterList: CONFIG.chapters[10].slice(0, 5) },
    11: { chapters: 14, topics: 95, practicals: 15, chapterList: CONFIG.chapters[11].slice(0, 5) },
    12: { chapters: 16, topics: 110, practicals: 18, chapterList: CONFIG.chapters[12].slice(0, 5) }
  };
  return data[classLevel] || { chapters: 0, topics: 0, practicals: 0, chapterList: [] };
}

function initClassTabs() {
  elements.classesTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const boardId = tab.getAttribute('data-board');
      if (tab.disabled) return;

      state.currentBoard = boardId;

      // Update tabs
      elements.classesTabs.forEach(t => {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('classes__tab--active');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.classList.add('classes__tab--active');

      // Update panels
      document.querySelectorAll('.classes__panel').forEach(panel => {
        panel.classList.remove('classes__panel--active');
      });
      const activePanel = document.getElementById(`panel-${boardId}`);
      if (activePanel) {
        activePanel.classList.add('classes__panel--active');
      }
    });
  });

  // Delegate class card buttons
  elements.classesPanels.addEventListener('click', e => {
    const btn = e.target.closest('.class-card__btn');
    if (btn) {
      const classLevel = parseInt(btn.getAttribute('data-class'), 10);
      const boardId = btn.getAttribute('data-board');
      navigateToClass(boardId, classLevel);
    }
  });
}

function navigateToClass(boardId, classLevel) {
  // In a real app, this would navigate to a class-specific page
  showToast(`Navigating to ${boardId.toUpperCase()} Class ${classLevel}...`, 'info');
  // For demo, scroll to demo section and filter
  state.currentClass = classLevel;
  elements.demoFilterClass.value = classLevel;
  updateDemoFilters();
  renderPracticalList();

  const demoSection = document.getElementById('demo');
  if (demoSection) {
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = demoSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }
}

// ============================================================================
// Demo Section - Practical List & Viewer
// ============================================================================

function updateDemoFilters() {
  if (!elements.demoFilterChapter) return;

  const classLevel = parseInt(elements.demoFilterClass.value, 10) || state.currentClass;
  const chapters = CONFIG.chapters[classLevel] || [];

  elements.demoFilterChapter.innerHTML = `
    <option value="all" data-i18n="demo.allChapters">${t('demo.allChapters')}</option>
    ${chapters.map(ch => `<option value="${ch.id}">${ch.name[state.language]}</option>`).join('')}
  `;
}

function renderPracticalList() {
  if (!elements.demoPracticalList) return;

  const classFilter = elements.demoFilterClass.value;
  const chapterFilter = elements.demoFilterChapter.value;
  const searchQuery = elements.demoSearch?.value.toLowerCase() || '';

  let practicals = CONFIG.practicals;

  if (classFilter !== 'all') {
    practicals = practicals.filter(p => p.class === parseInt(classFilter, 10));
  }

  if (chapterFilter !== 'all') {
    practicals = practicals.filter(p => p.chapterId === chapterFilter);
  }

  if (searchQuery) {
    practicals = practicals.filter(p =>
      p.title[state.language].toLowerCase().includes(searchQuery) ||
      p.description[state.language].toLowerCase().includes(searchQuery) ||
      p.tags.some(tag => tag.toLowerCase().includes(searchQuery))
    );
  }

  elements.demoPracticalList.innerHTML = practicals.map(p => `
    <div class="demo-practical ${state.selectedPractical === p.id ? 'demo-practical--active' : ''}"
         data-practical-id="${p.id}"
         role="option"
         tabindex="0"
         aria-selected="${state.selectedPractical === p.id}">
      <div class="demo-practical__icon" style="background: ${p.color}20; color: ${pcolor};" aria-hidden="true">${p.icon}</div>
      <div class="demo-practical__content">
        <div class="demo-practical__title">${p.title[state.language]}</div>
        <div class="demo-practical__meta">
          <span>Class ${p.class}</span>
          <span>·</span>
          <span>${p.chapter}</span>
          <span>·</span>
          <span>${p.duration} min</span>
          <span class="demo-practical__difficulty" style="background: ${getDifficultyColor(p.difficulty)}20; color: ${getDifficultyColor(p.difficulty)};">${p.difficulty}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Add click/keyboard handlers
  elements.demoPracticalList.querySelectorAll('.demo-practical').forEach(item => {
    item.addEventListener('click', () => selectPractical(item.getAttribute('data-practical-id')));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPractical(item.getAttribute('data-practical-id'));
      }
    });
  });
}

function getDifficultyColor(difficulty) {
  switch (difficulty) {
    case 'easy': return '#17835D';
    case 'medium': return '#CA7A1B';
    case 'hard': return '#B42338';
    default: return '#63777B';
  }
}

function selectPractical(practicalId) {
  const practical = CONFIG.practicals.find(p => p.id === practicalId);
  if (!practical) return;

  state.selectedPractical = practicalId;
  renderPracticalList(); // Re-render to update active state
  renderPracticalGuide(practical);
  showToast(`Loaded: ${practical.title[state.language]}`, 'success');
}

function renderPracticalGuide(practical) {
  if (!elements.demoViewer) return;

  elements.demoViewer.innerHTML = `
    <div class="practical-guide">
      <header class="practical-guide__header">
        <h2 class="practical-guide__title">${practical.title[state.language]}</h2>
        <div class="practical-guide__meta">
          <span><strong>Class:</strong> ${practical.class}</span>
          <span><strong>Chapter:</strong> ${practical.chapter}</span>
          <span><strong>Duration:</strong> ${practical.duration} min</span>
          <span><strong>Difficulty:</strong> <span style="color: ${getDifficultyColor(practical.difficulty)}; text-transform: capitalize;">${practical.difficulty}</span></span>
        </div>
      </header>

      <section class="practical-guide__section">
        <h3 class="practical-guide__section-title">${t('demo.aim') || 'Aim'}</h3>
        <p>${practical.description[state.language]}</p>
      </section>

      <section class="practical-guide__section">
        <h3 class="practical-guide__section-title">${t('demo.chemicalsRequired') || 'Chemicals Required'}</h3>
        <div class="practical-guide__chemicals">
          ${practical.chemicals.map(chem => `
            <div class="chemical-card">
              <div class="chemical-card__name">${chem}</div>
              <div class="chemical-card__role chemical-card__role--reactant">${t('demo.chemical') || 'Chemical'}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="practical-guide__section">
        <h3 class="practical-guide__section-title">${t('demo.procedure') || 'Procedure'}</h3>
        <div class="practical-guide__steps">
          ${Array.from({ length: practical.steps }, (_, i) => `
            <div class="practical-step">
              <div class="practical-step__number">${i + 1}</div>
              <div class="practical-step__content">
                <div class="practical-step__title">${t('demo.step') || 'Step'} ${i + 1}</div>
                <div class="practical-step__description">${t(`demo.step${practical.id}${i+1}`) || `Perform step ${i + 1} of the procedure...`}</div>
                ${i === practical.steps - 1 ? `
                  <div class="practical-step__observation">
                    <span>👁</span>
                    <span>${t('demo.observation') || 'Observation'}: Expected result description here.</span>
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="practical-guide__section">
        <h3 class="practical-guide__section-title">${t('demo.safetyPrecautions') || 'Safety Precautions'}</h3>
        <div class="practical-guide__safety">
          <div class="practical-guide__safety-title">⚠ ${t('demo.safetyTitle') || 'Safety First'}</div>
          <ul class="practical-guide__safety-list">
            <li>${t('demo.safety1') || 'Wear safety goggles and lab coat at all times'}</li>
            <li>${t('demo.safety2') || 'Handle chemicals with care; avoid skin contact'}</li>
            <li>${t('demo.safety3') || 'Use fume hood for volatile substances'}</li>
            <li>${t('demo.safety4') || 'Dispose of waste according to lab guidelines'}</li>
            <li>${t('demo.safety5') || 'Know the location of safety shower and eyewash'}</li>
          </ul>
        </div>
      </section>

      <section class="practical-guide__section">
        <h3 class="practical-guide__section-title">${t('demo.reactionEquation') || 'Reaction Equation'}</h3>
        <div class="practical-guide__reaction">${getReactionEquation(practical.id)}</div>
      </section>

      <div style="display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap;">
        <button class="btn btn--primary" data-action="startSimulation">${t('demo.startSimulation') || 'Start Simulation'}</button>
        <button class="btn btn--secondary" data-action="takeQuiz">${t('demo.takeQuiz') || 'Take Quiz'}</button>
      </div>
    </div>
  `;

  // Add action handlers
  elements.demoViewer.querySelector('[data-action="startSimulation"]').addEventListener('click', () => {
    startSimulation(practical);
  });
  elements.demoViewer.querySelector('[data-action="takeQuiz"]').addEventListener('click', () => {
    openQuizModal(practical);
  });
}

function getReactionEquation(practicalId) {
  const equations = {
    'ph-determination': 'H₂O ⇌ H⁺ + OH⁻ (Kw = 1×10⁻¹⁴ at 25°C)',
    'acid-base-titration': 'HCl + NaOH → NaCl + H₂O',
    'salt-analysis': 'Various cation identification reactions',
    'preparation-aso2': 'Cu + 2H₂SO₄(conc.) → CuSO₄ + SO₂↑ + 2H₂O',
    'electrolysis-water': '2H₂O(l) → 2H₂(g) + O₂(g)',
    'displacement-reaction': 'Zn + CuSO₄ → ZnSO₄ + Cu',
    'preparation-nh3': '2NH₄Cl + Ca(OH)₂ → 2NH₃↑ + CaCl₂ + 2H₂O',
    'esterification': 'CH₃CH₂OH + CH₃COOH ⇌ CH₃COOCH₂CH₃ + H₂O',
    'iodine-clock': 'IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O (then I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻)',
    'chromatography': 'Separation based on partition coefficient (Rf = distance solute / distance solvent)'
  };
  return equations[practicalId] || 'Reaction equation not available';
}

function startSimulation(practical) {
  // In a real app, this would launch the interactive simulation
  showToast(`Starting simulation for ${practical.title[state.language]}...`, 'info');
  // For demo, show a modal with simulation placeholder
  openPracticalModal(practical);
}

function openPracticalModal(practical) {
  if (!elements.practicalModal || !elements.modalTitle || !elements.modalBody) return;

  elements.modalTitle.textContent = practical.title[state.language];
  elements.modalBody.innerHTML = `
    <div class="practical-guide" style="max-height: 70vh; overflow-y: auto;">
      ${elements.demoViewer.querySelector('.practical-guide')?.innerHTML || ''}
    </div>
  `;

  elements.practicalModal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Focus trap
  const focusable = elements.practicalModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocusable = focusable[0];
  const lastFocusable = focusable[focusable.length - 1];
  firstFocusable?.focus();

  elements.practicalModal.addEventListener('keydown', trapFocus);

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === firstFocusable) {
      e.preventDefault();
      lastFocusable?.focus();
    } else if (!e.shiftKey && document.activeElement === lastFocusable) {
      e.preventDefault();
      firstFocusable?.focus();
    }
  }

  // Store cleanup function
  elements.practicalModal._cleanup = () => {
    elements.practicalModal.removeEventListener('keydown', trapFocus);
    document.body.style.overflow = '';
  };
}

function closePracticalModal() {
  if (elements.practicalModal) {
    elements.practicalModal.hidden = true;
    if (elements.practicalModal._cleanup) {
      elements.practicalModal._cleanup();
    }
  }
}

// ============================================================================
// Quiz System
// ============================================================================

function openQuizModal(practical = null) {
  if (!elements.quizModal || !elements.quizModalTitle || !elements.quizModalBody) return;

  const questions = practical
    ? CONFIG.quizQuestions.filter(q => q.topic === practical.topic)
    : CONFIG.quizQuestions;

  if (questions.length === 0) {
    showToast('No quiz questions available for this topic', 'warning');
    return;
  }

  elements.quizModalTitle.textContent = practical
    ? `${t('demo.quizFor') || 'Quiz: '}${practical.title[state.language]}`
    : t('demo.generalQuiz') || 'Chemistry Quiz';

  // Reset quiz state
  state.quizState = {
    questions: shuffleArray([...questions]).slice(0, 5),
    currentIndex: 0,
    answers: [],
    score: 0,
    started: true,
    finished: false
  };

  renderQuizQuestion();
  elements.quizModal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Focus trap
  const focusable = elements.quizModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const firstFocusable = focusable[0];
  const lastFocusable = focusable[focusable.length - 1];
  firstFocusable?.focus();

  elements.quizModal.addEventListener('keydown', trapQuizFocus);

  function trapQuizFocus(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === firstFocusable) {
      e.preventDefault();
      lastFocusable?.focus();
    } else if (!e.shiftKey && document.activeElement === lastFocusable) {
      e.preventDefault();
      firstFocusable?.focus();
    }
  }

  elements.quizModal._cleanup = () => {
    elements.quizModal.removeEventListener('keydown', trapQuizFocus);
    document.body.style.overflow = '';
  };
}

function closeQuizModal() {
  if (elements.quizModal) {
    elements.quizModal.hidden = true;
    if (elements.quizModal._cleanup) {
      elements.quizModal._cleanup();
    }
  }
}

function renderQuizQuestion() {
  const { questions, currentIndex, answers, finished } = state.quizState;

  if (currentIndex >= questions.length || finished) {
    renderQuizResults();
    return;
  }

  const question = questions[currentIndex];
  const lang = state.language;
  const isAnswered = answers[currentIndex] !== undefined;

  elements.quizModalBody.innerHTML = `
    <div class="quiz-container">
      <div class="quiz-progress" role="progressbar" aria-valuenow="${currentIndex + 1}" aria-valuemin="1" aria-valuemax="${questions.length}" aria-label="Quiz progress">
        <div class="quiz-progress__bar">
          <div class="quiz-progress__fill" style="width: ${((currentIndex + 1) / questions.length) * 100}%"></div>
        </div>
        <span class="quiz-progress__text">${currentIndex + 1} / ${questions.length}</span>
      </div>

      <article class="quiz-question">
        <h3 class="quiz-question__text">${question.question[lang]}</h3>

        <div class="quiz-options" role="radiogroup" aria-label="Answer options">
          ${question.options[lang].map((option, i) => `
            <label class="quiz-option ${isAnswered ? 'quiz-option--disabled' : ''} ${isAnswered && i === question.correct ? 'quiz-option--correct' : ''} ${isAnswered && i === answers[currentIndex] && i !== question.correct ? 'quiz-option--incorrect' : ''}"
                   data-option="${i}"
                   tabindex="${isAnswered ? '-1' : '0'}">
              <input type="radio" name="quiz-answer" value="${i}" ${isAnswered && i === answers[currentIndex] ? 'checked' : ''} ${isAnswered ? 'disabled' : ''} aria-label="${option}">
              <span class="quiz-option__radio" aria-hidden="true"></span>
              <span class="quiz-option__text">${option}</span>
            </label>
          `).join('')}
        </div>
      </article>

      <div class="quiz-actions">
        ${isAnswered ? `
          <button class="btn btn--primary" data-action="nextQuestion" ${currentIndex === questions.length - 1 ? 'data-finish="true"' : ''}>
            ${currentIndex === questions.length - 1 ? (t('demo.finishQuiz') || 'Finish Quiz') : (t('demo.nextQuestion') || 'Next Question')}
          </button>
        ` : `
          <button class="btn btn--primary" data-action="submitAnswer" disabled>
            ${t('demo.selectAnswer') || 'Select an answer'}
          </button>
        `}
      </div>
    </div>
  `;

  // Add event listeners
  const options = elements.quizModalBody.querySelectorAll('.quiz-option');
  options.forEach(option => {
    option.addEventListener('click', () => selectQuizOption(parseInt(option.getAttribute('data-option'), 10)));
    option.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectQuizOption(parseInt(option.getAttribute('data-option'), 10));
      }
    });
  });

  const submitBtn = elements.quizModalBody.querySelector('[data-action="submitAnswer"]');
  if (submitBtn) {
    submitBtn.addEventListener('click', submitQuizAnswer);
  }

  const nextBtn = elements.quizModalBody.querySelector('[data-action="nextQuestion"]');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (nextBtn.hasAttribute('data-finish')) {
        finishQuiz();
      } else {
        nextQuizQuestion();
      }
    });
  }
}

function selectQuizOption(optionIndex) {
  const { questions, currentIndex, answers } = state.quizState;

  if (answers[currentIndex] !== undefined) return; // Already answered

  state.quizState.answers[currentIndex] = optionIndex;

  // Update UI
  const options = elements.quizModalBody.querySelectorAll('.quiz-option');
  options.forEach((opt, i) => {
    opt.classList.add('quiz-option--disabled');
    opt.setAttribute('tabindex', '-1');
    const input = opt.querySelector('input');
    input.disabled = true;
    if (i === optionIndex) {
      input.checked = true;
    }
    if (i === questions[currentIndex].correct) {
      opt.classList.add('quiz-option--correct');
    } else if (i === optionIndex) {
      opt.classList.add('quiz-option--incorrect');
    }
  });

  // Enable submit button
  const submitBtn = elements.quizModalBody.querySelector('[data-action="submitAnswer"]');
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = t('demo.submitAnswer') || 'Submit Answer';
  }
}

function submitQuizAnswer() {
  const { questions, currentIndex, answers } = state.quizState;
  const selectedAnswer = answers[currentIndex];

  if (selectedAnswer === questions[currentIndex].correct) {
    state.quizState.score++;
  }

  // Move to next question automatically after a brief delay
  setTimeout(() => {
    nextQuizQuestion();
  }, 1000);
}

function nextQuizQuestion() {
  state.quizState.currentIndex++;
  renderQuizQuestion();
}

function finishQuiz() {
  state.quizState.finished = true;
  renderQuizResults();
}

function renderQuizResults() {
  const { questions, score, answers } = state.quizState;
  const percentage = Math.round((score / questions.length) * 100);
  const correct = answers.filter((a, i) => a === questions[i].correct).length;
  const incorrect = answers.filter((a, i) => a !== undefined && a !== questions[i].correct).length;
  const unanswered = questions.length - correct - incorrect;

  let message = '';
  if (percentage >= 80) message = t('demo.excellent') || 'Excellent!';
  else if (percentage >= 60) message = t('demo.good') || 'Good job!';
  else if (percentage >= 40) message = t('demo.keepPracticing') || 'Keep practicing!';
  else message = t('demo.needsWork') || 'Needs more work';

  elements.quizModalBody.innerHTML = `
    <div class="quiz-results">
      <div class="quiz-results__score">${score}/${questions.length} (${percentage}%)</div>
      <p class="quiz-results__summary">${message}</p>

      <div class="quiz-results__breakdown">
        <div class="quiz-results__stat">
          <span class="quiz-results__stat-value" style="color: var(--color-success);">${correct}</span>
          <span class="quiz-results__stat-label" data-i18n="demo.correct">Correct</span>
        </div>
        <div class="quiz-results__stat">
          <span class="quiz-results__stat-value" style="color: var(--color-danger);">${incorrect}</span>
          <span class="quiz-results__stat-label" data-i18n="demo.incorrect">Incorrect</span>
        </div>
        <div class="quiz-results__stat">
          <span class="quiz-results__stat-value" style="color: var(--color-muted);">${unanswered}</span>
          <span class="quiz-results__stat-label" data-i18n="demo.unanswered">Unanswered</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="btn btn--primary" data-action="retryQuiz">${t('demo.retryQuiz') || 'Retry Quiz'}</button>
        <button class="btn btn--secondary" data-action="closeQuiz">${t('demo.close') || 'Close'}</button>
      </div>
    </div>
  `;

  translatePage(state.language); // Re-translate new elements

  elements.quizModalBody.querySelector('[data-action="retryQuiz"]').addEventListener('click', () => {
    state.quizState = {
      questions: shuffleArray([...state.quizState.questions]),
      currentIndex: 0,
      answers: [],
      score: 0,
      started: true,
      finished: false
    };
    renderQuizQuestion();
  });

  elements.quizModalBody.querySelector('[data-action="closeQuiz"]').addEventListener('click', closeQuizModal);

  showToast(`Quiz completed: ${score}/${questions.length} (${percentage}%)`, percentage >= 60 ? 'success' : 'info');
}

// ============================================================================
// Focus Timer (Dashboard Preview)
// ============================================================================

function initFocusTimer() {
  const timerDisplay = elements.focusTime;
  const progressBar = elements.focusBar;

  if (!timerDisplay || !progressBar) return;

  // Find control buttons (they're not in the HTML, but we can add them dynamically)
  const focusCard = document.querySelector('.dashboard-card:has(.focus-preview)');
  if (!focusCard) return;

  const controls = document.createElement('div');
  controls.style.cssText = 'display: flex; gap: 8px; justify-content: center; margin-top: 16px;';
  controls.innerHTML = `
    <button class="btn btn--primary btn--sm" data-focus-action="start" aria-label="Start focus timer">${t('demo.startTimer') || 'Start'}</button>
    <button class="btn btn--secondary btn--sm" data-focus-action="pause" aria-label="Pause focus timer" disabled>${t('demo.pauseTimer') || 'Pause'}</button>
    <button class="btn btn--ghost btn--sm" data-focus-action="reset" aria-label="Reset focus timer">${t('demo.resetTimer') || 'Reset'}</button>
  `;

  focusCard.querySelector('.dashboard-card__content').appendChild(controls);

  controls.querySelector('[data-focus-action="start"]').addEventListener('click', startFocusTimer);
  controls.querySelector('[data-focus-action="pause"]').addEventListener('click', pauseFocusTimer);
  controls.querySelector('[data-focus-action="reset"]').addEventListener('click', resetFocusTimer);

  updateFocusDisplay();
}

function startFocusTimer() {
  if (state.focusTimer.running) return;

  state.focusTimer.running = true;
  state.focusTimer.interval = setInterval(() => {
    state.focusTimer.remaining--;
    updateFocusDisplay();

    if (state.focusTimer.remaining <= 0) {
      completeFocusSession();
    }
  }, 1000);

  updateFocusControls();
}

function pauseFocusTimer() {
  if (!state.focusTimer.running) return;

  state.focusTimer.running = false;
  clearInterval(state.focusTimer.interval);
  state.focusTimer.interval = null;
  updateFocusControls();
}

function resetFocusTimer() {
  pauseFocusTimer();
  state.focusTimer.remaining = state.focusTimer.duration;
  updateFocusDisplay();
  updateFocusControls();
}

function completeFocusSession() {
  pauseFocusTimer();
  showToast(t('demo.sessionComplete') || 'Focus session complete! Well done!', 'success');
  // In a real app, this would save to localStorage
  resetFocusTimer();
}

function updateFocusDisplay() {
  const { remaining, duration } = state.focusTimer;
  const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
  const seconds = (remaining % 60).toString().padStart(2, '0');

  if (elements.focusTime) {
    elements.focusTime.textContent = `${minutes}:${seconds}`;
  }

  if (elements.focusBar) {
    const progress = ((duration - remaining) / duration) * 100;
    elements.focusBar.style.width = `${progress}%`;
  }
}

function updateFocusControls() {
  const startBtn = document.querySelector('[data-focus-action="start"]');
  const pauseBtn = document.querySelector('[data-focus-action="pause"]');

  if (startBtn && pauseBtn) {
    startBtn.disabled = state.focusTimer.running;
    pauseBtn.disabled = !state.focusTimer.running;
  }
}

// ============================================================================
// Modal Event Handlers
// ============================================================================

function initModals() {
  // Close on overlay click
  document.querySelectorAll('.modal__overlay').forEach(overlay => {
    overlay.addEventListener('click', () => {
      const modal = overlay.closest('.modal');
      if (modal.id === 'practicalModal') closePracticalModal();
      if (modal.id === 'quizModal') closeQuizModal();
    });
  });

  // Close on close button
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal.id === 'practicalModal') closePracticalModal();
      if (modal.id === 'quizModal') closeQuizModal();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!elements.practicalModal.hidden) closePracticalModal();
      if (!elements.quizModal.hidden) closeQuizModal();
    }
  });
}

// ============================================================================
// Toast Notifications
// ============================================================================

function showToast(message, type = 'info') {
  if (!elements.toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  toast.innerHTML = `
    <span class="toast__icon" aria-hidden="true">${icons[type]}</span>
    <span class="toast__message">${message}</span>
    <button class="toast__close" aria-label="Dismiss">&times;</button>
  `;

  toast.querySelector('.toast__close').addEventListener('click', () => {
    toast.style.animation = 'slideInRight 0.2s ease-in reverse';
    setTimeout(() => toast.remove(), 200);
  });

  elements.toastContainer.appendChild(toast);

  // Auto-dismiss after 5 seconds
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'slideInRight 0.2s ease-in reverse';
      setTimeout(() => toast.remove(), 200);
    }
  }, 5000);
}

// ============================================================================
// Event Listeners for Demo Controls
// ============================================================================

function initDemoControls() {
  // Search
  if (elements.demoSearch) {
    elements.demoSearch.addEventListener('input', debounce(renderPracticalList, 300));
  }

  // Filters
  if (elements.demoFilterClass) {
    elements.demoFilterClass.addEventListener('change', () => {
      updateDemoFilters();
      renderPracticalList();
    });
  }

  if (elements.demoFilterChapter) {
    elements.demoFilterChapter.addEventListener('change', renderPracticalList);
  }
}

// ============================================================================
// Utility Functions
// ============================================================================

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ============================================================================
// Initialization
// ============================================================================

function init() {
  cacheElements();
  addModuleTranslations();
  initTheme();
  initNavigation();
  initModals();
  initClassTabs();
  initDemoControls();
  initFocusTimer();
  animateStats();
  translatePage(state.language);
  renderFeatures();
  renderClasses();
  updateDemoFilters();
  renderPracticalList();

  // Language toggle
  elements.langToggle.addEventListener('click', toggleLanguage);

  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('vcl-theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  console.log('Virtual Chemistry Lab website initialized');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for debugging
window.VCL = { state, CONFIG, showToast };