window.UX_LESSONS['21-figma-components-variants-slots'] = {
  lead: 'Компонент из 240 вариантов выглядит «богато» только в презентации — в реальной работе он сжигает память Figma и превращает правку отступа в час рутины. Разбираем Component Properties, паттерн слотов и архитектуру библиотек без взрыва матрицы.',
  html: `
    <section class="lesson-section">
      <h2 id="anatomy-overrides-21">Анатомия компонента: Main, Instance и сохранение Overrides</h2>
      <p>Компонент в Figma работает по принципу наследования: <strong>Main Component (❖)</strong> хранит структуру, токены и поведение, а <strong>Instance (◇)</strong> повторяет их по всему продукту. Когда вы меняете текст, иконку или цвет на конкретном экземпляре, Figma записывает это как <strong>Override</strong> (переопределение).</p>
      <p>Почему у многих команд при переключении варианта кнопки (например, с <code>Primary</code> на <code>Secondary</code> или с <code>Default</code> на <code>Hover</code>) внезапно слетает текст или цвет заменённой иконки? Из-за двух ошибок в анатомии:</p>
      <ol>
        <li><strong>Разные имена слоёв в вариантах:</strong> в одном варианте текст называется <code>Label</code>, в другом — <code>Оплатить</code>. Figma не понимает, что это один и тот же слой, и сбрасывает текст на дефолтный.</li>
        <li><strong>Разная глубина векторных иконок:</strong> если в одной иконке три отдельных <code>Vector</code>, а в другой один <code>Union</code> с именем <code>Icon</code>, цвет при Instance Swap слетает. Правило продакшена: внутри каждой иконки должен быть один сплющенный слой с единым именем (например, <code>Vector</code>).</li>
      </ol>

      <div class="callout callout-note">
        <div class="callout-title">Правило «живого Override»</div>
        <p>Перед публикацией компонента в библиотеку сделайте быстрый тест: вытащите Instance, поменяйте текст на «Сохранить изменения», замените иконку и переключите все варианты состояния и размера. Если хоть один Override слетел — в структуре вариантов есть расхождение имён слоёв.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="variant-explosion-21">Взрыв вариантов против Component Properties</h2>
      <p>Каждый раз, когда вы добавляете новую ось в матрицу <code>Variants</code>, общее число вариантов <strong>перемножается</strong>. Кнопка с 3 размерами × 4 стилями × 5 состояниями × 2 (иконка слева) × 2 (иконка справа) × 2 (состояние загрузки) даёт <code>3 × 4 × 5 × 2 × 2 × 2 = 480</code> вариантов. Внутри каждого — по 4–5 слоёв. Итого ~2 000 слоёв ради одной кнопки.</p>
      <p><strong>Component Properties</strong> режут эту матрицу в 5–15 раз, потому что не плодят копии вариантов, а управляют слоями внутри существующих:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип свойства</th>
              <th>Что выносить из Variants</th>
              <th>Пример в компоненте Input / Button</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Boolean</strong></td>
              <td>Любые опциональные элементы «показать / скрыть»</td>
              <td><code>showLeadingIcon</code>, <code>showTrailingIcon</code>, <code>showHelperText</code>, <code>showBadge</code></td>
            </tr>
            <tr>
              <td><strong>Text</strong></td>
              <td>Редактируемый текст прямо из правой панели без прокликивания слоёв</td>
              <td><code>label</code>, <code>placeholder</code>, <code>errorMessage</code></td>
            </tr>
            <tr>
              <td><strong>Instance Swap</strong></td>
              <td>Подмена вложенных иконок, аватаров или слотов (с Preferred Values)</td>
              <td><code>leadingIcon</code>, <code>trailingIcon</code>, <code>bodySlot</code></td>
            </tr>
            <tr>
              <td><strong>Exposed Nested Instances</strong></td>
              <td>Вынос свойств дочернего компонента на верхний уровень родителя</td>
              <td>Настройки вложенной кнопки или бейджа прямо на карточке</td>
            </tr>
            <tr>
              <td><strong>Variants (оставляем!)</strong></td>
              <td>Только то, что меняет геометрию, токены цвета или интерактивные состояния</td>
              <td><code>size</code> (sm/md/lg), <code>variant</code> (primary/secondary/ghost), <code>state</code> (default/hover/disabled)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="variantCalcWidget21">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор «Взрыв вариантов vs Component Properties»</div>
            <div class="widget-subtitle">Крутите оси компонента и смотрите, как матрица раздувается до сотен вариантов и сжимается обратно</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-vc-preset21="button">Пресет: Button</button>
            <button type="button" class="pill-toggle" data-vc-preset21="input">Пресет: Input</button>
            <button type="button" class="pill-toggle" data-vc-preset21="listitem">Пресет: List Row</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Размеры (sm / md / lg)</span>
                <span class="control-value" id="vcSizesVal21">3</span>
              </div>
              <input type="range" id="vcSizes21" min="1" max="4" value="3" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Темы / типы (Primary, Ghost…)</span>
                <span class="control-value" id="vcThemesVal21">4</span>
              </div>
              <input type="range" id="vcThemes21" min="1" max="5" value="4" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Состояния (Default, Hover, Focus…)</span>
                <span class="control-value" id="vcStatesVal21">4</span>
              </div>
              <input type="range" id="vcStates21" min="1" max="5" value="4" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Опции (Boolean / Instance Swap)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-vc-opt21="leftIcon">Иконка слева</button>
                <button type="button" class="pill-toggle active" data-vc-opt21="rightIcon">Иконка справа</button>
                <button type="button" class="pill-toggle active" data-vc-opt21="badge">Бейдж / Helper</button>
                <button type="button" class="pill-toggle" data-vc-opt21="loading">Loading</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="vcCanvas21"></div>
          <div class="metrics-strip" id="vcMetrics21"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="slots-pattern-21">Паттерн слотов (Slot Components): гибкость без Detach</h2>
      <p>Модальные окна, карточки, боковые шторки (Drawers) и аккордеоны всегда имеют общую оболочку (фон, скругление, тень, шапка с кнопкой закрытия, футер с кнопками), но <strong>разное содержимое внутри</strong>. Если запретить менять контент, дизайнеры начнут массово жать <code>Detach Instance</code> — и компонент умрёт: обновления радиусов, теней и токенов больше никогда до него не доедут.</p>
      <p>Решение — <strong>паттерн Slots</strong> (как <code>children</code> в React или <code>&lt;slot&gt;</code> во Vue):</p>
      <ol>
        <li>Создаётся служебный компонент-плейсхолдер <code>❖ _Slot / Placeholder</code> (обычно фиолетовая пунктирная рамка на Auto Layout <code>Fill container</code>).</li>
        <li>Внутрь основного компонента (например, <code>❖ Modal</code>) вставляется экземпляр <code>_Slot</code> и на него вешается свойство <strong>Instance Swap</strong> (<code>bodyContent</code>).</li>
        <li>Когда дизайнеру нужна модалка оплаты или подтверждения удаления, он собирает локальный компонент с нужным содержимым и подставляет его в <code>bodyContent</code> через Instance Swap. Оболочка модалки остаётся «живым» инстансом библиотеки.</li>
      </ol>

      <div class="widget-card" id="slotLabWidget21">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор модального окна на паттерне Slots</div>
            <div class="widget-subtitle">Подменяйте содержимое Body Slot и Footer Slot через Instance Swap без Detach компонента</div>
          </div>
          <button type="button" class="pill-toggle" id="slotDetachBtn21">Симулировать Detach: выкл</button>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Body Slot (Instance Swap)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-slot-body21="placeholder">❖ _Slot (пустой)</button>
                <button type="button" class="pill-toggle" data-slot-body21="payment">❖ Form / Оплата</button>
                <button type="button" class="pill-toggle" data-slot-body21="delete">❖ Alert / Удаление</button>
                <button type="button" class="pill-toggle" data-slot-body21="plan">❖ Cards / Тарифы</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Footer Slot (Instance Swap)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-slot-footer21="dual">2 кнопки (Отмена + CTA)</button>
                <button type="button" class="pill-toggle" data-slot-footer21="danger">Красное подтверждение</button>
                <button type="button" class="pill-toggle" data-slot-footer21="hidden">Скрыт (Boolean: false)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="slotCanvas21"></div>
          <div class="level-verdict" id="slotVerdict21"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="base-vs-flat-ram-21">Base-компоненты, Multi-edit и лимит памяти Figma (2 ГБ)</h2>
      <p>Раньше все крупные дизайн-системы строили через <code>.base</code>-компоненты (один скрытый родитель внутри всех вариантов), чтобы править отступ сразу в одном месте. В 2025–2026 годах после появления <strong>Multi-edit Variants</strong> (одновременное редактирование одинаковых слоёв во всех вариантах) этот подход стал чаще вредить, чем помогать: лишний уровень вложенности удваивает число узлов, усложняет Overrides и съедает оперативную память браузера.</p>
      <p>Figma работает в WebAssembly-песочнице с жёстким лимитом <strong>2 ГБ RAM на вкладку</strong>. На 60% появляется жёлтый баннер, на 75% — красный, на 100% файл перестаёт открываться. Главный пожиратель памяти — не картинки, а <strong>скрытые слои внутри тяжёлых компонентов</strong>, размноженные по сотням экранов.</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Когда .base-компонент всё ещё оправдан, а когда лучше плоская структура?</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Для кнопок, тегов, чекбоксов и простых инпутов держите <strong>плоскую структуру</strong> + Multi-edit Variants — так файл в 2 раза легче и Overrides работают стабильнее. Подкомпонент <code>_Base</code> имеет смысл только для сложных составных блоков (например, календарь-пикер или дата-таблица), где есть общая каркасная геометрия для 4+ платформ.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Почему скрытый слой внутри 200 строк таблицы «убивает» файл?</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Figma хранит в памяти все скрытые слои каждого инстанса. Если в компоненте ячейки таблицы спрятаны 6 типов контента (аватар, бейдж, прогресс-бар, чекбокс, график, меню), то таблица на 50 строк × 8 колонок создаст <code>400 × 6 = 2 400</code> скрытых поддеревьев. Разделяйте ячейки на отдельные маленькие компоненты (<code>Cell/Text</code>, <code>Cell/Status</code>, <code>Cell/User</code>) или используйте <code>Instance Swap</code>.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Как проверять память файла до того, как он упадёт?</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Откройте меню Figma → <code>View → Resource Use</code>. В левом верхнем углу появится индикатор памяти и список самых «тяжёлых» страниц и скрытых слоёв. Правило гигиены: держите рабочий файл ниже <strong>35–40% RAM</strong>; при росте выше 50% выносите архивные страницы в отдельный файл и чистите «монстров» с десятками скрытых слоёв.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Зачем настраивать Preferred Values в Instance Swap?</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Без Preferred Values дизайнер, нажимая на замену иконки, проваливается в библиотеку из 1 200 символов. Когда вы задаёте 6–10 частых значений в Preferred Values (например, <code>Search</code>, <code>Calendar</code>, <code>Lock</code>, <code>ChevronDown</code> для поля ввода), выбор нужной иконки занимает один клик, а ошибки выбора неверного размера (24 px вместо 16 px) исчезают.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-21">Практическое задание: Input и Modal без взрыва вариантов</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 21 · 45 минут</div>
        <h3 style="margin-top:0;">Соберите компонент поля ввода (Input) и модального окна на слотах</h3>
        <p>В учебном файле Figma соберите два производственных компонента: <code>❖ Input</code> (размеры <code>md / lg</code> и состояния <code>Default / Focus / Error / Disabled</code>) и <code>❖ Modal</code> с заменой контента через слот.</p>
        <ul class="checklist" data-checklist-id="l21-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>В компоненте <code>Input</code> не более 8–10 вариантов (только размер × состояние), а label, helper text и иконки вынесены в <code>Boolean</code>, <code>Text</code> и <code>Instance Swap</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>У иконок заданы <code>Preferred Values</code> (минимум 4 иконки нужного размера 16/20 px).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проведён тест Overrides: текст и иконка сохраняются при переключении из <code>Default</code> в <code>Focus</code> и <code>Error</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Компонент <code>Modal</code> содержит вложенный <code>❖ _Slot</code> с привязанным свойством <code>Instance Swap</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Собраны 2 реальных экрана с этой модалкой (форма и подтверждение) без единого <code>Detach Instance</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>В <code>Resource Use</code> проверена доля скрытых слоёв — нет лишних спрятанных копий макетов.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-21">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 21</div>
            <div class="widget-subtitle">Проверьте умение проектировать лёгкую и гибкую компонентную архитектуру</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset21">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer21"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Variant Explosion vs Component Properties Calculator */
    const sizesEl = rootEl.querySelector('#vcSizes21');
    const themesEl = rootEl.querySelector('#vcThemes21');
    const statesEl = rootEl.querySelector('#vcStates21');
    const sizesVal = rootEl.querySelector('#vcSizesVal21');
    const themesVal = rootEl.querySelector('#vcThemesVal21');
    const statesVal = rootEl.querySelector('#vcStatesVal21');
    const vcCanvas = rootEl.querySelector('#vcCanvas21');
    const vcMetrics = rootEl.querySelector('#vcMetrics21');
    const presetBtns = rootEl.querySelectorAll('[data-vc-preset21]');
    const optBtns = rootEl.querySelectorAll('[data-vc-opt21]');

    const vcState = {
      preset: 'button',
      sizes: 3,
      themes: 4,
      states: 4,
      opts: { leftIcon: true, rightIcon: true, badge: true, loading: false }
    };

    const presets = {
      button: { sizes: 3, themes: 4, states: 4, opts: { leftIcon: true, rightIcon: true, badge: true, loading: true } },
      input: { sizes: 2, themes: 2, states: 5, opts: { leftIcon: true, rightIcon: true, badge: true, loading: false } },
      listitem: { sizes: 2, themes: 2, states: 3, opts: { leftIcon: true, rightIcon: true, badge: true, loading: false } }
    };

    function renderVariantCalc() {
      if (!vcCanvas || !vcMetrics) return;
      sizesVal.textContent = String(vcState.sizes);
      themesVal.textContent = String(vcState.themes);
      statesVal.textContent = String(vcState.states);

      const boolCount = ['leftIcon', 'rightIcon', 'badge'].filter((k) => vcState.opts[k]).length;
      const loadingFactor = vcState.opts.loading ? 2 : 1;

      const naiveVariants = vcState.sizes * vcState.themes * vcState.states * Math.pow(2, boolCount) * loadingFactor;
      const smartVariants = vcState.sizes * vcState.themes * (vcState.states + (vcState.opts.loading ? 1 : 0));
      const reduction = Math.max(1, Math.round((naiveVariants / smartVariants) * 10) / 10);
      const savedPct = Math.round((1 - smartVariants / naiveVariants) * 100);

      const naiveLayersPer100 = naiveVariants * 6;
      const smartLayersPer100 = smartVariants * 6;

      const naiveDots = Math.min(naiveVariants, 160);
      const smartDots = Math.min(smartVariants, 160);

      const makeDots = (count, color) =>
        Array.from({ length: count })
          .map(
            () =>
              `<span style="width:7px; height:7px; border-radius:2px; background:${color}; display:inline-block;"></span>`
          )
          .join('');

      const propsList = [];
      if (vcState.opts.leftIcon) propsList.push('Boolean: showLeftIcon + Instance Swap: leftIcon');
      if (vcState.opts.rightIcon) propsList.push('Boolean: showRightIcon + Instance Swap: rightIcon');
      if (vcState.opts.badge) propsList.push('Boolean: showMeta + Text: metaLabel');
      if (vcState.opts.loading) propsList.push('State variant: loading (добавляет +1 состояние, а не ×2 матрицы)');

      vcCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:16px;">
          <div style="background:var(--surface); border:1px solid var(--rose-border); border-radius:12px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:13px; font-weight:750; color:var(--rose);">Всё через Variants (в лоб)</span>
              <span class="badge badge-rose">${naiveVariants} вариантов</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:3px; min-height:56px; align-content:flex-start;">
              ${makeDots(naiveDots, 'var(--rose)')}
              ${naiveVariants > 160 ? `<span class="mono" style="font-size:11px; color:var(--rose); margin-left:4px;">+${naiveVariants - 160} ещё</span>` : ''}
            </div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:10px;">
              Каждая булева опция умножает матрицу на 2. Правка одного отступа требует проверки сотен узлов.
            </div>
          </div>

          <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:12px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:13px; font-weight:750; color:var(--emerald);">Variants + Component Properties</span>
              <span class="badge badge-emerald">${smartVariants} вариантов</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:3px; min-height:56px; align-content:flex-start;">
              ${makeDots(smartDots, 'var(--emerald)')}
            </div>
            <div style="font-size:12px; color:var(--text-secondary); margin-top:10px; line-height:1.45;">
              ${propsList.length ? propsList.join('<br/>') : 'Включите опции выше, чтобы увидеть выигрыш Component Properties.'}
            </div>
          </div>
        </div>
      `;

      vcMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Матрица «в лоб»</div>
          <div class="metric-card-val" style="color:${naiveVariants > 100 ? 'var(--rose)' : 'var(--amber)'};">${naiveVariants}</div>
          <div class="metric-card-sub">~${naiveLayersPer100.toLocaleString('ru-RU')} слоёв в библиотеке</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">С Properties</div>
          <div class="metric-card-val" style="color:var(--emerald);">${smartVariants}</div>
          <div class="metric-card-sub">~${smartLayersPer100.toLocaleString('ru-RU')} слоёв в библиотеке</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Сжатие матрицы</div>
          <div class="metric-card-val" style="color:var(--accent);">×${reduction}</div>
          <div class="metric-card-sub">Минус ${savedPct}% лишних вариантов</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Вердикт архитектуры</div>
          <div class="metric-card-val" style="font-size:14px; color:${smartVariants <= 60 ? 'var(--emerald)' : 'var(--amber)'};">
            ${smartVariants <= 60 ? 'Здоровый компонент' : 'Пора разбить на 2'}
          </div>
          <div class="metric-card-sub">${smartVariants <= 60 ? 'Быстрый рендер и лёгкий суппорт' : 'Вынесите редкие темы отдельно'}</div>
        </div>
      `;
    }

    if (sizesEl) {
      sizesEl.addEventListener('input', () => {
        vcState.sizes = Number(sizesEl.value);
        renderVariantCalc();
      });
    }
    if (themesEl) {
      themesEl.addEventListener('input', () => {
        vcState.themes = Number(themesEl.value);
        renderVariantCalc();
      });
    }
    if (statesEl) {
      statesEl.addEventListener('input', () => {
        vcState.states = Number(statesEl.value);
        renderVariantCalc();
      });
    }
    optBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.vcOpt21;
        vcState.opts[key] = !vcState.opts[key];
        btn.classList.toggle('active', vcState.opts[key]);
        renderVariantCalc();
      });
    });
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.vcPreset21;
        const p = presets[key];
        vcState.preset = key;
        vcState.sizes = p.sizes;
        vcState.themes = p.themes;
        vcState.states = p.states;
        vcState.opts = { ...p.opts };
        sizesEl.value = p.sizes;
        themesEl.value = p.themes;
        statesEl.value = p.states;
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        optBtns.forEach((b) => b.classList.toggle('active', vcState.opts[b.dataset.vcOpt21]));
        renderVariantCalc();
      });
    });
    renderVariantCalc();

    /* 2. Slot Pattern Modal Constructor */
    const slotCanvas = rootEl.querySelector('#slotCanvas21');
    const slotVerdict = rootEl.querySelector('#slotVerdict21');
    const slotBodyBtns = rootEl.querySelectorAll('[data-slot-body21]');
    const slotFooterBtns = rootEl.querySelectorAll('[data-slot-footer21]');
    const slotDetachBtn = rootEl.querySelector('#slotDetachBtn21');

    const slotState = { body: 'placeholder', footer: 'dual', detached: false };

    const bodyTemplates = {
      placeholder: {
        title: 'Заголовок модального окна',
        layer: '◇ _Slot / Placeholder (Instance Swap)',
        html: `
          <div style="border:2px dashed var(--violet); background:var(--violet-soft); border-radius:10px; padding:22px 14px; text-align:center;">
            <div style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--violet);">❖ _Slot / BodyContent</div>
            <div style="font-size:12px; color:var(--text-secondary); margin-top:4px;">Подмените на локальный компонент через Instance Swap</div>
          </div>
        `
      },
      payment: {
        title: 'Оплата подписки Pro',
        layer: '◇ Local / Form_PaymentCard',
        html: `
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="font-size:12px; font-weight:650; color:var(--text-secondary);">Номер карты</div>
            <div style="height:36px; border:1px solid var(--border-strong); border-radius:8px; padding:0 12px; display:flex; align-items:center; font-family:var(--font-mono); font-size:13px; background:var(--bg);">4276 •••• •••• 8814</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div style="height:36px; border:1px solid var(--border); border-radius:8px; padding:0 10px; display:flex; align-items:center; font-family:var(--font-mono); font-size:12.5px; color:var(--text-muted); background:var(--bg);">09 / 28</div>
              <div style="height:36px; border:1px solid var(--border); border-radius:8px; padding:0 10px; display:flex; align-items:center; font-family:var(--font-mono); font-size:12.5px; color:var(--text-muted); background:var(--bg);">CVC •••</div>
            </div>
          </div>
        `
      },
      delete: {
        title: 'Удалить рабочее пространство?',
        layer: '◇ Local / Alert_DeleteConfirm',
        html: `
          <div style="padding:12px 14px; border-radius:10px; background:var(--rose-soft); border:1px solid var(--rose-border); font-size:13px; color:var(--text); line-height:1.5;">
            Все 14 файлов и история версий будут удалены безвозвратно через 7 дней. Участники потеряют доступ мгновенно.
          </div>
        `
      },
      plan: {
        title: 'Выберите тариф',
        layer: '◇ Local / Cards_PlanPicker',
        html: `
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
            <div style="padding:12px; border-radius:10px; border:2px solid var(--accent); background:var(--accent-soft);">
              <div style="font-weight:750; font-size:13.5px;">Team</div>
              <div class="mono" style="font-size:14px; font-weight:800; color:var(--accent); margin-top:4px;">1 900 ₽/мес</div>
            </div>
            <div style="padding:12px; border-radius:10px; border:1px solid var(--border); background:var(--bg);">
              <div style="font-weight:750; font-size:13.5px;">Enterprise</div>
              <div class="mono" style="font-size:14px; font-weight:800; color:var(--text-secondary); margin-top:4px;">4 900 ₽/мес</div>
            </div>
          </div>
        `
      }
    };

    function renderSlotLab() {
      if (!slotCanvas || !slotVerdict) return;
      const tpl = bodyTemplates[slotState.body];

      let footerHTML = '';
      let footerLayer = '◇ Footer / DualActions';
      if (slotState.footer === 'dual') {
        footerHTML = `
          <div style="display:flex; justify-content:flex-end; gap:8px; padding-top:14px; border-top:1px solid var(--border);">
            <button type="button" class="btn btn-sm btn-secondary" style="pointer-events:none;">Отмена</button>
            <button type="button" class="btn btn-sm btn-primary" style="pointer-events:none;">Продолжить</button>
          </div>
        `;
      } else if (slotState.footer === 'danger') {
        footerLayer = '◇ Footer / DangerConfirm';
        footerHTML = `
          <div style="display:flex; justify-content:flex-end; gap:8px; padding-top:14px; border-top:1px solid var(--border);">
            <button type="button" class="btn btn-sm btn-secondary" style="pointer-events:none;">Оставить</button>
            <button type="button" class="btn btn-sm" style="background:var(--rose); color:#fff; border:1px solid var(--rose); pointer-events:none;">Удалить</button>
          </div>
        `;
      } else {
        footerLayer = 'Footer (showFooter = false)';
      }

      const shellColor = slotState.detached ? 'var(--rose)' : 'var(--violet)';
      const shellIcon = slotState.detached ? '# Frame (Detached!)' : '◇ DS / Modal (Linked Instance)';

      slotCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(200px, 240px) minmax(0, 1fr); gap:16px; align-items:start;">
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:12px; font-family:var(--font-mono); font-size:11.5px; line-height:1.7;">
            <div style="font-weight:700; color:${shellColor};">${shellIcon}</div>
            <div style="padding-left:14px; color:var(--text-secondary);">├─ Header (Title + Close)</div>
            <div style="padding-left:14px; color:var(--accent); font-weight:700;">├─ ${tpl.layer}</div>
            <div style="padding-left:14px; color:var(--text-muted);">└─ ${footerLayer}</div>
          </div>

          <div style="background:var(--surface); border:2px solid ${shellColor}; border-radius:14px; padding:18px; box-shadow:var(--shadow-sm); display:flex; flex-direction:column; gap:14px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div style="font-size:15.5px; font-weight:750; color:var(--text);">${tpl.title}</div>
              <span style="width:26px; height:26px; border-radius:7px; background:var(--bg-subtle); display:grid; place-items:center; color:var(--text-muted); font-weight:700;">×</span>
            </div>
            ${tpl.html}
            ${footerHTML}
          </div>
        </div>
      `;

      if (slotState.detached) {
        slotVerdict.innerHTML =
          '<strong style="color:var(--rose);">Опасность Detach:</strong> связь с библиотекой разорвана. Когда команда дизайн-системы обновит скругления, отступы или контраст крестика закрытия, эта модалка останется старой навсегда.';
      } else {
        slotVerdict.innerHTML =
          '<strong style="color:var(--emerald);">Живая связь с библиотекой:</strong> оболочка <code>DS / Modal</code> остаётся инстансом, а внутренний контент свободно меняется через <code>Instance Swap</code> на любой локальный модуль.';
      }
    }

    slotBodyBtns.forEach((b) =>
      b.addEventListener('click', () => {
        slotState.body = b.dataset.slotBody21;
        slotBodyBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSlotLab();
      })
    );
    slotFooterBtns.forEach((b) =>
      b.addEventListener('click', () => {
        slotState.footer = b.dataset.slotFooter21;
        slotFooterBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSlotLab();
      })
    );
    if (slotDetachBtn) {
      slotDetachBtn.addEventListener('click', () => {
        slotState.detached = !slotState.detached;
        slotDetachBtn.classList.toggle('active', slotState.detached);
        slotDetachBtn.textContent = slotState.detached ? 'Симулировать Detach: ВКЛ' : 'Симулировать Detach: выкл';
        renderSlotLab();
      });
    }
    renderSlotLab();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(rootEl.querySelector('#quizContainer21'), rootEl.querySelector('#quizReset21'), [
      {
        q: '1. У компонента кнопки 3 размера, 3 темы, 4 состояния, а также опциональная иконка слева, иконка справа и счётчик. Как правильно сократить матрицу?',
        options: [
          'Создать все 288 вариантов, чтобы дизайнеры выбирали готовые комбинации.',
          'Оставить в Variants только Size × Theme × State (36 вариантов), а обе иконки и счётчик вынести в Boolean + Instance Swap + Text Properties.',
          'Вынести Size и State в Boolean-свойства.',
          'Удалить состояния Hover и Focus из библиотеки.'
        ],
        answer: 1,
        explanation:
          'Геометрия и цветовые состояния остаются в Variants, а наличие/отсутствие элементов переносится в Component Properties — число вариантов падает с 288 до 36 без потери возможностей.'
      },
      {
        q: '2. При переключении инстанса кнопки с Primary на Secondary введённый текст «Отправить» сбрасывается обратно на «Button». В чём причина?',
        options: [
          'У текстового слоя разные имена внутри вариантов Primary и Secondary.',
          'У кнопки выключен Auto Layout.',
          'Текст нужно оборачивать в Group.',
          'Figma всегда сбрасывает текст при смене варианта.'
        ],
        answer: 0,
        explanation:
          'Figma сохраняет Overrides только между слоями с совпадающими именами и иерархией. Назовите текстовый слой одинаково (например, Label) во всех вариантах или привяжите его к Text Property.'
      },
      {
        q: '3. Зачем в модальном окне или карточке используют паттерн Slot (вложенный плейсхолдер + Instance Swap)?',
        options: [
          'Чтобы ускорить экспорт PNG.',
          'Чтобы менять внутренний контент на произвольные модули, не делая Detach основного компонента и сохраняя обновления оболочки из библиотеки.',
          'Чтобы запретить разработчикам видеть внутренние слои в Dev Mode.',
          'Чтобы отказаться от Auto Layout внутри карточек.'
        ],
        answer: 1,
        explanation:
          'Слот даёт полную свободу для контента внутри жёстко управляемой оболочки дизайн-системы, полностью снимая необходимость в Detach Instance.'
      },
      {
        q: '4. В файле продукта Figma показала красное предупреждение «75% Memory Usage». Что чаще всего служит первопричиной?',
        options: [
          'Слишком много шрифтов Google Fonts.',
          'Массовые скрытые слои внутри тяжёлых компонентов (например, 8 скрытых режимов в каждой ячейке таблицы на 50 экранах).',
          'Использование Component Properties вместо Variants.',
          'Включённый режим Auto Layout Wrap.'
        ],
        answer: 1,
        explanation:
          'Скрытые слои внутри инстансов полностью загружаются в память. Дробление тяжёлых ячеек на лёгкие компоненты или Instance Swap резко снижает потребление RAM.'
      },
      {
        q: '5. Что даёт настройка Exposed Nested Instances на компоненте карточки?',
        options: [
          'Позволяет настраивать свойства вложенных компонентов (например, кнопки или бейджа) прямо в правой панели родительской карточки без глубокого прокликивания слоёв.',
          'Публикует локальные компоненты в общую библиотеку автоматически.',
          'Увеличивает максимальный лимит памяти Figma до 4 ГБ.',
          'Превращает все вложенные слои в переменные.'
        ],
        answer: 0,
        explanation:
          'Exposed Nested Instances выводит настройки выбранных дочерних компонентов наверх, ускоряя сборку экранов для всей команды.'
      },
      {
        q: '6. После появления Multi-edit Variants в Figma как изменился подход к скрытым .base-компонентам?',
        options: [
          'Base-компоненты стали обязательны для каждой кнопки и иконки.',
          'Для большинства базовых контролов плоская структура + Multi-edit предпочтительнее: меньше вложенности, меньше памяти и стабильнее Overrides.',
          'Multi-edit полностью заменяет Component Properties.',
          'Base-компоненты больше нельзя создать в Figma.'
        ],
        answer: 1,
        explanation:
          'Multi-edit позволяет править одинаковые слои во всех вариантах одновременно, поэтому лишняя прослойка .base для простых компонентов стала избыточной.'
      }
    ]);
  }
};
