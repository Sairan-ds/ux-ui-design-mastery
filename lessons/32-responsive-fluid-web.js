window.UX_LESSONS['32-responsive-fluid-web'] = {
  lead: 'У пользователей больше нет «трёх экранов» 1440, 768 и 375 px — есть сплит-скрины, складные телефоны, масштабирование браузера 125% и узкие сайдбары на широких мониторах. Учимся описывать адаптив правилами: Container Queries, `clamp()` и независимость от hover.',
  html: `
    <section class="lesson-section">
      <h2 id="responsive-adaptive-fluid">От трёх артбордов к алгоритмическому вебу</h2>
      <p>Ещё недавно передача макета в разработку выглядела так: дизайнер рисовал три статичных фрейма — Desktop 1440, Tablet 768 и Mobile 375 — и надеялся, что между ними «разработчик как-нибудь догадается». На практике при ширине окна 1120 px (обычный ноутбук с масштабом 125%) шапка ломалась в две строки, а карточки вытягивались в узкие столбики.</p>
      <p>Сильный продуктовый дизайнер проектирует поведение, а не набор картинок. Разберём три подхода к вёрстке и их место в 2026 году:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Подход</th>
              <th>Как работает</th>
              <th>Плюсы и границы применимости</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Adaptive (Адаптивный)</strong></td>
              <td>Жёсткие фиксированные макеты под конкретные ширины, резкий перескок на брейкпоинте.</td>
              <td>Прост для редких спецпроектов, но разваливается на нестандартных ширинах и сплит-экранах.</td>
            </tr>
            <tr>
              <td><strong>Responsive (Отзывчивый)</strong></td>
              <td>Резиновая сетка в процентах/фракциях + брейкпоинты <code class="mono">@media</code> для смены числа колонок.</td>
              <td>Рабочий стандарт для каркаса страницы (Page Shell: сайдбар, шапка, основная область).</td>
            </tr>
            <tr>
              <td><strong>Fluid &amp; Intrinsic (Флюидный / Компонентный)</strong></td>
              <td>Алгоритмы CSS Grid (<code class="mono">repeat(auto-fit, minmax())</code>), <code class="mono">clamp()</code> и <strong>Container Queries</strong>.</td>
              <td>Компонент сам подстраивается под доступное место. Минимум брейкпоинтов, максимум устойчивости в дизайн-системах.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Правило разделения ответственности</div>
        <p>Используйте <strong>Media Queries</strong> для макро-раскладки всей страницы (показать боковое меню или спрятать в бургер), а <strong>Container Queries</strong> — для микро-раскладки отдельных компонентов (карточек, виджетов, фильтров), которые могут жить и в главной ленте, и в узкой правой колонке.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="container-queries-lab">CSS Container Queries против Media Queries</h2>
      <p>Классическая проблема дизайн-систем: вы собрали красивую карточку товара. На мобильном (окно 375 px) она вертикальная, на десктопе (окно 1440 px) — горизонтальная. Затем продакт просит поставить <em>ту же самую карточку</em> в узкий сайдбар рекомендаций шириной 280 px на десктопном экране 1440 px.</p>
      <p>Если карточка опирается на <strong>Media Query</strong> (<code class="mono">@media (min-width: 1024px)</code>), браузер видит ширину окна 1440 px и принудительно рисует горизонтальную вёрстку внутри щели 280 px — картинка сжимается в полоску, заголовок ломается по одной букве на строку. <strong>Container Query</strong> (<code class="mono">@container (min-width: 480px)</code>) смотрит на ширину родительского блока: в сайдбаре 280 px карточка сама становится вертикальной, а в основной колонке 620 px — горизонтальной.</p>

      <div class="widget-card" id="cqLabWidget32">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой симулятор: Container Queries vs Media Queries</div>
            <div class="widget-subtitle">Окно браузера зафиксировано на Desktop 1440 px. Двигайте ширину контейнера от 240 до 720 px и сравните поведение карточки</div>
          </div>
          <div class="pill-toggle-group" id="cqModeGroup32">
            <button type="button" class="pill-toggle active" data-cqmode32="container">Container Query (@container)</button>
            <button type="button" class="pill-toggle" data-cqmode32="media">Media Query (@media 1440px)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:16px;">
            <div class="control-group">
              <div class="control-label">
                <span>Ширина контейнера карточки</span>
                <span class="control-value" id="cqWidthVal32">560 px</span>
              </div>
              <input type="range" id="cqWidthRange32" min="240" max="720" step="10" value="560" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Пресеты расположения на странице</span>
                <span class="control-value" id="cqSlotVal32">Основная лента</span>
              </div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle" data-cqpreset32="260">Сайдбар (260px)</button>
                <button type="button" class="pill-toggle" data-cqpreset32="420">Колонка (420px)</button>
                <button type="button" class="pill-toggle active" data-cqpreset32="560">Лента (560px)</button>
                <button type="button" class="pill-toggle" data-cqpreset32="700">Широкий (700px)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="cqStage32" style="padding:22px; overflow-x:auto;"></div>
          <div class="metrics-strip" id="cqMetrics32"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="fluid-typography-clamp">Флюидная типографика и отступы через <code class="mono">clamp()</code></h2>
      <p>Вместо того чтобы вручную задавать 4 размера заголовка H1 на четырёх брейкпоинтах (24 px → 28 px → 36 px → 44 px), современный CSS использует функцию <code class="mono">clamp(MIN, PREFERRED, MAX)</code>. Она ограничивает размер снизу и сверху, а между ними плавно масштабирует его по ширине вьюпорта.</p>
      <p>Критическое правило доступности (WCAG 1.4.4 Resize Text): в среднем параметре <code class="mono">PREFERRED</code> <strong>никогда не пишите чистые <code class="mono">vw</code></strong> (например, <code class="mono">4vw</code>), иначе при увеличении шрифта в браузере на 200% текст перестанет расти. Всегда прибавляйте <code class="mono">rem</code> (например, <code class="mono">clamp(1.5rem, 1.05rem + 2.1vw, 3rem)</code>) — тогда и резиновость работает, и зум пользователя уважается.</p>

      <div class="widget-card" id="clampLabWidget32">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор флюидной типографики <code class="mono">clamp()</code></div>
            <div class="widget-subtitle">Задайте минимальный и максимальный кегль (для 360–1440 px) и проверьте живой рендер на любой ширине окна</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-clpreset32="h1">H1 (26→48)</button>
            <button type="button" class="pill-toggle" data-clpreset32="h2">H2 (20→32)</button>
            <button type="button" class="pill-toggle" data-clpreset32="body">Lead (15→20)</button>
            <button type="button" class="btn btn-sm btn-primary" id="copyClampBtn32">Скопировать CSS</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:16px;">
            <div class="control-group">
              <div class="control-label">
                <span>Минимум (при ≤ 360 px)</span>
                <span class="control-value" id="clMinVal32">26 px</span>
              </div>
              <input type="range" id="clMinRange32" min="14" max="36" step="1" value="26" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Максимум (при ≥ 1440 px)</span>
                <span class="control-value" id="clMaxVal32">48 px</span>
              </div>
              <input type="range" id="clMaxRange32" min="18" max="72" step="1" value="48" />
            </div>
            <div class="control-group" style="grid-column: 1 / -1;">
              <div class="control-label">
                <span>Симуляция ширины экрана (Viewport Width)</span>
                <span class="control-value" id="clVpVal32">900 px</span>
              </div>
              <input type="range" id="clVpRange32" min="320" max="1600" step="10" value="900" />
            </div>
          </div>

          <div class="studio-canvas" id="clampPreview32" style="padding:22px;"></div>
          <div class="metrics-strip" id="clampMetrics32"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="transformation-pointer-continuity">Трансформация сложных узлов, тач против мыши и кросс-девайс</h2>
      <p>Легко адаптировать лендинг из трёх абзацев. Сложность начинается на реальных продуктовых экранах: фильтрах, 12-колоночных таблицах, наведении курсора и переходах между телефоном и ноутбуком.</p>

      <h3>1. Четыре рабочих паттерна трансформации</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Элемент на Desktop</th>
              <th>Как трансформировать на Mobile</th>
              <th>Чего избегать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Левый сайдбар фильтров (280 px)</strong></td>
              <td>Кнопка «Фильтры (3)» + Bottom Sheet или полноэкранный Drawer с кнопкой «Показать 142 товара».</td>
              <td>Высыпать 18 чекбоксов над каталогом — пользователю придётся листать 3 экрана до первого товара.</td>
            </tr>
            <tr>
              <td><strong>Таблица данных (8–12 колонок)</strong></td>
              <td>Для сравнения строк — горизонтальный скролл с закреплённой (<code class="mono">position: sticky</code>) первой колонкой. Для каталога заказов — перестройка строки в компактную карточку.</td>
              <td>Сжимать 10 колонок в 360 px до нечитаемых обрывков слов.</td>
            </tr>
            <tr>
              <td><strong>Верхняя навигация (6 пунктов)</strong></td>
              <td>4 главных раздела в нижний Tab Bar (или 3 + «Ещё»), поиск и профиль в шапку.</td>
              <td>Прятать корзину или главную навигацию в бургер-меню в верхнем левом углу.</td>
            </tr>
            <tr>
              <td><strong>Единицы высоты <code class="mono">100vh</code></strong></td>
              <td>Использовать <code class="mono">100dvh</code> (dynamic viewport height), учитывающую выезжающую адресную строку Safari/Chrome.</td>
              <td>Фиксировать нижнюю кнопку через <code class="mono">100vh</code> — на iOS Safari её обрежет панель браузера.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>2. Мышь (<code class="mono">pointer: fine</code>) против пальца (<code class="mono">pointer: coarse</code>)</h3>
      <p>Не полагайтесь на ширину экрана, чтобы угадать, есть ли у человека мышь: iPad Pro 13" имеет десктопную ширину 1366 px, но управляется пальцем без наведения. В CSS для этого есть медиа-запрос <code class="mono">@media (hover: hover) and (pointer: fine)</code>:</p>
      <ul>
        <li><strong>Никогда не прячьте единственную кнопку действия в <code class="mono">:hover</code>:</strong> если кнопка удаления строки в таблице появляется только при наведении мыши, на планшете и телефоне она станет недоступной. На тач-устройствах оставляйте явную кнопку «⋯» или свайп.</li>
        <li><strong>Тултипы по наведению:</strong> на таче hover-тултип часто залипает или не открывается вовсе. Критичную пояснительную информацию выносите в короткую подпись под полем или раскрывайте по клику на иконку «ⓘ».</li>
      </ul>

      <h3>3. Кросс-девайс непрерывность сценария</h3>
      <p>По данным e-commerce и SaaS-аналитики, до 40% сложных покупок и настроек начинаются на телефоне, а заканчиваются на ноутбуке (или наоборот: на десктопе заполнили форму, а паспорт нужно сфотографировать камерой телефона). Закладывайте мостики между устройствами:</p>
      <ul>
        <li><strong>Синхронизация черновика и корзины</strong> в облаке сразу после авторизации, без кнопки «Сохранить».</li>
        <li><strong>QR-переход для шага с камерой / оплатой:</strong> на десктопе при верификации документов или оплате через СБП покажите QR-код, который перекинет ровно на этот шаг в телефоне, и обновите десктоп-экран в реальном времени.</li>
        <li><strong>Сквозные URL (Deep Links):</strong> фильтры, открытая вкладка и номер страницы должны храниться в адресной строке, чтобы ссылка из мессенджера открыла точно то же состояние на любом экране.</li>
      </ul>

      <div class="callout callout-staff">
        <div class="callout-title">Передача адаптива в разработку без 15 дублей макетов</div>
        <p>Вместо рисования 10 ширин каждой страницы соберите в Figma 2 эталонных экрана (360–390 px и 1440 px) и добавьте короткий блок <strong>«Спецификация поведения»</strong>: максимальная ширина контейнера, правило сетки (<code class="mono">minmax(280px, 1fr)</code>), пороги перестройки ключевых карточек (<code class="mono">@container</code>), формулы <code class="mono">clamp()</code> и поведение таблицы. Фронтенд-инженеры скажут вам огромное спасибо.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-32">Практическое задание: спецификация адаптива без лишних артбордов</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 32 · 40 минут</div>
        <h3 style="margin-top:0;">Опишите алгоритмическую адаптацию страницы маркетплейса на 4 ширинах</h3>
        <p>Возьмите страницу каталога маркетплейса (шапка, левая панель фильтров, сетка карточек, блок «Недавно смотрели» в узкой правой колонке и таблица сравнения характеристик). Подготовьте в Figma или текстовой спеке правила адаптации для ширин <strong>360, 768, 1024 и 1440+ px</strong>.</p>
        <ul class="checklist" data-checklist-id="l32-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Заданы правила перестройки сетки карточек (число колонок, min/max ширина карточки, gutter и внешние поля).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Для карточки товара описаны 2–3 состояния через Container Query (например, &lt; 360 px вертикальная, ≥ 480 px горизонтальная) — показано, как она ведёт себя в узком сайдбаре на 1440 px.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Подобраны 3 формулы флюидной типографики <code class="mono">clamp()</code> с использованием <code class="mono">rem + vw</code> (для H1, H2 и цены).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Описана трансформация панели фильтров (сайдбар → Bottom Sheet / Drawer со счётчиком активных фильтров) и таблицы сравнения (sticky-первая колонка).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Убрана зависимость от <code class="mono">:hover</code> для ключевых действий («В корзину», «В избранное», смена фото товара) на устройствах с <code class="mono">pointer: coarse</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Учтены системные высоты мобильных браузеров (<code class="mono">100dvh</code>) и сохранение активных фильтров в URL для пересылки между устройствами.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-32">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Fluid Layout, Container Queries и кросс-девайсу</div>
            <div class="widget-subtitle">Проверьте системное мышление в современной адаптивной вёрстке</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset32">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer32"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       Widget 1: Container Queries vs Media Queries Simulator
       ====================================================================== */
    const cqModeBtns = rootEl.querySelectorAll('[data-cqmode32]');
    const cqPresetBtns = rootEl.querySelectorAll('[data-cqpreset32]');
    const cqRange = rootEl.querySelector('#cqWidthRange32');
    const cqWidthVal = rootEl.querySelector('#cqWidthVal32');
    const cqSlotVal = rootEl.querySelector('#cqSlotVal32');
    const cqStage = rootEl.querySelector('#cqStage32');
    const cqMetrics = rootEl.querySelector('#cqMetrics32');

    const cqState = {
      mode: 'container',
      width: 560
    };

    function getSlotName(w) {
      if (w <= 300) return 'Узкий сайдбар';
      if (w <= 460) return 'Колонка сетки';
      if (w <= 620) return 'Основная лента';
      return 'Широкий промо-блок';
    }

    function renderCQ() {
      if (!cqStage || !cqMetrics) return;
      const w = cqState.width;
      if (cqWidthVal) cqWidthVal.textContent = `${w} px`;
      if (cqSlotVal) cqSlotVal.textContent = getSlotName(w);

      const isContainer = cqState.mode === 'container';
      let cardVariant = 'horizontal';
      let brokenMedia = false;

      if (isContainer) {
        if (w < 380) cardVariant = 'compact';
        else if (w < 500) cardVariant = 'vertical';
        else cardVariant = 'horizontal';
      } else {
        // Media query checks viewport (1440px) -> always forces horizontal!
        cardVariant = 'horizontal';
        brokenMedia = w < 460;
      }

      const isHorizontal = cardVariant === 'horizontal';
      const isCompact = cardVariant === 'compact';

      const cardHTML = isHorizontal
        ? `
          <div style="display:flex; gap:${brokenMedia ? '8px' : '16px'}; align-items:stretch; background:var(--surface); border:1px solid ${brokenMedia ? 'var(--rose)' : 'var(--border)'}; border-radius:14px; padding:${brokenMedia ? '10px' : '16px'}; box-shadow:var(--shadow-sm); overflow:hidden;">
            <div style="width:${brokenMedia ? '42%' : '180px'}; flex-shrink:0; border-radius:10px; background:linear-gradient(135deg, #2563eb, #7c3aed); display:flex; flex-direction:column; justify-content:space-between; padding:10px; color:#fff; min-height:132px;">
              <span style="font-size:10px; font-weight:700; background:rgba(255,255,255,0.2); padding:2px 7px; border-radius:99px; align-self:flex-start;">−18%</span>
              <span style="font-size:12px; font-weight:700;">🎧 Studio Pro</span>
            </div>
            <div style="flex:1; min-width:0; display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
              <div>
                <div style="font-size:11px; color:var(--text-muted); font-weight:600;">Аудио · В наличии</div>
                <div style="font-size:${brokenMedia ? '12.5px' : '16px'}; font-weight:750; color:var(--text); line-height:1.25; margin-top:2px; ${brokenMedia ? 'word-break:break-word;' : ''}">Беспроводные наушники Studio ANC</div>
                <div style="font-size:${brokenMedia ? '11px' : '13px'}; color:var(--text-secondary); margin-top:4px; line-height:1.4;">Активное шумоподавление 48 дБ, до 40 часов работы, USB-C.</div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <span style="font-size:${brokenMedia ? '14px' : '18px'}; font-weight:800; color:var(--text);">18 990 ₽</span>
                <button type="button" class="btn btn-sm btn-primary" style="cursor:default; ${brokenMedia ? 'font-size:11px; padding:5px 8px;' : ''}">В корзину</button>
              </div>
            </div>
          </div>`
        : `
          <div style="display:flex; flex-direction:column; gap:${isCompact ? '10px' : '12px'}; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:${isCompact ? '12px' : '16px'}; box-shadow:var(--shadow-sm);">
            <div style="height:${isCompact ? '96px' : '130px'}; border-radius:10px; background:linear-gradient(135deg, #2563eb, #7c3aed); display:flex; justify-content:space-between; align-items:flex-start; padding:10px; color:#fff;">
              <span style="font-size:10.5px; font-weight:700; background:rgba(255,255,255,0.2); padding:2px 8px; border-radius:99px;">−18%</span>
              <span style="font-size:12px; font-weight:700;">🎧 Studio Pro</span>
            </div>
            <div>
              <div style="font-size:11px; color:var(--text-muted); font-weight:600;">Аудио · В наличии</div>
              <div style="font-size:${isCompact ? '14px' : '16px'}; font-weight:750; color:var(--text); line-height:1.28; margin-top:2px;">Беспроводные наушники Studio ANC</div>
              ${isCompact ? '' : '<div style="font-size:13px; color:var(--text-secondary); margin-top:5px; line-height:1.42;">Активное шумоподавление 48 дБ, до 40 часов работы, USB-C.</div>'}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding-top:4px;">
              <span style="font-size:${isCompact ? '16px' : '18px'}; font-weight:800; color:var(--text);">18 990 ₽</span>
              <button type="button" class="btn btn-sm btn-primary" style="cursor:default;">В корзину</button>
            </div>
          </div>`;

      const cssSnippet = isContainer
        ? `.card-slot { container-type: inline-size; }\n@container (min-width: 500px) { .product-card { flex-direction: row; } }\n@container (max-width: 379px) { .product-desc { display: none; } }`
        : `/* Ошибка: привязка к ширине ОКНА (1440px), а не контейнера (${w}px) */\n@media (min-width: 1024px) { .product-card { flex-direction: row; } }`;

      cqStage.innerHTML = `
        <div style="display:flex; flex-direction:column; align-items:center; gap:14px;">
          <div style="width:100%; max-width:${w}px; transition:max-width 0.12s; border:2px dashed ${brokenMedia ? 'var(--rose)' : 'var(--accent)'}; border-radius:16px; padding:12px; background:var(--bg-subtle); position:relative;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-family:var(--font-mono); font-size:11px; color:${brokenMedia ? 'var(--rose)' : 'var(--accent)'}; font-weight:700;">
              <span>Контейнер: ${w} px</span>
              <span>Окно браузера: 1440 px</span>
            </div>
            ${cardHTML}
          </div>
          <pre style="width:100%; margin:0; padding:12px 14px; border-radius:10px; background:var(--surface); border:1px solid var(--border); font-family:var(--font-mono); font-size:12px; line-height:1.5; color:var(--text-secondary); overflow-x:auto;"><code>${cssSnippet}</code></pre>
        </div>
      `;

      const layoutText =
        cardVariant === 'compact'
          ? 'Компактная вертикальная'
          : cardVariant === 'vertical'
          ? 'Вертикальная с описанием'
          : 'Горизонтальная строка';

      cqMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Текущая раскладка</div>
          <div class="metric-card-val" style="font-size:15px;">${layoutText}</div>
          <div class="metric-card-sub">${isContainer ? 'Реагирует на родителя' : 'Реагирует на окно 1440px'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Статус вёрстки</div>
          <div class="metric-card-val" style="color:${brokenMedia ? 'var(--rose)' : 'var(--emerald)'};">${brokenMedia ? 'Сломана!' : 'Чисто'}</div>
          <div class="metric-card-sub">${brokenMedia ? 'Текст и кнопка зажаты' : 'Воздух и читаемость в норме'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Пороги компонента</div>
          <div class="metric-card-val">380 / 500 px</div>
          <div class="metric-card-sub">Один компонент для всех мест</div>
        </div>
      `;
    }

    cqModeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        cqState.mode = b.dataset.cqmode32;
        cqModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderCQ();
      })
    );

    cqPresetBtns.forEach((b) =>
      b.addEventListener('click', () => {
        cqState.width = Number(b.dataset.cqpreset32);
        if (cqRange) cqRange.value = String(cqState.width);
        cqPresetBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderCQ();
      })
    );

    if (cqRange) {
      cqRange.addEventListener('input', () => {
        cqState.width = Number(cqRange.value);
        cqPresetBtns.forEach((x) => x.classList.toggle('active', Number(x.dataset.cqpreset32) === cqState.width));
        renderCQ();
      });
    }

    renderCQ();

    /* ======================================================================
       Widget 2: Fluid Typography clamp() Calculator
       ====================================================================== */
    const clMinRange = rootEl.querySelector('#clMinRange32');
    const clMaxRange = rootEl.querySelector('#clMaxRange32');
    const clVpRange = rootEl.querySelector('#clVpRange32');
    const clMinVal = rootEl.querySelector('#clMinVal32');
    const clMaxVal = rootEl.querySelector('#clMaxVal32');
    const clVpVal = rootEl.querySelector('#clVpVal32');
    const clPresets = rootEl.querySelectorAll('[data-clpreset32]');
    const copyClampBtn = rootEl.querySelector('#copyClampBtn32');
    const clampPreview = rootEl.querySelector('#clampPreview32');
    const clampMetrics = rootEl.querySelector('#clampMetrics32');

    const clState = { minPx: 26, maxPx: 48, vpPx: 900 };
    let lastFormula = '';

    function computeClamp(minPx, maxPx, vpPx) {
      const minVp = 360;
      const maxVp = 1440;
      const safeMax = Math.max(minPx + 2, maxPx);
      const slope = (safeMax - minPx) / (maxVp - minVp); // px per px
      const slopeVw = slope * 100;
      const interceptPx = minPx - slope * minVp;

      const minRem = (minPx / 16).toFixed(3).replace(/\.?0+$/, '');
      const maxRem = (safeMax / 16).toFixed(3).replace(/\.?0+$/, '');
      const interceptRem = (interceptPx / 16).toFixed(3).replace(/\.?0+$/, '');
      const vwStr = slopeVw.toFixed(2).replace(/\.?0+$/, '');

      const sign = Number(interceptRem) >= 0 ? '+' : '-';
      const absRem = Math.abs(Number(interceptRem));
      const formula = `clamp(${minRem}rem, ${absRem}rem ${sign === '+' ? '+' : '+'} ${vwStr}vw, ${maxRem}rem)`;
      const exactFormula =
        Number(interceptRem) >= 0
          ? `clamp(${minRem}rem, ${interceptRem}rem + ${vwStr}vw, ${maxRem}rem)`
          : `clamp(${minRem}rem, ${vwStr}vw - ${absRem}rem, ${maxRem}rem)`;

      const rawPx = slope * vpPx + interceptPx;
      const currentPx = Math.min(safeMax, Math.max(minPx, rawPx));
      const zone = vpPx <= minVp ? 'Зажат снизу (MIN)' : vpPx >= maxVp ? 'Зажат сверху (MAX)' : 'Плавный рост (Fluid)';

      return { formula: exactFormula, currentPx, safeMax, zone, minRem, maxRem };
    }

    function renderClamp() {
      if (!clampPreview || !clampMetrics) return;
      const { formula, currentPx, safeMax, zone } = computeClamp(clState.minPx, clState.maxPx, clState.vpPx);
      lastFormula = `font-size: ${formula};`;

      if (clMinVal) clMinVal.textContent = `${clState.minPx} px`;
      if (clMaxVal) clMaxVal.textContent = `${safeMax} px`;
      if (clVpVal) clVpVal.textContent = `${clState.vpPx} px`;

      const pctPos = Math.max(0, Math.min(100, ((clState.vpPx - 320) / (1600 - 320)) * 100));

      clampPreview.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div style="padding:18px 20px; border-radius:12px; background:var(--surface); border:1px solid var(--border); min-height:112px; display:flex; flex-direction:column; justify-content:center;">
            <div style="font-size:11px; font-family:var(--font-mono); color:var(--text-muted); margin-bottom:8px;">
              Превью при ширине окна ${clState.vpPx} px → итоговый кегль ${currentPx.toFixed(1)} px
            </div>
            <div style="font-size:${currentPx.toFixed(1)}px; font-weight:800; line-height:1.15; letter-spacing:-0.025em; color:var(--text); transition:font-size 0.08s;">
              Интерфейс подстраивается сам
            </div>
          </div>

          <div>
            <div style="position:relative; height:10px; border-radius:99px; background:var(--border); margin-bottom:6px;">
              <div style="position:absolute; left:3.1%; width:84.4%; top:0; bottom:0; border-radius:99px; background:var(--accent-soft); border:1px solid var(--accent-border);"></div>
              <div style="position:absolute; left:${pctPos}%; top:50%; transform:translate(-50%,-50%); width:14px; height:14px; border-radius:99px; background:var(--accent); border:2px solid #fff; box-shadow:0 1px 4px rgba(0,0,0,0.25);"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:11px; font-family:var(--font-mono); color:var(--text-muted);">
              <span>320 px (MIN)</span>
              <span>360 px — старт роста</span>
              <span>1440 px — потолок</span>
              <span>1600 px</span>
            </div>
          </div>

          <div style="padding:12px 14px; border-radius:10px; background:var(--surface); border:1px solid var(--border); font-family:var(--font-mono); font-size:13px; color:var(--accent); font-weight:650; overflow-x:auto;">
            ${lastFormula}
          </div>
        </div>
      `;

      clampMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Текущий кегль</div>
          <div class="metric-card-val">${currentPx.toFixed(1)} px</div>
          <div class="metric-card-sub">При viewport ${clState.vpPx} px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Режим функции</div>
          <div class="metric-card-val" style="font-size:15px;">${zone}</div>
          <div class="metric-card-sub">Диапазон 360–1440 px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">WCAG 1.4.4 Zoom</div>
          <div class="metric-card-val" style="color:var(--emerald);">Пройден ✓</div>
          <div class="metric-card-sub">rem + vw масштабируется</div>
        </div>
      `;
    }

    if (clMinRange) {
      clMinRange.addEventListener('input', () => {
        clState.minPx = Number(clMinRange.value);
        if (clState.maxPx <= clState.minPx + 2) {
          clState.maxPx = clState.minPx + 4;
          if (clMaxRange) clMaxRange.value = String(clState.maxPx);
        }
        renderClamp();
      });
    }
    if (clMaxRange) {
      clMaxRange.addEventListener('input', () => {
        clState.maxPx = Number(clMaxRange.value);
        if (clState.minPx >= clState.maxPx - 2) {
          clState.minPx = Math.max(14, clState.maxPx - 4);
          if (clMinRange) clMinRange.value = String(clState.minPx);
        }
        renderClamp();
      });
    }
    if (clVpRange) {
      clVpRange.addEventListener('input', () => {
        clState.vpPx = Number(clVpRange.value);
        renderClamp();
      });
    }

    const clampPresetValues = {
      h1: { min: 26, max: 48 },
      h2: { min: 20, max: 32 },
      body: { min: 15, max: 20 }
    };

    clPresets.forEach((b) =>
      b.addEventListener('click', () => {
        const p = clampPresetValues[b.dataset.clpreset32];
        if (!p) return;
        clState.minPx = p.min;
        clState.maxPx = p.max;
        if (clMinRange) clMinRange.value = String(p.min);
        if (clMaxRange) clMaxRange.value = String(p.max);
        clPresets.forEach((x) => x.classList.toggle('active', x === b));
        renderClamp();
      })
    );

    if (copyClampBtn) {
      copyClampBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastFormula).catch(() => {});
        }
        helpers.showToast(`Скопировано: ${lastFormula}`);
      });
    }

    renderClamp();

    /* ======================================================================
       Checklists & Quiz
       ====================================================================== */
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer32'),
      rootEl.querySelector('#quizReset32'),
      [
        {
          q: '1. Вы вставили карточку статьи из главной ленты в узкий правый сайдбар шириной 280 px на экране 1440 px, и карточка сломалась, пытаясь остаться горизонтальной. Что решит задачу архитектурно?',
          options: [
            'Сделать отдельную копию компонента «Card-Sidebar-Desktop» с дублированием кода',
            'Перевести внутреннюю перестройку карточки с @media на CSS Container Query (@container)',
            'Уменьшить шрифт всей страницы до 10 px',
            'Запретить сайдбары на десктопе'
          ],
          answer: 1,
          explanation: 'Container Query позволяет компоненту адаптироваться под ширину своего родительского контейнера независимо от общей ширины окна браузера.'
        },
        {
          q: '2. Почему в формуле флюидной типографики clamp(1.5rem, 4vw, 3rem) есть проблема доступности?',
          options: [
            'Браузеры не поддерживают clamp()',
            'Чистое значение 4vw в середине не реагирует на увеличение масштаба шрифта пользователя в браузере; нужно сочетать rem + vw',
            'Слишком большая разница между 1.5rem и 3rem',
            'clamp() работает только для отступов, но не для шрифтов'
          ],
          answer: 1,
          explanation: 'Добавление rem (например, 1rem + 2vw) гарантирует, что при 200% зуме текста в браузере шрифт действительно вырастет, как требует WCAG 1.4.4.'
        },
        {
          q: '3. В таблице заказов кнопка «Удалить строку» появляется только при наведении курсора (:hover). Чем это опасно в кросс-девайс вебе?',
          options: [
            'Ничем, на мобильных и планшетах :hover работает так же, как на мышке',
            'На устройствах с тач-вводом (pointer: coarse) — включая iPad Pro с шириной 1366 px — у пользователя нет наведения, и действие станет недоступным',
            'Свойство :hover замедляет загрузку шрифтов',
            'Это проблема только для пользователей Safari на macOS'
          ],
          answer: 1,
          explanation: 'Ширина экрана не определяет тип ввода. Критические действия обязаны быть доступны без hover — через явную иконку или меню при pointer: coarse.'
        },
        {
          q: '4. На мобильном Safari нижняя закреплённая кнопка «Оформить заказ» внутри блока высотой 100vh частично обрезается панелью браузера. Какая современная единица CSS решает проблему?',
          options: [
            '100px',
            '100dvh (dynamic viewport height)',
            '100vw',
            '100rem'
          ],
          answer: 1,
          explanation: 'Единица dvh динамически подстраивается под появление и скрытие адресной строки и нижней панели мобильных браузеров.'
        },
        {
          q: '5. Как лучше адаптировать финансовую таблицу из 9 колонок для экрана шириной 360 px, если пользователю важно сравнивать числа по строкам?',
          options: [
            'Сжать все 9 колонок в 360 px, уменьшив шрифт до 7 px',
            'Скрыть 7 колонок без возможности их увидеть',
            'Сделать горизонтальный скролл таблицы с закреплённой (sticky) первой колонкой названия и визуальным индикатором прокрутки',
            'Превратить таблицу в картинку PNG'
          ],
          answer: 2,
          explanation: 'Sticky-первая колонка сохраняет контекст строки при горизонтальной прокрутке и оставляет возможность сравнивать столбцы чисел.'
        },
        {
          q: '6. Какой подход лучше всего описывает грамотную передачу адаптива в разработку?',
          options: [
            'Нарисовать 12 статичных артбордов для всех моделей iPhone и Samsung',
            'Передать 2 опорных макета (Mobile и Desktop) плюс чёткую спецификацию правил: сетка, пороги @container, формулы clamp() и трансформация сложных блоков',
            'Сделать только Desktop 1440 и написать «мобилку сделайте как-нибудь сами»',
            'Зафиксировать все ширины в пикселях и запретить масштабирование'
          ],
          answer: 1,
          explanation: 'Правила поведения покрывают бесконечное число промежуточных ширин и сплит-скринов, избавляя команду от хаоса между брейкпоинтами.'
        }
      ]
    );
  }
};
