window.UX_LESSONS['03-visual-hierarchy-layout-grids'] = {
  lead: 'Если на экране всё выделено жирным и ярким — не выделено ничего. Разбираем пять рычагов иерархии, тест прищура, 8pt-систему отступов, паттерны чтения и 12-колоночную адаптивную сетку.',
  html: `
    <section class="lesson-section">
      <h2 id="hierarchy-levers">Иерархия: как вести взгляд без кричащих баннеров</h2>
      <p>Визуальная иерархия — это порядок, в котором глаза человека считывают элементы экрана. На хорошо спроектированной странице вы за полторы секунды понимаете: <strong>что это за экран</strong> (уровень 1), <strong>какие тут главные данные</strong> (уровень 2) и <strong>куда нажать</strong> (действие).</p>
      <p>У дизайнера есть всего пять базовых рычагов управления вниманием. Новички почти всегда тянутся только к размеру шрифта — и получают крикливый макет. Профессионалы комбинируют все пять:</p>
      <ol>
        <li><strong>Контраст цвета и тона:</strong> тёмно-серый текст (уровень 1), приглушённый серый для метаданных (уровень 2), мягкий серый для подписей (уровень 3). Иногда достаточно ослабить вторичный текст, чтобы главный «зазвучал» без увеличения кегля.</li>
        <li><strong>Размер и начертание (Size &amp; Weight):</strong> разница между соседними уровнями должна быть заметной, а не «14 px и 15 px».</li>
        <li><strong>Пустое пространство (Whitespace):</strong> объект, окружённый воздухом, привлекает больше взгляда, чем тот же объект, зажатый между тремя баннерами.</li>
        <li><strong>Позиция и выравнивание:</strong> верхний левый угол (в LTR-языках) и начало сильной вертикальной оси считываются первыми.</li>
        <li><strong>Поверхность и глубина:</strong> акцентная заливка, лёгкая тень или карточка выделяют приоритетный блок на фоне остальных.</li>
      </ol>

      <div class="widget-card" id="hierarchyLabWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор визуальной иерархии + «Тест прищура»</div>
            <div class="widget-subtitle">Подберите параметры карточки и проверьте её через размытие (Squint Test)</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" id="squintBtn">Тест прищура: выкл</button>
            <button type="button" class="btn btn-sm btn-secondary" id="hPresetBad">Сломать</button>
            <button type="button" class="btn btn-sm btn-secondary" id="hPresetGood">Идеал</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Размер заголовка / цены</span>
                <span class="control-value" id="hSizeVal">22 px</span>
              </div>
              <input type="range" id="hSizeRange" min="13" max="28" value="22" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Контраст вторичных подписей</span>
                <span class="control-value" id="hMuteVal">Приглушён</span>
              </div>
              <input type="range" id="hMuteRange" min="1" max="3" value="2" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Внутренний воздух (padding)</span>
                <span class="control-value" id="hPadVal">24 px</span>
              </div>
              <input type="range" id="hPadRange" min="8" max="32" step="4" value="24" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Приоритет кнопок</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-h-cta="clear">1 главная</button>
                <button type="button" class="pill-toggle" data-h-cta="conflict">Обе яркие</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="hierarchyCanvas"></div>
          <div class="metrics-strip" id="hierarchyScoreStrip"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Профессиональный приём: «Тест прищура» (Squint Test)</div>
        <p>Прищурьтесь или наложите на экран размытие 4–6 px (нажмите кнопку выше). Когда мелкие буквы перестали читаться, вы видите чистую карту масс и контрастов. Если даже в размытом виде понятно, где главный блок и где кнопка действия — иерархия собрана верно. Если всё слилось в равномерную серую кашу — уровни не разделены.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="spacing-8pt">8pt-сетка и математика ритма отступов</h2>
      <p>Отступы в интерфейсе не подбирают на глаз «здесь 13 px, а тут 19 px». Хаотичные числа создают ощущение неряшливости, замедляют работу в Figma и превращают код в кашу из случайных значений. Стандарт индустрии — <strong>8-пиксельная пространственная система (8pt grid)</strong> с полушагом 4 px для мелких деталей.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Токен</th>
              <th>Значение</th>
              <th>Где применяется</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="mono">space-1</td><td class="mono">4 px</td><td>Микро-отступ: иконка и подпись в теге, рамка и бейдж.</td></tr>
            <tr><td class="mono">space-2</td><td class="mono">8 px</td><td>Тесная пара: подпись и поле ввода, кнопки в одной группе.</td></tr>
            <tr><td class="mono">space-3</td><td class="mono">12 px</td><td>Элементы списка, строки внутри компактной карточки.</td></tr>
            <tr><td class="mono">space-4</td><td class="mono">16 px</td><td>Базовый внутренний отступ мобильной карточки, gap в сетке.</td></tr>
            <tr><td class="mono">space-6</td><td class="mono">24 px</td><td>Отступ внутри десктопной карточки, зазор между группами полей.</td></tr>
            <tr><td class="mono">space-8</td><td class="mono">32 px</td><td>Разделение смысловых блоков внутри одного экрана.</td></tr>
            <tr><td class="mono">space-12 / 16</td><td class="mono">48–64 px</td><td>Крупные секции лендинга и отступы вокруг ключевых разделов.</td></tr>
          </tbody>
        </table>
      </div>

      <p>Главное правило отступов, которое решает половину проблем в макетах новичков: <strong>внутренний отступ внутри группы всегда меньше внешнего отступа между группами</strong>. А у карточки, вложенной в страницу, внешние поля должны быть не меньше внутренних.</p>

      <div class="widget-card" id="spacingLabWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение ритма: хаос отступов vs 8pt-система</div>
            <div class="widget-subtitle">Включите линейки отступов, чтобы увидеть структуру воздуха</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-sp-mode="chaos">Случайные (5/11/13)</button>
            <button type="button" class="pill-toggle active" data-sp-mode="grid8">8pt-система (8/16/24)</button>
            <button type="button" class="pill-toggle active" id="spRulersBtn">Линейки: вкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="spacingCanvas"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="scan-patterns">Как глаза сканируют экран: F, Z и Layer-Cake</h2>
      <p>Исследования айтрекинга (Nielsen Norman Group) показали три устойчивых маршрута взгляда. Выбор композиции зависит от типа экрана:</p>

      <div class="widget-card" id="scanPatternWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Паттерны движения взгляда на разных типах страниц</div>
            <div class="widget-subtitle">Переключайте паттерны, чтобы увидеть траекторию и правила вёрстки</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-scan="f">F-паттерн</button>
            <button type="button" class="pill-toggle" data-scan="z">Z-паттерн</button>
            <button type="button" class="pill-toggle" data-scan="cake">Layer-Cake</button>
          </div>
        </div>
        <div class="widget-body" id="scanPatternBody"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="grid-simulator">Колоночные сетки и адаптивные брейкпоинты</h2>
      <p>Колоночная сетка — это каркас, который выравнивает элементы между собой и подсказывает разработчику, как страница перестроится при сжатии окна. Самый распространённый стандарт для веба — <strong>12 колонок на десктопе</strong> (12 делится без остатка на 2, 3, 4 и 6), <strong>8 колонок на планшете</strong> и <strong>4 колонки на смартфоне</strong>.</p>
      <p>Помните три базовых параметра любой сетки в Figma и CSS Grid:</p>
      <ul>
        <li><strong>Columns (Колонки):</strong> ширина контентных модулей.</li>
        <li><strong>Gutter (Межколонник):</strong> фиксированный зазор между колонками (обычно <code>16 px</code> на мобильном и <code>24 px</code> на десктопе).</li>
        <li><strong>Margin (Внешние поля):</strong> безопасный отступ от края экрана (<code>16 px</code> на телефоне, <code>32–64 px</code> или центрированный контейнер <code>max-width: 1200–1280 px</code> на широких мониторах).</li>
      </ul>

      <div class="widget-card" id="gridSimWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор адаптивной сетки (12 → 8 → 4 колонки)</div>
            <div class="widget-subtitle">Переключайте ширину экрана и включайте направляющие колонок Figma</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-vp="desktop">Desktop · 12 col</button>
            <button type="button" class="pill-toggle" data-vp="tablet">Tablet · 8 col</button>
            <button type="button" class="pill-toggle" data-vp="mobile">Mobile · 4 col</button>
            <button type="button" class="pill-toggle active" id="gridGuidesBtn">Сетка Figma: вкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="gridSimCanvas"></div>
          <div class="metrics-strip" id="gridSimMeta"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-03">Практическое задание: карточка без лишних рамок</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 03 · 45 минут</div>
        <h3 style="margin-top:0;">Соберите карточку товара или вакансии на 8pt-сетке</h3>
        <p>Откройте Figma (или любой редактор) и соберите карточку шириной 360 px с 6 элементами: название, цена/зарплата, компания/продавец, 3 характеристики, дата публикации и 2 кнопки (основная и «В избранное»).</p>

        <ul class="checklist" data-checklist-id="l03-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Все отступы, высоты кнопок и зазоры кратны 4 или 8 px (ни одного 7px, 13px или 19px).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Использовано не более 3 визуальных уровней (Primary / Secondary / Muted) — разница читается в «тесте прищура».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Убраны декоративные разделительные линии между каждой строкой — группировка держится на отступах.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Выровнено по единой левой вертикальной оси (нет «пляшущих» отступов слева).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проверено на длинном заголовке в 3 строки — карточка не ломается и сохраняет воздух.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-03">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 вопросов по иерархии, отступам и сеткам</div>
            <div class="widget-subtitle">Проверьте глазомер и системный подход</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset03">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer03"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Hierarchy Constructor + Squint Test */
    const hSizeRange = rootEl.querySelector('#hSizeRange');
    const hMuteRange = rootEl.querySelector('#hMuteRange');
    const hPadRange = rootEl.querySelector('#hPadRange');
    const hSizeVal = rootEl.querySelector('#hSizeVal');
    const hMuteVal = rootEl.querySelector('#hMuteVal');
    const hPadVal = rootEl.querySelector('#hPadVal');
    const hCanvas = rootEl.querySelector('#hierarchyCanvas');
    const hScoreStrip = rootEl.querySelector('#hierarchyScoreStrip');
    const squintBtn = rootEl.querySelector('#squintBtn');
    const ctaBtns = rootEl.querySelectorAll('[data-h-cta]');

    let squintOn = false;
    let ctaMode = 'clear';

    function renderHierarchy() {
      if (!hCanvas || !hSizeRange) return;
      const titleSize = Number(hSizeRange.value);
      const muteLvl = Number(hMuteRange.value);
      const pad = Number(hPadRange.value);

      hSizeVal.textContent = `${titleSize} px`;
      hPadVal.textContent = `${pad} px`;
      const muteLabels = { 1: 'Как основной (плохо)', 2: 'Приглушён (норма)', 3: 'Еле видно (риск)' };
      hMuteVal.textContent = muteLabels[muteLvl];

      const metaColor = muteLvl === 1 ? 'var(--text)' : muteLvl === 2 ? 'var(--text-muted)' : 'var(--border-strong)';
      const secBtnStyle =
        ctaMode === 'clear'
          ? 'background:var(--surface); color:var(--text); border:1px solid var(--border-strong);'
          : 'background:var(--accent); color:#fff; border:1px solid var(--accent);';

      hCanvas.innerHTML = `
        <div style="max-width:460px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:${pad}px; box-shadow:var(--shadow-sm); transition:filter 0.2s, padding 0.15s; filter:${squintOn ? 'blur(3.6px)' : 'none'};">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:${Math.round(pad * 0.5)}px;">
            <div>
              <div style="font-size:12px; font-weight:650; color:${metaColor}; margin-bottom:4px;">Яндекс · Москва / Гибрид</div>
              <div style="font-size:${titleSize}px; font-weight:800; line-height:1.2; letter-spacing:-0.02em; color:var(--text);">Senior Product Designer</div>
            </div>
            <span class="badge badge-emerald">Новая</span>
          </div>

          <div style="font-size:${Math.max(15, Math.round(titleSize * 0.86))}px; font-weight:750; color:var(--accent); margin-bottom:${Math.round(pad * 0.55)}px;">
            380 000 – 460 000 ₽
          </div>

          <p style="font-size:13.5px; line-height:1.55; color:${muteLvl === 1 ? 'var(--text)' : 'var(--text-secondary)'}; margin:0 0 ${Math.round(pad * 0.75)}px;">
            Проектирование AI-инструментов поиска, развитие дизайн-системы на Figma Variables и совместные эксперименты с командой ML.
          </p>

          <div style="display:flex; gap:10px;">
            <button type="button" class="btn btn-primary" style="flex:1; cursor:default;">Откликнуться</button>
            <button type="button" class="btn" style="${secBtnStyle} cursor:default;">В закладки</button>
          </div>
        </div>
      `;

      let score = 100;
      const issues = [];
      if (titleSize < 18) {
        score -= 30;
        issues.push('Заголовок сливается с обычным текстом');
      }
      if (muteLvl === 1) {
        score -= 25;
        issues.push('Метаданные спорят с главным заголовком');
      }
      if (muteLvl === 3) {
        score -= 20;
        issues.push('Вторичный текст слишком бледный — провал контраста');
      }
      if (pad < 16) {
        score -= 20;
        issues.push('Карточке тесно — мало воздуха вокруг контента');
      }
      if (ctaMode === 'conflict') {
        score -= 25;
        issues.push('Две акцентные кнопки борются за один клик');
      }
      score = Math.max(10, score);

      const scoreColor = score >= 85 ? 'var(--emerald)' : score >= 55 ? 'var(--amber)' : 'var(--rose)';
      hScoreStrip.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Индекс иерархии</div>
          <div class="metric-card-val" style="color:${scoreColor};">${score} / 100</div>
          <div class="metric-card-sub">${score >= 85 ? 'Чёткие 3 уровня' : 'Нужна настройка'}</div>
        </div>
        <div class="metric-card" style="grid-column: span 2;">
          <div class="metric-card-label">Диагностика</div>
          <div style="font-size:13px; color:var(--text-secondary); line-height:1.45;">
            ${issues.length ? issues.join(' · ') : 'Отличный баланс: глаз сразу видит вакансию и вилку, затем описание и единственное главное действие.'}
          </div>
        </div>
      `;
    }

    if (hSizeRange) hSizeRange.addEventListener('input', renderHierarchy);
    if (hMuteRange) hMuteRange.addEventListener('input', renderHierarchy);
    if (hPadRange) hPadRange.addEventListener('input', renderHierarchy);
    if (squintBtn) {
      squintBtn.addEventListener('click', () => {
        squintOn = !squintOn;
        squintBtn.classList.toggle('active', squintOn);
        squintBtn.textContent = squintOn ? 'Тест прищура: вкл' : 'Тест прищура: выкл';
        renderHierarchy();
      });
    }
    ctaBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        ctaMode = btn.dataset.hCta;
        ctaBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderHierarchy();
      });
    });
    const presetBad = rootEl.querySelector('#hPresetBad');
    const presetGood = rootEl.querySelector('#hPresetGood');
    if (presetBad) {
      presetBad.addEventListener('click', () => {
        hSizeRange.value = 14;
        hMuteRange.value = 1;
        hPadRange.value = 8;
        ctaMode = 'conflict';
        ctaBtns.forEach((b) => b.classList.toggle('active', b.dataset.hCta === ctaMode));
        renderHierarchy();
      });
    }
    if (presetGood) {
      presetGood.addEventListener('click', () => {
        hSizeRange.value = 22;
        hMuteRange.value = 2;
        hPadRange.value = 24;
        ctaMode = 'clear';
        ctaBtns.forEach((b) => b.classList.toggle('active', b.dataset.hCta === ctaMode));
        renderHierarchy();
      });
    }
    renderHierarchy();

    /* 2. 8pt Spacing Lab */
    const spCanvas = rootEl.querySelector('#spacingCanvas');
    const spModeBtns = rootEl.querySelectorAll('[data-sp-mode]');
    const spRulersBtn = rootEl.querySelector('#spRulersBtn');
    let spMode = 'grid8';
    let spRulers = true;

    function renderSpacing() {
      if (!spCanvas) return;
      const is8 = spMode === 'grid8';
      const pad = is8 ? 24 : 11;
      const gapOuter = is8 ? 24 : 13;
      const gapInner = is8 ? 8 : 11;

      const ruler = (px, col) =>
        spRulers
          ? `<div style="height:${px}px; background:color-mix(in srgb, ${col} 22%, transparent); border-top:1px dashed ${col}; border-bottom:1px dashed ${col}; display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:10px; font-weight:700; color:${col};">${px}px</div>`
          : `<div style="height:${px}px;"></div>`;

      spCanvas.innerHTML = `
        <div style="max-width:460px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:${pad}px; position:relative;">
          ${spRulers ? `<span class="badge ${is8 ? 'badge-emerald' : 'badge-rose'}" style="position:absolute; top:8px; right:8px; font-family:var(--font-mono);">padding: ${pad}px</span>` : ''}
          <div style="font-weight:750; font-size:16px;">Уведомления о заказах</div>
          ${ruler(gapInner, is8 ? '#0B7A62' : '#C81E4A')}
          <div style="font-size:13.5px; color:var(--text-secondary);">Получать push и письма при смене статуса доставки.</div>
          ${ruler(gapOuter, is8 ? '#3B49DF' : '#C81E4A')}
          <div style="font-weight:750; font-size:16px;">Еженедельная сводка</div>
          ${ruler(gapInner, is8 ? '#0B7A62' : '#C81E4A')}
          <div style="font-size:13.5px; color:var(--text-secondary);">Короткий отчёт по ключевым метрикам каждый понедельник в 09:00.</div>
        </div>
        <div style="text-align:center; font-size:13px; color:var(--text-secondary); margin-top:12px;">
          ${
            is8
              ? 'Чистый ритм: внутри пары 8px, между секциями 24px (соотношение 1 : 3), внешнее поле 24px.'
              : 'Ритм сломан: внутри 11px, между секциями 13px — блоки сливаются в один абзац, а разработчик видит странные нечётные числа.'
          }
        </div>
      `;
    }

    spModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        spMode = b.dataset.spMode;
        spModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSpacing();
      });
    });
    if (spRulersBtn) {
      spRulersBtn.addEventListener('click', () => {
        spRulers = !spRulers;
        spRulersBtn.classList.toggle('active', spRulers);
        spRulersBtn.textContent = spRulers ? 'Линейки: вкл' : 'Линейки: выкл';
        renderSpacing();
      });
    }
    renderSpacing();

    /* 3. Scan Patterns */
    const scanBody = rootEl.querySelector('#scanPatternBody');
    const scanBtns = rootEl.querySelectorAll('[data-scan]');
    const scanData = {
      f: {
        title: 'F-паттерн (текстовые ленты, каталоги, результаты поиска)',
        desc: 'Человек читает верхнюю строку целиком, спускается ниже, читает вторую короче, а затем быстро скользит глазами вниз вдоль левого края.',
        rule: 'Выносите ключевые слова в первые 2–3 слова заголовков и пунктов списка. Не прячьте важную информацию в правый нижний угол текстового блока.',
        svg: `
          <rect x="20" y="20" width="260" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
          <rect x="20" y="54" width="180" height="14" rx="4" fill="var(--border)" />
          <rect x="20" y="78" width="230" height="10" rx="4" fill="var(--bg-subtle)" />
          <rect x="20" y="102" width="140" height="14" rx="4" fill="var(--border)" />
          <rect x="20" y="126" width="210" height="10" rx="4" fill="var(--bg-subtle)" />
          <path d="M 32 31 L 265 31 M 32 31 L 32 145 M 32 61 L 190 61 M 32 109 L 150 109" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.88" />
          <circle cx="32" cy="31" r="6" fill="var(--coral)" />`
      },
      z: {
        title: 'Z-паттерн (лендинги, промо-блоки, экраны с малым количеством текста)',
        desc: 'Взгляд идёт от логотипа слева направо к главному CTA в шапке, затем по диагонали вниз к выгоде и вправо к финальной кнопке.',
        rule: 'Работает на простых экранах без длинных текстов. Ставьте сильный визуальный якорь в каждую из четырёх вершин буквы Z.',
        svg: `
          <rect x="20" y="20" width="70" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <rect x="210" y="20" width="70" height="18" rx="4" fill="var(--accent)" />
          <rect x="40" y="64" width="220" height="36" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
          <rect x="20" y="124" width="110" height="18" rx="4" fill="var(--border)" />
          <rect x="195" y="120" width="85" height="24" rx="6" fill="var(--emerald)" />
          <path d="M 40 29 L 245 29 L 55 132 L 240 132" stroke="var(--coral)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.88" />
          <circle cx="40" cy="29" r="6" fill="var(--coral)" />
          <circle cx="240" cy="132" r="6" fill="var(--emerald)" />`
      },
      cake: {
        title: 'Layer-Cake (слоёный пирог — идеальный паттерн для статей и документации)',
        desc: 'Вместо хаотичного F-сканирования пользователь прыгает строго по подзаголовкам, выбирает нужную секцию и читает только её целиком.',
        rule: 'Делайте осмысленные подзаголовки каждые 2–3 абзаца и визуально отделяйте их размером и отступом сверху больше, чем снизу.',
        svg: `
          <rect x="20" y="18" width="190" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <rect x="20" y="42" width="250" height="8" rx="3" fill="var(--bg-subtle)" />
          <rect x="20" y="55" width="220" height="8" rx="3" fill="var(--bg-subtle)" />
          <rect x="20" y="80" width="170" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <rect x="20" y="104" width="240" height="8" rx="3" fill="var(--bg-subtle)" />
          <rect x="20" y="128" width="205" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
          <path d="M 28 26 L 200 26 M 28 88 L 180 88 M 28 136 L 215 136" stroke="var(--coral)" stroke-width="4.5" stroke-linecap="round" opacity="0.88" />`
      }
    };

    function renderScan(key) {
      const d = scanData[key];
      if (!scanBody || !d) return;
      scanBody.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(220px, 300px) 1fr; gap:20px; align-items:center;">
          <div class="studio-canvas" style="padding:12px;">
            <svg viewBox="0 0 300 160" style="width:100%; height:auto; display:block;">${d.svg}</svg>
          </div>
          <div>
            <div style="font-weight:750; font-size:15.5px; margin-bottom:8px;">${d.title}</div>
            <p style="margin:0 0 10px; font-size:14px; color:var(--text-secondary);">${d.desc}</p>
            <div class="level-verdict" style="margin-top:0;"><strong>Правило вёрстки:</strong> ${d.rule}</div>
          </div>
        </div>
      `;
    }

    scanBtns.forEach((b) => {
      b.addEventListener('click', () => {
        scanBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderScan(b.dataset.scan);
      });
    });
    renderScan('f');

    /* 4. Adaptive 12/8/4 Grid Simulator */
    const gridCanvas = rootEl.querySelector('#gridSimCanvas');
    const gridMeta = rootEl.querySelector('#gridSimMeta');
    const vpBtns = rootEl.querySelectorAll('[data-vp]');
    const guidesBtn = rootEl.querySelector('#gridGuidesBtn');

    const vpSpecs = {
      desktop: { width: '100%', cols: 12, gutter: 14, margin: 20, label: '1440 px', cardSpan: 4, heroSpan: 8, sideSpan: 4 },
      tablet: { width: '74%', cols: 8, gutter: 12, margin: 16, label: '768 px', cardSpan: 4, heroSpan: 8, sideSpan: 8 },
      mobile: { width: '44%', cols: 4, gutter: 8, margin: 12, label: '375 px', cardSpan: 4, heroSpan: 4, sideSpan: 4 }
    };
    let curVp = 'desktop';
    let showGuides = true;

    function renderGridSim() {
      if (!gridCanvas || !gridMeta) return;
      const spec = vpSpecs[curVp];
      const guideCols = Array.from({ length: spec.cols })
        .map(() => `<div style="background:rgba(244, 63, 94, 0.14); border-left:1px solid rgba(244,63,94,0.22); border-right:1px solid rgba(244,63,94,0.22); height:100%;"></div>`)
        .join('');

      gridCanvas.innerHTML = `
        <div style="width:${spec.width}; min-width:250px; margin:0 auto; background:var(--surface); border:1px solid var(--border-strong); border-radius:12px; position:relative; overflow:hidden; transition:width 0.25s ease;">
          ${
            showGuides
              ? `<div style="position:absolute; inset:0 ${spec.margin}px; display:grid; grid-template-columns:repeat(${spec.cols}, 1fr); gap:${spec.gutter}px; pointer-events:none; z-index:2;">${guideCols}</div>`
              : ''
          }
          <div style="position:relative; z-index:1; padding:${spec.margin}px; display:grid; grid-template-columns:repeat(${spec.cols}, 1fr); gap:${spec.gutter}px;">
            <div style="grid-column:span ${spec.heroSpan}; background:var(--accent-soft); border:1px solid var(--accent-border); border-radius:8px; padding:14px; font-size:12.5px; font-weight:700; color:var(--accent);">
              Главный блок (${spec.heroSpan} / ${spec.cols} кол.)
            </div>
            <div style="grid-column:span ${spec.sideSpan}; background:var(--emerald-soft); border:1px solid var(--emerald-border); border-radius:8px; padding:14px; font-size:12.5px; font-weight:700; color:var(--emerald);">
              Сводка (${spec.sideSpan} / ${spec.cols} кол.)
            </div>
            ${[1, 2, 3]
              .map(
                (n) =>
                  `<div style="grid-column:span ${spec.cardSpan}; background:var(--bg); border:1px solid var(--border); border-radius:8px; padding:12px; font-size:12px; color:var(--text-secondary);">Карточка ${n} (${spec.cardSpan} кол.)</div>`
              )
              .join('')}
          </div>
        </div>
      `;

      gridMeta.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Брейкпоинт</div><div class="metric-card-val">${spec.label}</div></div>
        <div class="metric-card"><div class="metric-card-label">Колонки</div><div class="metric-card-val">${spec.cols} col</div></div>
        <div class="metric-card"><div class="metric-card-label">Gutter / Margin</div><div class="metric-card-val">${spec.gutter} / ${spec.margin} px</div></div>
      `;
    }

    vpBtns.forEach((b) => {
      b.addEventListener('click', () => {
        curVp = b.dataset.vp;
        vpBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderGridSim();
      });
    });
    if (guidesBtn) {
      guidesBtn.addEventListener('click', () => {
        showGuides = !showGuides;
        guidesBtn.classList.toggle('active', showGuides);
        guidesBtn.textContent = showGuides ? 'Сетка Figma: вкл' : 'Сетка Figma: выкл';
        renderGridSim();
      });
    }
    renderGridSim();

    /* 5. Checklist & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer03'),
      rootEl.querySelector('#quizReset03'),
      [
        {
          q: '1. Вы хотите усилить акцент на заголовке карточки, но увеличить размер шрифта больше нельзя — он и так занимает две строки. Что сработает лучше всего?',
          options: [
            'Добавить красную рамку вокруг всей карточки',
            'Снизить контраст и вес вторичных подписей вокруг заголовка и добавить чуть больше пустого пространства',
            'Поставить три восклицательных знака',
            'Покрасить фон карточки в кислотный цвет'
          ],
          answer: 1,
          explanation: 'Иерархия относительна. Ослабление второстепенных элементов и добавление воздуха выделяют главное намного чище, чем наращивание «громкости».'
        },
        {
          q: '2. Зачем дизайнеры используют «тест прищура» (размытие экрана на 4–6 px)?',
          options: [
            'Чтобы проверить орфографию в текстах',
            'Чтобы оценить распределение визуальных масс, контраста и точек фокуса, не отвлекаясь на смысл слов',
            'Чтобы уменьшить вес PNG-файла',
            'Чтобы проверить скорость загрузки шрифта'
          ],
          answer: 1,
          explanation: 'В размытом виде сразу видно, распадается ли страница на 2–3 ясных уровня внимания или сливается в однородный шум.'
        },
        {
          q: '3. Почему 12-колоночная сетка стала стандартом для десктопного веба?',
          options: [
            'Потому что мониторы всегда имеют ширину ровно 1200 px',
            'Потому что число 12 делится без остатка на 2, 3, 4 и 6 — легко собирать симметричные и асимметричные раскладки',
            'Потому что CSS Grid поддерживает максимум 12 колонок',
            'Потому что в Figma нельзя задать 10 колонок'
          ],
          answer: 1,
          explanation: 'Делимость 12 позволяет на одной странице комбинировать две колонки (6+6), три (4+4+4), четыре (3+3+3+3) и сайдбар с контентом (3+9 или 4+8).'
        },
        {
          q: '4. Какое соотношение отступов правильно для подзаголовка h2 между двумя абзацами статьи?',
          options: [
            'Снизу больше, чем сверху, чтобы подзаголовок был ближе к прошлому абзацу',
            'Одинаковый отступ сверху и снизу — 16 px и 16 px',
            'Сверху заметно больше (например, 32–40 px), чем снизу (12–16 px), чтобы подзаголовок визуально «прилипал» к своему разделу',
            'Отступы вообще не нужны, достаточно жирного начертания'
          ],
          answer: 2,
          explanation: 'По правилу близости заголовок должен стоять ближе к тексту, который он открывает, и дальше от предыдущего раздела.'
        },
        {
          q: '5. Какой паттерн сканирования наиболее эффективен для длинной документации или образовательного курса?',
          options: [
            'Сплошной текст без подзаголовков',
            'Layer-Cake: чёткие осмысленные подзаголовки каждые 2–3 абзаца с заметным вертикальным ритмом',
            'Текст, выровненный по центру всей страницы',
            'Случайные карточки в шахматном порядке'
          ],
          answer: 1,
          explanation: 'Паттерн Layer-Cake позволяет читателю быстро просмотреть заголовки и погрузиться ровно в тот раздел, который отвечает на его вопрос.'
        },
        {
          q: '6. В чём главный практический плюс 8pt-системы отступов для команды «дизайнер + разработчик»?',
          options: [
            'Она запрещает использовать 4 px даже для иконок',
            'Убирает сотни мелких споров «тут 15 или 17 px», ускоряет вёрстку и переносится напрямую в токены (space-2, space-4, space-6)',
            'Уменьшает число экранов в приложении вдвое',
            'Автоматически чинит контраст текста'
          ],
          answer: 1,
          explanation: 'Ограниченный дискретный набор шагов (4, 8, 12, 16, 24, 32, 48...) формирует узнаваемый ритм и прямой маппинг на CSS-переменные.'
        }
      ]
    );
  }
};
