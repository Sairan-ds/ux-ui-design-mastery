window.UX_LESSONS['22-figma-variables-modes-tokens'] = {
  lead: 'Жёсткие стили цветов не умеют переключаться между Light/Dark, плотностью интерфейса и разными брендами на одном экране. Разбираем архитектуру Figma Variables, Variable Scoping, Modes и автоматическую синхронизацию с кодом через W3C DTCG JSON.',
  html: `
    <section class="lesson-section">
      <h2 id="variables-types-scoping-22">Четыре типа переменных и Scoping: защита от неверного токена</h2>
      <p>Раньше в Figma жили только стили (Color Styles, Text Styles, Effect Styles). Они фиксировали конечное значение, но не умели хранить отступы, радиусы, строки локализации и логику режимов. <strong>Figma Variables</strong> закрывают эту дыру и повторяют логику токенов в коде (CSS Custom Properties, Swift, Compose).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип переменной</th>
              <th>Что хранит</th>
              <th>Где применяется в макете</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Color</td>
              <td>HEX / RGB / альфа (в коде часто мапится на OKLCH)</td>
              <td>Фоны поверхностей, текст, иконки, рамки, состояния кнопок</td>
            </tr>
            <tr>
              <td class="mono">Number</td>
              <td>Числа (пиксели, коэффициенты)</td>
              <td>Padding, Gap, Corner Radius, Min/Max width, размеры иконок, кегль и line-height</td>
            </tr>
            <tr>
              <td class="mono">String</td>
              <td>Текстовые значения</td>
              <td>Локализация (RU / EN / DE), названия брендов, шрифтовые семейства (Font Family)</td>
            </tr>
            <tr>
              <td class="mono">Boolean</td>
              <td><code>true / false</code></td>
              <td>Видимость слоёв в режимах (например, показать промо-баннер только для Brand B) и прототипы</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Отдельная суперсила, которую пропускают даже опытные дизайнеры, — <strong>Variable Scoping</strong>. Если вы не настроили Scoping, при выборе цвета текста дизайнер увидит в списке все 140 переменных (включая заливки карточек, фоновые оверлеи и обводки). Ограничив область применения (<code>Text fill only</code> для текстовых токенов, <code>Gap &amp; Padding only</code> для отступов, <code>Corner radius only</code> для радиусов), вы физически не даёте ошибиться — как в строго типизированном коде.</p>
    </section>

    <section class="lesson-section">
      <h2 id="collections-architecture-22">Архитектура коллекций: Primitives → Semantic → Component</h2>
      <p>Главная ошибка при внедрении переменных — привязать кнопку напрямую к примитиву <code>blue/600</code>. Когда завтра маркетинг решит перекрасить бренд или команда включит тёмную тему, вам придётся перебирать сотни экранов вручную. Рабочий стандарт 2026 года — <strong>алиасы (ссылки) между коллекциями</strong>:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Уровень коллекции</th>
              <th>Пример токена</th>
              <th>Режимы (Modes)</th>
              <th>Публиковать для продуктовых дизайнеров?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Primitives (База)</strong></td>
              <td class="mono">cobalt/600, neutral/950, space/4</td>
              <td>Обычно 1 режим (Value)</td>
              <td>Нет (скрываем префиксом <code>_</code> или отключаем публикацию)</td>
            </tr>
            <tr>
              <td><strong>2. Semantic (Смысл)</strong></td>
              <td class="mono">bg/surface, text/primary, accent/action, pad/card</td>
              <td>Light / Dark / High Contrast; Compact / Comfortable</td>
              <td><strong>Да</strong> — 95% экранов собираются только на них</td>
            </tr>
            <tr>
              <td><strong>3. Component (Точечный)</strong></td>
              <td class="mono">button/primary/bg, badge/discount/text</td>
              <td>Наследует Semantic</td>
              <td>Только в крупных мультибрендовых системах (иначе лишний слой)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Когда третий уровень (Component Tokens) лишний</div>
        <p>Если у вас один продукт и команда до 15 дизайнеров, <strong>двухуровневой схемы (Primitives → Semantic) достаточно</strong>. Третий уровень добавляет сотни новых токенов, которые нужно синхронизировать с кодом. Заводите Component Tokens только там, где один бренд требует залитую кнопку с тёмным текстом, а другой — контурную на том же семантическом слоте.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="modes-live-studio-22">Modes в действии: темы, бренды, плотность и локализация на одном макете</h2>
      <p>В Figma можно назначить сразу несколько независимых коллекций на один фрейм: коллекция <code>Theme</code> переключает цвета (<code>Light / Dark / High Contrast</code>), коллекция <code>Brand</code> меняет акцент и радиусы (<code>Fintech Blue / Retail Emerald</code>), коллекция <code>Density</code> сжимает или расширяет <code>padding</code> и <code>gap</code> (<code>Comfortable / Compact</code>), а коллекция <code>Locale</code> подставляет строки через String-переменные.</p>

      <div class="widget-card" id="varsStudioWidget22">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой переключатель Figma Variables &amp; Modes + Инспектор токенов</div>
            <div class="widget-subtitle">Один UI-экран мгновенно перестраивается через режимы, а инспектор показывает связку Primitive → Semantic → Код</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Коллекция: Theme</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-v22-theme="light">Light</button>
                <button type="button" class="pill-toggle" data-v22-theme="dark">Dark</button>
                <button type="button" class="pill-toggle" data-v22-theme="hc">High Contrast</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Коллекция: Brand</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-v22-brand="fintech">Fintech Blue</button>
                <button type="button" class="pill-toggle" data-v22-brand="retail">Retail Emerald</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Коллекция: Density</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-v22-density="comfortable">Comfortable</button>
                <button type="button" class="pill-toggle" data-v22-density="compact">Compact</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Коллекция: Locale (String)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-v22-locale="ru">RU</button>
                <button type="button" class="pill-toggle" data-v22-locale="de">DE (+35%)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="varsPreview22"></div>

          <div style="margin-top:18px;">
            <div class="tabs-bar">
              <button type="button" class="tab-btn active" data-v22-tab="alias">Связка Primitive → Semantic</button>
              <button type="button" class="tab-btn" data-v22-tab="css">CSS Custom Properties</button>
              <button type="button" class="tab-btn" data-v22-tab="dtcg">W3C DTCG JSON</button>
            </div>
            <div id="varsInspector22"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="dtcg-git-pipeline-22">W3C Design Tokens (DTCG) и пайплайн Figma ↔ Git</h2>
      <p>Хранить переменные только внутри Figma — полдела. Если разработчик переписывает HEX-коды и отступы руками, через три спринта макет и продакшн разъедутся. Общий язык между дизайном и кодом — спецификация <strong>W3C Design Tokens Format (DTCG)</strong>, где каждый токен описан в JSON полями <code>$value</code>, <code>$type</code> и <code>$description</code>.</p>
      <p>Кликайте по шагам ниже, чтобы разобрать автоматический конвейер от правки переменной в Figma до релиза в веб, iOS и Android:</p>

      <div class="widget-card" id="tokenPipelineWidget22">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конвейер токенов: от Figma Variables до CSS / Swift / Compose</div>
            <div class="widget-subtitle">Нажимайте на этапы, чтобы увидеть артефакт, инструмент и главную точку отказа</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="pipeTrack22">
            <button type="button" class="timeline-step active" data-pipe22="0">
              <div class="timeline-step-num">ШАГ 01</div>
              <div class="timeline-step-name">Figma Variables</div>
            </button>
            <button type="button" class="timeline-step" data-pipe22="1">
              <div class="timeline-step-num">ШАГ 02</div>
              <div class="timeline-step-name">Экспорт API</div>
            </button>
            <button type="button" class="timeline-step" data-pipe22="2">
              <div class="timeline-step-num">ШАГ 03</div>
              <div class="timeline-step-name">DTCG JSON + PR</div>
            </button>
            <button type="button" class="timeline-step" data-pipe22="3">
              <div class="timeline-step-num">ШАГ 04</div>
              <div class="timeline-step-name">Style Dictionary</div>
            </button>
            <button type="button" class="timeline-step" data-pipe22="4">
              <div class="timeline-step-num">ШАГ 05</div>
              <div class="timeline-step-name">Web / iOS / Android</div>
            </button>
          </div>
          <div class="timeline-detail" id="pipeDetail22"></div>
        </div>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Ловушка тарифов Figma на Modes</div>
        <p>Количество режимов (Modes) в одной коллекции зависит от плана Figma: Professional даёт до 4 режимов, Organization — тоже 4 (с расширенным управлением библиотеками), Enterprise — до 40. Если у вас 2 темы и 3 бренда, не складывайте их в 6 режимов одной коллекции — разделите на две коллекции (<code>Theme: 2</code> и <code>Brand: 3</code>). Это и дешевле, и чище архитектурно.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-22">Практическое задание: две коллекции и переключение темы в один клик</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 22 · 45 минут</div>
        <h3 style="margin-top:0;">Постройте токенную связку Primitives → Semantic и проверьте 3 режима</h3>
        <p>Возьмите любой экран из предыдущих уроков (например, карточку товара или форму оплаты), создайте коллекции <code>_Primitives</code> и <code>Semantic</code> с режимами <code>Light / Dark</code> и дополнительную коллекцию <code>Density</code> (<code>Comfortable / Compact</code>).</p>
        <ul class="checklist" data-checklist-id="l22-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Создана коллекция <code>_Primitives</code> с базовой шкалой нейтральных цветов, акцентной палитрой и шагами отступов (4, 8, 12, 16, 20, 24).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Создана коллекция <code>Semantic</code> (режимы <code>Light</code> и <code>Dark</code>), где каждый токен ссылается через Alias на примитив, а не хранит сырой HEX.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Настроен <code>Variable Scoping</code>: текстовые переменные видны только в Text fill, отступы — только в Gap/Padding, радиусы — в Corner radius.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>При смене режима секции с Light на Dark все фоны, рамки, иконки и тексты перекрашиваются без ручных правок.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Коллекция <code>Density</code> меняет внутренние отступы и зазоры карточки одним переключением.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Проверен контраст пар текст/фон в обоих режимах (WCAG AA ≥ 4.5:1 / APCA Lc ≥ 60).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-22">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 22</div>
            <div class="widget-subtitle">Проверьте понимание алиасов, Scoping, режимов и W3C DTCG</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset22">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer22"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Live Variables & Modes Studio */
    const previewEl = rootEl.querySelector('#varsPreview22');
    const inspectorEl = rootEl.querySelector('#varsInspector22');
    const themeBtns = rootEl.querySelectorAll('[data-v22-theme]');
    const brandBtns = rootEl.querySelectorAll('[data-v22-brand]');
    const densityBtns = rootEl.querySelectorAll('[data-v22-density]');
    const localeBtns = rootEl.querySelectorAll('[data-v22-locale]');
    const tabBtns = rootEl.querySelectorAll('[data-v22-tab]');

    const vState = {
      theme: 'light',
      brand: 'fintech',
      density: 'comfortable',
      locale: 'ru',
      tab: 'alias',
      selectedToken: 'accent.primary'
    };

    const themes = {
      light: {
        bgCanvas: { prim: 'neutral/50', val: '#F7F8FA' },
        bgCard: { prim: 'neutral/0', val: '#FFFFFF' },
        textPrimary: { prim: 'neutral/950', val: '#12151F' },
        textSecondary: { prim: 'neutral/600', val: '#525A6E' },
        borderSubtle: { prim: 'neutral/200', val: '#E2E6EF' },
        borderWidth: '1px'
      },
      dark: {
        bgCanvas: { prim: 'neutral/950', val: '#0D1017' },
        bgCard: { prim: 'neutral/900', val: '#161B26' },
        textPrimary: { prim: 'neutral/50', val: '#F1F4FA' },
        textSecondary: { prim: 'neutral/400', val: '#98A2B8' },
        borderSubtle: { prim: 'neutral/750', val: '#2B3345' },
        borderWidth: '1px'
      },
      hc: {
        bgCanvas: { prim: 'neutral/1000', val: '#000000' },
        bgCard: { prim: 'neutral/980', val: '#0A0A0A' },
        textPrimary: { prim: 'neutral/0', val: '#FFFFFF' },
        textSecondary: { prim: 'neutral/150', val: '#E5E7EB' },
        borderSubtle: { prim: 'yellow/400', val: '#FACC15' },
        borderWidth: '2px'
      }
    };

    const brands = {
      fintech: {
        name: 'Fintech Blue',
        accent: {
          light: { prim: 'cobalt/600', val: '#3B49DF' },
          dark: { prim: 'cobalt/400', val: '#7C8AFF' },
          hc: { prim: 'yellow/400', val: '#FACC15' }
        },
        accentText: {
          light: '#FFFFFF',
          dark: '#0D1017',
          hc: '#000000'
        },
        accentSoft: {
          light: { prim: 'cobalt/50', val: '#EEF0FF' },
          dark: { prim: 'cobalt/950', val: '#1E2448' },
          hc: { prim: 'neutral/900', val: '#1F1F1F' }
        },
        radiusCard: { prim: 'radius/lg', val: 16 },
        radiusBtn: { prim: 'radius/md', val: 10 }
      },
      retail: {
        name: 'Retail Emerald',
        accent: {
          light: { prim: 'emerald/600', val: '#0B7A62' },
          dark: { prim: 'emerald/400', val: '#34D399' },
          hc: { prim: 'emerald/300', val: '#6EE7B7' }
        },
        accentText: {
          light: '#FFFFFF',
          dark: '#06281E',
          hc: '#000000'
        },
        accentSoft: {
          light: { prim: 'emerald/50', val: '#E9FBF4' },
          dark: { prim: 'emerald/950', val: '#0D2E25' },
          hc: { prim: 'neutral/900', val: '#1F1F1F' }
        },
        radiusCard: { prim: 'radius/xl', val: 22 },
        radiusBtn: { prim: 'radius/full', val: 999 }
      }
    };

    const densities = {
      comfortable: {
        padCard: { prim: 'space/6', val: 24 },
        gapStack: { prim: 'space/4', val: 16 },
        btnHeight: { prim: 'size/11', val: 44 },
        fontBody: 14
      },
      compact: {
        padCard: { prim: 'space/3', val: 14 },
        gapStack: { prim: 'space/2', val: 8 },
        btnHeight: { prim: 'size/9', val: 34 },
        fontBody: 12.5
      }
    };

    const locales = {
      ru: {
        badge: 'Хит продаж',
        title: 'Смарт-часы Pulse Pro 2',
        desc: 'Титановый корпус, NFC-оплата, автономность до 10 дней и точный датчик ЭКГ.',
        price: '29 990 ₽',
        oldPrice: '34 990 ₽',
        cta: 'Добавить в корзину',
        secondary: 'В избранное'
      },
      de: {
        badge: 'Bestseller-Angebot',
        title: 'Smartwatch Pulse Pro 2 (Titangehäuse)',
        desc: 'Titangehäuse, kontaktloses Bezahlen, bis zu 10 Tage Akkulaufzeit und präziser EKG-Sensor.',
        price: '329,00 €',
        oldPrice: '389,00 €',
        cta: 'In den Warenkorb legen',
        secondary: 'Merken'
      }
    };

    function renderVarsStudio() {
      if (!previewEl || !inspectorEl) return;
      const t = themes[vState.theme];
      const b = brands[vState.brand];
      const d = densities[vState.density];
      const loc = locales[vState.locale];

      const accentObj = b.accent[vState.theme];
      const accentSoftObj = b.accentSoft[vState.theme];
      const accentTextVal = b.accentText[vState.theme];

      const tokens = [
        { sem: 'surface.card', prim: t.bgCard.prim, val: t.bgCard.val, type: 'color', scope: 'Frame fill' },
        { sem: 'text.primary', prim: t.textPrimary.prim, val: t.textPrimary.val, type: 'color', scope: 'Text fill' },
        { sem: 'border.subtle', prim: t.borderSubtle.prim, val: t.borderSubtle.val, type: 'color', scope: 'Stroke only' },
        { sem: 'accent.primary', prim: accentObj.prim, val: accentObj.val, type: 'color', scope: 'Shape & Text fill' },
        { sem: 'accent.surface', prim: accentSoftObj.prim, val: accentSoftObj.val, type: 'color', scope: 'Frame fill' },
        { sem: 'space.cardPadding', prim: d.padCard.prim, val: `${d.padCard.val}px`, type: 'dimension', scope: 'Padding only' },
        { sem: 'space.stackGap', prim: d.gapStack.prim, val: `${d.gapStack.val}px`, type: 'dimension', scope: 'Gap only' },
        { sem: 'radius.card', prim: b.radiusCard.prim, val: `${b.radiusCard.val}px`, type: 'dimension', scope: 'Corner radius' },
        { sem: 'radius.button', prim: b.radiusBtn.prim, val: `${b.radiusBtn.val}px`, type: 'dimension', scope: 'Corner radius' }
      ];

      previewEl.innerHTML = `
        <div style="background:${t.bgCanvas.val}; border-radius:12px; padding:${d.padCard.val}px; transition:all 0.2s ease;">
          <div style="max-width:440px; margin:0 auto; background:${t.bgCard.val}; border:${t.borderWidth} solid ${t.borderSubtle.val}; border-radius:${b.radiusCard.val}px; padding:${d.padCard.val}px; display:flex; flex-direction:column; gap:${d.gapStack.val}px; transition:all 0.2s ease;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
              <span style="display:inline-flex; align-items:center; padding:4px 10px; border-radius:${b.radiusBtn.val}px; background:${accentSoftObj.val}; color:${accentObj.val}; font-size:11.5px; font-weight:750; border:${vState.theme === 'hc' ? `1px solid ${accentObj.val}` : 'none'};">
                ${loc.badge}
              </span>
              <span class="mono" style="font-size:11px; color:${t.textSecondary.val};">
                ${vState.theme} · ${vState.brand} · ${vState.density}
              </span>
            </div>

            <div>
              <div style="font-size:${vState.density === 'compact' ? '16px' : '19px'}; font-weight:800; line-height:1.25; color:${t.textPrimary.val};">${loc.title}</div>
              <p style="margin:${Math.round(d.gapStack.val * 0.45)}px 0 0; font-size:${d.fontBody}px; line-height:1.45; color:${t.textSecondary.val};">${loc.desc}</p>
            </div>

            <div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
              <span class="mono" style="font-size:${vState.density === 'compact' ? '18px' : '22px'}; font-weight:800; color:${t.textPrimary.val};">${loc.price}</span>
              <span class="mono" style="font-size:13px; text-decoration:line-through; color:${t.textSecondary.val};">${loc.oldPrice}</span>
            </div>

            <div style="display:flex; gap:${Math.max(8, Math.round(d.gapStack.val * 0.7))}px; flex-wrap:wrap;">
              <button type="button" style="flex:1 1 170px; height:${d.btnHeight.val}px; padding:0 16px; border-radius:${b.radiusBtn.val}px; border:none; background:${accentObj.val}; color:${accentTextVal}; font-weight:750; font-size:${d.fontBody}px; cursor:default;">
                ${loc.cta}
              </button>
              <button type="button" style="flex:0 0 auto; height:${d.btnHeight.val}px; padding:0 14px; border-radius:${b.radiusBtn.val}px; border:${t.borderWidth} solid ${t.borderSubtle.val}; background:transparent; color:${t.textPrimary.val}; font-weight:650; font-size:${d.fontBody}px; cursor:default;">
                ${loc.secondary}
              </button>
            </div>
          </div>
        </div>
      `;

      if (vState.tab === 'alias') {
        const rows = tokens
          .map((tok) => {
            const swatch =
              tok.type === 'color'
                ? `<span style="display:inline-block; width:12px; height:12px; border-radius:3px; background:${tok.val}; border:1px solid rgba(128,128,128,0.4); vertical-align:middle; margin-right:6px;"></span>`
                : '';
            return `
              <tr>
                <td class="mono">${tok.sem}</td>
                <td class="mono" style="color:var(--accent);">→ ${tok.prim}</td>
                <td class="mono">${swatch}${tok.val}</td>
                <td style="font-size:12.5px; color:var(--text-muted);">${tok.scope}</td>
              </tr>
            `;
          })
          .join('');

        inspectorEl.innerHTML = `
          <div class="table-wrap" style="margin:0;">
            <table>
              <thead>
                <tr>
                  <th>Semantic Variable</th>
                  <th>Alias (Primitive)</th>
                  <th>Resolved Value</th>
                  <th>Scoping</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        `;
      } else if (vState.tab === 'css') {
        const cssLines = tokens
          .map((tok) => `  --${tok.sem.replace(/\./g, '-')}: ${tok.val}; /* ← ${tok.prim} */`)
          .join('\n');
        inspectorEl.innerHTML = `<pre style="margin:0;"><code>[data-theme="${vState.theme}"][data-brand="${vState.brand}"][data-density="${vState.density}"] {\n${cssLines}\n}</code></pre>`;
      } else {
        const dtcgObj = {
          surface: {
            card: { $type: 'color', $value: `{${t.bgCard.prim}}`, $extensions: { resolved: t.bgCard.val } }
          },
          accent: {
            primary: { $type: 'color', $value: `{${accentObj.prim}}`, $extensions: { resolved: accentObj.val } },
            surface: { $type: 'color', $value: `{${accentSoftObj.prim}}`, $extensions: { resolved: accentSoftObj.val } }
          },
          space: {
            cardPadding: { $type: 'dimension', $value: `${d.padCard.val}px` },
            stackGap: { $type: 'dimension', $value: `${d.gapStack.val}px` }
          },
          radius: {
            card: { $type: 'dimension', $value: `${b.radiusCard.val}px` },
            button: { $type: 'dimension', $value: `${b.radiusBtn.val}px` }
          }
        };
        inspectorEl.innerHTML = `<pre style="margin:0;"><code>${JSON.stringify(dtcgObj, null, 2)}</code></pre>`;
      }
    }

    themeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        vState.theme = b.dataset.v22Theme;
        themeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderVarsStudio();
      })
    );
    brandBtns.forEach((b) =>
      b.addEventListener('click', () => {
        vState.brand = b.dataset.v22Brand;
        brandBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderVarsStudio();
      })
    );
    densityBtns.forEach((b) =>
      b.addEventListener('click', () => {
        vState.density = b.dataset.v22Density;
        densityBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderVarsStudio();
      })
    );
    localeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        vState.locale = b.dataset.v22Locale;
        localeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderVarsStudio();
      })
    );
    tabBtns.forEach((b) =>
      b.addEventListener('click', () => {
        vState.tab = b.dataset.v22Tab;
        tabBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderVarsStudio();
      })
    );
    renderVarsStudio();

    /* 2. Token Pipeline Timeline */
    const pipeBtns = rootEl.querySelectorAll('[data-pipe22]');
    const pipeDetail = rootEl.querySelector('#pipeDetail22');

    const pipeSteps = [
      {
        title: '01 · Изменение переменной в библиотеке Figma',
        role: 'Design Systems Designer',
        desc: 'Дизайнер правит алиас в коллекции Semantic (например, поднимает контраст accent.primary в Dark Mode с cobalt/500 на cobalt/400) и проверяет Scoping.',
        snippet: 'Semantic / accent.primary [Dark] → {primitives.cobalt.400} (#7C8AFF)',
        risk: 'Точка отказа: кто-то переименовал токен без предупреждения фронта — в коде сломается сборка.'
      },
      {
        title: '02 · Выгрузка переменных через Figma Variables REST API или Tokens Studio',
        role: 'GitHub Action / Плагин синхронизации',
        desc: 'На Enterprise-плане скрипт забирает дерево коллекций через Variables REST API (GET /v1/files/:key/variables/local); на Pro/Org чаще используют плагин Tokens Studio с прямой пуш-кнопкой в ветку Git.',
        snippet: 'POST /sync-tokens → branch: tokens/update-dark-accent-2026-04',
        risk: 'Точка отказа: ручное копирование JSON-файла в Slack быстро устаревает и теряет историю версий.'
      },
      {
        title: '03 · Валидация W3C DTCG JSON и Pull Request в Git',
        role: 'CI-линтер + Design Engineer',
        desc: 'Автоматический PR проходит проверки: валидность DTCG-схемы ($type, $value), отсутствие сломанных алиасов и автотест контраста WCAG/APCA для пар текст/фон.',
        snippet: '✓ DTCG schema valid · ✓ 0 broken aliases · ✓ APCA Lc ≥ 60 on all 18 pairs',
        risk: 'Точка отказа: нет автотеста контраста — «бледная» правка уезжает в продакшн.'
      },
      {
        title: '04 · Сборка платформ через Style Dictionary v4',
        role: 'Design Tokens Build Pipeline',
        desc: 'Style Dictionary читает единый DTCG JSON и компилирует платформенные файлы с нужными единицами измерения (rem/px для Web, pt/Color Set для iOS, dp/sp для Android).',
        snippet: 'style-dictionary build → dist/web/tokens.css · dist/ios/Tokens.swift · dist/android/Tokens.kt',
        risk: 'Точка отказа: забыли трансформер для тёмной темы или округления дробных пикселей.'
      },
      {
        title: '05 · Публикация пакета и обновление продуктов',
        role: 'Web / iOS / Android команды',
        desc: 'Выходит минорный релиз npm / SwiftPM / Gradle пакета (например, @company/tokens@2.8.0). Продукты подтягивают версию и получают обновлённые цвета и отступы без ручной вёрстки.',
        snippet: 'npm update @company/tokens → +0 manual CSS edits, 42 экранов обновлены',
        risk: 'Точка отказа: команды локально переопределяют CSS-переменные жёсткими HEX-значениями.'
      }
    ];

    function renderPipeStep(idx) {
      if (!pipeDetail) return;
      const step = pipeSteps[idx];
      pipeDetail.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
          <strong style="font-size:15px; color:var(--text);">${step.title}</strong>
          <span class="badge badge-accent">${step.role}</span>
        </div>
        <p style="margin:0 0 12px; font-size:14px; color:var(--text-secondary);">${step.desc}</p>
        <pre style="margin:0 0 10px; padding:12px 14px;"><code>${step.snippet}</code></pre>
        <div style="font-size:13px; color:var(--amber); font-weight:600;">${step.risk}</div>
      `;
    }

    pipeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pipe22);
        pipeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderPipeStep(idx);
      });
    });
    renderPipeStep(0);

    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(rootEl.querySelector('#quizContainer22'), rootEl.querySelector('#quizReset22'), [
      {
        q: '1. Почему в продакшн-системах запрещают привязывать фон кнопки напрямую к примитиву cobalt/600?',
        options: [
          'Figma не позволяет назначать примитивы на Auto Layout.',
          'При переключении темы (Dark / High Contrast) или бренда примитив не меняется — нужен семантический алиас вроде accent/primary.',
          'Примитивы увеличивают размер SVG при экспорте.',
          'CSS не поддерживает HEX-цвета из примитивов.'
        ],
        answer: 1,
        explanation:
          'Примитив хранит сырое значение палитры, а семантический токен описывает роль в интерфейсе и может ссылаться на разные примитивы в Light, Dark и разных брендах.'
      },
      {
        q: '2. У вашей дизайн-системы 90 цветовых переменных. Новички постоянно красят текст токеном bg/surface вместо text/primary. Какая функция Figma решает эту проблему системно?',
        options: [
          'Variable Scoping — ограничить текстовые переменные областью Text fill, а фоновые — областью Frame/Shape fill.',
          'Перевести все переменные обратно в Color Styles.',
          'Запретить редактирование цветов через Auto Layout.',
          'Удалить коллекцию Semantic и оставить 10 цветов.'
        ],
        answer: 0,
        explanation:
          'Variable Scoping скрывает неподходящие токены из выпадающего списка свойств: в заливке текста дизайнер увидит только разрешённые текстовые переменные.'
      },
      {
        q: '3. Продукту нужны 2 темы (Light/Dark) и 3 дочерних бренда. Как правильно разложить их по коллекциям на тарифе Figma Professional (лимит 4 режима на коллекцию)?',
        options: [
          'Создать 6 отдельных файлов Figma.',
          'Разделить на две независимые коллекции: Theme (2 режима) и Brand (3 режима) и комбинировать их на уровне фрейма/секции.',
          'Отказаться от тёмной темы для третьего бренда.',
          'Сделать 6 вариантов каждого экрана.'
        ],
        answer: 1,
        explanation:
          'Независимые коллекции перемножаются без дублирования: 2 режима темы × 3 режима бренда дают 6 комбинаций, не упираясь в лимит 4 режимов одной коллекции.'
      },
      {
        q: '4. Какой тип Figma Variable нужен, чтобы проверять адаптивность карточек на немецком и русском языках в один клик?',
        options: [
          'Boolean',
          'Number',
          'String',
          'Color'
        ],
        answer: 2,
        explanation:
          'String-переменные позволяют хранить тексты и названия шрифтов по режимам (например, RU / EN / DE) и мгновенно переключать язык на всей странице.'
      },
      {
        q: '5. Что описывает стандарт W3C DTCG (Design Tokens Community Group)?',
        options: [
          'Единый JSON-формат обмена дизайн-токенами ($value, $type, алиасы) между инструментами дизайна и сборщиками кода вроде Style Dictionary.',
          'Новый стандарт анимаций для мобильных приложений.',
          'Правила проверки контрастности в браузере Chrome.',
          'Формат хранения векторных иллюстраций вместо SVG.'
        ],
        answer: 0,
        explanation:
          'W3C DTCG задаёт единую структуру JSON для токенов, чтобы выгрузка из Figma автоматически превращалась в CSS, Swift и Compose без ручного переноса.'
      },
      {
        q: '6. Когда стоит вводить третий уровень токенов (Component Tokens, например button.primary.bg)?',
        options: [
          'Всегда, даже на старте маленького MVP из 5 экранов.',
          'Когда в системе несколько брендов или сложных компонентов, где один и тот же семантический токен должен вести себя по-разному в конкретном контроле.',
          'Только если команда использует тёмную тему.',
          'Никогда — Figma поддерживает максимум 2 коллекции.'
        ],
        answer: 1,
        explanation:
          'Для большинства продуктов хватает двух уровней (Primitives → Semantic). Третий уровень оправдан при сложной мультибрендовости, иначе он лишь усложняет поддержку.'
      }
    ]);
  }
};
