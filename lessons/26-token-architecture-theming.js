window.UX_LESSONS['26-token-architecture-theming'] = {
  lead: 'Если назвать токен `blue-500` и привязать его к кнопкам, смена темы или ребрендинг превратятся в поиск по тысяче файлов. Разбираем трёхуровневую архитектуру токенов, строгую таксономию имён, формат W3C DTCG и миграцию легаси без остановки релизов.',
  html: `
    <section class="lesson-section">
      <h2 id="tokens-three-tiers-26">Три уровня токенов: Primitive, Semantic и Component</h2>
      <p>Дизайн-токен — это <strong>именованное дизайн-решение</strong>, которое одинаково понимают Figma, CSS, iOS (SwiftUI) и Android (Jetpack Compose). Чтобы это решение пережило смену темы, тёмный режим и покупку второго бренда, токены разделяют на уровни абстракции.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Уровень</th>
              <th>Что описывает</th>
              <th>Пример имени</th>
              <th>Меняется при смене темы?</th>
              <th>Кому доступен в Figma</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Primitive (Global)</strong></td>
              <td>Сырая палитра и шкалы (значения без контекста)</td>
              <td><code>color.indigo.600</code><br /><code>space.4</code> (16 px)</td>
              <td>Нет, это справочник доступных красок</td>
              <td>Скрыт от публикации (только для DS-команды)</td>
            </tr>
            <tr>
              <td><strong>2. Semantic (Alias)</strong></td>
              <td>Роль и намерение в интерфейсе</td>
              <td><code>color.bg.action.primary</code><br /><code>color.text.danger</code></td>
              <td>Да: в Light, Dark, High Contrast и Brand B указывает на разные примитивы</td>
              <td>Основной рабочий набор всех продуктовых дизайнеров</td>
            </tr>
            <tr>
              <td><strong>3. Component</strong></td>
              <td>Точечная привязка к конкретному узлу компонента</td>
              <td><code>button.primary.bg.hover</code><br /><code>input.border.invalid</code></td>
              <td>Через алиас на Semantic (или точечное переопределение)</td>
              <td>Только внутри мастер-компонентов ДС</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Когда третий уровень (Component) нужен, а когда мешает</div>
        <p>Если у вас 1 продукт и 1 бренд, двухуровневой схемы (<strong>Primitive → Semantic</strong>) хватает с запасом. Компонентные токены вводят, когда нужно менять вид одного элемента независимо от остальных (например, в бренде B кнопки становятся чёрными, а ссылки остаются синими) или когда систему используют десятки команд с white-label темами. Заводить по 30 компонентных токенов на каждый бейдж в небольшом стартапе — лишняя бюрократия.</p>
      </div>

      <div class="widget-card" id="tokenChainWidget26">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живая цепочка алиасов: Component → Semantic → Primitive</div>
            <div class="widget-subtitle">Переключайте темы и смотрите, как меняется итоговый цвет при неизменном коде компонента</div>
          </div>
          <span class="badge badge-violet" id="chainThemeBadge26">Light Theme</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="chainThemeGroup26" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-theme="light">Light (Default)</button>
            <button type="button" class="pill-toggle" data-theme="dark">Dark Studio</button>
            <button type="button" class="pill-toggle" data-theme="hc">High Contrast</button>
            <button type="button" class="pill-toggle" data-theme="brandb">Brand B (Fintech)</button>
          </div>

          <div class="studio-canvas">
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px; align-items:stretch;">
              <div id="chainPreviewCard26" style="border-radius:12px; padding:20px; transition:all 0.2s;"></div>
              <div id="chainFlowBox26" style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; display:flex; flex-direction:column; gap:10px; justify-content:center;"></div>
            </div>
          </div>
          <div class="metrics-strip" id="chainMetrics26"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="token-naming-builder-26">Таксономия нейминга и W3C DTCG JSON</h2>
      <p>Худшее, что можно сделать с токенами — назвать их бессистемно: сегодня <code>mainBlue</code>, завтра <code>btn-error-bg</code>, через месяц <code>text_muted_dark</code>. Стабильная таксономия строится слева направо от общего к частному:</p>
      <p class="mono" style="padding:12px 16px; background:var(--bg-subtle); border:1px solid var(--border); border-radius:8px; font-size:13.5px;">[namespace].[category].[property].[role].[variant].[state]</p>
      <ul>
        <li><strong>Namespace (опционально):</strong> префикс системы (<code>ds</code>, <code>acme</code>), чтобы не конфликтовать со сторонними CSS-переменными.</li>
        <li><strong>Category:</strong> тип сущности (<code>color</code>, <code>space</code>, <code>radius</code>, <code>font</code>, <code>shadow</code>).</li>
        <li><strong>Property / Object:</strong> куда применяется (<code>bg</code>, <code>text</code>, <code>border</code>, <code>icon</code>).</li>
        <li><strong>Role (намерение):</strong> смысл в UI (<code>surface</code>, <code>action</code>, <code>danger</code>, <code>success</code>, <code>focus</code>).</li>
        <li><strong>Variant / Prominence:</strong> сила акцента (<code>primary</code>, <code>secondary</code>, <code>subtle</code>, <code>strong</code>).</li>
        <li><strong>State (если нужно):</strong> интерактивное состояние (<code>default</code>, <code>hover</code>, <code>active</code>, <code>disabled</code>).</li>
      </ul>

      <div class="widget-card" id="tokenBuilderWidget26">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор имени токена и генератор W3C DTCG / CSS / Swift / Compose</div>
            <div class="widget-subtitle">Соберите семантический токен по таксономии и проверьте его компиляцию под все платформы</div>
          </div>
          <span class="badge badge-emerald" id="tbStatusBadge26">Валидная таксономия</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Namespace</span></div>
              <div class="pill-toggle-group" id="tbNs26">
                <button type="button" class="pill-toggle active" data-val="ds">ds</button>
                <button type="button" class="pill-toggle" data-val="acme">acme</button>
                <button type="button" class="pill-toggle" data-val="">нет</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Property (куда)</span></div>
              <div class="pill-toggle-group" id="tbProp26">
                <button type="button" class="pill-toggle active" data-val="bg">bg</button>
                <button type="button" class="pill-toggle" data-val="text">text</button>
                <button type="button" class="pill-toggle" data-val="border">border</button>
                <button type="button" class="pill-toggle" data-val="icon">icon</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Role (смысл)</span></div>
              <div class="pill-toggle-group" id="tbRole26">
                <button type="button" class="pill-toggle active" data-val="action">action</button>
                <button type="button" class="pill-toggle" data-val="surface">surface</button>
                <button type="button" class="pill-toggle" data-val="danger">danger</button>
                <button type="button" class="pill-toggle" data-val="success">success</button>
                <button type="button" class="pill-toggle" data-val="blue">blue (ловушка)</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Variant</span></div>
              <div class="pill-toggle-group" id="tbVar26">
                <button type="button" class="pill-toggle active" data-val="primary">primary</button>
                <button type="button" class="pill-toggle" data-val="subtle">subtle</button>
                <button type="button" class="pill-toggle" data-val="strong">strong</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>State</span></div>
              <div class="pill-toggle-group" id="tbState26">
                <button type="button" class="pill-toggle active" data-val="default">default</button>
                <button type="button" class="pill-toggle" data-val="hover">hover</button>
                <button type="button" class="pill-toggle" data-val="active">active</button>
                <button type="button" class="pill-toggle" data-val="disabled">disabled</button>
              </div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px; border-radius:10px; background:var(--bg-subtle); border:1px solid var(--border); margin-bottom:14px;">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              <span id="tbColorChip26" style="width:24px; height:24px; border-radius:6px; border:1px solid var(--border-strong); flex-shrink:0;"></span>
              <code id="tbCanonicalName26" style="font-size:14px; font-weight:700; word-break:break-all;">ds.color.bg.action.primary</code>
            </div>
            <span id="tbPrimitiveRef26" class="mono" style="font-size:12px; color:var(--text-muted);">→ {color.indigo.600}</span>
          </div>

          <div id="tbLintMsg26" style="margin-bottom:14px;"></div>

          <div class="tabs-bar" id="tbFormatTabs26">
            <button type="button" class="tab-btn active" data-fmt="dtcg">W3C DTCG JSON</button>
            <button type="button" class="tab-btn" data-fmt="css">CSS Variables</button>
            <button type="button" class="tab-btn" data-fmt="swift">SwiftUI (iOS)</button>
            <button type="button" class="tab-btn" data-fmt="compose">Jetpack Compose</button>
          </div>
          <pre id="tbCodeOut26" style="margin-top:0;"></pre>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tokens-pipeline-26">Пайплайн доставки: Figma Variables → Git → Style Dictionary</h2>
      <p>Ручное копирование HEX-кодов из Figma в Slack гарантирует рассинхрон через неделю. В 2026 году стандартный пайплайн работает по схеме единого источника правды в Git с форматом <strong>W3C Design Tokens (DTCG)</strong>, где каждый токен хранит поля <code>$value</code>, <code>$type</code> и <code>$description</code>.</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>1. Синхронизация Figma Variables ↔ Git</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Дизайнер меняет семантические токены в Figma Variables (или редактирует JSON через Tokens Studio / Figma Variables REST API). Автоматизация открывает Pull Request в репозиторий токенов с понятным diff: какие значения и контрастные пары затронуты.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Сборка платформ через Style Dictionary v4</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Style Dictionary читает один и тот же DTCG JSON и генерирует артефакты для всех клиентов сразу: <code>tokens.css</code> (с OKLCH и fallback в sRGB), <code>Tokens.swift</code> (SwiftUI <code>Color</code> с поддержкой Light/Dark), <code>Tokens.kt</code> (Compose) и типизированный <code>tokens.ts</code>.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Автоматический гейт контраста в CI</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Перед публикацией пакета скрипт проверяет обязательные пары (<code>text.primary</code> на <code>bg.surface</code>, <code>text.onAction</code> на <code>bg.action.primary</code>) по WCAG 2.2 (≥ 4.5:1) и APCA (|Lc| ≥ 60) во всех темах. Если в тёмной теме контраст просел до 3.8:1, CI блокирует мерж до исправления.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Scoping переменных в Figma, чтобы дизайнеры не путались</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Настройте Variable Scoping в Figma: токены <code>bg.*</code> показываются только в списке Fill для фреймов, <code>text.*</code> — только для текстовых слоёв, <code>border.*</code> — только для Stroke. Ошибки выбора падают вдвое без единой лекции.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tokens-migration-26">Миграция легаси на токены без остановки релизов</h2>
      <p>Самая частая причина провала внедрения токенов в работающем продукте — попытка «перекрасить всё приложение за один большой рефакторинг». Ветка живёт три месяца, собирает 200 конфликтов и умирает.</p>
      <p>Рабочая схема — постепенная замена по паттерну <strong>Strangler Fig</strong>:</p>
      <ol>
        <li><strong>Заморозка новых хардкодов:</strong> добавьте правило в Stylelint / ESLint (<code>scale-unlimited/declaration-strict-value</code>), которое запрещает писать сырые HEX и произвольные отступы в <em>новых</em> строках кода. Старый код пока не трогаем.</li>
        <li><strong>Маппинг ближайших цветов через codemod:</strong> соберите частотный словарь всех HEX в кодовой базе (обычно 80% экрана покрывают 15–20 цветов) и прогоните автоматическую замену на семантические переменные с визуальной проверкой в Storybook/Chromatic.</li>
        <li><strong>Правило бойскаута:</strong> открыл старый компонент под продуктовую задачу — заменил в нём 5 сырых цветов на токены.</li>
        <li><strong>Тёмная тема как тест покрытия:</strong> включите переключение на Dark Mode в стейджинге — каждый не переведённый на токены блок сразу «засветится» белым пятном.</li>
      </ol>
    </section>

    <section class="lesson-section">
      <h2 id="practice-26">Практическое задание: схема нейминга и DTCG JSON</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 26 · 45 минут</div>
        <h3 style="margin-top:0;">Спроектируйте трёхуровневую таблицу токенов и файл JSON</h3>
        <p>Возьмите палитру из 2 тем (Light и Dark) для одного продукта и оформите таблицу нейминга + рабочий фрагмент W3C DTCG JSON для цветов, отступов, радиусов и теней.</p>
        <ul class="checklist" data-checklist-id="l26-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Задана единая формула нейминга (например, <code>ds.category.property.role.variant.state</code>) без названий конкретных цветов на семантическом уровне.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Разделены минимум 2 коллекции: Primitives (скрыта от публикации) и Semantic (режимы Light и Dark).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Описаны токены не только цвета, но и отступов (8pt), радиусов (sm/md/lg) и типографики.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Написан валидный фрагмент W3C DTCG JSON с полями <code>$value</code>, <code>$type</code> и алиасами вида <code>{color.indigo.600}</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проверено, что в обеих темах пары <code>text.primary / bg.surface</code> и <code>text.onAction / bg.action.primary</code> проходят WCAG AA (≥ 4.5:1).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-26">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 26</div>
            <div class="widget-subtitle">Архитектура токенов, таксономия, W3C DTCG и миграция</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset26">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer26"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Token Alias Chain Visualizer */
    const themes26 = {
      light: {
        badge: 'Light Theme',
        badgeCls: 'badge badge-accent',
        surface: '#FFFFFF',
        surfaceBorder: '#E6E3DC',
        text: '#14151A',
        textMuted: '#5B6170',
        btnBg: '#3B49DF',
        btnText: '#FFFFFF',
        primName: 'color.indigo.600',
        primVal: 'oklch(50% 0.21 267) · #3B49DF',
        surfPrim: 'color.neutral.0 · #FFFFFF',
        contrast: '6.85 : 1 (AA+)'
      },
      dark: {
        badge: 'Dark Studio',
        badgeCls: 'badge badge-violet',
        surface: '#171B24',
        surfaceBorder: '#2C3446',
        text: '#ECEFF6',
        textMuted: '#9AA4B8',
        btnBg: '#7C8AFF',
        btnText: '#0D0F14',
        primName: 'color.indigo.400',
        primVal: 'oklch(68% 0.16 270) · #7C8AFF',
        surfPrim: 'color.slate.900 · #171B24',
        contrast: '7.12 : 1 (AAA)'
      },
      hc: {
        badge: 'High Contrast',
        badgeCls: 'badge badge-amber',
        surface: '#000000',
        surfaceBorder: '#FFFFFF',
        text: '#FFFFFF',
        textMuted: '#E2E8F0',
        btnBg: '#FACC15',
        btnText: '#000000',
        primName: 'color.yellow.400',
        primVal: 'oklch(86% 0.18 92) · #FACC15',
        surfPrim: 'color.neutral.1000 · #000000',
        contrast: '13.9 : 1 (AAA)'
      },
      brandb: {
        badge: 'Brand B (Fintech)',
        badgeCls: 'badge badge-emerald',
        surface: '#F7FAF9',
        surfaceBorder: '#CCE5DC',
        text: '#0F221D',
        textMuted: '#3E5B53',
        btnBg: '#0B7A62',
        btnText: '#FFFFFF',
        primName: 'color.emerald.700',
        primVal: 'oklch(51% 0.12 168) · #0B7A62',
        surfPrim: 'color.mint.50 · #F7FAF9',
        contrast: '5.34 : 1 (AA)'
      }
    };

    const chainBadge = rootEl.querySelector('#chainThemeBadge26');
    const chainCard = rootEl.querySelector('#chainPreviewCard26');
    const chainFlow = rootEl.querySelector('#chainFlowBox26');
    const chainMetrics = rootEl.querySelector('#chainMetrics26');

    function renderChain(key) {
      const t = themes26[key];
      if (!t || !chainCard) return;
      chainBadge.className = t.badgeCls;
      chainBadge.textContent = t.badge;

      chainCard.style.background = t.surface;
      chainCard.style.border = `1.5px solid ${t.surfaceBorder}`;
      chainCard.style.color = t.text;
      chainCard.innerHTML = `
        <div style="font-size:12px; font-weight:700; opacity:0.75; margin-bottom:6px; letter-spacing:0.04em; text-transform:uppercase;">Компонент без правок в коде</div>
        <div style="font-size:17px; font-weight:750; margin-bottom:6px;">Подтвердите перевод</div>
        <p style="font-size:13.5px; color:${t.textMuted}; margin:0 0 16px; line-height:1.5;">Кнопка использует один и тот же токен <code>button.primary.bg</code>. Меняется только маппинг темы.</p>
        <button type="button" style="background:${t.btnBg}; color:${t.btnText}; border:none; border-radius:8px; padding:10px 16px; font-weight:700; font-size:13.5px; cursor:default;">Отправить 12 500 ₽</button>
      `;

      chainFlow.innerHTML = `
        <div style="padding:10px 12px; border-radius:8px; background:var(--bg); border:1px solid var(--border);">
          <div style="font-size:11px; color:var(--text-muted); font-weight:700; text-transform:uppercase;">3. Component Token (не меняется)</div>
          <div class="mono" style="font-size:13px; font-weight:700; color:var(--accent); margin-top:2px;">button.primary.bg</div>
        </div>
        <div style="text-align:center; font-size:12px; color:var(--text-muted);">↓ ссылается на семантику</div>
        <div style="padding:10px 12px; border-radius:8px; background:var(--bg); border:1px solid var(--border);">
          <div style="font-size:11px; color:var(--text-muted); font-weight:700; text-transform:uppercase;">2. Semantic Token (не меняется)</div>
          <div class="mono" style="font-size:13px; font-weight:700; color:var(--violet); margin-top:2px;">color.bg.action.primary</div>
        </div>
        <div style="text-align:center; font-size:12px; color:var(--text-muted);">↓ тема «${t.badge}» подставляет примитив</div>
        <div style="padding:10px 12px; border-radius:8px; background:var(--bg); border:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div>
            <div style="font-size:11px; color:var(--text-muted); font-weight:700; text-transform:uppercase;">1. Primitive Value</div>
            <div class="mono" style="font-size:12.5px; font-weight:700; margin-top:2px;">${t.primName}</div>
            <div class="mono" style="font-size:11.5px; color:var(--text-secondary);">${t.primVal}</div>
          </div>
          <span style="width:30px; height:30px; border-radius:7px; background:${t.btnBg}; border:1px solid var(--border-strong); flex-shrink:0;"></span>
        </div>
      `;

      chainMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Фон карточки</div>
          <div class="metric-card-val" style="font-size:13.5px;">${t.surfPrim}</div>
          <div class="metric-card-sub">color.bg.surface</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Контраст кнопки</div>
          <div class="metric-card-val" style="font-size:15px; color:var(--emerald);">${t.contrast}</div>
          <div class="metric-card-sub">Проверено для text.onAction</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Правок в JSX/Figma-слоях</div>
          <div class="metric-card-val" style="color:var(--accent);">0</div>
          <div class="metric-card-sub">Переключается только Mode</div>
        </div>
      `;
    }

    rootEl.querySelectorAll('#chainThemeGroup26 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#chainThemeGroup26 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderChain(btn.dataset.theme);
      });
    });
    renderChain('light');

    /* 2. Live Token Naming & W3C DTCG / Multiplatform Generator */
    const tbState = {
      ns: 'ds',
      prop: 'bg',
      role: 'action',
      variant: 'primary',
      state: 'default',
      fmt: 'dtcg'
    };

    const paletteLookup = {
      action: { primary: ['#3B49DF', 'color.indigo.600'], subtle: ['#EEF0FF', 'color.indigo.50'], strong: ['#2C38B8', 'color.indigo.700'] },
      surface: { primary: ['#FFFFFF', 'color.neutral.0'], subtle: ['#F2F0EC', 'color.neutral.100'], strong: ['#E6E3DC', 'color.neutral.200'] },
      danger: { primary: ['#C81E4A', 'color.rose.600'], subtle: ['#FFF1F4', 'color.rose.50'], strong: ['#9F1239', 'color.rose.800'] },
      success: { primary: ['#0B7A62', 'color.emerald.700'], subtle: ['#EAFBF5', 'color.emerald.50'], strong: ['#065F46', 'color.emerald.800'] },
      blue: { primary: ['#2563EB', 'color.blue.600'], subtle: ['#EFF6FF', 'color.blue.50'], strong: ['#1D4ED8', 'color.blue.700'] }
    };

    const tbStatus = rootEl.querySelector('#tbStatusBadge26');
    const tbChip = rootEl.querySelector('#tbColorChip26');
    const tbName = rootEl.querySelector('#tbCanonicalName26');
    const tbRef = rootEl.querySelector('#tbPrimitiveRef26');
    const tbLint = rootEl.querySelector('#tbLintMsg26');
    const tbCode = rootEl.querySelector('#tbCodeOut26');

    function toCamel(parts) {
      return parts
        .map((p, i) => (i === 0 ? p : p.charAt(0).toUpperCase() + p.slice(1)))
        .join('');
    }

    function renderTokenBuilder() {
      if (!tbCode) return;
      const parts = [];
      if (tbState.ns) parts.push(tbState.ns);
      parts.push('color', tbState.prop, tbState.role, tbState.variant);
      if (tbState.state !== 'default') parts.push(tbState.state);

      const dotName = parts.join('.');
      const cssVar = `--${parts.join('-')}`;
      const swiftName = toCamel(parts);
      const composeName = parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');

      let [hex, primRef] = paletteLookup[tbState.role][tbState.variant];
      if (tbState.state === 'hover') primRef = primRef.replace('.600', '.700').replace('.50', '.100').replace('.700', '.800');
      if (tbState.state === 'disabled') {
        hex = '#CBD5E1';
        primRef = 'color.neutral.300';
      }

      tbName.textContent = dotName;
      tbChip.style.background = hex;
      tbRef.textContent = `→ {${primRef}} (${hex})`;

      // Lint checks
      const issues = [];
      if (tbState.role === 'blue') {
        issues.push('Ошибка уровня: название конкретного цвета «blue» попало в семантический токен. При ребрендинге в зелёный или в тёмной теме имя станет врать. Используйте роль по смыслу: action, brand или info.');
      }
      if (tbState.prop === 'text' && tbState.variant === 'subtle' && tbState.role !== 'surface') {
        issues.push('Предупреждение контраста: бледный оттенок subtle для текста часто не проходит WCAG 4.5:1 на светлом фоне — обязательно проверьте пару в CI.');
      }

      if (issues.length > 0) {
        tbStatus.className = tbState.role === 'blue' ? 'badge badge-rose' : 'badge badge-amber';
        tbStatus.textContent = tbState.role === 'blue' ? 'Нарушение таксономии' : 'Проверьте контраст';
        tbLint.innerHTML = `<div style="padding:10px 12px; border-radius:8px; background:${tbState.role === 'blue' ? 'var(--rose-soft)' : 'var(--amber-soft)'}; border:1px solid ${tbState.role === 'blue' ? 'var(--rose-border)' : 'var(--amber-border)'}; font-size:13px;">${issues.join('<br />')}</div>`;
      } else {
        tbStatus.className = 'badge badge-emerald';
        tbStatus.textContent = 'Валидная таксономия';
        tbLint.innerHTML = '';
      }

      let code = '';
      if (tbState.fmt === 'dtcg') {
        const stateLine = tbState.state !== 'default'
          ? `\n          "${tbState.state}": {\n            "$type": "color",\n            "$value": "{${primRef}}",\n            "$description": "Семантический токен (${tbState.prop} / ${tbState.role})"\n          }`
          : `\n          "$type": "color",\n          "$value": "{${primRef}}",\n          "$description": "Семантический токен (${tbState.prop} / ${tbState.role})"`;
        code = `{
  "${tbState.ns || 'tokens'}": {
    "color": {
      "${tbState.prop}": {
        "${tbState.role}": {
          "${tbState.variant}": {${stateLine}
          }
        }
      }
    }
  }
}`;
      } else if (tbState.fmt === 'css') {
        code = `:root {
  /* Сгенерировано Style Dictionary из W3C DTCG JSON */
  ${cssVar}: var(--${primRef.replace(/\./g, '-')}); /* ${hex} */
}

.component {
  ${tbState.prop === 'bg' ? 'background-color' : tbState.prop === 'border' ? 'border-color' : 'color'}: var(${cssVar});
}`;
      } else if (tbState.fmt === 'swift') {
        code = `// Generated by Style Dictionary (SwiftUI)
import SwiftUI

public enum DesignTokens {
    public static let ${swiftName} = Color("${dotName}", bundle: .module) // ${hex}
}`;
      } else {
        code = `// Generated by Style Dictionary (Jetpack Compose)
package com.product.designsystem.tokens

import androidx.compose.ui.graphics.Color

object DesignTokens {
    val ${composeName} = Color(0xFF${hex.replace('#', '')})
}`;
      }
      tbCode.textContent = code;
    }

    function bindGroup(selector, field) {
      rootEl.querySelectorAll(`${selector} .pill-toggle`).forEach((btn) => {
        btn.addEventListener('click', () => {
          rootEl.querySelectorAll(`${selector} .pill-toggle`).forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          tbState[field] = btn.dataset.val;
          renderTokenBuilder();
        });
      });
    }

    bindGroup('#tbNs26', 'ns');
    bindGroup('#tbProp26', 'prop');
    bindGroup('#tbRole26', 'role');
    bindGroup('#tbVar26', 'variant');
    bindGroup('#tbState26', 'state');

    rootEl.querySelectorAll('#tbFormatTabs26 .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#tbFormatTabs26 .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        tbState.fmt = btn.dataset.fmt;
        renderTokenBuilder();
      });
    });

    renderTokenBuilder();

    /* 3. Accordions, Checklists & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer26'),
      rootEl.querySelector('#quizReset26'),
      [
        {
          q: '1. Почему на семантическом уровне нельзя использовать имя вроде `color.bg.blue.primary`?',
          options: [
            'Слово blue запрещено спецификацией CSS',
            'Семантический токен должен описывать роль в интерфейсе, а не конкретный оттенок — иначе при ребрендинге в зелёный имя начнёт вводить команду в заблуждение',
            'Figma Variables не поддерживают точки в именах',
            'Такое имя замедляет рендер браузера'
          ],
          answer: 1,
          explanation: 'Названия оттенков (indigo-600, blue-500) живут только на уровне Primitives. На семантическом уровне используют роли: action, surface, danger, info.'
        },
        {
          q: '2. Какие токены должны быть опубликованы для ежедневной работы продуктовых дизайнеров в Figma?',
          options: [
            'Только сырые Primitives, чтобы у дизайнеров был максимальный выбор из 120 оттенков',
            'Семантические токены с настроенным Scoping (bg для заливок, text для текста, border для обводок), а Primitives лучше скрыть от публикации',
            'Только компонентные токены всех 80 компонентов',
            'Только HEX-коды в текстовом описании файла'
          ],
          answer: 1,
          explanation: 'Скрытие Primitives и Scoping защищают макеты от случайного выбора несемантических оттенков, которые сломаются при переключении на тёмную тему.'
        },
        {
          q: '3. Когда вводить третий слой — Component Tokens (например, `button.primary.bg`)?',
          options: [
            'Всегда, с первого дня стартапа',
            'Когда нужно менять вид отдельных компонентов независимо от общей семантики (мультибренд, white-label) или фиксировать строгий контракт для десятков команд',
            'Только для шрифтов, но никогда для цветов',
            'Никогда, третий слой считается устаревшим'
          ],
          answer: 1,
          explanation: 'Для одного продукта обычно хватает двух уровней (Primitive → Semantic). Компонентный слой окупается в мультибрендовых и крупных платформенных системах.'
        },
        {
          q: '4. Какую задачу решает Style Dictionary в связке с W3C DTCG JSON?',
          options: [
            'Проверяет орфографию в UX-текстах',
            'Транслирует один исходный JSON с токенами в нативные форматы для всех платформ (CSS Variables, SwiftUI, Jetpack Compose, JS/TS)',
            'Рисует компоненты в Figma автоматически',
            'Заменяет Git для хранения истории версий'
          ],
          answer: 1,
          explanation: 'Style Dictionary выступает компилятором токенов: дизайн и разработка меняют одно место, а Web, iOS и Android получают синхронные обновления.'
        },
        {
          q: '5. Как безопаснее всего перевести большой старый продукт с хардкод-цветов на дизайн-токены?',
          options: [
            'Остановить продуктовые релизы на 2 месяца и переписать весь CSS в одной гигантской ветке',
            'Запретить новые хардкоды линтером, заменить самые частые HEX кодемодом и постепенно подчищать старые экраны по мере работы с ними (Strangler Fig)',
            'Наложить CSS-фильтр invert(1) для тёмной темы и не трогать код',
            'Создать дубликат проекта с нуля'
          ],
          answer: 1,
          explanation: 'Поэтапная миграция с линтером останавливает рост долга в первый же день и не блокирует поставку продуктовых фич.'
        },
        {
          q: '6. Какие обязательные служебные поля описывают значение и тип токена в стандарте W3C Design Tokens (DTCG)?',
          options: [
            'hex и category',
            '$value и $type',
            'var и theme',
            'color и mode'
          ],
          answer: 1,
          explanation: 'Спецификация W3C DTCG использует префикс `$` (`$value`, `$type`, `$description`), чтобы отличить метаданные токена от названий дочерних групп.'
        }
      ]
    );
  }
};
