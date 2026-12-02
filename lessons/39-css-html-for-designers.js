window.UX_LESSONS['39-css-html-for-designers'] = {
  lead: 'Дизайнеру не нужно писать серверную логику, но понимание DOM, блочной модели, Flexbox, CSS Grid и токенов избавляет от «нереализуемых» макетов, экономит часы на согласованиях и позволяет говорить с фронтендом на одном языке.',
  html: `
    <section class="lesson-section">
      <h2 id="semantic-html-39">Семантический HTML и блочная модель: почему &lt;button&gt; не равен &lt;div onclick&gt;</h2>
      <p>В Figma прямоугольник с текстом внутри может изображать кнопку, ссылку, вкладку или карточку. В браузере каждый элемент — узел дерева DOM со встроенным поведением, клавиатурным управлением и ролью для программ экранного доступа. Когда вместо нативных тегов вёрстку собирают из голых <code>&lt;div&gt;</code>, команда вручную переписывает то, что браузер даёт бесплатно, и почти всегда забывает о половине сценариев.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Элемент интерфейса</th>
              <th>Правильный HTML-тег</th>
              <th>Что ломается, если сверстать на <code>&lt;div&gt;</code></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Действие на странице (сохранить, открыть модалку)</td>
              <td><code>&lt;button type="button"&gt;</code></td>
              <td>Пропадает фокус по <code>Tab</code>, нажатие <code>Enter</code> и <code>Space</code>, состояние <code>disabled</code> и объявление роли в VoiceOver/NVDA.</td>
            </tr>
            <tr>
              <td>Переход по адресу или якорю</td>
              <td><code>&lt;a href="..."&gt;</code></td>
              <td>Нельзя открыть в новой вкладке (<code>Cmd/Ctrl+Click</code>), скопировать адрес ссылки, увидеть URL при наведении.</td>
            </tr>
            <tr>
              <td>Поле формы и подпись</td>
              <td><code>&lt;label for="..."&gt;</code> + <code>&lt;input&gt;</code></td>
              <td>Клик по подписи не ставит курсор в поле (теряется площадь цели по закону Фиттса), скринридер читает «поле ввода без названия».</td>
            </tr>
            <tr>
              <td>Диалоговое окно поверх страницы</td>
              <td><code>&lt;dialog&gt;</code> (или ARIA-диалог с focus trap)</td>
              <td>Фокус убегает под подложку, кнопка <code>Esc</code> не закрывает окно, скролл страницы продолжает крутиться на фоне.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Блочная модель (Box Model): где прячутся лишние пиксели</h3>
      <p>Каждый блок в CSS состоит из четырёх слоёв: содержимого (<code>content</code>), внутренних полей (<code>padding</code>), границы (<code>border</code>) и внешних отступов (<code>margin</code>). По умолчанию в CSS работает устаревший режим <code>box-sizing: content-box</code>: если задать кнопке ширину <code>200px</code> и <code>padding: 16px</code>, её реальная ширина станет <code>232px</code>. В Figma фрейм ведёт себя иначе — как <code>box-sizing: border-box</code>, где <code>padding</code> и <code>border</code> включены в заданный размер. Именно поэтому все современные проекты сбрасывают расчёт в <code>border-box</code> с первой строчки стилей.</p>

      <div class="callout callout-staff">
        <div class="callout-title">Мышление Design Engineer</div>
        <p>Когда вы рисуете макет, сразу различайте «переход» (<code>&lt;a&gt;</code>) и «действие» (<code>&lt;button&gt;</code>), не вешайте клик на всю карточку, внутри которой уже лежит кнопка «Удалить» (вложенные интерактивные элементы запрещены спецификацией HTML), и проверяйте, как блок поведёт себя при увеличении шрифта браузера до 200%.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="flexbox-grid-39">Flexbox и CSS Grid: прямая параллель с Figma Auto Layout</h2>
      <p>Figma Auto Layout создавался поверх модели <strong>CSS Flexbox</strong>. Разница лишь в терминах: то, что в Figma называется <em>Hug contents</em>, в CSS пишется как <code>width: fit-content</code> (или естественный размер без растягивания), а <em>Fill container</em> — это <code>flex: 1 1 0%</code> (или <code>width: 100%</code> по поперечной оси). Когда нужна строгая двумерная сетка с выравниванием и по строкам, и по колонкам (каталог товаров, дашборд, галерея), вместо вложенных Flex-контейнеров используют <strong>CSS Grid</strong> — в Figma его аналог появился вместе с Grid-режимом Auto Layout.</p>

      <div class="widget-card" id="layoutLab39">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живая песочница: Flexbox + CSS Grid ↔ Figma Auto Layout</div>
            <div class="widget-subtitle">Меняйте свойства раскладки и ширину контейнера — смотрите живой рендер, CSS-код и настройки Figma</div>
          </div>
          <div class="pill-toggle-group" id="layoutModeToggle39">
            <button type="button" class="pill-toggle active" data-mode="flex">Flexbox</button>
            <button type="button" class="pill-toggle" data-mode="grid">CSS Grid</button>
          </div>
        </div>
        <div class="widget-body">
          <div id="flexControls39" class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>flex-direction</span><span class="control-value" id="flexDirVal39">row</span></div>
              <div class="pill-toggle-group" id="flexDirGroup39">
                <button type="button" class="pill-toggle active" data-val="row">row</button>
                <button type="button" class="pill-toggle" data-val="column">column</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>justify-content</span><span class="control-value" id="flexJustifyVal39">space-between</span></div>
              <div class="pill-toggle-group" id="flexJustifyGroup39">
                <button type="button" class="pill-toggle" data-val="flex-start">start</button>
                <button type="button" class="pill-toggle" data-val="center">center</button>
                <button type="button" class="pill-toggle active" data-val="space-between">between</button>
                <button type="button" class="pill-toggle" data-val="flex-end">end</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>align-items</span><span class="control-value" id="flexAlignVal39">center</span></div>
              <div class="pill-toggle-group" id="flexAlignGroup39">
                <button type="button" class="pill-toggle" data-val="stretch">stretch</button>
                <button type="button" class="pill-toggle" data-val="flex-start">start</button>
                <button type="button" class="pill-toggle active" data-val="center">center</button>
                <button type="button" class="pill-toggle" data-val="flex-end">end</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>flex-wrap</span><span class="control-value" id="flexWrapVal39">wrap</span></div>
              <div class="pill-toggle-group" id="flexWrapGroup39">
                <button type="button" class="pill-toggle active" data-val="wrap">wrap</button>
                <button type="button" class="pill-toggle" data-val="nowrap">nowrap</button>
              </div>
            </div>
          </div>

          <div id="gridControls39" class="controls-grid" style="display:none;">
            <div class="control-group" style="grid-column: span 2;">
              <div class="control-label"><span>grid-template-columns</span><span class="control-value" id="gridColsVal39">repeat(auto-fit, minmax(150px, 1fr))</span></div>
              <div class="pill-toggle-group" id="gridColsGroup39">
                <button type="button" class="pill-toggle active" data-val="repeat(auto-fit, minmax(150px, 1fr))">auto-fit (адаптив)</button>
                <button type="button" class="pill-toggle" data-val="repeat(3, 1fr)">3 равные (1fr)</button>
                <button type="button" class="pill-toggle" data-val="2fr 1fr">2fr 1fr (асимметрия)</button>
                <button type="button" class="pill-toggle" data-val="120px 1fr">Sidebar + Fluid</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>align-items</span><span class="control-value" id="gridAlignVal39">stretch</span></div>
              <div class="pill-toggle-group" id="gridAlignGroup39">
                <button type="button" class="pill-toggle active" data-val="stretch">stretch</button>
                <button type="button" class="pill-toggle" data-val="start">start</button>
                <button type="button" class="pill-toggle" data-val="center">center</button>
              </div>
            </div>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Отступ (gap)</span><span class="control-value" id="layoutGapVal39">12 px</span></div>
              <input type="range" id="layoutGapRange39" min="0" max="32" step="4" value="12" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Ширина контейнера (проверка адаптива)</span><span class="control-value" id="layoutWidthVal39">100% (640 px)</span></div>
              <input type="range" id="layoutWidthRange39" min="280" max="680" step="20" value="640" />
            </div>
          </div>

          <div class="studio-canvas">
            <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:10px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <span class="mono">.container</span>
              <span id="layoutStageHint39">Сжимайте ширину ползунком, чтобы увидеть перенос строк и поведение элементов</span>
            </div>
            <div id="layoutPreviewBox39" style="margin:0 auto; min-height:170px; padding:16px; border-radius:10px; border:1.5px dashed var(--accent-border); background:var(--surface); transition:width 0.15s ease; overflow-x:auto;">
              <div style="padding:12px 14px; border-radius:8px; background:var(--accent-soft); border:1px solid var(--accent-border); min-width:110px;">
                <div class="mono" style="font-size:11px; color:var(--accent); font-weight:700;">01 · Карточка</div>
                <div style="font-size:13px; font-weight:700; margin-top:2px;">Тариф Базовый</div>
                <div style="font-size:11.5px; color:var(--text-secondary);">Короткий блок</div>
              </div>
              <div style="padding:16px 14px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald); min-width:130px;">
                <div class="mono" style="font-size:11px; color:var(--emerald); font-weight:700;">02 · Карточка</div>
                <div style="font-size:13px; font-weight:700; margin-top:2px;">Командный Pro</div>
                <div style="font-size:11.5px; color:var(--text-secondary);">Две строки описания для проверки выравнивания по высоте</div>
              </div>
              <div style="padding:12px 14px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber); min-width:110px;">
                <div class="mono" style="font-size:11px; color:var(--amber); font-weight:700;">03 · Карточка</div>
                <div style="font-size:13px; font-weight:700; margin-top:2px;">Корпоративный</div>
                <div style="font-size:11.5px; color:var(--text-secondary);">SLA 99.9%</div>
              </div>
              <div style="padding:12px 14px; border-radius:8px; background:var(--violet-soft); border:1px solid var(--violet); min-width:110px;">
                <div class="mono" style="font-size:11px; color:var(--violet); font-weight:700;">04 · Карточка</div>
                <div style="font-size:13px; font-weight:700; margin-top:2px;">Опция API</div>
                <div style="font-size:11.5px; color:var(--text-secondary);">По запросу</div>
              </div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px; margin-top:16px;">
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
                <span class="badge badge-accent">Сгенерированный CSS</span>
                <button type="button" class="btn btn-sm btn-secondary" id="copyCssBtn39">Копировать</button>
              </div>
              <pre class="mono" id="layoutCssOutput39" style="margin:0; font-size:12px; line-height:1.55; white-space:pre-wrap; color:var(--text);"></pre>
            </div>
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px;">
              <div style="margin-bottom:8px;">
                <span class="badge badge-violet">Эквивалент в Figma Auto Layout</span>
              </div>
              <div id="layoutFigmaOutput39" style="font-size:13px; line-height:1.6; color:var(--text-secondary);"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Главное отличие Flexbox от Grid на практике</div>
        <p>Если элементы должны «дышать» по своему содержимому (чипы фильтров, кнопки в шапке, теги) — берите <strong>Flexbox</strong>. Если карточки должны держать ровные колонки независимо от длины текста внутри — берите <strong>CSS Grid</strong> с <code>repeat(auto-fit, minmax(240px, 1fr))</code>: он сам перестроит сетку с 4 колонок на 2 и на 1 вообще без медиа-запросов.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="units-clamp-39">Единицы измерения и флюидная типографика через clamp()</h2>
      <p>Жёсткие пиксели удобны в Figma, но в живом браузере пользователь меняет масштаб экрана, открывает сайт на iPhone с динамической адресной строкой или увеличивает системный шрифт в настройках iOS/Android. Осознанный выбор единиц защищает макет от поломок.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Единица</th>
              <th>От чего зависит</th>
              <th>Где применять</th>
              <th>Подводный камень</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>px</code></td>
              <td>Физическая сетка CSS-пикселей</td>
              <td>Тонкие обводки (<code>1px</code>), тени, радиусы скруглений, иконки.</td>
              <td>Для текста ломает пользовательскую настройку базового шрифта браузера.</td>
            </tr>
            <tr>
              <td><code>rem</code></td>
              <td>Размер шрифта корневого <code>&lt;html&gt;</code> (обычно <code>16px</code>)</td>
              <td>Весь текст, отступы, ширина модальных окон и контейнеров.</td>
              <td>Не забывайте: <code>1.5rem = 24px</code> только при стандартных 16px, при 20px это 30px — и это хорошо для доступности.</td>
            </tr>
            <tr>
              <td><code>ch</code></td>
              <td>Ширина символа «0» текущего шрифта</td>
              <td>Ограничение ширины текстовых колонок (<code>max-width: 65ch</code>).</td>
              <td>Не используйте для выравнивания карточек — зависит от гарнитуры.</td>
            </tr>
            <tr>
              <td><code>dvh</code></td>
              <td>Динамическая высота видимой области</td>
              <td>Полноэкранные шторки, онбординг, фиксированные нижние панели на мобильных.</td>
              <td>Старый <code>100vh</code> на iOS Safari уходит под нижнюю панель браузера, обрезая кнопку CTA; <code>100dvh</code> подстраивается автоматически.</td>
            </tr>
            <tr>
              <td><code>clamp(min, val, max)</code></td>
              <td>Нижняя граница, плавная формула, верхняя граница</td>
              <td>Заголовки, поля секций, отступы между блоками на десктопе и мобилке.</td>
              <td>В середине всегда добавляйте <code>rem</code> (например, <code>1rem + 2.5vw</code>), а не чистый <code>5vw</code>, иначе браузерный зум перестанет увеличивать шрифт (нарушение WCAG 1.4.4).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="clampLab39">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой симулятор флюидной формулы clamp()</div>
            <div class="widget-subtitle">Подвигайте ширину экрана и посмотрите, как заголовок плавно масштабируется без брейкпоинтов</div>
          </div>
          <span class="badge badge-accent" id="clampPhaseBadge39">Плавно растёт</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Ширина экрана (Viewport)</span><span class="control-value" id="clampVpVal39">920 px</span></div>
              <input type="range" id="clampVpRange39" min="320" max="1440" step="20" value="920" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Минимум (min)</span><span class="control-value" id="clampMinVal39">22 px</span></div>
              <input type="range" id="clampMinRange39" min="16" max="32" step="2" value="22" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Надёжный рост (rem + vw)</span><span class="control-value" id="clampVwVal39">2.8 vw</span></div>
              <input type="range" id="clampVwRange39" min="1.0" max="5.5" step="0.2" value="2.8" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Максимум (max)</span><span class="control-value" id="clampMaxVal39">44 px</span></div>
              <input type="range" id="clampMaxRange39" min="32" max="68" step="2" value="44" />
            </div>
          </div>

          <div class="studio-canvas">
            <div id="clampPreviewCard39" style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:22px; transition:all 0.12s;">
              <div class="mono" style="font-size:11px; color:var(--accent); font-weight:700; margin-bottom:6px;" id="clampFormulaLine39">font-size: clamp(1.375rem, 1rem + 2.8vw, 2.75rem);</div>
              <div id="clampSampleTitle39" style="font-weight:800; line-height:1.15; letter-spacing:-0.025em; margin-bottom:8px; color:var(--text);">Дизайн-система на живых токенах</div>
              <p style="margin:0; font-size:14.5px; color:var(--text-secondary); max-width:58ch;">Один CSS-параметр заменяет три медиа-запроса: заголовок не становится микроскопическим на 360px и не раздувается на ультрашироком мониторе.</p>
            </div>
          </div>

          <div class="metrics-strip" id="clampMetrics39"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tokens-devtools-39">CSS-переменные, color-mix(), z-index и DevTools в ежедневной работе</h2>
      <p>В 2026 году CSS-переменные (<code>--surface-card</code>, <code>--space-4</code>, <code>--accent</code>) — общий мост между Figma Variables и продакшен-кодом. Поверх базовых токенов современные браузеры поддерживают функцию <code>color-mix(in oklch, ...)</code>: вместо ручного подбора 15 оттенков hover/pressed/soft для каждого бренда достаточно задать один акцентный токен и вывести производные математически.</p>

      <div class="widget-card" id="tokenMixWidget39">
        <div class="widget-header">
          <div>
            <div class="widget-title">Генератор производных токенов через CSS color-mix(in oklch)</div>
            <div class="widget-subtitle">Выберите брендовый цвет и долю смешивания — получите готовые семантические токены</div>
          </div>
          <span class="badge badge-emerald">CSS 2026 Native</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Базовый акцент (--brand)</span><span class="control-value" id="mixBrandHex39">#3B49DF</span></div>
              <input type="color" id="mixBrandPicker39" value="#3B49DF" style="width:100%; height:36px; border:1px solid var(--border); border-radius:8px; cursor:pointer; background:transparent;" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Прозрачность подложки (--brand-soft)</span><span class="control-value" id="mixSoftVal39">14%</span></div>
              <input type="range" id="mixSoftRange39" min="6" max="30" step="2" value="14" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Затемнение при наведении (--brand-hover)</span><span class="control-value" id="mixHoverVal39">16%</span></div>
              <input type="range" id="mixHoverRange39" min="8" max="32" step="2" value="16" />
            </div>
          </div>

          <div class="studio-canvas">
            <div id="mixSwatchesGrid39" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px;"></div>
            <pre class="mono" id="mixCssCode39" style="margin:14px 0 0; padding:12px 14px; background:var(--surface); border:1px solid var(--border); border-radius:8px; font-size:12px; line-height:1.55; overflow-x:auto;"></pre>
          </div>
        </div>
      </div>

      <h3>Почему z-index: 99999 ломает интерфейсы и что смотреть в DevTools</h3>
      <p>Частая ошибка — назначать модалкам и тултипам случайные числа вроде <code>z-index: 9999</code>. В CSS существует понятие <strong>контекста наложения (Stacking Context)</strong>: любой блок с <code>transform</code>, <code>opacity &lt; 1</code> или <code>isolation: isolate</code> создаёт замкнутый слой. Тултип с <code>z-index: 99999</code> внутри карточки с <code>z-index: 1</code> никогда не перекроет соседнюю шапку с <code>z-index: 2</code>. Решение — хранить шкалу слоёв в токенах: <code>--z-base: 0</code>, <code>--z-sticky: 100</code>, <code>--z-dropdown: 200</code>, <code>--z-modal: 400</code>, <code>--z-toast: 500</code>.</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>5 приёмов в Chrome/Safari DevTools, которые заменяют 20 скриншотов</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <ol style="margin:0;">
              <li><strong>Вкладка Computed → Box Model:</strong> за секунду показывает, откуда взялся лишний отступ — из <code>padding</code> кнопки или <code>margin</code> заголовка.</li>
              <li><strong>Force element state (<code>:hov</code>):</strong> принудительно включает <code>:hover</code>, <code>:focus-visible</code> и <code>:active</code>, чтобы проверить состояния без удержания курсора.</li>
              <li><strong>Наложение сетки Flexbox / Grid:</strong> клик по бейджу <code>flex</code> или <code>grid</code> в дереве Elements рисует направляющие и линии <code>gap</code> прямо поверх живого сайта.</li>
              <li><strong>Rendering → Emulate vision deficiencies &amp; prefers-reduced-motion:</strong> проверяет дальтонизм, тёмную тему и отключённые анимации в два клика.</li>
              <li><strong>Device Toolbar + Network Throttling (Slow 4G):</strong> показывает, как выглядят скелетоны, шрифты и пустые состояния при плохом интернете, а не на гигабитном Wi-Fi в офисе.</li>
            </ol>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Как звучит разговор с фронтендом: Junior vs Senior vs Staff</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p><strong>Junior:</strong> «Кнопка съехала чуть правее, поправь, пожалуйста, чтобы было как на картинке в Figma».</p>
            <p><strong>Senior:</strong> «В карточке <code>.plan-card</code> стоит <code>padding: 12px</code>, а по токену <code>--space-4</code> должно быть <code>16px</code>; ещё при ширине 360px заголовок не переносится — давай добавим <code>min-width: 0</code> у flex-контейнера».</p>
            <p style="margin-bottom:0;"><strong>Staff:</strong> «Нашёл системную причину разъехавшихся карточек в трёх модулях: базовый компонент <code>Card</code> использует жёсткую ширину вместо <code>minmax(260px, 1fr)</code> и дублирует локальный <code>z-index</code>. Предлагаю поправить в дизайн-системе одним PR — я уже проверил в DevTools, ничего не ломается».</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-39">Практическое задание: живая правка в DevTools и адаптивная карточка на токенах</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 39 · 40 минут</div>
        <h3 style="margin-top:0;">Откройте любой рабочий сайт в DevTools и соберите одну карточку в чистом HTML/CSS</h3>
        <p>Задача из двух частей: сначала отредактируйте отступы и типографику существующей страницы прямо в браузере (и сделайте скриншот «До / После»), затем сверстайте компактную карточку тарифа в CodePen или локальном HTML-файле на Flexbox + CSS Grid + CSS-переменных.</p>
        <ul class="checklist" data-checklist-id="l39-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>В HTML нет кликабельных <code>&lt;div&gt;</code>: действия сделаны через <code>&lt;button&gt;</code>, переходы — через <code>&lt;a&gt;</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>В корне стилей задан <code>box-sizing: border-box</code> и минимум 6 CSS-переменных (поверхность, текст, акцент, отступ, радиус).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Сетка карточек собрана на CSS Grid (<code>repeat(auto-fit, minmax(..., 1fr))</code>) и сама перестраивается с 3 колонок в 1 без медиа-запросов.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Заголовок использует <code>clamp()</code> со связкой <code>rem + vw</code>, а абзац ограничен мерой <code>max-width: 65ch</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проверили карточку в DevTools на ширине 360px, при 200% зуме текста и в режиме <code>:focus-visible</code> с клавиатуры.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Добавили производный цвет hover или soft-подложки через <code>color-mix(in oklch, ...)</code>.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-39">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по HTML, CSS-раскладке и токенам</div>
            <div class="widget-subtitle">Проверьте, насколько свободно вы читаете устройство браузера</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset39">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer39"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Flexbox + CSS Grid ↔ Figma Auto Layout Lab */
    const state = {
      mode: 'flex',
      flexDir: 'row',
      flexJustify: 'space-between',
      flexAlign: 'center',
      flexWrap: 'wrap',
      gridCols: 'repeat(auto-fit, minmax(150px, 1fr))',
      gridAlign: 'stretch',
      gap: 12,
      width: 640
    };

    const modeGroup = rootEl.querySelector('#layoutModeToggle39');
    const flexControls = rootEl.querySelector('#flexControls39');
    const gridControls = rootEl.querySelector('#gridControls39');
    const previewBox = rootEl.querySelector('#layoutPreviewBox39');
    const cssOutput = rootEl.querySelector('#layoutCssOutput39');
    const figmaOutput = rootEl.querySelector('#layoutFigmaOutput39');
    const gapRange = rootEl.querySelector('#layoutGapRange39');
    const gapVal = rootEl.querySelector('#layoutGapVal39');
    const widthRange = rootEl.querySelector('#layoutWidthRange39');
    const widthVal = rootEl.querySelector('#layoutWidthVal39');
    const copyCssBtn = rootEl.querySelector('#copyCssBtn39');
    const stageHint = rootEl.querySelector('#layoutStageHint39');

    const figmaJustifyMap = {
      'flex-start': 'Packed · Start (прижаты к началу)',
      center: 'Packed · Center (по центру)',
      'space-between': 'Space between (авто-растяжка зазоров)',
      'flex-end': 'Packed · End (прижаты к концу)'
    };

    const figmaAlignMap = {
      stretch: 'У детей: Fill container по поперечной оси',
      'flex-start': 'Align Top / Left',
      start: 'Align Top / Left',
      center: 'Align Center',
      'flex-end': 'Align Bottom / Right'
    };

    function bindPillGroup(groupId, onSelect) {
      const grp = rootEl.querySelector(groupId);
      if (!grp) return;
      grp.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          grp.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          onSelect(btn.dataset.val || btn.dataset.mode);
        });
      });
    }

    function renderLayoutLab() {
      if (!previewBox) return;
      previewBox.style.width = `min(100%, ${state.width}px)`;
      previewBox.style.gap = `${state.gap}px`;
      gapVal.textContent = `${state.gap} px`;
      widthVal.textContent = `${state.width} px`;

      if (state.mode === 'flex') {
        flexControls.style.display = 'grid';
        gridControls.style.display = 'none';
        previewBox.style.display = 'flex';
        previewBox.style.flexDirection = state.flexDir;
        previewBox.style.justifyContent = state.flexJustify;
        previewBox.style.alignItems = state.flexAlign;
        previewBox.style.flexWrap = state.flexWrap;
        previewBox.style.gridTemplateColumns = '';

        rootEl.querySelector('#flexDirVal39').textContent = state.flexDir;
        rootEl.querySelector('#flexJustifyVal39').textContent = state.flexJustify;
        rootEl.querySelector('#flexAlignVal39').textContent = state.flexAlign;
        rootEl.querySelector('#flexWrapVal39').textContent = state.flexWrap;

        stageHint.textContent =
          state.flexWrap === 'nowrap' && state.flexDir === 'row'
            ? 'При nowrap и узкой ширине появляется горизонтальный скролл — проверьте ползунком!'
            : 'Flexbox выстраивает элементы вдоль главной оси и переносит строки по содержимому';

        cssOutput.textContent =
`.container {
  display: flex;
  flex-direction: ${state.flexDir};
  justify-content: ${state.flexJustify};
  align-items: ${state.flexAlign};
  flex-wrap: ${state.flexWrap};
  gap: ${state.gap}px;
}`;

        figmaOutput.innerHTML = `
          <div><strong>Auto Layout:</strong> ${state.flexDir === 'row' ? 'Horizontal (→)' : 'Vertical (↓)'}</div>
          <div><strong>Wrap:</strong> ${state.flexWrap === 'wrap' ? 'Включён (Wrap)' : 'Выключен (одна линия)'}</div>
          <div><strong>Gap:</strong> <code>${state.gap}px</code> ${state.flexJustify === 'space-between' ? '(в режиме Auto / Space between)' : ''}</div>
          <div><strong>Главная ось:</strong> ${figmaJustifyMap[state.flexJustify]}</div>
          <div><strong>Поперечная ось:</strong> ${figmaAlignMap[state.flexAlign]}</div>
        `;
      } else {
        flexControls.style.display = 'none';
        gridControls.style.display = 'grid';
        previewBox.style.display = 'grid';
        previewBox.style.gridTemplateColumns = state.gridCols;
        previewBox.style.alignItems = state.gridAlign;
        previewBox.style.flexDirection = '';
        previewBox.style.justifyContent = '';
        previewBox.style.flexWrap = '';

        rootEl.querySelector('#gridColsVal39').textContent = state.gridCols;
        rootEl.querySelector('#gridAlignVal39').textContent = state.gridAlign;

        stageHint.textContent =
          state.gridCols.includes('auto-fit')
            ? 'auto-fit + minmax сам меняет число колонок без единого @media-запроса'
            : 'CSS Grid жёстко держит геометрию колонок независимо от объёма текста в ячейке';

        cssOutput.textContent =
`.container {
  display: grid;
  grid-template-columns: ${state.gridCols};
  align-items: ${state.gridAlign};
  gap: ${state.gap}px;
}`;

        figmaOutput.innerHTML = `
          <div><strong>Auto Layout:</strong> Grid-режим (или 12-колоночная Layout Grid)</div>
          <div><strong>Колонки:</strong> <code>${state.gridCols}</code></div>
          <div><strong>Row / Column Gap:</strong> <code>${state.gap}px</code></div>
          <div><strong>Высота ячеек:</strong> ${figmaAlignMap[state.gridAlign]}</div>
          <div><strong>У детей:</strong> Width = <em>Fill container</em></div>
        `;
      }
    }

    bindPillGroup('#layoutModeToggle39', (m) => { state.mode = m; renderLayoutLab(); });
    bindPillGroup('#flexDirGroup39', (v) => { state.flexDir = v; renderLayoutLab(); });
    bindPillGroup('#flexJustifyGroup39', (v) => { state.flexJustify = v; renderLayoutLab(); });
    bindPillGroup('#flexAlignGroup39', (v) => { state.flexAlign = v; renderLayoutLab(); });
    bindPillGroup('#flexWrapGroup39', (v) => { state.flexWrap = v; renderLayoutLab(); });
    bindPillGroup('#gridColsGroup39', (v) => { state.gridCols = v; renderLayoutLab(); });
    bindPillGroup('#gridAlignGroup39', (v) => { state.gridAlign = v; renderLayoutLab(); });

    if (gapRange) gapRange.addEventListener('input', () => { state.gap = Number(gapRange.value); renderLayoutLab(); });
    if (widthRange) widthRange.addEventListener('input', () => { state.width = Number(widthRange.value); renderLayoutLab(); });
    if (copyCssBtn) {
      copyCssBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cssOutput.textContent).catch(() => {});
        }
        helpers.showToast('CSS-код скопирован');
      });
    }
    renderLayoutLab();

    /* 2. Fluid clamp() Simulator */
    const vpRange = rootEl.querySelector('#clampVpRange39');
    const minRange = rootEl.querySelector('#clampMinRange39');
    const vwRange = rootEl.querySelector('#clampVwRange39');
    const maxRange = rootEl.querySelector('#clampMaxRange39');
    const vpVal = rootEl.querySelector('#clampVpVal39');
    const minVal = rootEl.querySelector('#clampMinVal39');
    const vwVal = rootEl.querySelector('#clampVwVal39');
    const maxVal = rootEl.querySelector('#clampMaxVal39');
    const phaseBadge = rootEl.querySelector('#clampPhaseBadge39');
    const formulaLine = rootEl.querySelector('#clampFormulaLine39');
    const sampleTitle = rootEl.querySelector('#clampSampleTitle39');
    const clampMetrics = rootEl.querySelector('#clampMetrics39');

    function renderClamp() {
      if (!vpRange || !sampleTitle) return;
      const vp = Number(vpRange.value);
      let minPx = Number(minRange.value);
      const vwNum = Number(vwRange.value);
      let maxPx = Number(maxRange.value);
      if (maxPx < minPx) maxPx = minPx;

      const preferredPx = 16 + (vp * vwNum) / 100; // 1rem + Xvw
      const actualPx = Math.max(minPx, Math.min(maxPx, preferredPx));

      vpVal.textContent = `${vp} px`;
      minVal.textContent = `${minPx} px`;
      vwVal.textContent = `${vwNum.toFixed(1)} vw`;
      maxVal.textContent = `${maxPx} px`;

      const minRem = (minPx / 16).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
      const maxRem = (maxPx / 16).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
      formulaLine.textContent = `font-size: clamp(${minRem}rem, 1rem + ${vwNum.toFixed(1)}vw, ${maxRem}rem);`;
      sampleTitle.style.fontSize = `${actualPx.toFixed(1)}px`;

      let phaseText = 'Плавно растёт';
      let badgeCls = 'badge badge-emerald';
      if (preferredPx <= minPx) {
        phaseText = 'Упёрся в минимум';
        badgeCls = 'badge badge-amber';
      } else if (preferredPx >= maxPx) {
        phaseText = 'Упёрся в максимум';
        badgeCls = 'badge badge-violet';
      }
      phaseBadge.className = badgeCls;
      phaseBadge.textContent = phaseText;

      const zoomRatio = (32 + (vp * vwNum) / 100) / actualPx;
      const zoomOk = zoomRatio >= 1.5;

      clampMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Фактический кегль</div>
          <div class="metric-card-val" style="color:var(--accent);">${actualPx.toFixed(1)} px</div>
          <div class="metric-card-sub">при ширине ${vp} px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Вычислено (1rem + vw)</div>
          <div class="metric-card-val">${preferredPx.toFixed(1)} px</div>
          <div class="metric-card-sub">границы ${minPx}–${maxPx} px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Зум-доступность (WCAG)</div>
          <div class="metric-card-val" style="color:${zoomOk ? 'var(--emerald)' : 'var(--amber)'};">${zoomOk ? 'Безопасно' : 'Осторожно'}</div>
          <div class="metric-card-sub">Есть базовый 1rem для масштабирования</div>
        </div>
      `;
    }

    [vpRange, minRange, vwRange, maxRange].forEach((el) => {
      if (el) el.addEventListener('input', renderClamp);
    });
    renderClamp();

    /* 3. color-mix() Token Generator */
    const brandPicker = rootEl.querySelector('#mixBrandPicker39');
    const softRange = rootEl.querySelector('#mixSoftRange39');
    const hoverRange = rootEl.querySelector('#mixHoverRange39');
    const brandHex = rootEl.querySelector('#mixBrandHex39');
    const softVal = rootEl.querySelector('#mixSoftVal39');
    const hoverVal = rootEl.querySelector('#mixHoverVal39');
    const swatchesGrid = rootEl.querySelector('#mixSwatchesGrid39');
    const mixCssCode = rootEl.querySelector('#mixCssCode39');

    function renderColorMix() {
      if (!brandPicker || !swatchesGrid) return;
      const hex = brandPicker.value.toUpperCase();
      const softPct = Number(softRange.value);
      const hoverPct = Number(hoverRange.value);
      const borderPct = Math.min(48, softPct + 18);

      brandHex.textContent = hex;
      softVal.textContent = `${softPct}%`;
      hoverVal.textContent = `${hoverPct}%`;

      const hoverColor = `color-mix(in oklch, ${hex}, black ${hoverPct}%)`;
      const softColor = `color-mix(in oklch, ${hex} ${softPct}%, transparent)`;
      const borderColor = `color-mix(in oklch, ${hex} ${borderPct}%, transparent)`;

      swatchesGrid.innerHTML = `
        <div style="border-radius:10px; padding:14px; background:${hex}; color:#fff; font-weight:700; font-size:12.5px;">
          <div class="mono" style="opacity:0.85; font-size:11px;">--brand</div>
          <div style="margin-top:4px;">Основная CTA</div>
        </div>
        <div style="border-radius:10px; padding:14px; background:${hoverColor}; color:#fff; font-weight:700; font-size:12.5px;">
          <div class="mono" style="opacity:0.85; font-size:11px;">--brand-hover</div>
          <div style="margin-top:4px;">Наведение (−${hoverPct}% L)</div>
        </div>
        <div style="border-radius:10px; padding:14px; background:${softColor}; border:1px solid ${borderColor}; color:var(--text); font-weight:700; font-size:12.5px;">
          <div class="mono" style="color:var(--text-muted); font-size:11px;">--brand-soft</div>
          <div style="margin-top:4px;">Подложка бейджа (${softPct}%)</div>
        </div>
        <div style="border-radius:10px; padding:14px; background:var(--surface); border:2px solid ${borderColor}; color:var(--text); font-weight:700; font-size:12.5px;">
          <div class="mono" style="color:var(--text-muted); font-size:11px;">--brand-border</div>
          <div style="margin-top:4px;">Граница акцента (${borderPct}%)</div>
        </div>
      `;

      mixCssCode.textContent =
`:root {
  --brand: ${hex};
  --brand-hover: color-mix(in oklch, var(--brand), black ${hoverPct}%);
  --brand-soft: color-mix(in oklch, var(--brand) ${softPct}%, transparent);
  --brand-border: color-mix(in oklch, var(--brand) ${borderPct}%, transparent);
}`;
    }

    [brandPicker, softRange, hoverRange].forEach((el) => {
      if (el) el.addEventListener('input', renderColorMix);
    });
    renderColorMix();

    /* 4. Accordions, Checklist & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer39'),
      rootEl.querySelector('#quizReset39'),
      [
        {
          q: '1. Разработчик сверстал кнопку отправки формы через `<div onclick="submit()">Отправить</div>`. Какую проблему это создаёт для пользователей?',
          options: [
            'Кнопке нельзя задать скругление border-radius',
            'Элемент недоступен с клавиатуры (Tab, Enter, Space) и не объявляется как кнопка скринридерами без ручной обвязки ARIA и tabindex',
            'Текст внутри div нельзя выровнять по центру через Flexbox',
            'Браузер заблокирует клик мышью по такому элементу'
          ],
          answer: 1,
          explanation: 'Нативный <button> из коробки поддерживает фокус с клавиатуры, активацию по Enter и Space, атрибут disabled и правильную семантику.'
        },
        {
          q: '2. Какая настройка CSS Flexbox напрямую соответствует режиму «Fill container» по главной оси в Figma Auto Layout?',
          options: [
            'flex-shrink: 0',
            'flex: 1 1 0% (или flex-grow: 1)',
            'position: absolute',
            'display: inline-block'
          ],
          answer: 1,
          explanation: 'flex-grow: 1 (в сокращённой записи flex: 1) заставляет дочерний элемент занять всё свободное пространство контейнера по главной оси.'
        },
        {
          q: '3. Почему в мобильной вёрстке для полноэкранного онбординга лучше указывать `min-height: 100dvh` вместо `100vh`?',
          options: [
            '100dvh работает быстрее при отрисовке теней',
            'На мобильных браузерах 100vh не учитывает выезжающую адресную строку и нижнюю панель, из-за чего кнопка внизу обрезается, а 100dvh подстраивается динамически',
            '100vh запрещён стандартом WCAG 2.2',
            '100dvh автоматически переводит пиксели в rem'
          ],
          answer: 1,
          explanation: 'Dynamic Viewport Height (dvh) пересчитывается при появлении и скрытии панелей мобильного браузера — нижний CTA остаётся видимым.'
        },
        {
          q: '4. Чем опасна формула `font-size: clamp(18px, 4vw, 40px)` с точки зрения доступности (WCAG 1.4.4)?',
          options: [
            'Шрифт станет слишком мелким на десктопе',
            'Из-за чистого `vw` без базового `rem` текст слабо реагирует на увеличение масштаба браузера пользователем; безопаснее писать `1rem + 2.5vw`',
            'clamp() не работает с кириллицей',
            'Браузер игнорирует максимальное значение 40px'
          ],
          answer: 1,
          explanation: 'Единица vw привязана к ширине окна, а не к пользовательскому размеру шрифта. Добавление слагаемого в rem сохраняет корректный зум.'
        },
        {
          q: '5. Вы задали тултипу внутри карточки `z-index: 99999`, но он всё равно прячется под шапкой сайта с `z-index: 10`. В чём вероятная причина?',
          options: [
            'В CSS максимальный z-index равен 9999',
            'Карточка создала собственный контекст наложения (Stacking Context, например через transform или opacity < 1) с более низким z-index, чем у шапки',
            'Тултипам нельзя задавать z-index без CSS Grid',
            'Шапка всегда отображается выше любых элементов по спецификации HTML'
          ],
          answer: 1,
          explanation: 'z-index сравнивается только между соседями внутри одного Stacking Context. Изолированный дочерний блок не может «выпрыгнуть» выше родительского слоя.'
        },
        {
          q: '6. Какая задача лучше всего решается через CSS Grid `repeat(auto-fit, minmax(240px, 1fr))`, а не через Flexbox?',
          options: [
            'Выравнивание иконки и текста внутри одной кнопки',
            'Адаптивная сетка карточек каталога с одинаковой шириной колонок и автоматическим перестроением без медиа-запросов',
            'Горизонтальный ряд тегов разной ширины',
            'Прижатие футера к нижней границе экрана'
          ],
          answer: 1,
          explanation: 'CSS Grid держит строгие колонки одинаковой ширины по всей сетке, а auto-fit + minmax сам меняет число колонок при сжатии экрана.'
        }
      ]
    );
  }
};
