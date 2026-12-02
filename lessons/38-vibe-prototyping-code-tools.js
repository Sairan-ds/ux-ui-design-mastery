window.UX_LESSONS['38-vibe-prototyping-code-tools'] = {
  lead: 'Связать 45 экранов в Figma ради проверки умного поиска, живого ввода или пружинной анимации сегодня долго и обманчиво: пользователь не может печатать свой текст. Разбираем стек 2026 года (v0, Lovable, Figma Make, Cursor, Claude Code), матрицу выбора инструмента и границу между быстрым прототипом и продакшен-кодом.',
  html: `
    <section class="lesson-section">
      <h2 id="figma-vs-code-38">Почему живой браузерный прототип меняет дизайн-процесс</h2>
      <p>В Figma отлично исследовать композицию, выстраивать сетку, собирать библиотеку компонентов и сравнивать пять визуальных вариантов рядом на одном холсте. Но как только задача касается <strong>настоящего текстового ввода, фильтрации 50 строк, адаптивного переноса при ресайзе окна, потокового вывода AI или физики анимации</strong>, прототип в Figma превращается в хрупкую паутину из десятков дубликатов фреймов.</p>
      <p>В 2026 году продуктовый дизайнер за 20–40 минут собирает работающий прототип в HTML/React с настоящими данными, даёт ссылку пользователю на телефон и наблюдает за реальным поведением. Такой подход называют <strong>vibe-prototyping</strong> или <strong>code-first prototyping</strong>.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Инструмент (2026)</th>
              <th>Сильная сторона</th>
              <th>Привязка к вашей ДС</th>
              <th>Когда выбрать именно его</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Figma + Variables</strong></td>
              <td>Свободный холст, быстрое сравнение 4 концептов рядом, дизайн-система.</td>
              <td>100% нативная библиотека.</td>
              <td>Визуальное направление, типографика, сетка, согласование статичных экранов и токенов.</td>
            </tr>
            <tr>
              <td><strong>Figma Make</strong></td>
              <td>Мгновенное оживление существующего фрейма Figma без выхода из файла.</td>
              <td>Берёт слои и переменные напрямую из макета.</td>
              <td>Нужно быстро проверить микровзаимодействие или состояние экрана прямо на дизайн-ревью.</td>
            </tr>
            <tr>
              <td><strong>v0 (Vercel)</strong></td>
              <td>Чистый React + Tailwind + shadcn/ui, точечная итерация компонентов, деплой ссылкой.</td>
              <td>Хорошо принимает CSS-переменные и тему проекта.</td>
              <td>Сложные UI-компоненты: таблицы, фильтры, формы, дашборды и генеративные интерфейсы.</td>
            </tr>
            <tr>
              <td><strong>Lovable / Bolt</strong></td>
              <td>Быстрая сборка многоэкранного прототипа с маршрутами и базой данных (Supabase).</td>
              <td>Средняя — требует задать палитру и стиль в первом промпте.</td>
              <td>Проверка сквозного MVP или нового продукта с авторизацией и сохранением данных за день.</td>
            </tr>
            <tr>
              <td><strong>Cursor / Claude Code</strong></td>
              <td>Работа прямо в реальном репозитории команды поверх живых компонентов и токенов.</td>
              <td>100%: использует реальные компоненты продакшена.</td>
              <td>Точные прототипы поверх существующего продукта, проверка сложных состояний и мелкие UI PR.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Главный сдвиг 2026 года</div>
        <p>Прототипирование в коде не отменяет Figma. Они решают разные фазы: <strong>Figma побеждает в дивергенции и визуальной системе</strong> (сравнить 5 раскладок бок о бок), а <strong>живой код побеждает в проверке поведения</strong> (почувствовать задержки, ресайз, реальный ввод и крайние состояния руками).</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-tool-matrix-38">Лаборатория: матрица выбора «Figma vs Прототип в коде»</h2>
      <p>Не каждая задача требует открывать Cursor, и не каждую логику стоит мучить в Figma. Выберите параметры вашей текущей фичи — матрица посчитает оптимальный инструмент, скорость до юзабилити-теста и главные риски.</p>

      <div class="widget-card" id="matrixWidget38">
        <div class="widget-header">
          <div>
            <div class="widget-title">Матрица выбора: Figma vs v0 / Lovable vs Cursor / Claude Code</div>
            <div class="widget-subtitle">Настройте 4 параметра задачи и получите аргументированную рекомендацию</div>
          </div>
          <span class="badge badge-accent" id="matrixRecBadge38">Рекомендация</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>1. Новизна взаимодействия</span></div>
              <div class="pill-toggle-group" id="matInter38">
                <button type="button" class="pill-toggle active" data-mi38="standard">Типовой экран</button>
                <button type="button" class="pill-toggle" data-mi38="interactive">Фильтры / ввод</button>
                <button type="button" class="pill-toggle" data-mi38="motion">Анимация / AI-стрим</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>2. Реальные данные</span></div>
              <div class="pill-toggle-group" id="matData38">
                <button type="button" class="pill-toggle active" data-md38="static">Статика</button>
                <button type="button" class="pill-toggle" data-md38="mock">Поиск / формулы</button>
                <button type="button" class="pill-toggle" data-md38="live">Реальный API / репо</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>3. Дизайн-система</span></div>
              <div class="pill-toggle-group" id="matDs38">
                <button type="button" class="pill-toggle active" data-mds38="figma">Строгая в Figma</button>
                <button type="button" class="pill-toggle" data-mds38="code">Живая в коде</button>
                <button type="button" class="pill-toggle" data-mds38="zero">Новый продукт (0→1)</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>4. Главная цель</span></div>
              <div class="pill-toggle-group" id="matGoal38">
                <button type="button" class="pill-toggle active" data-mg38="visual">Визуал и ревью</button>
                <button type="button" class="pill-toggle" data-mg38="utest">Юзабилити-тест</button>
                <button type="button" class="pill-toggle" data-mg38="ship">Проверка и PR</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="matrixPreview38"></div>
          <div class="metrics-strip" id="matrixMetrics38"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-spec-builder-38">Лаборатория: конструктор спецификации для vibe-prototyping</h2>
      <p>Если написать в v0 или Cursor «сделай красивый фильтр каталога», вы получите шаблонный блок с одной строкой данных и без мобильной вёрстки. Сильные дизайнеры задают модели <strong>структурированную дизайн-спецификацию</strong>: токены, конкретный сценарий, крайние состояния и реальные данные. Соберите готовую спеку ниже и посмотрите, как растёт её защита от мусорного вывода.</p>

      <div class="widget-card" id="specWidget38">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор спецификации для v0 / Lovable / Cursor / Claude Code</div>
            <div class="widget-subtitle">Отметьте нужные блоки — получите чистый промпт-спеку для сборки живого прототипа</div>
          </div>
          <span class="badge badge-emerald" id="specQualityBadge38">Готовность спеки: 90%</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>1. Компонент / экран прототипа</span></div>
              <div class="pill-toggle-group" id="specCompGroup38">
                <button type="button" class="pill-toggle active" data-scomp38="filter">Умный фильтр + чипы</button>
                <button type="button" class="pill-toggle" data-scomp38="checkout">Чекаут с валидацией</button>
                <button type="button" class="pill-toggle" data-scomp38="triage">AI-разбор тикетов</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>2. Визуальная база</span></div>
              <div class="pill-toggle-group" id="specStyleGroup38">
                <button type="button" class="pill-toggle active" data-sst38="tokens">CSS-токены + Light/Dark</button>
                <button type="button" class="pill-toggle" data-sst38="shadcn">Tailwind + shadcn/ui</button>
                <button type="button" class="pill-toggle" data-sst38="minimal">Чистый HTML/CSS/JS</button>
              </div>
            </div>
          </div>

          <div class="control-group" style="margin-bottom:14px;">
            <div class="control-label"><span>3. Обязательные состояния и ограничения (защита от «сырого» прототипа)</span></div>
            <div class="pill-toggle-group" id="specStatesGroup38"></div>
          </div>

          <div class="studio-canvas" id="specOutput38"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="handoff-throwaway-vs-prod-38">Прототип в коде против продакшена: как работать с инженерами</h2>
      <p>Главная конфликтная точка 2026 года: дизайнер собрал рабочий прототип в Lovable или Cursor и приходит к фронтенду со словами «тут уже почти всё написано, просто залейте в прод». Почти всегда такой код нельзя катить напрямую — и это нормально. Прототип создан для проверки гипотезы на пользователях, а продакшен — для поддержки годами.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Слой</th>
              <th>Живой прототип (Throwaway)</th>
              <th>Продакшен-код</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Данные и состояние</strong></td>
              <td>Локальный JSON, <code>localStorage</code>, симуляция задержек.</td>
              <td>Реальный API, кеширование, обработка гонок запросов (race conditions).</td>
            </tr>
            <tr>
              <td><strong>Безопасность и права</strong></td>
              <td>Условный переключатель ролей в шапке.</td>
              <td>Проверка прав на сервере (RBAC), защита от XSS/CSRF, аудит.</td>
            </tr>
            <tr>
              <td><strong>Компоненты и доступность</strong></td>
              <td>Быстрые локальные стили, базовый фокус.</td>
              <td>Строгие компоненты дизайн-системы, полный ARIA, скринридеры, i18n.</td>
            </tr>
            <tr>
              <td><strong>Что забирать в прод?</strong></td>
              <td>Точные тайминги анимаций, формулы раскладки, CSS-токены, проверенную логику переходов.</td>
              <td>Переписывается чисто по архитектуре проекта — но без единого вопроса «как это должно себя вести».</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="accordion" id="vibeRulesAcc38">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Явно помечайте артефакт: «Throwaway Prototype» или «PR поверх дизайн-системы»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            В самом начале презентации проговаривайте инженерам: «Это одноразовый прототип для теста на 5 пользователях, его не нужно тянуть в прод — заберём только тайминги пружин и логику фильтров». Так вы мгновенно снимаете сопротивление разработки и получаете союзников.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Итерируйте по одному изменению за промпт</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда просите модель одновременно поменять сетку, добавить тёмную тему, переписать фильтр и подключить график, она ломает уже рабочие части. Действуйте короткими шагами: 1) скелет и данные → 2) логика и крайние состояния → 3) типографика, отступы 8pt и микроанимации.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Проверяйте прототип на реальном телефоне и с клавиатуры</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Главное преимущество код-прототипа пропадает, если смотреть его только в превью-окне 1440px. Откройте ссылку на смартфоне (проверьте высоту тач-зон ≥44px и появление клавиатуры) и пройдитесь по всем элементам клавишей <code>Tab</code>.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Храните в репозитории файл дизайн-правил (DESIGN_RULES.md / CLAUDE.md)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если вы прототипируете в Cursor или Claude Code поверх кодовой базы команды, один раз зафиксируйте в файле правил список токенов, запрет на произвольные hex-цвета, правила отступов и компоненты из вашей UI-библиотеки. Каждый следующий прототип сразу будет выглядеть как родной экран продукта.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Когда пора вернуться из кода обратно в Figma</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если после трёх итераций вы видите, что проблема не в механике, а в визуальной композиции и расстановке акцентов — закройте редактор кода и вернитесь в Figma. Передвигать блоки мышкой и сравнивать 4 композиции рядом в графическом редакторе всё ещё в 5 раз быстрее, чем описывать отступы текстом.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-38">Практическое задание: живой прототип компонента в браузере</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 38 · 40–50 минут</div>
        <h3 style="margin-top:0;">Соберите интерактивный прототип сложного фильтра и проверьте на живом человеке</h3>
        <p>Возьмите спецификацию из конструктора выше и соберите в v0, Lovable, Cursor или Claude Code рабочий браузерный прототип «Умного фильтра каталога с поиском, чипами активных фильтров и пустым состоянием». Проверьте результат по чек-листу:</p>
        <ul class="checklist" data-checklist-id="l38-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Перед генерацией написана короткая спецификация: токены, 8–10 реалистичных записей данных и список крайних состояний.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Работает реальный живой ввод в поиске, переключение 3+ фильтров, снятие отдельных чипов и кнопка «Сбросить всё».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Продумано пустое состояние («По вашему запросу ничего не найдено») с понятной подсказкой и быстрым сбросом фильтров.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Прототип проверен на ширине 360px (мобильный экран) и на клавиатуре (<code>Tab</code> / <code>Enter</code> / <code>Escape</code>).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проведён 10-минутный тест на 1–2 реальных людях с заданием найти конкретную позицию, записаны 2 неочевидные точки трения.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Описано, какие параметры прототипа (тайминги, состояния, правила сброса) стоит передать разработчикам, а что оставить одноразовым.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesPractice38">Открыть конспект для заметок теста</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-38">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 38</div>
            <div class="widget-subtitle">Проверьте выбор между Figma и кодом, промпт-спеки и правила handoff</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset38">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer38"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Tool Matrix: Figma vs Code Prototyping */
    const matState = { inter: 'standard', data: 'static', ds: 'figma', goal: 'visual' };
    const matInterBtns = rootEl.querySelectorAll('#matInter38 [data-mi38]');
    const matDataBtns = rootEl.querySelectorAll('#matData38 [data-md38]');
    const matDsBtns = rootEl.querySelectorAll('#matDs38 [data-mds38]');
    const matGoalBtns = rootEl.querySelectorAll('#matGoal38 [data-mg38]');
    const matPreview = rootEl.querySelector('#matrixPreview38');
    const matMetrics = rootEl.querySelector('#matrixMetrics38');
    const matBadge = rootEl.querySelector('#matrixRecBadge38');

    function renderMatrix() {
      if (!matPreview || !matMetrics) return;

      let codeScore = 0;
      if (matState.inter === 'interactive') codeScore += 2;
      if (matState.inter === 'motion') codeScore += 3;
      if (matState.data === 'mock') codeScore += 2;
      if (matState.data === 'live') codeScore += 3;
      if (matState.ds === 'code') codeScore += 2;
      if (matState.ds === 'zero') codeScore += 1;
      if (matState.goal === 'utest') codeScore += 2;
      if (matState.goal === 'ship') codeScore += 3;

      let tool = '';
      let badgeCls = 'badge badge-accent';
      let why = '';
      let plan = '';
      let risk = '';
      let speed = '';
      let fidelity = '';
      let reuse = '';

      if (codeScore <= 2) {
        tool = 'Figma + Variables (без кода)';
        badgeCls = 'badge badge-violet';
        why = 'Задача завязана на визуальную композицию, типографику и статичные экраны в существующей библиотеке Figma. Код сейчас лишь замедлит сравнение вариантов.';
        plan = 'Соберите 3 визуальных концепта рядом на одном фрейме, проверьте Light/Dark через Variables и проведите дизайн-ревью за 20 минут.';
        risk = 'Если на тесте пользователи начнут жаловаться на логику ввода, не рисуйте 40 дублей фреймов — переходите к прототипу в коде.';
        speed = '2–3 часа';
        fidelity = 'Визуал 10/10';
        reuse = 'Токены → Dev Mode';
      } else if (matState.ds === 'code' || matState.data === 'live' || matState.goal === 'ship') {
        tool = 'Cursor / Claude Code поверх репозитория';
        badgeCls = 'badge badge-emerald';
        why = 'У команды уже есть живые компоненты в коде или требуется проверка на реальных данных/API. Работа в локальной ветке сразу исключает расхождения с дизайн-системой.';
        plan = 'Создайте отдельную ветку прототипа, подключите файл правил дизайн-системы, соберите рабочий сценарий и запишите видео/ссылку со стенда.';
        risk = 'Не смешивайте грязный код эксперимента с продакшен-веткой; договоритесь с фронтендом, что именно пойдёт в чистый PR.';
        speed = '2–4 часа';
        fidelity = 'Как в проде';
        reuse = 'Высокое (до PR)';
      } else if (matState.ds === 'zero' && (matState.data === 'mock' || matState.goal === 'utest')) {
        tool = 'Lovable / Bolt (сквозной MVP-прототип)';
        badgeCls = 'badge badge-amber';
        why = 'Нужно быстро проверить новый многоэкранный продукт с нуля с реальным вводом и сохранением состояния на живых респондентах.';
        plan = 'Задайте строгую палитру и запрет на шаблонный «фиолетовый слоп» в первом промпте, соберите 3 ключевых экрана и отправьте ссылку 5 пользователям.';
        risk = 'Код таких прототипов почти всегда одноразовый (throwaway) — не обещайте бизнесу, что это готовый релиз.';
        speed = '1–2 часа';
        fidelity = 'Живой ввод';
        reuse = 'Низкое (Throwaway)';
      } else {
        tool = 'v0 (Vercel) или Figma Make';
        badgeCls = 'badge badge-accent';
        why = 'Нужно проверить интерактивный компонент (фильтры, таблицы, стриминг AI, анимации) быстрее, чем связывать десятки вариантов в Figma.';
        plan = 'Опишите в спеке токены, 8–10 грязных записей и 4 состояния (Idle / Loading / Empty / Error), соберите живой компонент и проверьте на ширине 360px.';
        risk = 'Итерируйте по одной правке за шаг, иначе модель может сломать уже выверенные отступы и адаптив.';
        speed = '30–60 мин';
        fidelity = 'Интерактив 9/10';
        reuse = 'Тайминги + логика';
      }

      if (matBadge) {
        matBadge.className = badgeCls;
        matBadge.textContent = tool;
      }

      matPreview.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:16px;">
          <div style="font-size:15px; font-weight:800; margin-bottom:6px; color:var(--text);">Оптимальный выбор: ${tool}</div>
          <p style="margin:0 0 10px; font-size:13.5px; color:var(--text-secondary);">${why}</p>
          <div style="padding:10px 12px; border-radius:8px; background:var(--bg); border-left:3px solid var(--emerald); font-size:12.5px; margin-bottom:8px;">
            <strong>План действий:</strong> ${plan}
          </div>
          <div style="padding:10px 12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px;">
            <strong>На что обратить внимание:</strong> ${risk}
          </div>
        </div>
      `;

      matMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Время до теста</div><div class="metric-card-val" style="color:var(--emerald);">${speed}</div><div class="metric-card-sub">Первый кликабельный цикл</div></div>
        <div class="metric-card"><div class="metric-card-label">Точность ощущений</div><div class="metric-card-val">${fidelity}</div><div class="metric-card-sub">Для выбранной задачи</div></div>
        <div class="metric-card"><div class="metric-card-label">Перенос в прод</div><div class="metric-card-val">${reuse}</div><div class="metric-card-sub">Ожидания команды</div></div>
      `;
    }

    matInterBtns.forEach((b) =>
      b.addEventListener('click', () => {
        matState.inter = b.dataset.mi38;
        matInterBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderMatrix();
      })
    );
    matDataBtns.forEach((b) =>
      b.addEventListener('click', () => {
        matState.data = b.dataset.md38;
        matDataBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderMatrix();
      })
    );
    matDsBtns.forEach((b) =>
      b.addEventListener('click', () => {
        matState.ds = b.dataset.mds38;
        matDsBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderMatrix();
      })
    );
    matGoalBtns.forEach((b) =>
      b.addEventListener('click', () => {
        matState.goal = b.dataset.mg38;
        matGoalBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderMatrix();
      })
    );
    renderMatrix();

    /* 2. Vibe-Prototyping Spec Builder */
    const specState = {
      comp: 'filter',
      style: 'tokens',
      states: new Set(['empty', 'loading', 'mobile', 'realdata', 'a11y'])
    };

    const stateOptions38 = [
      { id: 'realdata', label: 'Реалистичные данные (без Lorem)', pts: 20 },
      { id: 'empty', label: 'Empty + кнопка сброса', pts: 15 },
      { id: 'loading', label: 'Loading Skeleton + Error', pts: 15 },
      { id: 'mobile', label: 'Адаптив 360px + тач 44px', pts: 20 },
      { id: 'a11y', label: 'Клавиатура (Tab/Esc) + фокус', pts: 15 }
    ];

    const compDescriptions38 = {
      filter: 'Умный фильтр B2B-каталога: живой поиск по названию и артикулу, 3 фасетных фильтра (категория, статус наличия, диапазон цены), панель активных съёмных чипов, счётчик найденного и кнопка «Сбросить все фильтры».',
      checkout: 'Одноколоночный чекаут доставки: выбор способа получения, поля адреса и телефона с маской, валидация «после потери фокуса» (reward early, punish late), прозрачный расчёт итога и кнопка оплаты с суммой.',
      triage: 'Рабочий экран разбора входящих заявок с AI-ассистентом: список заявок слева, карточка с контекстными чипами справа, жёлтый Checkpoint перед возвратом средств и кнопка Undo.'
    };

    const styleDescriptions38 = {
      tokens: 'Используй семантические CSS-переменные (--bg, --surface, --text, --accent, --border), 8pt-сетку отступов и переключатель Light/Dark. Никаких случайных градиентов и декоративных теней.',
      shadcn: 'React + TypeScript + Tailwind + компоненты shadcn/ui. Строгая иерархия кнопок (1 primary CTA на блок), табличные цифры (tabular-nums) для сумм и счётчиков.',
      minimal: 'Один самодостаточный HTML-файл с чистым CSS и Vanilla JS (без сборки и внешних CDN), готовый к мгновенному открытию локально и тестированию на телефоне.'
    };

    const specCompBtns = rootEl.querySelectorAll('#specCompGroup38 [data-scomp38]');
    const specStyleBtns = rootEl.querySelectorAll('#specStyleGroup38 [data-sst38]');
    const specStatesGroup = rootEl.querySelector('#specStatesGroup38');
    const specOutput = rootEl.querySelector('#specOutput38');
    const specQualityBadge = rootEl.querySelector('#specQualityBadge38');

    function renderSpecBuilder() {
      if (!specStatesGroup || !specOutput) return;

      specStatesGroup.innerHTML = stateOptions38
        .map(
          (st) =>
            `<button type="button" class="pill-toggle ${specState.states.has(st.id) ? 'active' : ''}" data-sstate38="${st.id}">${
              specState.states.has(st.id) ? '✓ ' : '+ '
            }${st.label}</button>`
        )
        .join('');

      specStatesGroup.querySelectorAll('[data-sstate38]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.sstate38;
          if (specState.states.has(id)) specState.states.delete(id);
          else specState.states.add(id);
          renderSpecBuilder();
        });
      });

      let score = 15;
      stateOptions38.forEach((st) => {
        if (specState.states.has(st.id)) score += st.pts;
      });
      if (specQualityBadge) {
        specQualityBadge.className = score >= 80 ? 'badge badge-emerald' : score >= 55 ? 'badge badge-amber' : 'badge badge-rose';
        specQualityBadge.textContent = `Готовность спеки: ${score}%`;
      }

      const lines = [
        '## Задача прототипа',
        compDescriptions38[specState.comp],
        '',
        '## Стек и визуальные ограничения',
        styleDescriptions38[specState.style],
        '',
        '## Обязательные состояния и проверки'
      ];

      if (specState.states.has('realdata')) {
        lines.push('- Данные: 10 реалистичных записей на русском языке, включая 2 длинных названия (>42 символов) и нулевой остаток. Без Lorem Ipsum.');
      }
      if (specState.states.has('empty')) {
        lines.push('- Empty State: при 0 совпадений показать понятное сообщение и кнопку сброса фильтров в 1 клик.');
      }
      if (specState.states.has('loading')) {
        lines.push('- Loading & Error: добавь переключатель симуляции загрузки (Skeleton) и сбоя сети с кнопкой «Повторить».');
      }
      if (specState.states.has('mobile')) {
        lines.push('- Адаптив: корректная раскладка на 360px без горизонтального скролла, высота кликабельных целей ≥44px.');
      }
      if (specState.states.has('a11y')) {
        lines.push('- Доступность: семантические <button>/<label>, видимый :focus-visible, закрытие панелей по Escape, контраст ≥4.5:1.');
      }
      if (specState.states.size === 0) {
        lines.push('- (Не выбрано ни одного крайнего состояния — прототип получится «счастливым путём» без защиты от реальных багов.)');
      }
      lines.push('', '## Формат работы', 'Сначала собери структуру и рабочую логику. После первого рендера спроси, какие отступы и микроанимации докрутить.');

      const specText = lines.join('\n');

      specOutput.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <span style="font-size:12px; font-weight:750; color:var(--accent);">ГОТОВАЯ СПЕЦИФИКАЦИЯ ДЛЯ VIBE-PROTOTYPING</span>
            <button type="button" class="btn btn-sm btn-primary" id="copySpecBtn38">Скопировать спеку</button>
          </div>
          <pre style="margin:0; padding:12px 14px; font-size:12px; white-space:pre-wrap;"><code>${specText.replace(/</g, '&lt;')}</code></pre>
        </div>
      `;

      const copySpecBtn = specOutput.querySelector('#copySpecBtn38');
      if (copySpecBtn) {
        copySpecBtn.addEventListener('click', () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(specText)
              .then(() => helpers.showToast('Спецификация скопирована в буфер обмена'))
              .catch(() => helpers.showToast('Скопируйте спецификацию вручную из окна'));
          } else {
            helpers.showToast('Спецификация готова — выделите и скопируйте текст');
          }
        });
      }
    }

    specCompBtns.forEach((b) =>
      b.addEventListener('click', () => {
        specState.comp = b.dataset.scomp38;
        specCompBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSpecBuilder();
      })
    );
    specStyleBtns.forEach((b) =>
      b.addEventListener('click', () => {
        specState.style = b.dataset.sst38;
        specStyleBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSpecBuilder();
      })
    );
    renderSpecBuilder();

    /* 3. Notes, Accordions, Checklists */
    const openNotesBtn = rootEl.querySelector('#openNotesPractice38');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 4. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer38'), rootEl.querySelector('#quizReset38'), [
      {
        q: '1. В какой ситуации сборка прототипа в коде (v0 / Cursor / Claude Code) даёт самый большой выигрыш по сравнению с Figma?',
        options: [
          'Когда нужно сравнить 6 вариантов логотипа и цветовой палитры бренда.',
          'Когда нужно протестировать живой текстовый ввод, многофакторную фильтрацию, стриминг AI или реальную физику анимации.',
          'Когда нужно нарисовать статичный баннер для рассылки.',
          'Когда дизайнер вообще не знает, какую проблему решает экран.'
        ],
        answer: 1,
        explanation: 'Живой браузерный прототип позволяет пользователю вводить свои данные, ресайзить окно и чувствовать реальные переходы — то, на что в Figma уходят десятки дублей экранов.'
      },
      {
        q: '2. У команды уже есть живая библиотека компонентов в React-репозитории, и нужно быстро проверить новую сложную панель фильтров. Какой инструмент лучше?',
        options: [
          'Собрать отдельный сайт на случайных стилях в конструкторе лендингов.',
          'Cursor или Claude Code в отдельной ветке поверх реального репозитория и компонентов дизайн-системы.',
          'Нарисовать 60 статичных экранов в Figma без интерактивности.',
          'Написать текстовый документ на 10 страниц без прототипа.'
        ],
        answer: 1,
        explanation: 'Прототипирование поверх реального репозитория сразу использует актуальные токены и компоненты команды и даёт максимально честный тест.'
      },
      {
        q: '3. Дизайнер собрал работающий прототип в Lovable за 40 минут и принёс его фронтенд-инженерам. Как правильно позиционировать этот артефакт?',
        options: [
          'Потребовать немедленно выкатить код прототипа в продакшен без ревью.',
          'Обозначить его как проверенный throwaway-прототип: забрать в прод подтверждённую логику, состояния и тайминги, а код написать чисто по архитектуре проекта.',
          'Удалить прототип сразу после показа, чтобы инженеры его не видели.',
          'Скрыть, что прототип сделан с помощью AI.'
        ],
        answer: 1,
        explanation: 'В быстром прототипе нет серверной валидации прав, тестов, защиты от гонок API и полной доступности. Честный статус «throwaway» делает разработчиков союзниками.'
      },
      {
        q: '4. Почему при работе с v0 / Cursor / Claude Code лучше итерировать по одной правке за шаг?',
        options: [
          'Потому что длинные промпты не принимаются браузером.',
          'Потому что смешивание в одном запросе раскладки, логики, темы и анимаций часто ломает уже рабочие участки кода.',
          'Потому что модель не умеет править больше двух строк за раз.',
          'Это правило действует только для CSS Grid.'
        ],
        answer: 1,
        explanation: 'Пошаговые итерации (структура → логика и крайние состояния → визуальная полировка) дают предсказуемый контроль над прототипом.'
      },
      {
        q: '5. Что обязательно добавить в спецификацию для vibe-prototyping, чтобы избежать «картонного» прототипа?',
        options: [
          'Попросить модель добавить побольше градиентов и 3D-анимаций.',
          'Реалистичные «грязные» данные (включая длинные строки), Empty / Loading / Error состояния, ширину 360px и клавиатурный фокус.',
          'Убрать все подписи у кнопок ради минимализма.',
          'Запретить использование CSS-переменных.'
        ],
        answer: 1,
        explanation: 'Именно реалистичные данные и крайние состояния проверяют жизнеспособность решения на юзабилити-тесте и снимают вопросы при передаче в разработку.'
      },
      {
        q: '6. Когда во время прототипирования в коде разумно остановиться и вернуться обратно в Figma?',
        options: [
          'Никогда — Figma полностью устарела в 2026 году.',
          'Когда проблема оказалась в визуальной композиции и нужно быстро сравнить 3–4 разные раскладки экрана рядом на одном холсте.',
          'Каждый раз, когда нужно изменить отступ на 4 пикселя.',
          'Только после релиза функции в продакшен.'
        ],
        answer: 1,
        explanation: 'Дивергентный визуальный поиск бок о бок на бесконечном холсте всё ещё в разы быстрее в Figma; код и Figma дополняют друг друга.'
      }
    ]);
  }
};
