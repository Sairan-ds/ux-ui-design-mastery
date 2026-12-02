window.UX_LESSONS['20-figma-auto-layout-constraints'] = {
  lead: 'Макет на жёстких координатах ломается от первой правки текста или смены ширины экрана. Разбираем Auto Layout как прямую проекцию CSS Flexbox, работу Constraints и Wrap, а также порядок в файлах, за который разработчики скажут спасибо.',
  html: `
    <section class="lesson-section">
      <h2 id="frames-vs-groups-20">Фреймы против групп: почему группы почти не нужны</h2>
      <p>Новички в Figma по привычке из Photoshop или Illustrator жмут <kbd>⌘G</kbd> (Group) на любой набор слоёв. В продуктовом UI-дизайне группа — почти всегда ошибка. Группа не умеет хранить фон, обводку, внутренние отступы, обрезать содержимое по краю и не переводится в осмысленный HTML-контейнер.</p>
      <p><strong>Фрейм (<kbd>⌘⌥G</kbd> / <kbd>F</kbd>)</strong> — прямой аналог блока <code>&lt;div&gt;</code> в вебе или контейнера в SwiftUI и Jetpack Compose. У фрейма есть собственные размеры, фон, скругление, <code>Clip content</code> (аналог <code>overflow: hidden</code>), колоночная сетка и привязки (Constraints) для дочерних элементов.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Свойство</th>
              <th>Group (<kbd>⌘G</kbd>)</th>
              <th>Frame (<kbd>⌘⌥G</kbd>)</th>
              <th>Auto Layout Frame (<kbd>⇧A</kbd>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Собственный размер и отступы</td>
              <td>Нет, размер равен границам детей</td>
              <td>Да, фиксированные или по сетке</td>
              <td>Да, с <code>padding</code> и <code>gap</code></td>
            </tr>
            <tr>
              <td>Фон, обводка, скругление</td>
              <td>Нельзя задать напрямую</td>
              <td>Да, как у обычного контейнера</td>
              <td>Да + адаптация под контент</td>
            </tr>
            <tr>
              <td><code>Clip content</code> (обрезка)</td>
              <td>Недоступна</td>
              <td>Да (<code>overflow: hidden</code>)</td>
              <td>Да + поддержка скролла</td>
            </tr>
            <tr>
              <td>Поведение при изменении текста</td>
              <td>Элементы наезжают друг на друга</td>
              <td>Только через ручные Constraints</td>
              <td>Соседи сдвигаются автоматически</td>
            </tr>
            <tr>
              <td>Когда применять</td>
              <td>Редко: векторные иллюстрации, временное выделение иконки</td>
              <td>Сложные наложения, карточки с фоновым фото, экраны</td>
              <td>95% всех UI-блоков: кнопки, формы, карточки, списки, шапки</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Правило «без групп в UI»</div>
        <p>Если хочется сгруппировать иконку и подпись или заголовок и абзац — сразу нажимайте <kbd>⇧A</kbd> (Auto Layout). За одну секунду вы получаете фрейм с предсказуемым зазором, который переносится в CSS Flexbox без ручной расшифровки.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="auto-layout-flexbox-20">Auto Layout как CSS Flexbox: Fixed, Hug, Fill и Wrap</h2>
      <p>Вся логика Auto Layout строится на трёх режимах размеров по горизонтали и вертикали. Путаница между ними — главная причина «разваливающихся» карточек при ресайзе:</p>
      <ul>
        <li><strong>Fixed (Фиксированный):</strong> элемент держит заданные пиксели (например, аватар <code>44×44 px</code> или сайдбар <code>260 px</code>). В CSS: <code>width: 44px; flex-shrink: 0;</code>.</li>
        <li><strong>Hug contents (Обнимать контент):</strong> контейнер сжимается и растягивается ровно под содержимое плюс <code>padding</code>. Идеально для кнопок, чипов, бейджей и карточек по высоте. В CSS: <code>width: fit-content;</code>.</li>
        <li><strong>Fill container (Заполнить контейнер):</strong> дочерний блок забирает всё свободное пространство родителя. Обязателен для текстовых блоков, полей ввода и колонок внутри адаптивной карточки. В CSS: <code>flex: 1 1 0%; min-width: 0;</code> (или <code>width: 100%</code> по поперечной оси).</li>
      </ul>
      <p>Два дополнения, которые закрывают реальные продакшн-кейсы: <strong>Min / Max Width</strong> (не даёт кнопке сжаться меньше <code>96 px</code> или тексту растянуться шире <code>640 px</code>) и <strong>Auto Layout Wrap</strong> (аналог <code>flex-wrap: wrap</code> для рядов тегов, фильтров и адаптивных карточек).</p>

      <div class="widget-card" id="alSimWidget20">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой симулятор Figma Auto Layout + CSS Flexbox</div>
            <div class="widget-subtitle">Потяните ширину родительского фрейма и сравните жёсткий макет с правильным Auto Layout</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-al-mode20="flex">Auto Layout (Flex)</button>
            <button type="button" class="pill-toggle" data-al-mode20="rigid">Жёсткий макет (Fixed)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Ширина родителя (Frame W)</span>
                <span class="control-value" id="alWidthVal20">460 px</span>
              </div>
              <input type="range" id="alWidthRange20" min="240" max="580" step="10" value="460" />
            </div>

            <div class="control-group">
              <div class="control-label">
                <span>Зазор между блоками (Gap)</span>
                <span class="control-value" id="alGapVal20">16 px</span>
              </div>
              <input type="range" id="alGapRange20" min="4" max="24" step="4" value="16" />
            </div>

            <div class="control-group">
              <div class="control-label"><span>Текстовый блок (Режим W)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-al-text20="fill">Fill</button>
                <button type="button" class="pill-toggle" data-al-text20="hug">Hug</button>
                <button type="button" class="pill-toggle" data-al-text20="fixed">Fixed 220</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-label"><span>Кнопка действия (Режим W)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-al-btn20="hug">Hug</button>
                <button type="button" class="pill-toggle" data-al-btn20="fill">Fill</button>
                <button type="button" class="pill-toggle" data-al-btn20="fixed">Fixed 140</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-label"><span>Перенос строки (Wrap)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-al-wrap20="on">Wrap: On</button>
                <button type="button" class="pill-toggle" data-al-wrap20="off">Wrap: Off</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-label"><span>Стресс-тест текста</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-al-copy20="ru">Обычный (RU)</button>
                <button type="button" class="pill-toggle" data-al-copy20="de">Немецкий (+35%)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="alCanvas20" style="overflow-x:auto;"></div>
          <div class="metrics-strip" id="alMetrics20"></div>
          <pre id="alCssCode20" style="margin-bottom:0;"></pre>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Ловушка <code>Hug</code> на текстовых блоках</div>
        <p>Самая частая причина горизонтального переполнения в Figma — текст, оставленный в режиме <code>Auto width (Hug)</code> внутри карточки. Как только копирайтер добавит два слова или переведёт интерфейс на немецкий, текст пробьёт правую границу карточки. Любой многострочный текст внутри контейнера должен стоять на <strong>Fill container</strong> по ширине и <strong>Hug contents</strong> по высоте.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="constraints-grids-abs-20">Constraints, Grids и Absolute Position внутри Auto Layout</h2>
      <p>Auto Layout решает потоковую вёрстку, но в каждом продукте есть элементы, которые лежат <em>поверх</em> потока: кнопка закрытия <code>×</code> в правом верхнем углу модалки, бейдж скидки на углу фото, индикатор непрочитанных уведомлений на аватаре.</p>
      <p>Раньше дизайнеры ради одного бейджа отказывались от Auto Layout. Сейчас достаточно включить у дочернего слоя <strong>Ignore Auto Layout (Absolute Position)</strong> — элемент выйдет из потока (аналог <code>position: absolute</code>), но останется внутри родительского фрейма и получит классические <strong>Constraints</strong>.</p>
      <p>Запомните правило для Constraints:</p>
      <ul>
        <li><strong>Top + Right:</strong> кнопка закрытия, бейдж статуса на фото, меню «три точки».</li>
        <li><strong>Left &amp; Right:</strong> разделители, шапки, поля ввода внутри обычного (не Auto Layout) фрейма — сохраняют фиксированные поля слева и справа.</li>
        <li><strong>Center:</strong> пустые состояния и спиннеры загрузки.</li>
        <li><strong>Scale:</strong> почти всегда опасен для UI — он пропорционально растягивает отступы и искажает высоту элементов. Используйте Scale только для графики и иллюстраций.</li>
      </ul>

      <div class="widget-card" id="constraintsLab20">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр Constraints и Absolute Position</div>
            <div class="widget-subtitle">Меняйте ширину окна и привязку кнопки закрытия (×) + нижней панели, чтобы увидеть поломки</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="btn btn-sm btn-secondary" id="conPresetGood20">Верные привязки</button>
            <button type="button" class="btn btn-sm btn-secondary" id="conPresetBad20">Ошибка Scale/Left</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Ширина модального окна</span>
                <span class="control-value" id="conWidthVal20">420 px</span>
              </div>
              <input type="range" id="conWidthRange20" min="260" max="540" step="10" value="420" />
            </div>

            <div class="control-group">
              <div class="control-label"><span>Привязка кнопки «×» (Absolute)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-con-close20="right">Top + Right</button>
                <button type="button" class="pill-toggle" data-con-close20="left">Top + Left</button>
                <button type="button" class="pill-toggle" data-con-close20="scale">Scale</button>
              </div>
            </div>

            <div class="control-group">
              <div class="control-label"><span>Привязка поля ввода</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-con-input20="lr">Left &amp; Right</button>
                <button type="button" class="pill-toggle" data-con-input20="left">Left (Fixed)</button>
                <button type="button" class="pill-toggle" data-con-input20="scale">Scale</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="conCanvas20" style="overflow-x:auto;"></div>
          <div class="level-verdict" id="conVerdict20"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="file-hygiene-20">Гигиена файлов, структура страниц и порядок в слоях</h2>
      <p>Сильного дизайнера видно ещё до просмотра визуала — по левой панели Figma. Когда в файле 14 страниц с названиями «Page 1», «Финал_точно_2» и «Копия для Пети», разработчик тратит по 20 минут на поиск актуального экрана, а потом реализует устаревшую версию.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Страница в файле</th>
              <th>Назначение</th>
              <th>Кто и зачем открывает</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">00 · Cover</td>
              <td>Обложка файла с названием фичи, статусом (WIP / Ready / Shipped), ссылкой на Jira и владельцем</td>
              <td>Вся команда в списке файлов Figma</td>
            </tr>
            <tr>
              <td class="mono">01 · Ready for Dev</td>
              <td>Только утверждённые экраны в секциях со статусом <code>Ready for Dev</code>, крайние состояния и заметки</td>
              <td>Разработчики и QA</td>
            </tr>
            <tr>
              <td class="mono">02 · Flows &amp; Prototypes</td>
              <td>Связи между экранами, интерактивные прототипы для юзабилити-тестов и демо</td>
              <td>PM, исследователи, стейкхолдеры</td>
            </tr>
            <tr>
              <td class="mono">03 · Exploration / WIP</td>
              <td>Черновики, альтернативные гипотезы, наброски — сюда разработчики не заходят</td>
              <td>Дизайнер и дизайн-критика</td>
            </tr>
            <tr>
              <td class="mono">04 · Local Components</td>
              <td>Компоненты, нужные только этой фиче (пока не перенесены в общую дизайн-систему)</td>
              <td>Дизайнеры продукта</td>
            </tr>
            <tr>
              <td class="mono">99 · Archive</td>
              <td>Отброшенные версии с датой — не удаляем историю решений, но убираем с глаз</td>
              <td>Ретроспектива и аудит</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="hygieneLevelsWidget20">
        <div class="widget-header">
          <div>
            <div class="widget-title">Один и тот же экран глазами Junior, Senior и Staff</div>
            <div class="widget-subtitle">Переключайте уровни и сравните дерево слоёв и последствия для разработки</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="hygieneTabs20">
            <button type="button" class="tab-btn active" data-hlevel20="junior">Junior</button>
            <button type="button" class="tab-btn" data-hlevel20="senior">Senior</button>
            <button type="button" class="tab-btn" data-hlevel20="staff">Staff / Design Engineer</button>
          </div>
          <div class="tab-panel active" data-hpanel20="junior">
            <pre style="margin-top:0;"><code>Frame 48291
 ├─ Group 14
 │   ├─ Rectangle 23 (bg #FFFFFF)
 │   ├─ Rectangle 24 (border #E5E7EB)
 │   └─ Group 15
 │       ├─ Ellipse 9
 │       └─ Оплата заказа (Auto width)
 └─ Group 19 (кнопка нарисована прямоугольником)
     ├─ Rectangle 31
     └─ Подтвердить</code></pre>
            <div class="level-verdict">
              <strong>Что происходит при передаче:</strong> разработчик видит «суп из прямоугольников» с абсолютными координатами. Зазоры в разных частях экрана пляшут (11 px, 15 px, 19 px), а перевести кнопку на другой язык невозможно — текст вылезает за синий прямоугольник.
            </div>
          </div>
          <div class="tab-panel" data-hpanel20="senior">
            <pre style="margin-top:0;"><code>Card / OrderSummary [Auto Layout · Vertical · gap: 16 · pad: 20]
 ├─ Header [Auto Layout · Horizontal · Fill · Space between]
 │   ├─ Title [Fill · Hug]
 │   └─ Badge / Status [Hug · Hug]
 ├─ Body [Auto Layout · Vertical · Fill · gap: 8]
 │   └─ Description [Fill · Hug]
 └─ Actions [Auto Layout · Horizontal · Fill · Wrap · gap: 12]
     ├─ ❖ Button / Primary [Fill · min-w: 140]
     └─ ❖ Button / Secondary [Hug]</code></pre>
            <div class="level-verdict">
              <strong>Что происходит при передаче:</strong> слои повторяют будущую DOM-структуру. Карточка выдерживает сужение до 280 px и переводит кнопки в два ряда через Wrap. Все отступы кратны 4/8 px.
            </div>
          </div>
          <div class="tab-panel" data-hpanel20="staff">
            <pre style="margin-top:0;"><code>Section: Checkout — Ready for Dev (v2.4)
 ├─ [Flow] OrderCard · Desktop 1280 / Tablet 768 / Mobile 360
 │   └─ ❖ Card/OrderSummary (tokens: surface.card, space.5, radius.md)
 │       ├─ slot:header → Title + ❖ Badge (status=pending)
 │       ├─ slot:body → PriceRow (tabular-nums) + Address (max 2 lines)
 │       └─ slot:footer → ❖ Button (variant=primary, fill, min-w=140)
 ├─ [Edge Cases] Long German copy / Missing image / Error state
 └─ [Dev Note] Flex-wrap threshold at 320px; truncate address with ellipsis</code></pre>
            <div class="level-verdict">
              <strong>Что происходит при передаче:</strong> разработчик получает не «картинку», а живую спецификацию с токенами, поведением при переполнении и явными правилами брейкпоинтов. Количество вопросов в чате падает с десятка до нуля.
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-20">Практическое задание: неубиваемая карточка и шапка</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 20 · 40 минут</div>
        <h3 style="margin-top:0;">Соберите адаптивную шапку и карточку товара на Auto Layout без единой группы</h3>
        <p>Откройте новый файл в Figma, создайте 4 базовые страницы (<code>Cover</code>, <code>Ready for Dev</code>, <code>Exploration</code>, <code>Archive</code>) и на странице <code>Ready for Dev</code> соберите шапку сайта и карточку заказа с тегами и двумя кнопками.</p>
        <ul class="checklist" data-checklist-id="l20-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>В дереве слоёв нет ни одной Group (<code>⌘G</code>) — только фреймы и Auto Layout.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>При растягивании карточки от 300 px до 640 px текст переносится по строкам (<code>Fill container</code>) и ничего не обрезается.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Ряд тегов и пара кнопок используют <code>Auto Layout Wrap</code> и аккуратно переносятся на вторую строку на узкой ширине.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Бейдж скидки или кнопка закрытия вынесены через <code>Absolute Position</code> с привязкой <code>Top + Right</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Все слои имеют осмысленные имена (<code>Header</code>, <code>MetaRow</code>, <code>Actions</code>) без <code>Frame 412</code> и <code>Rectangle 9</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Проведён стресс-тест: заголовок увеличен на 40% длины — вёрстка остаётся целой.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-20">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 20</div>
            <div class="widget-subtitle">Проверьте, как вы мыслите фреймами, Flexbox-режимами и привязками</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset20">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer20"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Live Auto Layout + CSS Flexbox Simulator */
    const widthRange = rootEl.querySelector('#alWidthRange20');
    const gapRange = rootEl.querySelector('#alGapRange20');
    const widthVal = rootEl.querySelector('#alWidthVal20');
    const gapVal = rootEl.querySelector('#alGapVal20');
    const canvas = rootEl.querySelector('#alCanvas20');
    const metrics = rootEl.querySelector('#alMetrics20');
    const cssCode = rootEl.querySelector('#alCssCode20');

    const modeBtns = rootEl.querySelectorAll('[data-al-mode20]');
    const textBtns = rootEl.querySelectorAll('[data-al-text20]');
    const btnBtns = rootEl.querySelectorAll('[data-al-btn20]');
    const wrapBtns = rootEl.querySelectorAll('[data-al-wrap20]');
    const copyBtns = rootEl.querySelectorAll('[data-al-copy20]');

    const state = {
      mode: 'flex',
      width: 460,
      gap: 16,
      textMode: 'fill',
      btnMode: 'hug',
      wrap: true,
      copy: 'ru'
    };

    function renderAutoLayoutSim() {
      if (!canvas || !metrics || !cssCode) return;
      widthVal.textContent = `${state.width} px`;
      gapVal.textContent = `${state.gap} px`;

      const title =
        state.copy === 'ru'
          ? 'Подписка Pro для команды'
          : 'Professionelles Team-Abonnement (Jährlich)';
      const subtitle =
        state.copy === 'ru'
          ? 'Общие библиотеки, переменные и Dev Mode'
          : 'Gemeinsame Bibliotheken, Variablen und Entwicklermodus';
      const ctaText = state.copy === 'ru' ? 'Оформить' : 'Jetzt buchen';

      let brokenReasons = [];
      let cardHTML = '';

      if (state.mode === 'rigid') {
        const overflow = state.width < 430 || state.copy === 'de';
        if (state.width < 430) brokenReasons.push('Кнопка вылетает за правую границу фрейма');
        if (state.copy === 'de') brokenReasons.push('Длинный текст наезжает на кнопку (нет потока)');
        if (state.width > 500) brokenReasons.push('Справа остаётся пустой «хвост» — блок не тянется');

        cardHTML = `
          <div style="width:${state.width}px; margin:0 auto; position:relative; height:106px; background:var(--surface); border:2px dashed var(--rose); border-radius:14px; box-shadow:var(--shadow-sm); overflow:visible;">
            <div style="position:absolute; top:-22px; left:0; font-family:var(--font-mono); font-size:11px; color:var(--rose); font-weight:700;">
              Frame (Fixed ${state.width}px · NO Auto Layout)
            </div>
            <div style="position:absolute; left:18px; top:28px; width:44px; height:44px; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent-border); display:grid; place-items:center; font-weight:800; color:var(--accent); font-size:15px;">
              PRO
            </div>
            <div style="position:absolute; left:78px; top:22px; width:230px; white-space:nowrap;">
              <div style="font-size:14.5px; font-weight:750; color:var(--text);">${title}</div>
              <div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">${subtitle}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" style="position:absolute; left:336px; top:32px; width:108px; pointer-events:none; ${overflow ? 'outline:2px solid var(--rose); outline-offset:2px;' : ''}">
              ${ctaText}
            </button>
          </div>
        `;
      } else {
        const textStyle =
          state.textMode === 'fill'
            ? 'flex:1 1 160px; min-width:140px;'
            : state.textMode === 'hug'
            ? 'flex:0 0 auto; white-space:nowrap;'
            : 'flex:0 0 220px; width:220px;';

        const btnStyle =
          state.btnMode === 'hug'
            ? 'flex:0 0 auto;'
            : state.btnMode === 'fill'
            ? 'flex:1 0 120px;'
            : 'flex:0 0 140px; width:140px;';

        if (state.textMode === 'hug') {
          brokenReasons.push('Текст в режиме Hug не переносится и ломает ширину на узком экране');
        }
        if (!state.wrap && state.width < 380) {
          brokenReasons.push('Wrap выключен — на узкой ширине элементам тесно в одну строку');
        }
        if (state.textMode === 'fixed' && state.width < 340) {
          brokenReasons.push('Fixed 220px у текста не даёт ему сжаться на 240–320px');
        }

        const borderColor = brokenReasons.length ? 'var(--amber)' : 'var(--emerald)';
        const labelColor = brokenReasons.length ? 'var(--amber)' : 'var(--emerald)';

        cardHTML = `
          <div style="width:${state.width}px; margin:0 auto; position:relative; background:var(--surface); border:2px solid ${borderColor}; border-radius:14px; padding:18px; box-shadow:var(--shadow-sm); display:flex; align-items:center; flex-wrap:${state.wrap ? 'wrap' : 'nowrap'}; gap:${state.gap}px; overflow:${state.textMode === 'hug' ? 'visible' : 'hidden'}; transition:width 0.1s ease;">
            <div style="position:absolute; top:-22px; left:0; font-family:var(--font-mono); font-size:11px; color:${labelColor}; font-weight:700;">
              Auto Layout · ${state.width}px · gap ${state.gap}px · ${state.wrap ? 'wrap' : 'nowrap'}
            </div>
            <div style="width:44px; height:44px; flex:0 0 44px; border-radius:10px; background:var(--accent-soft); border:1px solid var(--accent-border); display:grid; place-items:center; font-weight:800; color:var(--accent); font-size:14px;">
              PRO
            </div>
            <div style="${textStyle}">
              <div style="font-size:14.5px; font-weight:750; line-height:1.3; color:var(--text);">${title}</div>
              <div style="font-size:12.5px; line-height:1.4; color:var(--text-secondary); margin-top:4px;">${subtitle}</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" style="${btnStyle} pointer-events:none; justify-content:center;">
              ${ctaText}
            </button>
          </div>
        `;
      }

      canvas.innerHTML = `<div style="padding:26px 8px 8px; min-width:260px;">${cardHTML}</div>`;

      const statusOk = brokenReasons.length === 0 && state.mode === 'flex';
      metrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Устойчивость макета</div>
          <div class="metric-card-val" style="color:${statusOk ? 'var(--emerald)' : state.mode === 'rigid' ? 'var(--rose)' : 'var(--amber)'};">
            ${statusOk ? 'Стабилен' : state.mode === 'rigid' ? 'Сломан' : 'Есть риск'}
          </div>
          <div class="metric-card-sub">${state.mode === 'rigid' ? 'Абсолютные координаты' : 'Потоковая вёрстка'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Режим текста / кнопки</div>
          <div class="metric-card-val" style="font-size:15px;">${state.mode === 'rigid' ? 'Fixed / Fixed' : `${state.textMode.toUpperCase()} / ${state.btnMode.toUpperCase()}`}</div>
          <div class="metric-card-sub">Идеал: FILL + HUG + Wrap</div>
        </div>
        <div class="metric-card" style="grid-column: span 2;">
          <div class="metric-card-label">Диагностика</div>
          <div style="font-size:13px; color:var(--text-secondary); line-height:1.45;">
            ${
              brokenReasons.length
                ? brokenReasons.join(' · ')
                : 'Отлично: аватар держит Fixed 44px, текст тянется через Fill и переносится по строкам, а кнопка уходит на новую линию при нехватке места.'
            }
          </div>
        </div>
      `;

      if (state.mode === 'rigid') {
        cssCode.innerHTML = `<code>/* Что увидит разработчик в Dev Mode без Auto Layout */
.card   { position: relative; width: ${state.width}px; height: 106px; }
.avatar { position: absolute; left: 18px; top: 28px; width: 44px; height: 44px; }
.text   { position: absolute; left: 78px; top: 22px; width: 230px; } /* наезд на кнопку! */
.cta    { position: absolute; left: 336px; top: 32px; width: 108px; }</code>`;
      } else {
        const textCss =
          state.textMode === 'fill'
            ? 'flex: 1 1 160px; min-width: 140px;'
            : state.textMode === 'hug'
            ? 'width: fit-content; white-space: nowrap; /* риск переполнения */'
            : 'width: 220px; flex-shrink: 0;';
        const btnCss =
          state.btnMode === 'hug'
            ? 'width: fit-content; flex-shrink: 0;'
            : state.btnMode === 'fill'
            ? 'flex: 1 0 120px;'
            : 'width: 140px; flex-shrink: 0;';
        cssCode.innerHTML = `<code>/* Прямой перевод Auto Layout в CSS Flexbox */
.card   { display: flex; align-items: center; flex-wrap: ${state.wrap ? 'wrap' : 'nowrap'}; gap: ${state.gap}px; padding: 18px; }
.avatar { width: 44px; height: 44px; flex-shrink: 0; }
.text   { ${textCss} }
.cta    { ${btnCss} }</code>`;
      }
    }

    if (widthRange) {
      widthRange.addEventListener('input', () => {
        state.width = Number(widthRange.value);
        renderAutoLayoutSim();
      });
    }
    if (gapRange) {
      gapRange.addEventListener('input', () => {
        state.gap = Number(gapRange.value);
        renderAutoLayoutSim();
      });
    }
    modeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        state.mode = b.dataset.alMode20;
        modeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderAutoLayoutSim();
      })
    );
    textBtns.forEach((b) =>
      b.addEventListener('click', () => {
        state.textMode = b.dataset.alText20;
        textBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderAutoLayoutSim();
      })
    );
    btnBtns.forEach((b) =>
      b.addEventListener('click', () => {
        state.btnMode = b.dataset.alBtn20;
        btnBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderAutoLayoutSim();
      })
    );
    wrapBtns.forEach((b) =>
      b.addEventListener('click', () => {
        state.wrap = b.dataset.alWrap20 === 'on';
        wrapBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderAutoLayoutSim();
      })
    );
    copyBtns.forEach((b) =>
      b.addEventListener('click', () => {
        state.copy = b.dataset.alCopy20;
        copyBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderAutoLayoutSim();
      })
    );
    renderAutoLayoutSim();

    /* 2. Constraints & Absolute Position Lab */
    const conWidthRange = rootEl.querySelector('#conWidthRange20');
    const conWidthVal = rootEl.querySelector('#conWidthVal20');
    const conCanvas = rootEl.querySelector('#conCanvas20');
    const conVerdict = rootEl.querySelector('#conVerdict20');
    const conCloseBtns = rootEl.querySelectorAll('[data-con-close20]');
    const conInputBtns = rootEl.querySelectorAll('[data-con-input20]');
    const conPresetGood = rootEl.querySelector('#conPresetGood20');
    const conPresetBad = rootEl.querySelector('#conPresetBad20');

    const conState = { width: 420, close: 'right', input: 'lr' };
    const BASE_W = 420;

    function renderConstraintsLab() {
      if (!conCanvas || !conVerdict) return;
      conWidthVal.textContent = `${conState.width} px`;
      const ratio = conState.width / BASE_W;

      let closeStyle = '';
      if (conState.close === 'right') {
        closeStyle = 'right:16px; top:16px; width:28px; height:28px;';
      } else if (conState.close === 'left') {
        closeStyle = 'left:376px; top:16px; width:28px; height:28px;';
      } else {
        const w = Math.round(28 * ratio);
        const rightGap = Math.round(16 * ratio);
        closeStyle = `right:${rightGap}px; top:16px; width:${w}px; height:28px;`;
      }

      let inputStyle = '';
      if (conState.input === 'lr') {
        inputStyle = 'margin:0 20px; width:calc(100% - 40px);';
      } else if (conState.input === 'left') {
        inputStyle = 'margin-left:20px; width:380px;';
      } else {
        const side = Math.round(20 * ratio);
        const w = Math.round(380 * ratio);
        inputStyle = `margin-left:${side}px; width:${w}px;`;
      }

      const closeBroken =
        (conState.close === 'left' && conState.width !== BASE_W) ||
        (conState.close === 'scale' && Math.abs(conState.width - BASE_W) >= 40);
      const inputBroken =
        (conState.input === 'left' && conState.width !== BASE_W) ||
        (conState.input === 'scale' && Math.abs(conState.width - BASE_W) >= 40);

      conCanvas.innerHTML = `
        <div style="padding:12px 4px;">
          <div style="width:${conState.width}px; margin:0 auto; position:relative; background:var(--surface); border:1px solid var(--border-strong); border-radius:14px; padding:20px 0 22px; box-shadow:var(--shadow-sm); overflow:visible;">
            <div style="padding:0 54px 0 20px; margin-bottom:14px;">
              <div style="font-size:15px; font-weight:750; color:var(--text);">Пригласить коллегу</div>
              <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">Отправим доступ в рабочее пространство</div>
            </div>
            <button type="button" style="position:absolute; ${closeStyle} border-radius:8px; border:1px solid ${closeBroken ? 'var(--rose)' : 'var(--border-strong)'}; background:${closeBroken ? 'var(--rose-soft)' : 'var(--bg-subtle)'}; color:${closeBroken ? 'var(--rose)' : 'var(--text)'}; font-weight:700; display:grid; place-items:center; pointer-events:none;">
              ×
            </button>
            <div style="${inputStyle} height:38px; border-radius:9px; border:1.5px solid ${inputBroken ? 'var(--rose)' : 'var(--accent-border)'}; background:var(--bg); display:flex; align-items:center; padding:0 12px; font-size:13px; color:var(--text-muted);">
              designer@company.ru
            </div>
          </div>
        </div>
      `;

      const notes = [];
      if (conState.close === 'right') notes.push('Кнопка «×» (Top + Right) всегда держит ровно 16 px от правого края.');
      if (conState.close === 'left') notes.push('Ошибка: кнопка «×» привязана к Left (376 px) — при сужении она улетает за пределы модалки.');
      if (conState.close === 'scale') notes.push('Ошибка Scale: кнопка «×» растягивается в овал и меняет отступ от края.');

      if (conState.input === 'lr') notes.push('Поле (Left & Right) держит чистые 20 px поля на любой ширине.');
      if (conState.input === 'left') notes.push('Ошибка: поле Left (Fixed 380 px) пробивает правую стенку на узком экране и не тянется на широком.');
      if (conState.input === 'scale') notes.push('Ошибка Scale: боковые поля плывут пропорционально ширине (ломается 8pt-сетка).');

      conVerdict.innerHTML = `<strong>Разбор поведения (${conState.width} px):</strong> ${notes.join(' ')}`;
    }

    if (conWidthRange) {
      conWidthRange.addEventListener('input', () => {
        conState.width = Number(conWidthRange.value);
        renderConstraintsLab();
      });
    }
    conCloseBtns.forEach((b) =>
      b.addEventListener('click', () => {
        conState.close = b.dataset.conClose20;
        conCloseBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderConstraintsLab();
      })
    );
    conInputBtns.forEach((b) =>
      b.addEventListener('click', () => {
        conState.input = b.dataset.conInput20;
        conInputBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderConstraintsLab();
      })
    );
    if (conPresetGood) {
      conPresetGood.addEventListener('click', () => {
        conState.width = 300;
        conState.close = 'right';
        conState.input = 'lr';
        conWidthRange.value = 300;
        conCloseBtns.forEach((x) => x.classList.toggle('active', x.dataset.conClose20 === 'right'));
        conInputBtns.forEach((x) => x.classList.toggle('active', x.dataset.conInput20 === 'lr'));
        renderConstraintsLab();
      });
    }
    if (conPresetBad) {
      conPresetBad.addEventListener('click', () => {
        conState.width = 300;
        conState.close = 'left';
        conState.input = 'left';
        conWidthRange.value = 300;
        conCloseBtns.forEach((x) => x.classList.toggle('active', x.dataset.conClose20 === 'left'));
        conInputBtns.forEach((x) => x.classList.toggle('active', x.dataset.conInput20 === 'left'));
        renderConstraintsLab();
      });
    }
    renderConstraintsLab();

    /* 3. Junior / Senior / Staff Tabs */
    const hTabBtns = rootEl.querySelectorAll('[data-hlevel20]');
    const hPanels = rootEl.querySelectorAll('[data-hpanel20]');
    hTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.hlevel20;
        hTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        hPanels.forEach((p) => p.classList.toggle('active', p.dataset.hpanel20 === key));
      });
    });

    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(rootEl.querySelector('#quizContainer20'), rootEl.querySelector('#quizReset20'), [
      {
        q: '1. Вы делаете карточку новости с заголовком и описанием внутри Auto Layout. При локализации на немецкий заголовок пробил правую границу карточки. Какой параметр забыли поменять?',
        options: [
          'У текста стоял режим Hug contents по ширине вместо Fill container.',
          'У карточки не включили Clip content.',
          'У родителя выставлен вертикальный Auto Layout вместо горизонтального.',
          'У текста не задан Constraint «Scale».'
        ],
        answer: 0,
        explanation:
          'В режиме Hug (Auto width) текстовый слой растёт вправо бесконечно. Переключение ширины текста на Fill container заставляет строки переноситься по границе родительского фрейма.'
      },
      {
        q: '2. Нужно поместить красный кружок с числом уведомлений поверх угла иконки колокольчика внутри шапки на Auto Layout. Как сделать это правильно?',
        options: [
          'Разобрать Auto Layout шапки и расставить всё вручную.',
          'Поместить кружок внутрь фрейма иконки, включить у него Absolute Position (Ignore Auto Layout) и задать привязку Top + Right.',
          'Объединить иконку и кружок через Group (⌘G).',
          'Вынести кружок поверх всего экрана в корневой фрейм страницы.'
        ],
        answer: 1,
        explanation:
          'Absolute Position внутри Auto Layout выводит слой из потока (аналог CSS position: absolute), но оставляет его привязанным к родительскому контейнеру иконки через Constraints.'
      },
      {
        q: '3. Какому CSS-свойству соответствует режим Auto Layout Wrap в Figma?',
        options: [
          'overflow: hidden;',
          'flex-wrap: wrap;',
          'justify-content: space-between;',
          'position: sticky;'
        ],
        answer: 1,
        explanation:
          'Auto Layout Wrap переносит дочерние элементы на следующую строку при нехватке ширины родителя — прямое соответствие CSS flex-wrap: wrap.'
      },
      {
        q: '4. Почему привязку Scale в Constraints не рекомендуют использовать для кнопок и полей ввода?',
        options: [
          'Scale не поддерживается в компонентах Figma.',
          'Scale пропорционально растягивает и сами элементы, и внешние поля, ломая 8pt-сетку и высоту контролов.',
          'Scale автоматически переводит фрейм в Group.',
          'Scale запрещает менять цвет заливки через Variables.'
        ],
        answer: 1,
        explanation:
          'При Scale боковой отступ 16 px на широком экране превратится в 29 px, а квадратная иконка — в вытянутый прямоугольник. Для полей и шапок используют Left & Right или Auto Layout Fill.'
      },
      {
        q: '5. Для чего в Auto Layout задают Min width кнопке с режимом Fill container в адаптивном ряду с Wrap?',
        options: [
          'Чтобы кнопка не сжималась в узкую полоску с переносом слова по буквам, а вовремя перешла на новую строку.',
          'Чтобы зафиксировать высоту текста на 16 px.',
          'Чтобы скрыть кнопку на мобильных экранах.',
          'Min width работает только в Dev Mode и не влияет на холст.'
        ],
        answer: 0,
        explanation:
          'Без Min width элемент с Fill будет сжиматься до пары десятков пикселей. Min width задаёт порог, после которого Wrap переносит кнопку на следующую строку.'
      },
      {
        q: '6. Вы открыли рабочий файл коллеги перед передачей в разработку и видите одну страницу «Design» с 60 экранами: половина черновики, половина финал. Что исправить в первую очередь?',
        options: [
          'Сжать все 60 экранов в один компонент.',
          'Разнести макеты по страницам (Ready for Dev, Exploration, Archive), сгруппировать актуальные экраны в секции и пометить статусом Ready for Dev.',
          'Переименовать страницу в «Final_v3_OK».',
          'Удалить все черновики без сохранения истории.'
        ],
        answer: 1,
        explanation:
          'Чёткое разделение на Ready for Dev, Exploration и Archive спасает команду от реализации черновиков и сохраняет историю решений для ретроспективы.'
      }
    ]);
  }
};
