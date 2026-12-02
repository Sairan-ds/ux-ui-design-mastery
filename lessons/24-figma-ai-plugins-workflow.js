window.UX_LESSONS['24-figma-ai-plugins-workflow'] = {
  lead: 'Половина времени продуктового дизайнера уходит не на UX-решения, а на переименование слоёв, ручную подстановку текстов и ответы на одни и те же вопросы разработчиков. Разбираем Figma AI без хайпа, Dev Mode со статусами, Code Connect и автоматический контроль качества перед передачей.',
  html: `
    <section class="lesson-section">
      <h2 id="figma-ai-practical-24">Figma AI без хайпа: где экономит часы, а где создаёт мусор</h2>
      <p>Вокруг генерации экранов по промпту много шума, но в ежедневной работе зрелой команды главная польза <strong>Figma AI</strong> в 2026 году — не «нарисуй мне банк с нуля», а снятие механической рутины с живых макетов.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Функция Figma AI</th>
              <th>Реальная польза</th>
              <th>Ограничения и риски</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Rename Layers</strong></td>
              <td>За 2 секунды превращает <code>Frame 481 / Rectangle 12</code> в <code>CardHeader / PriceBadge</code> перед передачей в Dev Mode</td>
              <td>Не трогайте опубликованные Main-компоненты без проверки — смена имени слоя сломает Overrides</td>
            </tr>
            <tr>
              <td><strong>Replace Content / Rewrite</strong></td>
              <td>Мгновенно заполняет 8 карточек таблицы реалистичными именами, суммами и адресами вместо «Lorem ipsum» и копипасты</td>
              <td>Проверяйте крайние значения (длинные фамилии, 0 ₽, три строки) — AI любит давать «прилизанные» тексты одинаковой длины</td>
            </tr>
            <tr>
              <td><strong>Visual &amp; Asset Search</strong></td>
              <td>Находит похожий экран или компонент в огромной библиотеке по фрагменту скриншота, даже если вы забыли название</td>
              <td>Не заменяет единый нейминг и структуру страниц в командных библиотеках</td>
            </tr>
            <tr>
              <td><strong>First Draft / Make Designs</strong></td>
              <td>Быстрый визуальный черновик для старта брейншторма или нестандартной секции лендинга</td>
              <td>Часто игнорирует ваши локальные токены и семантику — всегда пересобирайте на компонентах дизайн-системы</td>
            </tr>
            <tr>
              <td><strong>Translate / Shorten</strong></td>
              <td>Стресс-тест вёрстки на немецком/английском и чистка длинных заголовков прямо на холсте</td>
              <td>Для продакшн-локализации нужен корректор и глоссарий продукта</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Правило гигиены с AI-генерацией</div>
        <p>Никогда не отдавайте сгенерированный First Draft напрямую в разработку. Используйте его как референс для композиции, а финальный экран собирайте из ваших живых библиотечных компонентов и Variables — иначе разработчик получит «зоопарк» отвязанных стилей.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="dev-mode-code-connect-24">Dev Mode и Code Connect: один язык с разработкой</h2>
      <p>Раньше передача макета выглядела так: дизайнер скидывал ссылку, разработчик видел в правой панели сырой CSS вроде <code>width: 328px; height: 48px; background: #3B49DF;</code> и либо верстал новый велосипед вместо готовой кнопки из Storybook, либо шёл уточнять название пропсов в чат.</p>
      <p><strong>Dev Mode</strong> и <strong>Code Connect</strong> закрывают этот разрыв:</p>
      <ul>
        <li><strong>Статусы секций (<code>Ready for Dev</code> / <code>Completed</code>):</strong> разработчик фильтрует файл только по готовым экранам и видит <strong>Compare Changes</strong> (визуальный diff между текущей и прошлой версией макета).</li>
        <li><strong>Аннотации и Measurements:</strong> дизайнер прямо в Dev Mode фиксирует красные линии ключевых отступов и заметки поведения (валидация, фокус, скролл, аналитика) без отдельных «стикеров» поверх макета.</li>
        <li><strong>Code Connect (CLI):</strong> файлы <code>*.figma.tsx</code> / <code>*.figma.swift</code> / <code>*.figma.kt</code> в репозитории связывают Figma-компонент и его Variants/Properties с <em>реальным</em> компонентом в коде. Кликнув на кнопку в макете, разработчик видит готовый импорт, пропсы и ссылку на Storybook.</li>
      </ul>

      <div class="widget-card" id="devModeSimWidget24">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный симулятор Figma Dev Mode + Code Connect</div>
            <div class="widget-subtitle">Кликайте по элементам макета слева и сравните «сырой CSS-дамп» с подключённым Code Connect</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-dm-mode24="cc">Code Connect: ВКЛ</button>
            <button type="button" class="pill-toggle" data-dm-mode24="raw">Без Code Connect (сырой CSS)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:14px;">
            <div class="control-group">
              <div class="control-label"><span>Целевой стек разработчика</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-dm-stack24="react">React / TS</button>
                <button type="button" class="pill-toggle" data-dm-stack24="vue">Vue 3</button>
                <button type="button" class="pill-toggle" data-dm-stack24="swift">SwiftUI</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas">
            <div style="display:grid; grid-template-columns:minmax(250px, 340px) minmax(0, 1fr); gap:18px; align-items:start;">
              <div id="dmArtboard24" style="background:var(--surface); border:1px solid var(--border-strong); border-radius:14px; padding:16px; box-shadow:var(--shadow-sm);"></div>
              <div id="dmInspector24" style="display:flex; flex-direction:column; gap:12px;"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ready-for-dev-audit-24">Аудит страницы перед статусом «Ready for Dev»</h2>
      <p>Статус <code>Ready for Dev</code> — это контракт с разработкой и QA: экран проверен, крайние состояния на месте, токены привязаны, двусмысленностей нет. Ниже — реальная страница перед передачей с <strong>5 типичными «минами»</strong>, которые ломают спринт. Найдите все пять, кликая по проблемным зонам макета:</p>

      <div class="widget-card" id="handoffAuditWidget24">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный аудит готовности «Ready for Dev» (найдите 5 ошибок)</div>
            <div class="widget-subtitle">Кликайте по подозрительным элементам макета, чтобы выявить дефекты передачи</div>
          </div>
          <div class="pill-toggle-group">
            <span class="badge badge-accent" id="auditCounter24">Найдено: 0 / 5</span>
            <button type="button" class="btn btn-sm btn-secondary" id="auditReveal24">Показать все</button>
            <button type="button" class="btn btn-sm btn-secondary" id="auditReset24">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <div class="audit-stage" style="max-width:520px;">
              <div class="audit-target" data-audit24="1" style="padding:8px 10px; margin-bottom:12px; background:var(--bg-subtle); border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="mono" style="font-size:12px; font-weight:700;">Page: Design_v3_final_NEW (без статуса Ready for Dev)</span>
                <span class="badge badge-amber">WIP + Final вместе</span>
                <span class="audit-badge-pin">1</span>
              </div>

              <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                  <div>
                    <div style="font-size:16px; font-weight:800;">Оформление подписки</div>
                    <div style="font-size:12px; color:var(--text-muted);">Только идеальное состояние (Happy Path)</div>
                  </div>
                  <div class="audit-target" data-audit24="2" style="padding:5px 10px; border-radius:8px; border:1px solid var(--border); background:var(--bg); font-family:var(--font-mono); font-size:11.5px; color:var(--text-secondary);">
                    1 экран · 0 Error/Loading
                    <span class="audit-badge-pin">2</span>
                  </div>
                </div>

                <div class="audit-target" data-audit24="3" style="padding:11px 13px; border-radius:9px; border:1px solid var(--border-strong); background:var(--bg); display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:13px; color:var(--text-muted);">Введите промокод</span>
                  <span class="mono" style="font-size:11px; color:var(--text-muted);">Layer: Rectangle 492 · pad 13px</span>
                  <span class="audit-badge-pin">3</span>
                </div>

                <div class="audit-target" data-audit24="4" style="padding:12px 16px; border-radius:10px; background:#3B49DF; color:#FFFFFF; display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:750; font-size:14px;">Оплатить 2 990 ₽</span>
                  <span class="mono" style="font-size:11px; opacity:0.9;">Fill: #3B49DF (hardcoded)</span>
                  <span class="audit-badge-pin">4</span>
                </div>

                <div class="audit-target" data-audit24="5" style="padding:9px 12px; border-radius:8px; border:1px dashed var(--border-strong); font-size:12px; color:var(--text-muted);">
                  Аннотации Dev Mode: отсутствуют (не описано поведение после клика, таймаут оплаты и фокус при ошибке)
                  <span class="audit-badge-pin">5</span>
                </div>
              </div>
            </div>
          </div>

          <div class="audit-findings-list" id="auditList24"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="plugins-automation-24">Минимальный набор плагинов и линтер макетов без мусора</h2>
      <p>Установка 40 плагинов замедляет работу и создаёт иллюзию продуктивности. Продуктовой команде хватает <strong>5 категорий системных инструментов</strong>, закрывающих проверки качества перед релизом:</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>1. Линтер токенов и стилей (Design Lint / Variable Visualizer)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Пробегает по выбранной секции за 3 секунды и подсвечивает все «отвязанные» HEX-цвета, случайные отступы (<code>13 px</code> вместо <code>12 px</code>), забытые шрифтовые стили и потерянные ссылки на Variables. Запускайте линтер каждый раз перед включением статуса <code>Ready for Dev</code>.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Проверка контраста и доступности (Stark / Contrast APCA)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Проверяет пары текст/фон одновременно по <strong>WCAG 2.2 (AA ≥ 4.5:1)</strong> и перцептивному <strong>APCA (Lc ≥ 60 для основного текста)</strong>, а также симулирует три типа дальтонизма и проверяет минимальные зоны нажатия (44×44 / 24×24 CSS px).
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Реалистичные данные и таблицы (Google Sheets Sync / Content Reel / Figma AI)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Подтягивает реальные названия товаров, адреса, цены и длинные ФИО прямо из таблицы. Сразу выявляет проблемы обрезки текста, переносов и выравнивания цифр (<code>tabular-nums</code>) ещё до этапа вёрстки.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Оптимизация SVG и графики (SVGOMG / Iconify / Remove BG)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Чистит лишние группы, скрытые маски и дробные координаты в иконках перед добавлением в библиотеку, снижая вес SVG-спрайтов на 40–60% и убирая баги перекрашивания в коде.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Автодокументация спеки (EightShapes Specs / Dev Mode Annotations)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Автоматически генерирует карту анатомии компонента: все варианты, свойства, отступы, токены и состояния на одном аккуратном фрейме. Экономит 1–2 часа ручной разметки красными линиями на каждый компонент дизайн-системы.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-24">Практическое задание: идеальная передача страницы в Dev Mode</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 24 · 35 минут</div>
        <h3 style="margin-top:0;">Подготовьте экран к передаче в разработку с нулём вопросов в чате</h3>
        <p>Возьмите готовый экран из Модуля 05, прогоните его через линтер и оформите полноценную секцию для Dev Mode с крайними состояниями и поведенческими заметками.</p>
        <ul class="checklist" data-checklist-id="l24-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Экран вынесен на страницу <code>01 · Ready for Dev</code>, обёрнут в Section и помечен статусом <code>Ready for Dev</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Все слои переименованы (можно через Figma AI Rename Layers) — ни одного <code>Frame 391</code> или <code>Rectangle 14</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Прогнан Design Lint: 0 отвязанных HEX-цветов, все отступы и радиусы привязаны к Variables.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Рядом с основным экраном показаны крайние состояния: <code>Loading (Skeleton)</code>, <code>Error</code>, <code>Empty</code> и длинный текст.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>В Dev Mode добавлены минимум 3 аннотации поведения (валидация, клик, скролл/обрезка) и ссылка на задачу в трекере.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Для одного ключевого компонента написан маппинг пропсов в стиле Code Connect (<code>variant</code>, <code>size</code>, <code>disabled</code>).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-24">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 24</div>
            <div class="widget-subtitle">Проверьте знание Figma AI, Dev Mode, Code Connect и стандартов передачи макета</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset24">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer24"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Dev Mode + Code Connect Simulator */
    const dmArtboard = rootEl.querySelector('#dmArtboard24');
    const dmInspector = rootEl.querySelector('#dmInspector24');
    const dmModeBtns = rootEl.querySelectorAll('[data-dm-mode24]');
    const dmStackBtns = rootEl.querySelectorAll('[data-dm-stack24]');

    const dmState = { mode: 'cc', stack: 'react', selected: 'button' };

    const elements = {
      card: {
        name: 'OrderCard',
        figmaNode: '❖ DS / Card (padding=md, elevation=sm)',
        dims: 'Fill × Hug (308 × 236 px)',
        tokens: ['surface.card (#FFFFFF)', 'border.subtle (#E2E6EF)', 'radius.card (14px)', 'space.cardPadding (16px)'],
        rawCss: `.order-card {\n  position: relative;\n  width: 308px;\n  height: 236px;\n  background: #FFFFFF;\n  border: 1px solid #E2E6EF;\n  border-radius: 14px;\n  padding: 16px;\n}`,
        cc: {
          react: `import { Card } from '@ds/react';\n\n<Card padding="md" elevation="sm" status="ready">\n  {children}\n</Card>`,
          vue: `<script setup>\nimport { DsCard } from '@ds/vue';\n</script>\n\n<DsCard padding="md" elevation="sm">\n  <slot />\n</DsCard>`,
          swift: `DSCard(padding: .md, elevation: .sm) {\n  content\n}`
        },
        note: 'Аннотация: на ширине < 360 px padding переключается на token space.3 (12 px).'
      },
      badge: {
        name: 'StatusBadge',
        figmaNode: '❖ DS / Badge (tone=emerald, size=sm)',
        dims: 'Hug × 22 px (106 × 22 px)',
        tokens: ['emerald.surface (#EAFBF5)', 'emerald.text (#0B7A62)', 'radius.full (999px)'],
        rawCss: `.badge-491 {\n  display: inline-flex;\n  width: 106px;\n  height: 22px;\n  background: #EAFBF5;\n  color: #0B7A62;\n  border-radius: 999px;\n  font-size: 11px;\n}`,
        cc: {
          react: `import { Badge } from '@ds/react';\n\n<Badge tone="success" size="sm">\n  Готов к оплате\n</Badge>`,
          vue: `<DsBadge tone="success" size="sm">\n  Готов к оплате\n</DsBadge>`,
          swift: `DSBadge("Готов к оплате", tone: .success, size: .sm)`
        },
        note: 'Аннотация: не фиксировать width — текст локализуется до 20 символов.'
      },
      input: {
        name: 'PromoInput',
        figmaNode: '❖ DS / Input (size=md, state=default, showClear=true)',
        dims: 'Fill × 40 px (276 × 40 px)',
        tokens: ['surface.input (#FAF9F7)', 'border.strong (#CECAC0)', 'radius.sm (8px)', 'space.3 (12px)'],
        rawCss: `.rect-input-12 {\n  width: 276px;\n  height: 40px;\n  border: 1px solid #CECAC0;\n  border-radius: 8px;\n  padding-left: 12px;\n}`,
        cc: {
          react: `import { TextField } from '@ds/react';\n\n<TextField\n  label="Промокод"\n  placeholder="SAVE15"\n  size="md"\n  clearable\n  error={promoError}\n/>`,
          vue: `<DsTextField\n  v-model="promo"\n  label="Промокод"\n  placeholder="SAVE15"\n  size="md"\n  clearable\n/>`,
          swift: `DSTextField(\n  "Промокод",\n  text: $promo,\n  size: .md,\n  isClearable: true\n)`
        },
        note: 'Аннотация: валидация по blur и Enter; при неверном коде переводить в state="error" без очистки ввода.'
      },
      button: {
        name: 'PrimaryButton',
        figmaNode: '❖ DS / Button (variant=primary, size=lg, loading=false)',
        dims: 'Fill × 44 px (276 × 44 px)',
        tokens: ['accent.primary (#3B49DF)', 'text.onAccent (#FFFFFF)', 'radius.md (10px)', 'space.4 (16px)'],
        rawCss: `.frame-8421 {\n  display: flex;\n  width: 276px;\n  height: 44px;\n  background: #3B49DF;\n  border-radius: 10px;\n  color: #FFFFFF;\n  font-weight: 700;\n}`,
        cc: {
          react: `import { Button } from '@ds/react';\n\n<Button\n  variant="primary"\n  size="lg"\n  fullWidth\n  loading={isSubmitting}\n  onClick={handlePay}\n>\n  Оплатить 2 990 ₽\n</Button>`,
          vue: `<DsButton\n  variant="primary"\n  size="lg"\n  block\n  :loading="isSubmitting"\n  @click="handlePay"\n>\n  Оплатить 2 990 ₽\n</DsButton>`,
          swift: `DSButton("Оплатить 2 990 ₽", variant: .primary, size: .lg, isLoading: isSubmitting) {\n  handlePay()\n}`
        },
        note: 'Аннотация: блокировать повторный клик во время запроса (loading=true, ширина не прыгает).'
      }
    };

    function renderDevModeSim() {
      if (!dmArtboard || !dmInspector) return;
      const sel = dmState.selected;
      const item = elements[sel];

      const outline = (key) =>
        sel === key
          ? 'outline:2px solid var(--emerald); outline-offset:3px; box-shadow:0 0 0 4px var(--emerald-soft);'
          : 'outline:1px dashed transparent;';

      dmArtboard.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="mono" style="font-size:11px; color:var(--emerald); font-weight:700;">● Ready for Dev</span>
          <span class="mono" style="font-size:11px; color:var(--text-muted);">Кликните элемент</span>
        </div>
        <div data-dm-el24="card" style="padding:14px; border-radius:12px; border:1px solid var(--border); background:var(--bg); cursor:pointer; ${outline('card')}">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:14px;">Заказ #4829</strong>
            <span data-dm-el24="badge" class="badge badge-emerald" style="cursor:pointer; ${outline('badge')}">Готов к оплате</span>
          </div>
          <div style="font-size:12.5px; color:var(--text-secondary); margin-bottom:10px;">
            Подписка Pro · 12 месяцев
          </div>
          <div data-dm-el24="input" style="height:38px; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); padding:0 12px; display:flex; align-items:center; justify-content:space-between; font-size:12.5px; color:var(--text-muted); margin-bottom:12px; cursor:pointer; ${outline('input')}">
            <span>Промокод SAVE15</span>
            <span class="mono" style="font-size:11px;">×</span>
          </div>
          <button type="button" data-dm-el24="button" class="btn btn-primary" style="width:100%; justify-content:center; ${outline('button')}">
            Оплатить 2 990 ₽
          </button>
        </div>
      `;

      dmArtboard.querySelectorAll('[data-dm-el24]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          dmState.selected = el.dataset.dmEl24;
          renderDevModeSim();
        });
      });

      const codeText = dmState.mode === 'cc' ? item.cc[dmState.stack] : item.rawCss;
      const modeBadge =
        dmState.mode === 'cc'
          ? `<span class="badge badge-emerald">Code Connect · ${dmState.stack.toUpperCase()}</span>`
          : `<span class="badge badge-amber">Сырой CSS (без Code Connect)</span>`;

      dmInspector.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <strong class="mono" style="font-size:13px; color:var(--text);">${item.figmaNode}</strong>
            ${modeBadge}
          </div>
          <div style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">
            Геометрия: <span class="mono" style="color:var(--text);">${item.dims}</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            ${item.tokens.map((t) => `<code style="font-size:11.5px;">${t}</code>`).join('')}
          </div>
          <pre style="margin:0 0 10px; padding:12px 14px; font-size:12px;"><code>${codeText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
          <div style="font-size:12.5px; color:var(--text-secondary); padding:8px 10px; border-radius:8px; background:var(--bg-subtle); border-left:3px solid var(--accent);">
            ${item.note}
          </div>
        </div>
      `;
    }

    dmModeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        dmState.mode = b.dataset.dmMode24;
        dmModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderDevModeSim();
      })
    );
    dmStackBtns.forEach((b) =>
      b.addEventListener('click', () => {
        dmState.stack = b.dataset.dmStack24;
        dmStackBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderDevModeSim();
      })
    );
    renderDevModeSim();

    /* 2. Ready for Dev Interactive Audit (5 hidden mines) */
    const auditTargets = rootEl.querySelectorAll('[data-audit24]');
    const auditList = rootEl.querySelector('#auditList24');
    const auditCounter = rootEl.querySelector('#auditCounter24');
    const auditReveal = rootEl.querySelector('#auditReveal24');
    const auditReset = rootEl.querySelector('#auditReset24');

    const auditIssues = {
      '1': {
        title: 'Черновики и финал смешаны на одной странице без статуса Ready for Dev',
        fix: 'Разделите Exploration и Ready for Dev на разные страницы, оберните финальные экраны в Section и включите статус Ready for Dev.'
      },
      '2': {
        title: 'Нарисован только Happy Path — нет Error, Loading и длинного текста',
        fix: 'Добавьте рядом состояния загрузки (Skeleton/Spinner на кнопке), ошибки оплаты и стресс-тест на узкой ширине.'
      },
      '3': {
        title: 'Сырой слой Rectangle 492 без Auto Layout и отступ 13 px вне 8pt-сетки',
        fix: 'Соберите поле из компонента DS/Input на Auto Layout с отступом из переменной space.3 (12 px) и понятным именем слоя.'
      },
      '4': {
        title: 'Хардкод цвета #3B49DF вместо семантической переменной',
        fix: 'Привяжите заливку к переменной accent.primary (прогнав Design Lint), чтобы работали Dark Mode и брендинг.'
      },
      '5': {
        title: 'Отсутствуют аннотации поведения в Dev Mode',
        fix: 'Зафиксируйте в Dev Mode Annotations логику валидации промокода, блокировку повторного клика и сценарий при таймауте шлюза.'
      }
    };

    const foundSet = new Set();

    function renderAudit() {
      if (!auditList || !auditCounter) return;
      auditCounter.textContent = `Найдено: ${foundSet.size} / 5`;
      auditCounter.className = `badge ${foundSet.size === 5 ? 'badge-emerald' : 'badge-accent'}`;

      auditTargets.forEach((el) => {
        el.classList.toggle('found', foundSet.has(el.dataset.audit24));
      });

      auditList.innerHTML = Object.entries(auditIssues)
        .map(([id, info]) => {
          const isFound = foundSet.has(id);
          return `
            <div class="audit-finding-item ${isFound ? 'revealed' : ''}">
              ${
                isFound
                  ? `<strong>#${id} · ${info.title}.</strong> <span style="color:var(--text-secondary);">Как исправить: ${info.fix}</span>`
                  : `<span style="color:var(--text-muted);">Дефект #${id} — кликните по проблемной зоне на макете выше</span>`
              }
            </div>
          `;
        })
        .join('');
    }

    auditTargets.forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.audit24;
        const already = foundSet.has(id);
        foundSet.add(id);
        renderAudit();
        if (!already && foundSet.size === 5) {
          helpers.showToast('Все 5 дефектов передачи найдены!');
        }
      });
    });
    if (auditReveal) {
      auditReveal.addEventListener('click', () => {
        Object.keys(auditIssues).forEach((k) => foundSet.add(k));
        renderAudit();
      });
    }
    if (auditReset) {
      auditReset.addEventListener('click', () => {
        foundSet.clear();
        renderAudit();
      });
    }
    renderAudit();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(rootEl.querySelector('#quizContainer24'), rootEl.querySelector('#quizReset24'), [
      {
        q: '1. Что именно меняет подключение Figma Code Connect для фронтенд- и мобильных разработчиков?',
        options: [
          'Автоматически деплоит сайт прямо из Figma в продакшн.',
          'Вместо сырого автогенерируемого CSS показывает реальные сниппеты, импорты и пропсы компонентов из кодовой базы команды.',
          'Заменяет Git и code review.',
          'Отключает Figma Variables в Dev Mode.'
        ],
        answer: 1,
        explanation:
          'Code Connect связывает компонент Figma с реальным компонентом репозитория (React/Vue/SwiftUI/Compose), чтобы разработчики переиспользовали дизайн-систему, а не копировали сырой CSS.'
      },
      {
        q: '2. Вы решили почистить слои с помощью Figma AI Rename Layers. Где запускать эту функцию опасно без проверки?',
        options: [
          'На локальном экране фичи перед передачей в Dev Mode.',
          'Внутри опубликованного Main-компонента с множеством Variants — переименование слоёв может сломать сохранение Overrides во всех файлах продукта.',
          'На странице Exploration с черновиками.',
          'На обложке файла Cover.'
        ],
        answer: 1,
        explanation:
          'Overrides привязаны к именам слоёв внутри Main-компонента. Автоматическое переименование внутри библиотечного компонента способно сбросить тексты и иконки у десятков экранов.'
      },
      {
        q: '3. Зачем в Dev Mode использовать инструмент Compare Changes на секции со статусом Ready for Dev?',
        options: [
          'Чтобы сравнить производительность браузера.',
          'Чтобы разработчик и QA видели точный визуальный diff между прошлой и новой версией экрана, а не искали правки «на глаз».',
          'Чтобы автоматически перевести макет на английский.',
          'Чтобы объединить две страницы в одну.'
        ],
        answer: 1,
        explanation:
          'Compare Changes показывает историю изменений конкретного фрейма (наложение и бок о бок), снимая риск пропустить мелкую правку после ревью.'
      },
      {
        q: '4. Дизайнер сгенерировал экран через Figma AI First Draft и сразу пометил его Ready for Dev. Какая главная проблема ждёт команду?',
        options: [
          'В Dev Mode не откроется страница.',
          'В сгенерированном фрейме окажутся несвязанные локальные слои, жёсткие HEX-цвета и чужие отступы вместо компонентов и токенов дизайн-системы.',
          'Figma заблокирует экспорт PNG.',
          'Увеличится время работы Spring-анимации.'
        ],
        answer: 1,
        explanation:
          'First Draft хорош для быстрого поиска идеи, но перед передачей макет нужно пересобрать на библиотечных компонентах и Variables команды.'
      },
      {
        q: '5. Какой минимальный набор проверок нужно пройти до постановки статуса Ready for Dev?',
        options: [
          'Только проверить орфографию заголовка.',
          'Отделить финал на чистой странице, прогнать линтер токенов, добавить крайние состояния (Loading/Error/Empty) и оставить аннотации поведения в Dev Mode.',
          'Экспортировать все экраны в PDF и положить в папку.',
          'Сделать Detach всех компонентов, чтобы разработчик видел внутренние слои.'
        ],
        answer: 1,
        explanation:
          'Ready for Dev означает, что разработчик получает привязанные токены, все состояния, живые компоненты (без Detach) и ясное описание поведения.'
      },
      {
        q: '6. Какую задачу решает линтер макетов (например, Design Lint) в пайплайне команды?',
        options: [
          'Генерирует иллюстрации вместо дизайнера.',
          'Автоматически находит хардкодные цвета, случайные отступы и отвязанные стили текста до того, как они попадут в код.',
          'Сжимает память браузера в 10 раз.',
          'Преобразует прототип Figma в приложение iOS.'
        ],
        answer: 1,
        explanation:
          'Линтер работает как ESLint для макетов: за секунды подсвечивает все места, где дизайнер случайно оставил сырое значение вместо переменной или стиля.'
      }
    ]);
  }
};
