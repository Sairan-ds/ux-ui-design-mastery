window.UX_LESSONS['16-iconography-illustration-media'] = {
  lead: 'Иконки и медиа либо ускоряют сканирование интерфейса в разы, либо превращают его в ребус. Разбираем keyline-сетку 24×24 px, выбор библиотек, границу между «иконкой» и «иконкой с подписью», а также читаемый текст поверх фото.',
  html: `
    <section class="lesson-section">
      <h2 id="icon-anatomy-16">Анатомия иконки: сетка 24×24 px, keylines и оптический вес</h2>
      <p>Разнобой в иконках бросается в глаза мгновенно: одна слишком толстая, другая мелкая, третья с острыми углами рядом с мягкой скруглённой. Чтобы весь набор выглядел как единая гарнитура, каждую иконку строят по пяти общим правилам:</p>
      <ol>
        <li><strong>Оптические поля (Live Area &amp; Trim Area):</strong> на базовом холсте <code>24×24 px</code> саму графику рисуют внутри безопасной зоны <code>20×20 px</code>, оставляя по <code>2 px</code> с каждой стороны. Это запас под оптический вылет диагоналей и кругов, чтобы иконки не обрезались и не слипались с текстом.</li>
        <li><strong>Keyline-шаблоны:</strong> четыре опорные геометрии уравнивают визуальную площадь разных форм — квадрат <code>18×18 px</code>, круг <code>20×20 px</code>, вертикальный прямоугольник <code>16×20 px</code> и горизонтальный <code>20×16 px</code>.</li>
        <li><strong>Толщина штриха (Stroke Weight):</strong> фиксируется на весь продукт (обычно <code>1.5 px</code> для воздушных SaaS-продуктов или <code>2 px</code> для мобильных и высококонтрастных интерфейсов).</li>
        <li><strong>Концы и стыки линий (Caps &amp; Joins):</strong> либо везде скруглённые (<code>round / round</code> — дружелюбнее, как в Lucide и SF Symbols), либо везде строгие (<code>butt / miter</code> — технический характер). Смешивать их в одном наборе нельзя.</li>
        <li><strong>Уровень детализации под размер:</strong> нельзя просто сжать иконку <code>24 px</code> с 2px-штрихом до <code>16 px</code> — штрих станет дробным (<code>1.33 px</code>) и размоется на экранах 1x/1.5x. Для <code>16 px</code> перерисовывают упрощённый силуэт со штрихом <code>1.5 px</code>.</li>
      </ol>

      <div class="widget-card" id="iconKeylineWidget16">
        <div class="widget-header">
          <div>
            <div class="widget-title">Инспектор keyline-сетки иконки 24×24 px</div>
            <div class="widget-subtitle">Сравните 4 базовые формы с оптической компенсацией веса и без неё</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-kl16="square">Квадрат (18×18)</button>
            <button type="button" class="pill-toggle" data-kl16="circle">Круг (20×20)</button>
            <button type="button" class="pill-toggle" data-kl16="portrait">Вертикаль (16×20)</button>
            <button type="button" class="pill-toggle" data-kl16="landscape">Горизонталь (20×16)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Толщина штриха (stroke-width)</span>
                <span class="control-value" id="klStrokeVal16">1.75 px</span>
              </div>
              <input type="range" id="klStrokeRange16" min="1" max="2.5" step="0.25" value="1.75" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Режим построения и направляющие</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" id="klOptBtn16">Keyline-баланс: вкл</button>
                <button type="button" class="pill-toggle active" id="klGridBtn16">Сетка 24×24: вкл</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="klCanvas16"></div>
          <div class="metrics-strip" id="klMetrics16"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="icon-libraries-16">Готовая библиотека или кастомный набор?</h2>
      <p>В 95% продуктов рисовать с нуля 300 базовых иконок («поиск», «корзина», «календарь», «стрелка») — пустая трата времени. Сильная практика 2026 года: взять проверенную open-source или платформенную систему за базу и дорисовать по её же keyline-сетке только 5–15 специфичных доменных символов (например, тип фуры, складской терминал, статус документа).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Библиотека</th>
              <th>Стиль и гибкость</th>
              <th>Сильная сторона</th>
              <th>Лучший сценарий</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Lucide</strong></td>
              <td>Линейные, 24×24, stroke 2 px (настраиваемый)</td>
              <td>Очень чистая геометрия, лёгкий tree-shaking в React/Vue/Figma.</td>
              <td>Веб-SaaS, админки, B2B-инструменты, дизайн-системы.</td>
            </tr>
            <tr>
              <td><strong>Phosphor</strong></td>
              <td>6 весов: Thin, Light, Regular, Bold, Fill, Duotone</td>
              <td>Удобно переключать состояние <em>inactive (Regular) → active (Fill)</em> в таббарах.</td>
              <td>Продукты с выразительным характером, финтех, кроссплатформенные приложения.</td>
            </tr>
            <tr>
              <td><strong>SF Symbols 6</strong></td>
              <td>9 весов + 3 шкалы, синхронизация с SF Pro</td>
              <td>Нативная типографическая подгонка и встроенные микроанимации на iOS/macOS.</td>
              <td>Нативные приложения Apple (iOS, iPadOS, macOS, visionOS).</td>
            </tr>
            <tr>
              <td><strong>Material Symbols</strong></td>
              <td>Переменный шрифт с осями <code>FILL</code>, <code>wght</code>, <code>opsz</code></td>
              <td>Оптическая шкала <code>opsz</code> сама адаптирует детализацию под 20/24/40/48 px.</td>
              <td>Android (Compose), кроссплатформенные экосистемы на Material 3.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="icon-labels-16">Когда иконка без подписи вредит юзабилити</h2>
      <p>Исследования Nielsen Norman Group десятилетиями подтверждают одно и то же: количество действительно универсальных иконок, которые 95%+ людей считывают без слов, едва доходит до десяти — <strong>домой, поиск, закрыть, печать, корзина, назад/вперёд, плюс, меню-бургер</strong>. Почти всё остальное — угадайка.</p>
      <p>Что означает звёздочка — «Избранное», «Рейтинг» или «Сохранить в закладки»? Что делает молния — «Быстрые действия», «Автоматизация», «Тариф Pro» или «Срочные задачи»? Без текстовой подписи пользователь либо тратит секунды на расшифровку, либо просто боится нажимать.</p>

      <div class="widget-card" id="iconLabelWidget16">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тест распознавания: «Только иконки» vs «Иконки + подписи»</div>
            <div class="widget-subtitle">Попробуйте быстро найти нужную кнопку в двух вариантах панели</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-lbl16="icons">Только иконки</button>
            <button type="button" class="pill-toggle" data-lbl16="labeled">Иконки + подписи</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="callout callout-note" style="margin:0 0 14px;" id="lblTaskBox16"></div>
          <div class="studio-canvas" id="lblCanvas16"></div>
          <div class="metrics-strip" id="lblMetrics16"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило Staff-дизайнера для панелей навигации и тулбаров</div>
        <p>В главной навигации (нижний таббар, верхнее меню, левый сайдбар) <strong>подписи обязательны почти всегда</strong>. Иконку без подписи оставляют только в двух случаях: 1) символ входит в универсальную пятёрку (крестик, лупа, корзина, шеврон), 2) пользователь — профессионал в плотном тулбаре редактора (Figma, IDE), где он видит кнопки сотни раз в день, а при наведении мгновенно всплывает тултип с названием и шорткатом.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="illustrations-media-16">Иллюстрации по смыслу, кадрирование фото и градиентный Scrim</h2>
      <p>Иллюстрация в интерфейсе работает, когда объясняет сложную идею быстрее абзаца текста (онбординг, пустое состояние, подтверждение важного шага). Если же картинка вставлена «чтобы экран не казался пустым», она отъедает высоту первого экрана и конкурирует с кнопкой действия. И главное правило 2026 года при работе с AI-генерацией иллюстраций: <strong>не смешивайте разные стили</strong> — задайте единую палитру, перспективу, толщину контура и уровень абстракции до генерации первой картинки.</p>
      <p>С фотографиями в продуктах (карточки товаров, новости, баннеры, профили) ломаются две вещи:</p>
      <ul>
        <li><strong>Случайное кадрирование:</strong> фиксируйте предсказуемые соотношения сторон (<code>16:9</code>, <code>4:3</code>, <code>1:1</code>) и используйте фокусную точку (<code>object-position: 50% 20%</code> для портретов, чтобы не срезать лбы и глаза).</li>
        <li><strong>Текст напрямую поверх фото:</strong> на ярком небе, снегу или пёстрой одежде белый текст проваливает контраст WCAG и APCA. Не заливайте всё фото тёмным серым прямоугольником на 60% (это убивает красоту снимка) — используйте <strong>многоступенчатый градиентный scrim</strong>, который плавно темнеет только в зоне текста.</li>
      </ul>

      <div class="widget-card" id="scrimLabWidget16">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория градиентной подложки (Scrim) поверх фото</div>
            <div class="widget-subtitle">Проверьте читаемость белого текста на сложных ярких сценах</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-scene16="sky">Яркое небо</button>
            <button type="button" class="pill-toggle" data-scene16="city">Пёстрый фасад</button>
            <button type="button" class="pill-toggle" data-scene16="sunset">Закат</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Тип подложки</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle" data-scrim16="none">Нет</button>
                <button type="button" class="pill-toggle" data-scrim16="flat">Сплошная</button>
                <button type="button" class="pill-toggle active" data-scrim16="gradient">Плавный Scrim</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Плотность подложки внизу</span>
                <span class="control-value" id="scrimAlphaVal16">76%</span>
              </div>
              <input type="range" id="scrimAlphaRange16" min="0" max="92" step="4" value="76" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Высота градиента</span>
                <span class="control-value" id="scrimHeightVal16">62%</span>
              </div>
              <input type="range" id="scrimHeightRange16" min="25" max="100" step="5" value="62" />
            </div>
          </div>

          <div class="studio-canvas" id="scrimCanvas16"></div>
          <div class="metrics-strip" id="scrimMetrics16"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-16">Практическое задание: мини-гайд по иконкам и карточка с медиа</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 16 · 35 минут</div>
        <h3 style="margin-top:0;">Соберите спецификацию иконок (16 / 20 / 24 px) и 3 кастомных символа</h3>
        <p>Выберите базовую библиотеку (например, Lucide или Phosphor), зафиксируйте правила системы на одном фрейме в Figma и нарисуйте 3 кастомные иконки для вашего домена на keyline-сетке 24×24 px + одну карточку с фотографией и плавным scrim.</p>
        <ul class="checklist" data-checklist-id="l16-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Заданы 3 размера (16 / 20 / 24 px) с фиксированной толщиной штриха, caps и joins.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Каждая из 3 кастомных иконок вписана в keyline (квадрат 18, круг 20, вертикаль 16×20, горизонталь 20×16) с полями 2 px.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>При уменьшении всех 3 иконок рядом с базовой библиотекой до 20 px они не выбиваются по визуальной «темноте».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Для навигационного бара проверена понятность: неоднозначные иконки снабжены короткими подписями (1–2 слова).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>На медиа-карточке применён многоступенчатый градиентный scrim (не плоская серая заливка на весь снимок), а контраст заголовка ≥ 4.5:1.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Все SVG экспортированы в едином <code>viewBox="0 0 24 24"</code> с <code>currentColor</code> вместо зашитых hex-цветов.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-16">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 16</div>
            <div class="widget-subtitle">Keylines, выбор библиотек, подписи и контраст на фото</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset16">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer16"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Keyline 24x24 Inspector */
    const klCanvas = rootEl.querySelector('#klCanvas16');
    const klMetrics = rootEl.querySelector('#klMetrics16');
    const klStrokeRange = rootEl.querySelector('#klStrokeRange16');
    const klStrokeVal = rootEl.querySelector('#klStrokeVal16');
    const klShapeBtns = rootEl.querySelectorAll('[data-kl16]');
    const klOptBtn = rootEl.querySelector('#klOptBtn16');
    const klGridBtn = rootEl.querySelector('#klGridBtn16');

    let klShape = 'square';
    let klOptical = true;
    let klShowGrid = true;

    const klShapes = {
      square: {
        name: 'Квадратная форма (календарь, папка, чекбокс)',
        optDim: '18 × 18 px',
        rawDim: '20 × 20 px',
        optArea: 324,
        rawArea: 400,
        render: (sw, opt) => {
          const s = opt ? 18 : 20;
          const o = (24 - s) / 2;
          return `<rect x="${o}" y="${o}" width="${s}" height="${s}" rx="2.5" fill="none" stroke="var(--text)" stroke-width="${sw}" stroke-linejoin="round" />
                  <line x1="${o}" y1="${o + 5.5}" x2="${o + s}" y2="${o + 5.5}" stroke="var(--text)" stroke-width="${sw}" />`;
        }
      },
      circle: {
        name: 'Круглая форма (часы, профиль, статус)',
        optDim: 'Ø 20 px',
        rawDim: 'Ø 18 px',
        optArea: 314,
        rawArea: 254,
        render: (sw, opt) => {
          const r = opt ? 10 : 9;
          return `<circle cx="12" cy="12" r="${r}" fill="none" stroke="var(--text)" stroke-width="${sw}" />
                  <polyline points="12,7 12,12 15.5,14" fill="none" stroke="var(--text)" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      },
      portrait: {
        name: 'Вертикальный прямоугольник (документ, телефон)',
        optDim: '16 × 20 px',
        rawDim: '14 × 20 px',
        optArea: 320,
        rawArea: 280,
        render: (sw, opt) => {
          const w = opt ? 16 : 14;
          const x = (24 - w) / 2;
          return `<rect x="${x}" y="2" width="${w}" height="20" rx="2" fill="none" stroke="var(--text)" stroke-width="${sw}" />
                  <line x1="${x + 3.5}" y1="8" x2="${x + w - 3.5}" y2="8" stroke="var(--text)" stroke-width="${sw}" stroke-linecap="round" />
                  <line x1="${x + 3.5}" y1="12.5" x2="${x + w - 3.5}" y2="12.5" stroke="var(--text)" stroke-width="${sw}" stroke-linecap="round" />
                  <line x1="${x + 3.5}" y1="17" x2="${x + w - 6}" y2="17" stroke="var(--text)" stroke-width="${sw}" stroke-linecap="round" />`;
        }
      },
      landscape: {
        name: 'Горизонтальный прямоугольник (карта, почта, монитор)',
        optDim: '20 × 16 px',
        rawDim: '20 × 13 px',
        optArea: 320,
        rawArea: 260,
        render: (sw, opt) => {
          const h = opt ? 16 : 13;
          const y = (24 - h) / 2;
          return `<rect x="2" y="${y}" width="20" height="${h}" rx="2" fill="none" stroke="var(--text)" stroke-width="${sw}" />
                  <polyline points="2.5,${y + 2} 12,${y + h * 0.56} 21.5,${y + 2}" fill="none" stroke="var(--text)" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
    };

    function renderKeyline() {
      if (!klCanvas || !klStrokeRange) return;
      const sw = Number(klStrokeRange.value);
      klStrokeVal.textContent = `${sw} px`;
      const cur = klShapes[klShape];

      let gridLines = '';
      if (klShowGrid) {
        for (let i = 1; i < 24; i++) {
          gridLines += `<line x1="${i}" y1="0" x2="${i}" y2="24" stroke="var(--border-strong)" stroke-width="0.06" opacity="0.55" />`;
          gridLines += `<line x1="0" y1="${i}" x2="24" y2="${i}" stroke="var(--border-strong)" stroke-width="0.06" opacity="0.55" />`;
        }
        gridLines += `
          <rect x="2" y="2" width="20" height="20" fill="none" stroke="var(--rose)" stroke-width="0.16" stroke-dasharray="0.6 0.4" opacity="0.6" />
          <rect x="3" y="3" width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="0.14" opacity="0.5" />
          <circle cx="12" cy="12" r="10" fill="none" stroke="var(--emerald)" stroke-width="0.14" opacity="0.55" />
          <rect x="4" y="2" width="16" height="20" fill="none" stroke="var(--violet)" stroke-width="0.12" opacity="0.45" />
          <rect x="2" y="4" width="20" height="16" fill="none" stroke="var(--amber)" stroke-width="0.12" opacity="0.45" />
          <line x1="0" y1="0" x2="24" y2="24" stroke="var(--border-strong)" stroke-width="0.08" opacity="0.5" />
          <line x1="24" y1="0" x2="0" y2="24" stroke="var(--border-strong)" stroke-width="0.08" opacity="0.5" />
        `;
      }

      const rowPreview = Object.keys(klShapes)
        .map((k) => {
          const activeBorder = k === klShape ? 'border-color:var(--accent); background:var(--accent-soft);' : 'border-color:var(--border); background:var(--surface);';
          return `
            <div style="display:flex; flex-direction:column; align-items:center; gap:6px; padding:10px 12px; border:1px solid; border-radius:10px; ${activeBorder}">
              <svg viewBox="0 0 24 24" width="24" height="24">${klShapes[k].render(sw, klOptical)}</svg>
              <span class="mono" style="font-size:10px; color:var(--text-muted);">24px</span>
            </div>
          `;
        })
        .join('');

      klCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(180px, 220px) 1fr; gap:20px; align-items:center;">
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px; display:flex; flex-direction:column; align-items:center; gap:8px;">
            <svg viewBox="0 0 24 24" width="176" height="176" style="background:var(--bg); border:1px solid var(--border-strong); border-radius:8px;">
              ${gridLines}
              ${cur.render(sw, klOptical)}
            </svg>
            <div style="font-size:11.5px; color:var(--text-muted); text-align:center;">Увеличение 7.3× · Live area 20×20</div>
          </div>

          <div>
            <div style="font-size:15px; font-weight:750; margin-bottom:6px; color:var(--text);">${cur.name}</div>
            <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 14px;">
              ${
                klOptical
                  ? 'С keyline-компенсацией площади всех четырёх иконок лежат в узком коридоре 314–324 px² — в строке меню ни один символ не «выпрыгивает» и не проваливается.'
                  : 'Без keyline-компенсации квадрат занимает 400 px², а круг 254 px² — в реальном размере 24 px квадратная иконка выглядит заметно тяжелее соседних.'
              }
            </p>
            <div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:8px;">Проверка ряда в масштабе 1:1 (24 px):</div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">${rowPreview}</div>
          </div>
        </div>
      `;

      const curArea = klOptical ? cur.optArea : cur.rawArea;
      const spread = klOptical ? '±3% (единый вес)' : '±36% (разнобой веса)';
      klMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Габариты на сетке</div>
          <div class="metric-card-val mono">${klOptical ? cur.optDim : cur.rawDim}</div>
          <div class="metric-card-sub">Холст 24×24 · поля ≥ 2 px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Площадь силуэта</div>
          <div class="metric-card-val">${curArea} px²</div>
          <div class="metric-card-sub">Цель по ряду: ~320 px²</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Разброс веса в наборе</div>
          <div class="metric-card-val" style="color:${klOptical ? 'var(--emerald)' : 'var(--rose)'};">${spread}</div>
          <div class="metric-card-sub">Толщина штриха: ${sw} px</div>
        </div>
      `;
    }

    if (klStrokeRange) klStrokeRange.addEventListener('input', renderKeyline);
    klShapeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        klShape = b.dataset.kl16;
        klShapeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderKeyline();
      });
    });
    if (klOptBtn) {
      klOptBtn.addEventListener('click', () => {
        klOptical = !klOptical;
        klOptBtn.classList.toggle('active', klOptical);
        klOptBtn.textContent = klOptical ? 'Keyline-баланс: вкл' : 'Keyline-баланс: выкл';
        renderKeyline();
      });
    }
    if (klGridBtn) {
      klGridBtn.addEventListener('click', () => {
        klShowGrid = !klShowGrid;
        klGridBtn.classList.toggle('active', klShowGrid);
        klGridBtn.textContent = klShowGrid ? 'Сетка 24×24: вкл' : 'Сетка 24×24: выкл';
        renderKeyline();
      });
    }
    renderKeyline();

    /* 2. Icon Only vs Icon + Label Recognition Lab */
    const lblTaskBox = rootEl.querySelector('#lblTaskBox16');
    const lblCanvas = rootEl.querySelector('#lblCanvas16');
    const lblMetrics = rootEl.querySelector('#lblMetrics16');
    const lblModeBtns = rootEl.querySelectorAll('[data-lbl16]');

    let lblMode = 'icons';
    let lblTaskIdx = 0;
    let lblAttempts = 0;
    let lblSolved = false;
    let lblLastFeedback = '';

    const toolbarItems = [
      {
        id: 'rules',
        label: 'Автоправила',
        svg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />'
      },
      {
        id: 'segments',
        label: 'Сегменты',
        svg: '<polygon points="12 2 2 7 12 12 22 7 12 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><polyline points="2 12 12 17 22 12" fill="none" stroke="currentColor" stroke-width="1.8" /><polyline points="2 17 12 22 22 17" fill="none" stroke="currentColor" stroke-width="1.8" />'
      },
      {
        id: 'archive',
        label: 'Архив',
        svg: '<rect x="3" y="4" width="18" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" fill="none" stroke="currentColor" stroke-width="1.8" /><line x1="10" y1="13" x2="14" y2="13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />'
      },
      {
        id: 'export',
        label: 'Экспорт CSV',
        svg: '<path d="M12 3v12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /><polyline points="7 8 12 3 17 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />'
      },
      {
        id: 'audit',
        label: 'Журнал прав',
        svg: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />'
      }
    ];

    const lblTasks = [
      { target: 'segments', prompt: 'Мини-тест 1/2: найдите в панели раздел «Сегменты клиентов».' },
      { target: 'rules', prompt: 'Мини-тест 2/2: откройте настройку «Автоправила».' }
    ];

    function renderIconLabelLab() {
      if (!lblCanvas || !lblTaskBox) return;
      const curTask = lblTasks[lblTaskIdx];
      lblTaskBox.innerHTML = `
        <div class="callout-title">${curTask.prompt}</div>
        <p style="margin:0;">${lblLastFeedback || 'Нажмите на подходящую кнопку ниже, а затем переключите режим на «Иконки + подписи».'}</p>
      `;

      const showText = lblMode === 'labeled';
      lblCanvas.innerHTML = `
        <div style="max-width:560px; margin:0 auto; background:var(--surface); border:1px solid var(--border-strong); border-radius:14px; padding:10px; display:flex; justify-content:space-around; align-items:center; gap:6px; box-shadow:var(--shadow-sm);">
          ${toolbarItems
            .map(
              (item) => `
              <button type="button" data-tb16="${item.id}" style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; padding:${showText ? '10px 6px' : '12px 6px'}; border-radius:10px; border:1px solid transparent; background:transparent; color:var(--text-secondary); cursor:pointer; transition:background 0.15s, color 0.15s;">
                <svg viewBox="0 0 24 24" width="22" height="22">${item.svg}</svg>
                ${showText ? `<span style="font-size:11.5px; font-weight:600; line-height:1.1; white-space:nowrap;">${item.label}</span>` : ''}
              </button>
            `
            )
            .join('')}
        </div>
        <div style="text-align:center; margin-top:10px;">
          <button type="button" class="btn btn-sm btn-secondary" id="lblNextTaskBtn16">Другое задание</button>
        </div>
      `;

      lblCanvas.querySelectorAll('[data-tb16]').forEach((btn) => {
        btn.addEventListener('click', () => {
          lblAttempts += 1;
          const id = btn.dataset.tb16;
          const picked = toolbarItems.find((i) => i.id === id);
          if (id === curTask.target) {
            lblSolved = true;
            lblLastFeedback = `Точно! Это «${picked.label}». Попыток: ${lblAttempts}. ${lblMode === 'icons' ? 'Без подписи эту иконку легко спутать с «Тарифами» или «Слоями».' : 'С подписью на поиск уходит меньше секунды без единого сомнения.'}`;
          } else {
            lblSolved = false;
            lblLastFeedback = `Промах: вы нажали «${picked.label}». Попробуйте ещё раз — или включите подписи сверху.`;
          }
          renderIconLabelLab();
        });
      });

      const nextBtn = lblCanvas.querySelector('#lblNextTaskBtn16');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          lblTaskIdx = (lblTaskIdx + 1) % lblTasks.length;
          lblAttempts = 0;
          lblSolved = false;
          lblLastFeedback = '';
          renderIconLabelLab();
        });
      }

      const isLabeled = lblMode === 'labeled';
      lblMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Режим панели</div>
          <div class="metric-card-val" style="color:${isLabeled ? 'var(--emerald)' : 'var(--amber)'};">${isLabeled ? 'Иконки + текст' : 'Только иконки'}</div>
          <div class="metric-card-sub">${isLabeled ? 'Нулевая двусмысленность' : 'Высокий риск промаха'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Попытки в задаче</div>
          <div class="metric-card-val">${lblAttempts}</div>
          <div class="metric-card-sub">${lblSolved ? 'Цель найдена' : 'В процессе'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Оценка NN/g</div>
          <div class="metric-card-val">${isLabeled ? '96% точность' : '54–68% точность'}</div>
          <div class="metric-card-sub">Для неуниверсальных метафор</div>
        </div>
      `;
    }

    lblModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        lblMode = b.dataset.lbl16;
        lblModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        lblAttempts = 0;
        lblSolved = false;
        lblLastFeedback = '';
        renderIconLabelLab();
      });
    });
    renderIconLabelLab();

    /* 3. Photo Scrim Lab */
    const scrimCanvas = rootEl.querySelector('#scrimCanvas16');
    const scrimMetrics = rootEl.querySelector('#scrimMetrics16');
    const scrimAlphaRange = rootEl.querySelector('#scrimAlphaRange16');
    const scrimAlphaVal = rootEl.querySelector('#scrimAlphaVal16');
    const scrimHeightRange = rootEl.querySelector('#scrimHeightRange16');
    const scrimHeightVal = rootEl.querySelector('#scrimHeightVal16');
    const sceneBtns = rootEl.querySelectorAll('[data-scene16]');
    const scrimModeBtns = rootEl.querySelectorAll('[data-scrim16]');

    let curScene = 'sky';
    let scrimMode = 'gradient';

    const scenes = {
      sky: {
        label: 'Светлое небо и облака (высокая яркость фона)',
        baseLum: 0.72,
        bg: 'linear-gradient(180deg, #60A5FA 0%, #BAE6FD 48%, #F8FAFC 76%, #CBD5E1 100%)',
        decor: '<circle cx="82%" cy="22%" r="34" fill="#FEF08A" opacity="0.92" /><ellipse cx="32%" cy="62%" rx="120" ry="32" fill="#FFFFFF" opacity="0.88" /><ellipse cx="70%" cy="72%" rx="140" ry="38" fill="#FFFFFF" opacity="0.92" />'
      },
      city: {
        label: 'Контрастный фасад с белыми полосами',
        baseLum: 0.56,
        bg: 'repeating-linear-gradient(125deg, #F1F5F9 0px, #F1F5F9 22px, #334155 22px, #334155 44px)',
        decor: '<rect x="0" y="0" width="100%" height="100%" fill="url(#cityGrad16)" opacity="0.35" />'
      },
      sunset: {
        label: 'Яркий оранжево-жёлтый закат',
        baseLum: 0.52,
        bg: 'linear-gradient(180deg, #F97316 0%, #FACC15 55%, #FDE047 82%, #EA580C 100%)',
        decor: '<circle cx="50%" cy="56%" r="54" fill="#FEF9C3" opacity="0.9" />'
      }
    };

    function renderScrim() {
      if (!scrimCanvas || !scrimAlphaRange || !scrimHeightRange) return;
      const alphaPct = Number(scrimAlphaRange.value);
      const heightPct = Number(scrimHeightRange.value);
      const alpha = alphaPct / 100;

      scrimAlphaVal.textContent = `${alphaPct}%`;
      scrimHeightVal.textContent = `${heightPct}%`;

      const sc = scenes[curScene];
      let overlayStyle = 'display:none;';
      let effectiveAlpha = 0;

      if (scrimMode === 'flat') {
        effectiveAlpha = alpha;
        overlayStyle = `position:absolute; inset:0; background:rgba(12, 15, 24, ${alpha.toFixed(2)});`;
      } else if (scrimMode === 'gradient') {
        effectiveAlpha = alpha * 0.92;
        overlayStyle = `position:absolute; left:0; right:0; bottom:0; height:${heightPct}%; background:linear-gradient(180deg, rgba(12,15,24,0) 0%, rgba(12,15,24,${(alpha * 0.28).toFixed(2)}) 38%, rgba(12,15,24,${(alpha * 0.72).toFixed(2)}) 72%, rgba(12,15,24,${alpha.toFixed(2)}) 100%);`;
      }

      const blendedLum = sc.baseLum * (1 - effectiveAlpha) + 0.012 * effectiveAlpha;
      const contrastRatio = (1.0 + 0.05) / (blendedLum + 0.05);
      const passAA = contrastRatio >= 4.5;
      const photoOpenPct = scrimMode === 'none' ? 100 : scrimMode === 'flat' ? Math.round((1 - alpha) * 100) : Math.round(100 - heightPct * 0.45);

      scrimCanvas.innerHTML = `
        <div style="max-width:480px; margin:0 auto; aspect-ratio:16/9; border-radius:16px; overflow:hidden; position:relative; border:1px solid var(--border-strong); background:${sc.bg}; box-shadow:var(--shadow-sm);">
          <svg width="100%" height="100%" style="position:absolute; inset:0; display:block;">
            <defs>
              <linearGradient id="cityGrad16" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#3B82F6" />
                <stop offset="100%" stop-color="#EC4899" />
              </linearGradient>
            </defs>
            ${sc.decor}
          </svg>
          <div style="${overlayStyle} transition:all 0.15s;"></div>
          <div style="position:absolute; left:20px; right:20px; bottom:18px; color:#FFFFFF; z-index:2;">
            <div style="display:inline-block; font-size:11px; font-weight:700; letter-spacing:0.04em; text-transform:uppercase; padding:3px 8px; border-radius:999px; background:rgba(255,255,255,0.2); backdrop-filter:blur(6px); margin-bottom:8px;">Гайд по экспедициям</div>
            <div style="font-size:20px; font-weight:800; line-height:1.2; letter-spacing:-0.01em;">Маршруты по ледникам Исландии</div>
            <div style="font-size:13px; opacity:0.92; margin-top:4px;">12 дней · 480 км · Снаряжение и карты офлайн</div>
          </div>
        </div>
      `;

      scrimMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Оценка контраста текста</div>
          <div class="metric-card-val" style="color:${passAA ? 'var(--emerald)' : 'var(--rose)'};">${contrastRatio.toFixed(1)} : 1</div>
          <div class="metric-card-sub">${passAA ? 'Проходит WCAG AA (≥ 4.5:1)' : 'Провал читаемости (< 4.5:1)'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Открытость фото</div>
          <div class="metric-card-val">${photoOpenPct}%</div>
          <div class="metric-card-sub">${scrimMode === 'flat' ? 'Сплошная вуаль глушит верх снимка' : scrimMode === 'gradient' ? 'Верх кадра чистый, низ контрастный' : 'Без защиты от ярких участков'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Сцена</div>
          <div class="metric-card-val" style="font-size:13.5px; line-height:1.3;">${sc.label}</div>
        </div>
      `;
    }

    if (scrimAlphaRange) scrimAlphaRange.addEventListener('input', renderScrim);
    if (scrimHeightRange) scrimHeightRange.addEventListener('input', renderScrim);
    sceneBtns.forEach((b) => {
      b.addEventListener('click', () => {
        curScene = b.dataset.scene16;
        sceneBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderScrim();
      });
    });
    scrimModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        scrimMode = b.dataset.scrim16;
        scrimModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderScrim();
      });
    });
    renderScrim();

    /* 4. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer16'),
      rootEl.querySelector('#quizReset16'),
      [
        {
          q: '1. На keyline-сетке 24×24 px квадратную иконку рисуют в размере 18×18 px, а круглую — диаметром 20 px. Зачем эта разница?',
          options: [
            'Чтобы круг касался границ фрейма',
            'Чтобы выровнять их визуальную площадь (оптический вес) — иначе круг кажется заметно меньше квадрата',
            'Потому что SVG плохо рендерит круги меньше 20 px',
            'Чтобы сэкономить 2 пикселя памяти'
          ],
          answer: 1,
          explanation: 'У квадрата 18×18 площадь 324 px², а у круга Ø 20 — 314 px². Разные габариты дают одинаковое зрительное восприятие веса в строке иконок.'
        },
        {
          q: '2. В нижней навигации (tab bar) мобильного B2B-приложения 5 разделов: Дашборд, Рейсы, Склады, Аналитика, Правила. Как правильно их оформить?',
          options: [
            'Оставить только иконки для минимализма — пользователи привыкнут через месяц',
            'Поставить иконки вместе с короткими подписями (1 слово под каждой иконкой)',
            'Убрать иконки и оставить длинные предложения',
            'Показать подписи только при долгом нажатии'
          ],
          answer: 1,
          explanation: 'Метафоры «Рейсы», «Склады» и «Правила» не универсальны. Подписи под иконками снижают ошибки навигации и ускоряют поиск раздела с первого визита.'
        },
        {
          q: '3. Почему иконку 24×24 px со штрихом 2 px нельзя просто масштабировать вниз до 16×16 px для компактной таблицы?',
          options: [
            'SVG-файлы не поддерживают размер 16 px',
            'Штрих превращается в дробные 1.33 px (размытие на части мониторов), а мелкие детали слипаются в пятно',
            'Иконка потеряет цвет currentColor',
            'Увеличится время загрузки CSS'
          ],
          answer: 1,
          explanation: 'Для мелких размеров 16 px используют упрощённые глифы с целой или полуцелой толщиной штриха (1.5 px) и меньшим количеством внутренних линий.'
        },
        {
          q: '4. На карточке статьи белый заголовок лежит поверх фотографии, которую загружают редакторы (там бывает и снег, и яркое небо). Какой способ защитит контраст и сохранит выразительность фото?',
          options: [
            'Добавить к буквам тонкую чёрную обводку 1 px',
            'Наложить многоступенчатый градиентный scrim (от прозрачного к тёмному в нижней зоне текста)',
            'Попросить редакторов загружать только ночные фото',
            'Снизить прозрачность всей фотографии до 30%'
          ],
          answer: 1,
          explanation: 'Плавный градиентный scrim (ease-in по альфе) гарантирует ≥ 4.5:1 под текстом и оставляет верхнюю часть фотографии яркой и открытой.'
        },
        {
          q: '5. Команда выбирает библиотеку иконок для кроссплатформенного SaaS-продукта с 12 уникальными доменными понятиями. Какой подход самый рациональный?',
          options: [
            'Нарисовать все 400 иконок с нуля силами одного дизайнера',
            'Взять системную библиотеку (Lucide или Phosphor) и дорисовать 12 доменных иконок по её же keyline-сетке и толщине штриха',
            'Собрать бесплатные иконки с трёх разных стоков по принципу «какая красивее»',
            'Сгенерировать каждую иконку в растровом PNG через нейросеть'
          ],
          answer: 1,
          explanation: 'Готовая библиотека закрывает 95% типовых действий и экономит месяцы поддержки, а кастомные иконки на той же сетке сохраняют цельность стиля.'
        },
        {
          q: '6. В сетке карточек команды портреты сотрудников имеют разные пропорции, и у половины людей обрезало макушки. Что исправить в коде и макете?',
          options: [
            'Растянуть фото через object-fit: fill, чтобы влезло целиком',
            'Зафиксировать единый aspect-ratio контейнера, использовать object-fit: cover и сместить фокусную точку вверх (object-position: 50% 20%)',
            'Убрать фотографии и оставить инициалы',
            'Задать всем карточкам разную высоту'
          ],
          answer: 1,
          explanation: 'Единый aspect-ratio держит ритм сетки, а смещение object-position ближе к верхней трети удерживает глаза и голову в кадре.'
        }
      ]
    );
  }
};
