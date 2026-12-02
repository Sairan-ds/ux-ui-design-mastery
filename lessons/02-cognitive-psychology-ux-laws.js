window.UX_LESSONS['02-cognitive-psychology-ux-laws'] = {
  lead: 'Удобный интерфейс не спорит с устройством человеческого мозга и моторики. Разбираем рабочую память, законы Фиттса, Хика, Якоба и гештальт-принципы — и проверяем каждый из них на живых симуляторах.',
  html: `
    <section class="lesson-section">
      <h2 id="why-psychology">Почему психология важнее визуальных трендов</h2>
      <p>Тренды в UI меняются каждые два-три года: скевоморфизм, плоский дизайн, неоморфизм, стекло, тёмные градиенты. Устройство человеческого зрения, внимания и моторики почти не менялось десятки тысяч лет. Дизайнер, который опирается на когнитивную психологию, способен обосновать любое решение без аргумента «мне так кажется красивее».</p>
      <p>У пользователя в момент работы с вашим экраном действуют три жёстких ограничения:</p>
      <ul>
        <li><strong>Узкая рабочая память.</strong> Человек удерживает в активном фокусе не «7±2» объекта (старый миф из искажённого пересказа статьи Джорджа Миллера 1956 года), а около <strong>3–4 смысловых групп (chunks)</strong> одновременно. Любой лишний блок вытесняет предыдущий.</li>
        <li><strong>Сканирование вместо чтения.</strong> Исследования Nielsen Norman Group показывают, что на обычной веб-странице люди прочитывают около 20–28% текста. Остальное они проскакивают взглядом в поисках зацепок.</li>
        <li><strong>Цена физического и умственного усилия.</strong> Чем меньше цель для нажатия, чем дальше до неё тянуться и чем больше похожих вариантов перед глазами, тем выше шанс, что человек ошибётся или закроет вкладку.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="fitts-law">Закон Фиттса: размер цели и дистанция в миллисекундах</h2>
      <p>В 1954 году психолог Пол Фиттс вывел формулу: <strong>время попадания в цель зависит от расстояния до неё и её ширины</strong>. Маленькая иконка крестика в углу экрана требует высокой точности и замедляет человека. Крупная кнопка рядом с местом, где уже находится курсор или большой палец, нажимается почти мгновенно.</p>
      <pre><code>T = a + b · log₂(2D / W)
где D — расстояние до цели, W — ширина цели вдоль оси движения</code></pre>
      <p>Проверьте закон Фиттса на себе прямо сейчас. Пройдите короткую серию из 6 кликов в режиме «Мелкие далёкие кнопки (22 px)», а затем переключитесь на «Эргономичные цели (52 px)» и сравните своё среднее время реакции.</p>

      <div class="widget-card" id="fittsWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр закона Фиттса (живой замер реакции)</div>
            <div class="widget-subtitle">Кликните по 6 появляющимся целям подряд в двух режимах</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-fitts-mode="hard">Плохой UI (22 px)</button>
            <button type="button" class="pill-toggle" data-fitts-mode="easy">Хороший UI (52 px)</button>
            <button type="button" class="btn btn-sm btn-secondary" id="fittsStartBtn">Заново</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="fitts-arena" id="fittsArena"></div>
          <div class="metrics-strip">
            <div class="metric-card">
              <div class="metric-card-label">Текущая серия</div>
              <div class="metric-card-val" id="fittsProgress">0 / 6</div>
              <div class="metric-card-sub" id="fittsModeLabel">Режим: 22 px</div>
            </div>
            <div class="metric-card">
              <div class="metric-card-label">Среднее время (22 px)</div>
              <div class="metric-card-val" id="fittsHardAvg">—</div>
              <div class="metric-card-sub" id="fittsHardMiss">Промахи: 0</div>
            </div>
            <div class="metric-card">
              <div class="metric-card-label">Среднее время (52 px)</div>
              <div class="metric-card-val" id="fittsEasyAvg">—</div>
              <div class="metric-card-sub" id="fittsEasyMiss">Промахи: 0</div>
            </div>
          </div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Три практических вывода из закона Фиттса</div>
        <ul>
          <li><strong>Тач-цели на мобильных:</strong> минимум <code>44×44 pt</code> (Apple HIG) или <code>48×48 dp</code> (Material 3). Иконка может быть 20 px, но кликабельная область вокруг неё должна быть не меньше 44 px.</li>
          <li><strong>Углы и края десктопа — «бесконечные» цели:</strong> курсор упирается в край монитора, поэтому меню у верхней границы (как в macOS) или кнопка «Пуск» в углу попадаются без прицеливания.</li>
          <li><strong>Опасные действия — наоборот:</strong> кнопку «Удалить аккаунт навсегда» намеренно держат дальше от основного потока и никогда не ставят вплотную к «Сохранить».</li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="hicks-law">Закон Хика и постепенное раскрытие (Progressive Disclosure)</h2>
      <p>Закон Хика–Хаймана описывает, как растёт время принятия решения с увеличением числа вариантов. Чем больше равнозначных кнопок и фильтров вываливается на человека одновременно, тем дольше он тормозит и тем выше шанс «паралича выбора».</p>
      <p><strong>Важная оговорка, которую часто забывают:</strong> закон Хика не означает «спрячьте всё в три уровня вложенного меню». Дробить 8 понятных разделов на 2 кнопки с подменю — только хуже. Закон работает против <em>неструктурированного списка равнозначных вариантов</em>. Лекарство — <strong>группировка (chunking)</strong>, выделение рекомендуемого варианта и <strong>Progressive Disclosure</strong> (сначала главное, продвинутое — по кнопке «Ещё»).</p>

      <div class="widget-card" id="hicksWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория закона Хика: найдите действие «Экспорт в PDF»</div>
            <div class="widget-subtitle">Сравните плоскую кучу из 16 кнопок и сгруппированную панель</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-hicks="flat">16 кнопок в ряд</button>
            <button type="button" class="pill-toggle" data-hicks="grouped">Группировка + приоритет</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="hicksStage"></div>
          <div id="hicksStatus" style="margin-top:12px; font-size:13.5px; color:var(--text-secondary);"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="gestalt">Гештальт-принципы: как глаз сам собирает структуру</h2>
      <p>Мозг не воспринимает экран как сотни отдельных пикселей — он мгновенно ищет связи и группирует объекты. Четыре гештальт-принципа закрывают 90% задач композиции в UI:</p>
      <ul>
        <li><strong>Близость (Proximity):</strong> элементы, стоящие рядом, воспринимаются как одна группа. Это самый сильный инструмент группировки — сильнее цвета и рамок.</li>
        <li><strong>Сходство (Similarity):</strong> элементы одного цвета, формы или шрифта выглядят однородными по функции (например, все синие слова кажутся кликабельными).</li>
        <li><strong>Общий регион (Common Region):</strong> фон, карточка или рамка объединяют содержимое внутри себя. Но если ставить рамку вокруг каждого поля, экран превращается в «клетку».</li>
        <li><strong>Непрерывность и выравнивание (Continuity):</strong> глаз легко скользит по одной вертикальной линии. Рваные отступы заставляют взгляд прыгать.</li>
      </ul>

      <div class="widget-card" id="gestaltWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Песочница Гештальт-принципов</div>
            <div class="widget-subtitle">Крутите ползунки и смотрите, как меняется читаемость связи «подпись ↔ поле»</div>
          </div>
          <span class="badge badge-accent" id="gestaltVerdictBadge">Связь понятна</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Отступ «подпись → поле» (внутренний)</span>
                <span class="control-value" id="gInnerVal">6 px</span>
              </div>
              <input type="range" id="gInnerRange" min="2" max="28" value="6" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Отступ между полями (внешний)</span>
                <span class="control-value" id="gOuterVal">22 px</span>
              </div>
              <input type="range" id="gOuterRange" min="6" max="36" value="22" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Общий регион (подложка секции)</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-g-region="on">Сгруппировано</button>
                <button type="button" class="pill-toggle" data-g-region="off">Без подложки</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas">
            <div id="gestaltPreview" style="max-width:440px; margin:0 auto;"></div>
          </div>
          <div id="gestaltExplanation" style="margin-top:12px; font-size:13.5px; color:var(--text-secondary);"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="cognitive-load">Три вида когнитивной нагрузки и детектор лишнего шума</h2>
      <p>Психолог Джон Свеллер разделил когнитивную нагрузку на три части:</p>
      <ol>
        <li><strong>Внутренняя (Intrinsic):</strong> сложность самой предметной области (оформление ипотеки сложнее заказа кофе — её нельзя убрать до нуля, но можно разбить на понятные шаги).</li>
        <li><strong>Посторонняя (Extraneous):</strong> всё, что мешает и создано плохим дизайном — лишние поля, канцелярит, коды вместо человеческих названий, мигающие баннеры, непоследовательные кнопки.</li>
        <li><strong>Полезная (Germane):</strong> усилие на усвоение понятного паттерна, который потом работает на автомате (например, свайп для архивации письма).</li>
      </ol>
      <p>Попробуйте последовательно выключить постороннюю нагрузку в мини-форме поиска билета ниже и проследите, как меняется индекс ясности экрана.</p>

      <div class="widget-card" id="cogLoadWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор снижения когнитивной нагрузки</div>
            <div class="widget-subtitle">Включайте улучшения и наблюдайте, как разгружается экран</div>
          </div>
          <span class="badge badge-rose" id="cogScoreBadge">Нагрузка: Высокая</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle" data-cog="humanCodes">Города вместо IATA-кодов</button>
            <button type="button" class="pill-toggle" data-cog="hideRare">Спрятать редкие опции (Progressive Disclosure)</button>
            <button type="button" class="pill-toggle" data-cog="defaults">Умные значения по умолчанию</button>
            <button type="button" class="pill-toggle" data-cog="cleanCopy">Убрать промо-шум</button>
          </div>
          <div class="studio-canvas" id="cogStage"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="laws-cheatsheet">Ещё 4 закона UX, которые работают каждый день</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Закон</th>
              <th>Суть</th>
              <th>Как применять в продукте</th>
              <th>Граница применимости</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Закон Якоба (Jakob’s Law)</strong></td>
              <td>Пользователи проводят 99% времени на других сайтах и ждут привычных паттернов от вашего.</td>
              <td>Логотип слева ведёт на главную, корзина в правом верхнем углу, поиск — иконка лупы.</td>
              <td>Ломайте привычку только тогда, когда новый паттерн объективно быстрее на порядок.</td>
            </tr>
            <tr>
              <td><strong>Порог Доэрти (400 мс)</strong></td>
              <td>Когда система отвечает быстрее 400 мс, человек не теряет поток мыслей и не ждёт.</td>
              <td>Мгновенный отклик нажатия, Optimistic UI, скелетоны и стриминг ответа AI вместо пустого экрана.</td>
              <td>Для опасных финансовых операций короткая искусственная пауза (1–2 сек) иногда повышает доверие к проверке.</td>
            </tr>
            <tr>
              <td><strong>Эффект Пик–Конца (Peak–End Rule)</strong></td>
              <td>Люди запоминают опыт не по среднему значению, а по самой сильной эмоции и финалу.</td>
              <td>Уберите фрустрацию на критичном шаге (оплата) и сделайте тёплый, ясный экран завершения с чётким следующим шагом.</td>
              <td>Не замаскирует системно сломанный продукт, но сильно влияет на возврат и оценки в сторах.</td>
            </tr>
            <tr>
              <td><strong>Закон Теслера (Сохранение сложности)</strong></td>
              <td>В любой системе есть неустранимое ядро сложности — его несёт либо пользователь, либо система.</td>
              <td>Перекладывайте рутину на код и AI: автозаполнение адреса, определение банка по первым 6 цифрам карты, умные дефолты.</td>
              <td>Нельзя упрощать до состояния «чёрного ящика», где пользователь теряет контроль над критичным действием.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-02">Практическое задание: разгрузка перегруженного экрана</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 02 · 40 минут</div>
        <h3 style="margin-top:0;">Примените законы UX к экрану настроек или фильтров</h3>
        <p>Найдите любой перегруженный экран настроек, фильтров или оформления заявки (в веб-сервисе или приложении). Сделайте его быстрый редизайн в Figma или на бумаге, фиксируя каждое решение ссылкой на конкретный принцип.</p>

        <ul class="checklist" data-checklist-id="l02-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проверены размеры всех кликабельных целей (минимум 44×44 px на мобильном, достаточный padding на десктопе).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Элементы разбиты на 3–4 логические группы с явным правилом близости (внутренний отступ меньше внешнего минимум в 2 раза).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Редкие параметры вынесены под Progressive Disclosure («Дополнительные фильтры» / «Ещё настройки»).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Выставлены разумные значения по умолчанию там, где 80% пользователей выбирают одно и то же (Закон Теслера).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Напротив каждого изменения в конспекте указано, какую нагрузку оно сняло (постороннюю или внутреннюю).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-02">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 вопросов по когнитивной психологии и законам UX</div>
            <div class="widget-subtitle">Проверьте, как вы применяете законы без догм</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset02">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer02"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Fitts's Law Reaction Lab */
    const arena = rootEl.querySelector('#fittsArena');
    const progressEl = rootEl.querySelector('#fittsProgress');
    const modeLabelEl = rootEl.querySelector('#fittsModeLabel');
    const hardAvgEl = rootEl.querySelector('#fittsHardAvg');
    const easyAvgEl = rootEl.querySelector('#fittsEasyAvg');
    const hardMissEl = rootEl.querySelector('#fittsHardMiss');
    const easyMissEl = rootEl.querySelector('#fittsEasyMiss');
    const startBtn = rootEl.querySelector('#fittsStartBtn');
    const modeBtns = rootEl.querySelectorAll('[data-fitts-mode]');

    const TOTAL_HITS = 6;
    const fitts = {
      mode: 'hard',
      step: 0,
      lastTime: 0,
      times: [],
      misses: { hard: 0, easy: 0 },
      results: { hard: null, easy: null }
    };

    function spawnFittsTarget() {
      if (!arena) return;
      const size = fitts.mode === 'hard' ? 22 : 52;
      const pad = 16;
      const w = Math.max(arena.clientWidth || 500, 260);
      const h = arena.clientHeight || 260;

      // Чередуем левую и правую половину, чтобы дистанция D была ощутимой
      const onRight = fitts.step % 2 === 1;
      const minX = onRight ? Math.floor(w * 0.56) : pad;
      const maxX = onRight ? w - size - pad : Math.floor(w * 0.36);
      const x = Math.max(pad, Math.min(w - size - pad, minX + Math.random() * Math.max(10, maxX - minX)));
      const y = pad + Math.random() * Math.max(10, h - size - pad * 2);

      arena.innerHTML = `<button type="button" class="fitts-target" id="fittsDot" style="width:${size}px; height:${size}px; left:${Math.round(x)}px; top:${Math.round(y)}px;">${fitts.step + 1}</button>`;
      fitts.lastTime = performance.now();

      const dot = arena.querySelector('#fittsDot');
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const elapsed = performance.now() - fitts.lastTime;
        if (fitts.step > 0) fitts.times.push(elapsed); // 1-й клик запускает темп
        fitts.step += 1;
        updateFittsUI();
        if (fitts.step < TOTAL_HITS) {
          spawnFittsTarget();
        } else {
          const avg = Math.round(fitts.times.reduce((a, b) => a + b, 0) / Math.max(1, fitts.times.length));
          fitts.results[fitts.mode] = avg;
          arena.innerHTML = `
            <div style="height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:20px;">
              <div style="font-weight:800; font-size:20px; margin-bottom:6px;">Серия завершена: ${avg} мс на клик</div>
              <div style="font-size:13.5px; color:var(--text-secondary); max-width:420px;">
                ${
                  fitts.mode === 'hard'
                    ? 'Теперь переключитесь на «Хороший UI (52 px)» сверху и сравните разницу в скорости и числе промахов.'
                    : 'Сравните два результата: увеличение цели вдвое заметно ускоряет попадание и снимает напряжение.'
                }
              </div>
            </div>`;
          updateFittsUI();
        }
      });
    }

    function updateFittsUI() {
      if (progressEl) progressEl.textContent = `${fitts.step} / ${TOTAL_HITS}`;
      if (modeLabelEl) modeLabelEl.textContent = fitts.mode === 'hard' ? 'Режим: 22 px' : 'Режим: 52 px';
      if (hardAvgEl) hardAvgEl.textContent = fitts.results.hard ? `${fitts.results.hard} мс` : '—';
      if (easyAvgEl) easyAvgEl.textContent = fitts.results.easy ? `${fitts.results.easy} мс` : '—';
      if (hardMissEl) hardMissEl.textContent = `Промахи: ${fitts.misses.hard}`;
      if (easyMissEl) easyMissEl.textContent = `Промахи: ${fitts.misses.easy}`;
    }

    function resetFitts(mode) {
      if (mode) fitts.mode = mode;
      fitts.step = 0;
      fitts.times = [];
      fitts.misses[fitts.mode] = 0;
      modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.fittsMode === fitts.mode));
      updateFittsUI();
      spawnFittsTarget();
    }

    if (arena) {
      arena.addEventListener('click', () => {
        if (fitts.step > 0 && fitts.step < TOTAL_HITS) {
          fitts.misses[fitts.mode] += 1;
          updateFittsUI();
        }
      });
    }
    modeBtns.forEach((b) => b.addEventListener('click', () => resetFitts(b.dataset.fittsMode)));
    if (startBtn) startBtn.addEventListener('click', () => resetFitts(fitts.mode));
    resetFitts('hard');

    /* 2. Hick's Law Lab */
    const hicksStage = rootEl.querySelector('#hicksStage');
    const hicksStatus = rootEl.querySelector('#hicksStatus');
    const hicksBtns = rootEl.querySelectorAll('[data-hicks]');
    let hicksMode = 'flat';
    let hicksStart = 0;

    const flatActions = [
      'Копировать', 'Архивировать', 'Печать', 'Настройки',
      'Поделиться', 'Переименовать', 'История', 'Комментарии',
      'Дублировать', 'Переместить', 'Экспорт в PDF', 'Права доступа',
      'Теги', 'Сравнить', 'Шаблон', 'Удалить'
    ];

    function renderHicks() {
      if (!hicksStage || !hicksStatus) return;
      hicksStart = performance.now();
      hicksStatus.innerHTML = 'Задача: как можно быстрее нажмите <strong>«Экспорт в PDF»</strong>.';

      if (hicksMode === 'flat') {
        hicksStage.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${flatActions
              .map(
                (label) =>
                  `<button type="button" class="btn btn-sm btn-secondary" data-h-act="${label}">${label}</button>`
              )
              .join('')}
          </div>`;
      } else {
        hicksStage.innerHTML = `
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-h-act="Поделиться">Поделиться</button>
              <button type="button" class="btn btn-sm btn-secondary" data-h-act="Экспорт в PDF">Экспорт в PDF</button>
              <button type="button" class="btn btn-sm btn-secondary" data-h-act="Печать">Печать</button>
            </div>
            <details style="position:relative;">
              <summary class="btn btn-sm btn-secondary" style="list-style:none;">Ещё действия (13) ▾</summary>
              <div style="margin-top:8px; padding:10px; border-radius:10px; background:var(--surface); border:1px solid var(--border); display:grid; grid-template-columns:repeat(2, minmax(120px, 1fr)); gap:6px; font-size:12.5px;">
                <span>Копировать</span><span>Дублировать</span><span>Переименовать</span><span>Переместить</span>
                <span>История</span><span>Комментарии</span><span>Права доступа</span><span>Теги</span>
                <span>Сравнить</span><span>Шаблон</span><span>Настройки</span><span style="color:var(--rose);">Удалить</span>
              </div>
            </details>
          </div>`;
      }

      hicksStage.querySelectorAll('[data-h-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dt = ((performance.now() - hicksStart) / 1000).toFixed(2);
          if (btn.dataset.hAct === 'Экспорт в PDF') {
            hicksStatus.innerHTML = `<span style="color:var(--emerald); font-weight:700;">Найдено за ${dt} сек.</span> ${
              hicksMode === 'flat'
                ? 'Теперь переключите на «Группировка + приоритет» и почувствуйте, как взгляд сразу цепляется за нужную кнопку.'
                : 'Вынос 3 частых действий вперёд и скрытие 13 редких под «Ещё» экономит время на каждом экране.'
            }`;
          } else {
            hicksStatus.innerHTML = `Вы нажали «${btn.dataset.hAct}» — ищем <strong>«Экспорт в PDF»</strong>.`;
          }
        });
      });
    }

    hicksBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        hicksMode = btn.dataset.hicks;
        hicksBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderHicks();
      });
    });
    renderHicks();

    /* 3. Gestalt Playground */
    const gInnerRange = rootEl.querySelector('#gInnerRange');
    const gOuterRange = rootEl.querySelector('#gOuterRange');
    const gInnerVal = rootEl.querySelector('#gInnerVal');
    const gOuterVal = rootEl.querySelector('#gOuterVal');
    const gPreview = rootEl.querySelector('#gestaltPreview');
    const gVerdict = rootEl.querySelector('#gestaltVerdictBadge');
    const gExp = rootEl.querySelector('#gestaltExplanation');
    const gRegionBtns = rootEl.querySelectorAll('[data-g-region]');
    let gRegion = 'on';

    function renderGestalt() {
      if (!gPreview || !gInnerRange || !gOuterRange) return;
      const inner = Number(gInnerRange.value);
      const outer = Number(gOuterRange.value);
      gInnerVal.textContent = `${inner} px`;
      gOuterVal.textContent = `${outer} px`;

      const ratio = outer / Math.max(1, inner);
      let statusText = 'Связь чёткая';
      let badgeCls = 'badge badge-emerald';
      let exp = `Внешний отступ (${outer}px) больше внутреннего (${inner}px) в ${ratio.toFixed(1)} раза — глаз мгновенно связывает каждую подпись со своим полем.`;

      if (inner >= outer) {
        statusText = 'Связь сломана!';
        badgeCls = 'badge badge-rose';
        exp = `Внутренний отступ (${inner}px) ≥ внешнего (${outer}px)! Подпись «Рабочая почта» визуально прилипает к верхнему полю вместо своего.`;
      } else if (ratio < 1.6) {
        statusText = 'На грани путаницы';
        badgeCls = 'badge badge-amber';
        exp = `Разница между внутренним (${inner}px) и внешним (${outer}px) отступом слишком мала. Сделайте внешний отступ минимум в 2 раза больше.`;
      }

      gVerdict.className = badgeCls;
      gVerdict.textContent = statusText;
      gExp.textContent = exp;

      const wrapStyle =
        gRegion === 'on'
          ? 'background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:20px; box-shadow:var(--shadow-xs);'
          : 'padding:8px;';

      gPreview.innerHTML = `
        <div style="${wrapStyle}">
          <div style="margin-bottom:${outer}px;">
            <div style="font-size:13px; font-weight:650; margin-bottom:${inner}px;">Имя и фамилия</div>
            <div style="padding:9px 12px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg); font-size:13.5px;">Алина Соколова</div>
          </div>
          <div style="margin-bottom:${outer}px;">
            <div style="font-size:13px; font-weight:650; margin-bottom:${inner}px;">Рабочая почта</div>
            <div style="padding:9px 12px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg); font-size:13.5px;">alina@product.team</div>
          </div>
          <div>
            <div style="font-size:13px; font-weight:650; margin-bottom:${inner}px;">Роль в команде</div>
            <div style="padding:9px 12px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg); font-size:13.5px;">Product Designer</div>
          </div>
        </div>`;
    }

    if (gInnerRange) gInnerRange.addEventListener('input', renderGestalt);
    if (gOuterRange) gOuterRange.addEventListener('input', renderGestalt);
    gRegionBtns.forEach((b) => {
      b.addEventListener('click', () => {
        gRegion = b.dataset.gRegion;
        gRegionBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderGestalt();
      });
    });
    renderGestalt();

    /* 4. Cognitive Load Simulator */
    const cogState = { humanCodes: false, hideRare: false, defaults: false, cleanCopy: false };
    const cogStage = rootEl.querySelector('#cogStage');
    const cogScoreBadge = rootEl.querySelector('#cogScoreBadge');

    function renderCog() {
      if (!cogStage || !cogScoreBadge) return;
      const activeCount = Object.values(cogState).filter(Boolean).length;
      if (activeCount === 0) {
        cogScoreBadge.className = 'badge badge-rose';
        cogScoreBadge.textContent = 'Посторонняя нагрузка: Критическая';
      } else if (activeCount < 3) {
        cogScoreBadge.className = 'badge badge-amber';
        cogScoreBadge.textContent = `Посторонняя нагрузка: Средняя (${activeCount}/4)`;
      } else if (activeCount === 3) {
        cogScoreBadge.className = 'badge badge-accent';
        cogScoreBadge.textContent = 'Посторонняя нагрузка: Низкая (3/4)';
      } else {
        cogScoreBadge.className = 'badge badge-emerald';
        cogScoreBadge.textContent = 'Чистый фокус (4/4)';
      }

      const fromVal = cogState.humanCodes ? 'Москва (все аэропорты)' : 'MOW / SVO / DME / VKO';
      const toVal = cogState.humanCodes ? 'Стамбул' : 'IST / SAW';
      const dateVal = cogState.defaults ? '14 мая → 21 мая (7 ночей)' : 'ДД.ММ.ГГГГ — выберите вручную';
      const paxVal = cogState.defaults ? '1 взрослый · Эконом' : 'Укажите класс, тариф, багаж...';

      cogStage.innerHTML = `
        <div style="max-width:520px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px;">
          ${
            cogState.cleanCopy
              ? ''
              : `<div style="padding:8px 11px; margin-bottom:12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12px; color:var(--amber);">🔥 СРОЧНО! Оформите карту партнёра и получите 5000 бонусов! Осталось 03:12!</div>`
          }
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
            <div>
              <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:4px;">Откуда</div>
              <div style="padding:9px 11px; border:1px solid var(--border-strong); border-radius:8px; font-size:13px; background:var(--bg);">${fromVal}</div>
            </div>
            <div>
              <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:4px;">Куда</div>
              <div style="padding:9px 11px; border:1px solid var(--border-strong); border-radius:8px; font-size:13px; background:var(--bg);">${toVal}</div>
            </div>
            <div>
              <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:4px;">Даты</div>
              <div style="padding:9px 11px; border:1px solid var(--border-strong); border-radius:8px; font-size:13px; background:var(--bg);">${dateVal}</div>
            </div>
            <div>
              <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:4px;">Пассажиры</div>
              <div style="padding:9px 11px; border:1px solid var(--border-strong); border-radius:8px; font-size:13px; background:var(--bg);">${paxVal}</div>
            </div>
          </div>
          ${
            cogState.hideRare
              ? `<div style="font-size:12.5px; color:var(--accent); margin-bottom:12px;">+ Сложный маршрут, промокод, конкретная авиакомпания</div>`
              : `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px; font-size:12px; color:var(--text-muted);">
                   <div style="padding:7px; border:1px dashed var(--border-strong); border-radius:6px;">Код альянса (SkyTeam/Star)</div>
                   <div style="padding:7px; border:1px dashed var(--border-strong); border-radius:6px;">Класс бронирования (Y/B/M)</div>
                   <div style="padding:7px; border:1px dashed var(--border-strong); border-radius:6px;">Корпоративный PIN-код</div>
                   <div style="padding:7px; border:1px dashed var(--border-strong); border-radius:6px;">Макс. длительность стыковки</div>
                 </div>`
          }
          <button type="button" class="btn btn-primary" style="width:100%; cursor:default;">Найти билеты</button>
        </div>`;
    }

    rootEl.querySelectorAll('[data-cog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cog;
        cogState[key] = !cogState[key];
        btn.classList.toggle('active', cogState[key]);
        renderCog();
      });
    });
    renderCog();

    /* 5. Checklist & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer02'),
      rootEl.querySelector('#quizReset02'),
      [
        {
          q: '1. Вы делаете мобильное приложение для курьера, который пользуется телефоном одной рукой на ходу. Как применить закон Фиттса?',
          options: [
            'Вынести главную кнопку «Заказ доставлен» в правый верхний угол экрана размером 24×24 px',
            'Сделать крупную кнопку в нижней зоне досягаемости большого пальца (высота 48–56 px), а опасную кнопку «Отменить заказ» убрать дальше и сделать вторичной',
            'Скрыть все кнопки за свайпами без подписей',
            'Уменьшить все элементы, чтобы уместить больше текста на экране'
          ],
          answer: 1,
          explanation: 'Большая цель в естественной зоне большого пальца минимизирует время нажатия и число промахов на ходу, а удаление опасного действия защищает от случайного срабатывания.'
        },
        {
          q: '2. В форме три поля друг под другом. Подпись каждого поля отстоит от своего поля на 16 px, а от предыдущего поля — на 12 px. Что произойдёт?',
          options: [
            'Форма станет выглядеть просторнее и понятнее',
            'Нарушится гештальт-принцип близости: подпись визуально склеится с предыдущим полем вместо своего',
            'Ничего, пользователи читают сверху вниз и всё равно поймут',
            'Повысится контраст текста'
          ],
          answer: 1,
          explanation: 'Глаз группирует объекты по минимальному расстоянию. Внутренний отступ внутри пары «подпись + поле» всегда должен быть заметно меньше внешнего отступа между полями.'
        },
        {
          q: '3. Как правильно применять закон Хика к сложным фильтрам каталога?',
          options: [
            'Удалить все фильтры, кроме двух',
            'Вывести 4–5 самых частых фильтров на первый план, сгруппировать остальные по категориям и раскрывать по запросу (Progressive Disclosure)',
            'Показать все 45 фильтров одинаковыми чекбоксами в алфавитном порядке',
            'Заставить пользователя сначала пройти опрос из 10 экранов'
          ],
          answer: 1,
          explanation: 'Закон Хика не требует вырезать нужную функциональность — он требует структурировать и расставлять приоритеты, чтобы человек не тонул в редких параметрах.'
        },
        {
          q: '4. Сервер обрабатывает генерацию отчёта 4 секунды. Что лучше сделать с учётом порога Доэрти (400 мс)?',
          options: [
            'Ничего не показывать 4 секунды, а потом резко отрисовать готовый отчёт',
            'Мгновенно (до 100–200 мс) подтвердить нажатие и показать скелетон/прогресс этапов, чтобы человек чувствовал живую работу системы',
            'Заблокировать весь браузер на 4 секунды',
            'Перенаправить на главную страницу'
          ],
          answer: 1,
          explanation: 'Даже если операция долгая, сам интерфейс должен откликнуться мгновенно и показывать прогресс — иначе человек решит, что кнопка сломана, и нажмёт ещё три раза.'
        },
        {
          q: '5. Какой пример лучше всего иллюстрирует Закон Теслера (перенос сложности на систему)?',
          options: [
            'Убрать из формы доставки поле адреса, чтобы экран был пустым',
            'Определять город, индекс и подсказывать улицу по первым буквам автоматически вместо 6 ручных полей',
            'Перекрасить все кнопки в серый цвет',
            'Добавить подробную инструкцию на 3 абзаца над формой'
          ],
          answer: 1,
          explanation: 'Сложность проверки адреса никуда не делась — она перенесена с плеч пользователя на код и справочник.'
        },
        {
          q: '6. Что из перечисленного относится к посторонней (Extraneous) когнитивной нагрузке, которую нужно безжалостно удалять?',
          options: [
            'Необходимость выбрать дату вылета при покупке авиабилета',
            'Мигающий промо-баннер, технические коды ошибок и 8 лишних рамок вокруг каждой строки таблицы',
            'Подтверждение суммы перед банковским переводом',
            'Отображение итоговой цены доставки'
          ],
          answer: 1,
          explanation: 'Выбор даты и проверка суммы — суть самой задачи (внутренняя нагрузка). Визуальный шум, коды ошибок и лишние рамки — посторонняя нагрузка, созданная слабым дизайном.'
        }
      ]
    );
  }
};
