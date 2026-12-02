(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'ux_mastery_theme',
    completed: 'ux_mastery_completed',
    notes: 'ux_mastery_notes',
    collapsed: 'ux_mastery_collapsed',
    checklists: 'ux_mastery_checklists'
  };

  const course = window.UX_COURSE;
  const resourcesData = window.UX_RESOURCES || { categories: [], items: [], glossary: [] };
  const lessonsRegistry = window.UX_LESSONS || {};

  const flatLessons = [];
  course.modules.forEach((mod) => {
    mod.lessons.forEach((lesson) => {
      flatLessons.push({
        ...lesson,
        moduleId: mod.id,
        moduleCode: mod.code,
        moduleTitle: mod.title
      });
    });
  });

  const state = {
    route: { type: 'overview' },
    filter: 'all',
    search: '',
    resCategory: 'all',
    glossaryQuery: '',
    completed: new Set(loadJSON(STORAGE_KEYS.completed, [])),
    notes: loadJSON(STORAGE_KEYS.notes, {}),
    collapsed: loadJSON(STORAGE_KEYS.collapsed, {}),
    checklists: loadJSON(STORAGE_KEYS.checklists, {}),
    notesOpen: false,
    tocObserver: null
  };

  const els = {
    readingProgress: document.getElementById('readingProgress'),
    sidebar: document.getElementById('sidebar'),
    sidebarNav: document.getElementById('sidebarNav'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    overviewNavBtn: document.getElementById('overviewNavBtn'),
    resourcesNavBtn: document.getElementById('resourcesNavBtn'),
    sidebarFilters: document.getElementById('sidebarFilters'),
    mainContent: document.getElementById('mainContent'),
    rightRail: document.getElementById('rightRail'),
    tocBlock: document.getElementById('tocBlock'),
    tocList: document.getElementById('tocList'),
    searchInput: document.getElementById('searchInput'),
    headerProgress: document.getElementById('headerProgress'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    notesToggleBtn: document.getElementById('notesToggleBtn'),
    notesDrawer: document.getElementById('notesDrawer'),
    notesCloseBtn: document.getElementById('notesCloseBtn'),
    notesTitle: document.getElementById('notesTitle'),
    notesTextarea: document.getElementById('notesTextarea'),
    notesStatus: document.getElementById('notesStatus'),
    exportNotesBtn: document.getElementById('exportNotesBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    toast: document.getElementById('toast')
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function isLessonReady(lessonId) {
    return Boolean(lessonsRegistry[lessonId]);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('show');
    }, 2500);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('Запрос скопирован в буфер обмена'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Запрос скопирован в буфер обмена');
    } catch (_) {
      showToast('Не удалось скопировать автоматически');
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Shared Interactive Helpers passed to every lesson.mount()
     ------------------------------------------------------------------------ */
  const lessonHelpers = {
    showToast,
    openNotes: () => setNotesOpen(true),
    bindAccordions(rootEl) {
      rootEl.querySelectorAll('.accordion-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const item = trigger.closest('.accordion-item');
          if (item) item.classList.toggle('open');
        });
      });
    },
    bindChecklists(rootEl) {
      rootEl.querySelectorAll('.checklist[data-checklist-id]').forEach((listEl) => {
        const listId = listEl.dataset.checklistId;
        const saved = new Set(state.checklists[listId] || []);

        listEl.querySelectorAll('.checklist-item').forEach((row) => {
          const cb = row.querySelector('input[type="checkbox"]');
          if (!cb) return;
          const itemKey = cb.dataset.item;
          if (saved.has(itemKey)) {
            cb.checked = true;
            row.classList.add('checked');
          }

          const sync = () => {
            if (cb.checked) {
              saved.add(itemKey);
              row.classList.add('checked');
            } else {
              saved.delete(itemKey);
              row.classList.remove('checked');
            }
            state.checklists[listId] = Array.from(saved);
            saveJSON(STORAGE_KEYS.checklists, state.checklists);
          };

          cb.addEventListener('change', sync);
          row.addEventListener('click', (e) => {
            if (e.target !== cb) {
              cb.checked = !cb.checked;
              sync();
            }
          });
        });
      });
    },
    mountQuiz(container, resetBtn, quizData) {
      if (!container) return;
      const answersState = {};

      function renderQuiz() {
        const answeredCount = Object.keys(answersState).length;
        const correctCount = Object.entries(answersState).filter(
          ([idx, chosen]) => quizData[Number(idx)].answer === chosen
        ).length;

        const itemsHTML = quizData
          .map((item, qIdx) => {
            const chosen = answersState[qIdx];
            const isAnswered = chosen !== undefined;

            const optsHTML = item.options
              .map((opt, oIdx) => {
                let cls = 'quiz-opt';
                if (isAnswered) {
                  if (oIdx === item.answer) cls += ' correct';
                  else if (oIdx === chosen) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${isAnswered ? 'disabled' : ''}>${escapeHTML(opt)}</button>`;
              })
              .join('');

            return `
              <div class="quiz-item">
                <div class="quiz-q">${escapeHTML(item.q)}</div>
                <div class="quiz-options">${optsHTML}</div>
                <div class="quiz-feedback ${isAnswered ? 'visible' : ''}">
                  <strong>${isAnswered && chosen === item.answer ? 'Верно.' : 'Не совсем.'}</strong> ${escapeHTML(item.explanation)}
                </div>
              </div>
            `;
          })
          .join('');

        container.innerHTML = `
          ${itemsHTML}
          <div class="quiz-score-bar">
            <span>Отвечено: ${answeredCount} / ${quizData.length}</span>
            <span>Верных решений: ${correctCount} / ${quizData.length}</span>
          </div>
        `;

        container.querySelectorAll('.quiz-opt:not([disabled])').forEach((btn) => {
          btn.addEventListener('click', () => {
            answersState[Number(btn.dataset.q)] = Number(btn.dataset.o);
            renderQuiz();
          });
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          Object.keys(answersState).forEach((k) => delete answersState[k]);
          renderQuiz();
          showToast('Тест сброшен');
        });
      }
      renderQuiz();
    }
  };

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const preferred =
      saved ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(preferred);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (_) {}
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(next === 'dark' ? 'Тёмная тема включена' : 'Светлая тема включена');
  }

  /* ------------------------------------------------------------------------
     Progress
     ------------------------------------------------------------------------ */
  function updateProgressUI() {
    const total = flatLessons.length;
    const done = state.completed.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const textEl = els.headerProgress.querySelector('.progress-pill-text');
    const fillEl = els.headerProgress.querySelector('.progress-pill-fill');
    if (textEl) textEl.textContent = `${done} / ${total}`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function toggleLessonComplete(lessonId) {
    if (state.completed.has(lessonId)) {
      state.completed.delete(lessonId);
      showToast('Отметка о прохождении снята');
    } else {
      state.completed.add(lessonId);
      showToast('Урок отмечен пройденным');
    }
    saveJSON(STORAGE_KEYS.completed, Array.from(state.completed));
    updateProgressUI();
    renderSidebar();
    renderCurrentView(false);
  }

  /* ------------------------------------------------------------------------
     Sidebar
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const q = state.search.trim().toLowerCase();
    const activeLessonId = state.route.type === 'lesson' ? state.route.id : null;

    els.overviewNavBtn.classList.toggle('active', state.route.type === 'overview');
    els.resourcesNavBtn.classList.toggle('active', state.route.type === 'resources');

    const htmlParts = [];

    course.modules.forEach((mod) => {
      const visibleLessons = mod.lessons.filter((lesson) => {
        const ready = isLessonReady(lesson.id);
        const done = state.completed.has(lesson.id);

        if (state.filter === 'todo' && done) return false;
        if (state.filter === 'ready' && !ready) return false;
        if (state.filter === 'done' && !done) return false;

        if (!q) return true;
        const haystack = [lesson.number, lesson.title, lesson.summary, mod.title, ...(lesson.topics || [])]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

      if (visibleLessons.length === 0) return;

      const isCollapsed = !q && state.filter === 'all' && Boolean(state.collapsed[mod.id]);

      const itemsHTML = visibleLessons
        .map((lesson) => {
          const ready = isLessonReady(lesson.id);
          const done = state.completed.has(lesson.id);
          const isActive = activeLessonId === lesson.id;
          const dotClass = done ? 'done' : ready ? 'ready' : '';
          const dotSymbol = done ? '✓' : '';

          return `
            <li>
              <a href="#lesson/${lesson.id}"
                 class="lesson-link ${isActive ? 'active' : ''} ${ready ? '' : 'planned'}"
                 data-lesson-id="${lesson.id}">
                <span class="lesson-dot ${dotClass}" aria-hidden="true">${dotSymbol}</span>
                <span><span class="lesson-num">${lesson.number}</span>${escapeHTML(lesson.title)}</span>
              </a>
            </li>
          `;
        })
        .join('');

      htmlParts.push(`
        <div class="module-group ${isCollapsed ? 'collapsed' : ''}" data-module-id="${mod.id}">
          <button class="module-toggle" type="button" data-toggle-module="${mod.id}">
            <span class="module-toggle-left">
              <span class="module-code">M${mod.code}</span>
              <span class="module-name">${escapeHTML(mod.title)}</span>
            </span>
            <svg class="module-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <ul class="module-lessons">${itemsHTML}</ul>
        </div>
      `);
    });

    if (htmlParts.length === 0) {
      els.sidebarNav.innerHTML = `<div style="padding: 18px 10px; font-size: 13px; color: var(--text-muted);">Ничего не нашлось по текущему фильтру.</div>`;
    } else {
      els.sidebarNav.innerHTML = htmlParts.join('');
    }
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'overview') {
      return { type: 'overview' };
    }
    if (raw === 'resources') {
      return { type: 'resources' };
    }
    if (raw.startsWith('lesson/')) {
      const id = raw.slice('lesson/'.length);
      if (flatLessons.some((l) => l.id === id)) {
        return { type: 'lesson', id };
      }
    }
    return { type: 'overview' };
  }

  function navigateTo(hash) {
    if (window.location.hash === hash) {
      handleRouteChange();
    } else {
      window.location.hash = hash;
    }
    closeMobileSidebar();
  }

  function handleRouteChange() {
    state.route = parseHash();
    renderSidebar();
    renderCurrentView(true);
    syncNotesDrawer();
  }

  /* ------------------------------------------------------------------------
     Views
     ------------------------------------------------------------------------ */
  function renderCurrentView(scrollToTop) {
    if (state.tocObserver) {
      state.tocObserver.disconnect();
      state.tocObserver = null;
    }

    if (state.route.type === 'overview') {
      renderOverview();
    } else if (state.route.type === 'resources') {
      renderResources();
    } else {
      const meta = flatLessons.find((l) => l.id === state.route.id);
      if (!meta) {
        renderOverview();
      } else if (isLessonReady(meta.id)) {
        renderReadyLesson(meta, lessonsRegistry[meta.id]);
      } else {
        renderPlannedLesson(meta);
      }
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    updateReadingProgress();
  }

  function renderOverview() {
    const readyCount = flatLessons.filter((l) => isLessonReady(l.id)).length;
    const doneCount = state.completed.size;

    const tracksHTML = (course.tracks || [])
      .map(
        (tr) => `
        <div class="track-card">
          <span class="badge badge-accent">${escapeHTML(tr.badge)}</span>
          <div class="track-title">${escapeHTML(tr.title)}</div>
          <p class="track-desc">${escapeHTML(tr.desc)}</p>
        </div>`
      )
      .join('');

    const modulesHTML = course.modules
      .map((mod) => {
        const cards = mod.lessons
          .map((lesson) => {
            const ready = isLessonReady(lesson.id);
            const done = state.completed.has(lesson.id);
            const statusBadge = done
              ? '<span class="badge badge-emerald">Пройден</span>'
              : ready
              ? '<span class="badge badge-accent">Готов · Интерактив</span>'
              : '<span class="badge">В плане</span>';

            return `
              <a href="#lesson/${lesson.id}" class="roadmap-lesson-card ${ready ? 'is-ready' : ''}">
                <div class="roadmap-lesson-top">
                  <span class="mono" style="font-size: 11.5px; color: var(--text-muted);">Урок ${lesson.number} · ${lesson.readTime}</span>
                  ${statusBadge}
                </div>
                <div class="roadmap-lesson-title">${escapeHTML(lesson.title)}</div>
                <div class="roadmap-lesson-summary">${escapeHTML(lesson.summary)}</div>
              </a>
            `;
          })
          .join('');

        return `
          <section class="roadmap-module" id="${mod.id}">
            <div class="roadmap-module-head">
              <div>
                <div class="eyebrow" style="margin-bottom: 4px;">Модуль ${mod.code}</div>
                <h2 class="roadmap-module-title">${escapeHTML(mod.title)}</h2>
                <p class="roadmap-module-desc">${escapeHTML(mod.summary)}</p>
              </div>
              <span class="badge">${mod.lessons.length} ур.</span>
            </div>
            <div class="roadmap-lessons">${cards}</div>
          </section>
        `;
      })
      .join('');

    els.mainContent.innerHTML = `
      <div class="article-container">
        <div class="hero-card">
          <div class="eyebrow">Системная программа · Zero → Staff &amp; AI-Native</div>
          <h1 class="page-title">${escapeHTML(course.title)}</h1>
          <p class="lead">${escapeHTML(course.sourceBasis)}</p>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <a href="#lesson/01-ux-ui-mindset-2026" class="btn btn-primary">Начать с Урока 01</a>
            <a href="#resources" class="btn btn-secondary">Библиотека и стек 2026</a>
            <button type="button" class="btn btn-secondary" id="openNotesHeroBtn">Открыть конспект</button>
          </div>
          <div class="hero-stats">
            <div class="stat-box">
              <span class="stat-val">${course.modules.length}</span>
              <span class="stat-label">Модулей</span>
            </div>
            <div class="stat-box">
              <span class="stat-val">${flatLessons.length}</span>
              <span class="stat-label">Уроков в программе</span>
            </div>
            <div class="stat-box">
              <span class="stat-val">${readyCount}</span>
              <span class="stat-label">Готовых с лабораториями</span>
            </div>
            <div class="stat-box">
              <span class="stat-val">${doneCount}</span>
              <span class="stat-label">Пройдено вами</span>
            </div>
          </div>
        </div>

        <div class="tracks-grid">${tracksHTML}</div>

        <div class="callout callout-staff">
          <div class="callout-title">Полный курс готов — 10 модулей, 48 интерактивных уроков</div>
          <p>В каждом уроке разобрана практика уровня продуктовых команд 2026 года, встроены живые визуальные лаборатории и тренажёры (от закона Фиттса, OKLCH/APCA и Figma Variables до симулятора AI-агента, Design QA, A/B-тестов и дипломного брифа), сохраняемый чек-лист практического задания и сценарный тест. Прогресс, отметки практик и конспект по каждому уроку хранятся локально в браузере и экспортируются в Markdown.</p>
        </div>

        ${modulesHTML}
      </div>
    `;

    const heroNotesBtn = document.getElementById('openNotesHeroBtn');
    if (heroNotesBtn) heroNotesBtn.addEventListener('click', () => setNotesOpen(true));

    buildTOC(
      course.modules.map((m) => ({ id: m.id, title: `M${m.code}. ${m.title}` })),
      'Модули курса'
    );
  }

  function renderResources() {
    const catsHTML = resourcesData.categories
      .map(
        (c) =>
          `<button type="button" class="pill-toggle ${state.resCategory === c.id ? 'active' : ''}" data-res-cat="${c.id}">${escapeHTML(c.label)}</button>`
      )
      .join('');

    const filteredItems = resourcesData.items.filter(
      (item) => state.resCategory === 'all' || item.category === state.resCategory
    );

    const cardsHTML = filteredItems
      .map(
        (item) => `
        <div class="resource-card">
          <div class="resource-card-top">
            <span class="badge badge-accent">${escapeHTML(item.level)}</span>
            <span class="mono" style="font-size:11px; color:var(--text-muted);">${escapeHTML(item.modules)}</span>
          </div>
          <div class="resource-title">${escapeHTML(item.title)}</div>
          <div class="resource-author">${escapeHTML(item.author)}</div>
          <p class="resource-desc">${escapeHTML(item.desc)}</p>
        </div>`
      )
      .join('');

    const gq = state.glossaryQuery.trim().toLowerCase();
    const filteredGlossary = resourcesData.glossary.filter(
      (g) => !gq || g.term.toLowerCase().includes(gq) || g.def.toLowerCase().includes(gq)
    );

    const glossaryHTML = filteredGlossary
      .map(
        (g) => `
        <div class="glossary-item">
          <div class="glossary-term">${escapeHTML(g.term)}</div>
          <p class="glossary-def">${escapeHTML(g.def)}</p>
        </div>`
      )
      .join('');

    els.mainContent.innerHTML = `
      <div class="article-container">
        <div class="eyebrow">Дополнительные материалы</div>
        <h1 class="page-title">Библиотека, стек 2026 и словарь UX/UI</h1>
        <p class="lead">${escapeHTML(resourcesData.intro)}</p>

        <section class="lesson-section">
          <h2 id="res-vault">Книги, инструменты и стандарты</h2>
          <div class="pill-toggle-group" style="margin-bottom:16px;">${catsHTML}</div>
          <div class="resources-grid">${cardsHTML}</div>
        </section>

        <section class="lesson-section">
          <h2 id="res-glossary">Словарь ключевых терминов</h2>
          <div style="margin-bottom:14px;">
            <input type="search" id="glossarySearchInput" value="${escapeHTML(state.glossaryQuery)}" placeholder="Фильтр терминов (например: OKLCH, APCA, JTBD, HITL)..." style="width:100%; height:40px; padding:0 14px; border-radius:9px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); font-size:14px;" />
          </div>
          <div class="glossary-list">${glossaryHTML || '<div style="color:var(--text-muted); font-size:14px;">Термин не найден.</div>'}</div>
        </section>
      </div>
    `;

    els.mainContent.querySelectorAll('[data-res-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resCategory = btn.dataset.resCat;
        renderResources();
      });
    });

    const gInput = document.getElementById('glossarySearchInput');
    if (gInput) {
      gInput.addEventListener('input', (e) => {
        state.glossaryQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderResources();
        const nextInput = document.getElementById('glossarySearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    buildTOC(
      [
        { id: 'res-vault', title: 'Книги, инструменты и стандарты' },
        { id: 'res-glossary', title: 'Словарь ключевых терминов' }
      ],
      'Разделы библиотеки'
    );
  }

  function renderReadyLesson(meta, lesson) {
    const isDone = state.completed.has(meta.id);
    const navFooter = renderFooterNav(meta.id);

    els.mainContent.innerHTML = `
      <article class="article-container">
        <div class="eyebrow">Модуль ${meta.moduleCode} · ${escapeHTML(meta.moduleTitle)}</div>
        <h1 class="page-title">${escapeHTML(meta.title)}</h1>
        <p class="lead">${escapeHTML(lesson.lead || meta.summary)}</p>

        <div class="lesson-meta-bar">
          <div class="meta-badges">
            <span class="badge badge-accent">Урок ${meta.number}</span>
            <span class="badge badge-violet">${escapeHTML(meta.level)}</span>
            <span class="badge">${escapeHTML(meta.readTime)}</span>
            ${isDone ? '<span class="badge badge-emerald">Пройден</span>' : ''}
          </div>
          <div class="meta-actions">
            <button type="button" class="btn btn-sm btn-secondary" id="lessonNotesBtn">Конспект</button>
            <button type="button" class="btn btn-sm ${isDone ? 'btn-done' : 'btn-primary'}" id="toggleCompleteBtn">
              ${isDone ? '✓ Пройдено' : 'Отметить пройденным'}
            </button>
          </div>
        </div>

        <div class="lesson-body" id="lessonBody">${lesson.html}</div>

        ${navFooter}
      </article>
    `;

    document.getElementById('toggleCompleteBtn').addEventListener('click', () => {
      toggleLessonComplete(meta.id);
    });
    document.getElementById('lessonNotesBtn').addEventListener('click', () => {
      setNotesOpen(true);
    });

    if (typeof lesson.mount === 'function') {
      lesson.mount(document.getElementById('lessonBody'), lessonHelpers);
    }

    const headings = Array.from(els.mainContent.querySelectorAll('.lesson-section h2[id]')).map((h) => ({
      id: h.id,
      title: h.textContent.trim()
    }));
    buildTOC(headings, 'В этом уроке');
  }

  function renderPlannedLesson(meta) {
    const promptText = `Напиши урок ${meta.number} («${meta.title}») для курса UX/UI Design Mastery в lessons/${meta.id}.js и подключи его в index.html.\nОбязательно: уровень от практики к Senior/Staff, актуальность 2026 (включая Figma Variables, доступность и AI-стек где уместно), минимум 2–3 живые визуальные интерактивные лаборатории или симулятора в mount(), практическое задание с сохраняемым чек-листом (helpers.bindChecklists), тест из 6 сценарных вопросов (helpers.mountQuiz) и чистый живой русский язык по правилам humanizer-ru.\nТемы урока: ${(meta.topics || []).join('; ')}.\nПрактика: ${meta.practice || ''}`;

    const topicsHTML = (meta.topics || [])
      .map((t) => `<span class="topic-chip">${escapeHTML(t)}</span>`)
      .join('');

    const refsHTML = (meta.references || [])
      .map((r) => `<li>${escapeHTML(r)}</li>`)
      .join('');

    els.mainContent.innerHTML = `
      <div class="article-container">
        <div class="eyebrow">Модуль ${meta.moduleCode} · ${escapeHTML(meta.moduleTitle)}</div>
        <h1 class="page-title">${escapeHTML(meta.title)}</h1>
        <p class="lead">${escapeHTML(meta.summary)}</p>

        <div class="lesson-meta-bar">
          <div class="meta-badges">
            <span class="badge">Урок ${meta.number}</span>
            <span class="badge badge-violet">${escapeHTML(meta.level)}</span>
            <span class="badge">${escapeHTML(meta.readTime)}</span>
            <span class="badge badge-amber">Запланирован</span>
          </div>
          <div class="meta-actions">
            <a href="#overview" class="btn btn-sm btn-secondary">К карте курса</a>
          </div>
        </div>

        <div class="blueprint-card">
          <h3 style="margin-top: 0;">Что войдёт в полный разбор</h3>
          <div class="topic-chips">${topicsHTML}</div>

          ${
            meta.practice
              ? `<div class="callout callout-note" style="margin: 16px 0;"><div class="callout-title">Практическое задание урока</div><p>${escapeHTML(meta.practice)}</p></div>`
              : ''
          }

          ${
            refsHTML
              ? `<h3>Ключевые первоисточники</h3><ul style="margin-bottom: 18px;">${refsHTML}</ul>`
              : ''
          }

          <div class="prompt-box">
            <div style="font-weight: 750; font-size: 14px;">Сгенерировать этот урок и подключить к сайту</div>
            <div class="prompt-preview" id="promptPreview">${escapeHTML(promptText)}</div>
            <button type="button" class="btn btn-sm btn-primary" id="copyPromptBtn">Скопировать запрос для генерации урока</button>
          </div>
        </div>

        ${renderFooterNav(meta.id)}
      </div>
    `;

    document.getElementById('copyPromptBtn').addEventListener('click', () => {
      copyToClipboard(promptText);
    });

    buildTOC([], 'В этом уроке');
  }

  function renderFooterNav(currentId) {
    const idx = flatLessons.findIndex((l) => l.id === currentId);
    const prev = idx > 0 ? flatLessons[idx - 1] : null;
    const next = idx >= 0 && idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;

    const prevCard = prev
      ? `<a href="#lesson/${prev.id}" class="footer-nav-card prev">
           <span class="footer-nav-dir">← Предыдущий урок</span>
           <span class="footer-nav-title">${prev.number}. ${escapeHTML(prev.title)}</span>
         </a>`
      : '';

    const nextCard = next
      ? `<a href="#lesson/${next.id}" class="footer-nav-card next">
           <span class="footer-nav-dir">Следующий урок →</span>
           <span class="footer-nav-title">${next.number}. ${escapeHTML(next.title)}</span>
         </a>`
      : '';

    return `<nav class="lesson-footer-nav" aria-label="Переход между уроками">${prevCard}${nextCard}</nav>`;
  }

  /* ------------------------------------------------------------------------
     Table of Contents & Scroll Spy
     ------------------------------------------------------------------------ */
  function buildTOC(items, headingText) {
    const headingEl = els.tocBlock.querySelector('.rail-heading');
    if (headingEl) headingEl.textContent = headingText;

    if (!items || items.length === 0) {
      els.tocBlock.style.display = 'none';
      els.tocList.innerHTML = '';
      return;
    }

    els.tocBlock.style.display = 'block';
    els.tocList.innerHTML = items
      .map(
        (item, idx) =>
          `<a href="#${item.id}" class="toc-link ${idx === 0 ? 'active' : ''}" data-toc-id="${item.id}">${escapeHTML(item.title)}</a>`
      )
      .join('');

    els.tocList.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.tocId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const targets = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
      state.tocObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((en) => en.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) {
            const activeId = visible[0].target.id;
            els.tocList.querySelectorAll('.toc-link').forEach((a) => {
              a.classList.toggle('active', a.dataset.tocId === activeId);
            });
          }
        },
        { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
      );
      targets.forEach((t) => state.tocObserver.observe(t));
    }
  }

  /* ------------------------------------------------------------------------
     Personal Notes Drawer
     ------------------------------------------------------------------------ */
  function getNotesKey() {
    if (state.route.type === 'lesson') return state.route.id;
    if (state.route.type === 'resources') return 'course-resources';
    return 'course-general';
  }

  function syncNotesDrawer() {
    const key = getNotesKey();
    if (key === 'course-general') {
      els.notesTitle.textContent = 'Общие заметки по курсу';
    } else if (key === 'course-resources') {
      els.notesTitle.textContent = 'Заметки по библиотеке';
    } else {
      const meta = flatLessons.find((l) => l.id === key);
      els.notesTitle.textContent = meta ? `Урок ${meta.number}: конспект` : 'Заметки';
    }
    els.notesTextarea.value = state.notes[key] || '';
    els.notesStatus.textContent = 'Сохраняется автоматически';
  }

  function setNotesOpen(open) {
    state.notesOpen = open;
    els.notesDrawer.classList.toggle('open', open);
    els.notesDrawer.setAttribute('aria-hidden', String(!open));
    if (open) {
      syncNotesDrawer();
      setTimeout(() => els.notesTextarea.focus(), 120);
    }
  }

  function exportNotesMarkdown() {
    const lines = ['# UX/UI Design Mastery — Личный конспект\n'];
    const entries = Object.entries(state.notes).filter(([, v]) => v && v.trim());
    if (entries.length === 0) {
      showToast('Заметок пока нет');
      return;
    }
    entries.forEach(([key, text]) => {
      const meta = flatLessons.find((l) => l.id === key);
      const heading = meta ? `## Урок ${meta.number}. ${meta.title}` : `## ${key}`;
      lines.push(`${heading}\n\n${text.trim()}\n`);
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ux-ui-design-mastery-notes.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Конспект экспортирован в .md');
  }

  /* ------------------------------------------------------------------------
     Mobile Sidebar & Reading Progress
     ------------------------------------------------------------------------ */
  function openMobileSidebar() {
    els.sidebar.classList.add('open');
    els.sidebarBackdrop.classList.add('open');
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove('open');
    els.sidebarBackdrop.classList.remove('open');
  }

  function updateReadingProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    els.readingProgress.style.width = `${pct}%`;
  }

  /* ------------------------------------------------------------------------
     Events & Bootstrap
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    els.overviewNavBtn.addEventListener('click', () => navigateTo('#overview'));
    els.resourcesNavBtn.addEventListener('click', () => navigateTo('#resources'));
    els.themeToggleBtn.addEventListener('click', toggleTheme);
    els.notesToggleBtn.addEventListener('click', () => setNotesOpen(!state.notesOpen));
    els.notesCloseBtn.addEventListener('click', () => setNotesOpen(false));
    els.exportNotesBtn.addEventListener('click', exportNotesMarkdown);

    els.mobileMenuBtn.addEventListener('click', () => {
      if (els.sidebar.classList.contains('open')) closeMobileSidebar();
      else openMobileSidebar();
    });
    els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    els.sidebarFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-chip');
      if (!btn) return;
      state.filter = btn.dataset.filter;
      els.sidebarFilters.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === btn));
      renderSidebar();
    });

    els.sidebarNav.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-toggle-module]');
      if (toggle) {
        const modId = toggle.dataset.toggleModule;
        state.collapsed[modId] = !state.collapsed[modId];
        saveJSON(STORAGE_KEYS.collapsed, state.collapsed);
        renderSidebar();
        return;
      }
      if (e.target.closest('.lesson-link')) {
        closeMobileSidebar();
      }
    });

    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderSidebar();
    });

    let saveTimer = null;
    els.notesTextarea.addEventListener('input', () => {
      const key = getNotesKey();
      state.notes[key] = els.notesTextarea.value;
      els.notesStatus.textContent = 'Сохранение...';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveJSON(STORAGE_KEYS.notes, state.notes);
        els.notesStatus.textContent = 'Сохранено';
      }, 250);
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape') {
        if (state.notesOpen) setNotesOpen(false);
        closeMobileSidebar();
        if (document.activeElement === els.searchInput) els.searchInput.blur();
        return;
      }
      if (typing) return;

      if (e.key === '/') {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т') {
        e.preventDefault();
        setNotesOpen(!state.notesOpen);
      } else if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') {
        e.preventDefault();
        toggleTheme();
      }
    });
  }

  const hubBackLink = document.getElementById('hubBackLink');
  if (hubBackLink && window.location.protocol === 'file:') {
    hubBackLink.setAttribute('href', '../Sairan-ds.github.io/index.html');
  }

  initTheme();
  updateProgressUI();
  bindEvents();
  handleRouteChange();
})();
