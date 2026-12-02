window.UX_LESSONS['47-staff-design-leadership'] = {
  lead: 'Уровень Staff и Principal — не «Senior, который быстрее двигает фреймы в Figma». Это индивидуальный лидерский трек без перехода в менеджмент: работа на стыке команд, Design RFC, прототипы Северной звезды и системный подъём качества всего продукта.',
  html: `
    <section class="lesson-section">
      <h2 id="ic-vs-management">Staff+ IC против Design Manager: два разных способа влиять</h2>
      <p>После 4–6 лет работы дизайнер упирается в развилку: идти в управление людьми (Design Manager / Head of Design) или расти как индивидуальный контрибьютор (Staff → Principal → Distinguished Designer). Ошибка многих компаний — назначать Staff-дизайнером лучшего «супер-сеньора», который просто в одиночку тащит самый сложный макет. Настоящий Staff меняет систему так, чтобы <strong>все пять соседних команд начали выдавать более сильный результат</strong>.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий</th>
              <th>Senior Product Designer</th>
              <th>Staff / Principal Designer (IC)</th>
              <th>Design Manager (People Lead)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Главный фокус</strong></td>
              <td>Своя продуктовая команда и конкретный участок воронки.</td>
              <td>Кросс-командная архитектура UX, стратегия, самые сложные и размытые задачи.</td>
              <td>Найм, карьера, мотивация, загрузка и здоровье команды дизайнеров.</td>
            </tr>
            <tr>
              <td><strong>Горизонт планирования</strong></td>
              <td>1–3 спринта / 1 квартал.</td>
              <td>2–4 квартала (Staff) и 1–3 года (Principal).</td>
              <td>Квартальное планирование ресурсов и годовой рост команды.</td>
            </tr>
            <tr>
              <td><strong>Главные артефакты</strong></td>
              <td>Прототипы, макеты, спецификации, результаты тестов.</td>
              <td>Design RFC, Vision Prototype (часто в коде), общие гайды, разборы системных рисков.</td>
              <td>Планы развития (PDP), ревью грейдов, оргструктура, найм.</td>
            </tr>
            <tr>
              <td><strong>Источник влияния</strong></td>
              <td>Качество личной работы и глубина данных по своей фиче.</td>
              <td>Авторитет ремесла, ясность письменной аргументации и умение выравнивать людей без власти.</td>
              <td>Формальные полномочия руководителя, бюджет и распределение зон ответственности.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Главный парадокс Staff-дизайнера</div>
        <p>У вас нет прямых подчинённых, но вы отвечаете за результат, который зависит от 30 инженеров, 5 продактов и 6 дизайнеров из разных отделов. Если вы пытаетесь «продавить» решение авторитетом, команды саботируют его молча. Работает только связка: <strong>ясная проблема в цифрах + живой прототип + открытый RFC, в который команды вписали свои ограничения</strong>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="scope-comparison">Масштаб влияния: Senior vs Staff vs Principal на одной проблеме</h2>
      <p>Чтобы почувствовать разницу между грейдами, посмотрите, как три уровня реагируют на одну и ту же кросс-командную проблему. Переключайте кейс и уровень ниже.</p>

      <div class="widget-card" id="staffScope47">
        <div class="widget-header">
          <div>
            <div class="widget-title">Карта масштаба влияния: Senior · Staff · Principal</div>
            <div class="widget-subtitle">Сравните фокус, артефакты и рычаг влияния на реальной кросс-командной задаче</div>
          </div>
          <div class="pill-toggle-group" id="scopeCaseBtns47">
            <button type="button" class="pill-toggle active" data-scase="tables">Кейс 1: 4 разные таблицы в B2B</button>
            <button type="button" class="pill-toggle" data-scase="ai">Кейс 2: Хаос AI-фич в 5 отделах</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="scopeLevelTabs47" role="tablist">
            <button type="button" class="tab-btn active" data-slevel="senior">Senior (1 команда)</button>
            <button type="button" class="tab-btn" data-slevel="staff">Staff (3–6 команд)</button>
            <button type="button" class="tab-btn" data-slevel="principal">Principal (вся компания)</button>
          </div>

          <div class="studio-canvas" id="scopeCanvas47"></div>
          <div class="metrics-strip" id="scopeMetrics47"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="design-rfc-builder">Конструктор Design RFC: как согласовывать системные изменения</h2>
      <p>На уровне Staff устные договорённости в коридоре перестают работать. Системные изменения — перестройка навигации, переход на W3C Design Tokens, единый паттерн для AI-подсказок — оформляют как <strong>Design RFC (Request for Comments)</strong>. Это короткий письменный документ на 1–3 страницы, который собирает замечания техлидов, продактов и дизайнеров до начала дорогой разработки.</p>
      <p>Выберите тему документа, переключайте пять его секций и сравните «Слабый черновик» с «Уровнем Staff».</p>

      <div class="widget-card" id="rfcBuilder47">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный конструктор Design RFC</div>
            <div class="widget-subtitle">Изучите структуру документа, который одобряют техлиды и директора</div>
          </div>
          <div class="pill-toggle-group" id="rfcQualityBtns47">
            <button type="button" class="pill-toggle" data-rq="draft">Слабый черновик</button>
            <button type="button" class="pill-toggle active" data-rq="staff">Уровень Staff</button>
          </div>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
            <div class="pill-toggle-group" id="rfcTopicBtns47">
              <button type="button" class="pill-toggle active" data-rtopic="nav">Унификация навигации</button>
              <button type="button" class="pill-toggle" data-rtopic="tokens">W3C Tokens + OKLCH</button>
              <button type="button" class="pill-toggle" data-rtopic="hitl">AI Human-in-the-Loop</button>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="rfcCopyBtn47">Скопировать шаблон RFC</button>
          </div>

          <div class="timeline-track" id="rfcSectionsTrack47"></div>
          <div class="studio-canvas" id="rfcPreview47" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="vision-and-bar">Северная звезда, планка качества и защита от выгорания</h2>
      <p>Два самых сильных инструмента Staff-дизайнера помимо RFC — <strong>Vision Prototype (Северная звезда)</strong> и системный <strong>подъём планки качества (Raising the Quality Bar)</strong>. Vision Prototype показывает продукту, как разрозненные куски сойдутся в единый опыт через 12–18 месяцев. В 2026 году его всё чаще собирают не в статичных слайдах, а в виде живого интерактивного прототипа в браузере — директорам и инженерам достаточно 90 секунд покликать его руками, чтобы поверить в направление.</p>
      <p>При этом на уровне Staff+ легко незаметно сгореть. Разберите четыре главные ловушки роли:</p>

      <div class="accordion" id="staffTraps47">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 1. «Невидимый клей» и календарь из 30 созвонов в неделю</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Staff-дизайнера зовут на каждую спорную встречу «просто послушать». Через месяц вы тратите 80% времени на чужие созвоны и не успеваете выпускать собственные решения. Защита: держите 2–3 фиксированных часа в неделю под открытые Office Hours, а на остальные встречи приходите только при наличии письменного контекста и чёткого вопроса.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 2. Потеря контакта с ремеслом («архитектор из башни из слоновой кости»)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если Staff полгода пишет только стратегии в Notion и не прикасается к Figma, токенам и живому интерфейсу, его советы быстро отрываются от реальности, а доверие команд падает. Оставляйте минимум 30–40% времени на ручную работу с критическими прототипами, дизайн-QA и парную работу с дизайнерами и фронтендом.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 3. Превратиться в «бутылочное горлышко» на всех дизайн-ревью</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если ни один макет не уходит в разработку без вашего личного аппрува, вы тормозите компанию и не растите людей. Поднимайте планку качества через общие чек-листы, разбор эталонных кейсов на дизайн-критике и менторство 1–2 сильных Middle/Senior, которые сами станут носителями стандарта.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 4. Стратегия, оторванная от ближайшего квартала</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Красивый Vision Prototype на 2028 год положат на полку, если у него нет мостика в ближайший квартал. К любой Северной звезде прикладывайте «первый полезный шаг» (Phase 1), который можно выкатить за 3–4 недели и получить измеримый результат уже сейчас.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-47">Практическое задание: напишите короткий Design RFC</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 47 · 45–60 минут</div>
        <h3 style="margin-top:0;">Оформите одностраничный Design RFC на кросс-командную проблему</h3>
        <p>Выберите реальную системную боль вашего продукта (или один из трёх сценариев из конструктора выше: унификация навигации, переход на W3C-токены или единый паттерн AI-помощника) и напишите сжатый RFC на 1–2 страницы, проверяя себя по пунктам ниже.</p>
        <ul class="checklist" data-checklist-id="l47-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проблема описана фактами и ценой бездействия (тикеты, потеря времени команд, падение метрик), а не «у нас некрасиво».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Есть явная секция «Не-цели (Non-Goals)» из 3–4 пунктов, защищающая документ от разрастания скоупа.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Разобраны минимум 2 альтернативных варианта (включая «ничего не менять») с таблицей компромиссов и рекомендацией.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Указаны технические и организационные риски, зависимости между командами и способ их смягчения.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описан поэтапный план раскатки: пилотная команда → замер эффекта → масштабирование.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>В шапке указаны автор, список ревьюеров (PM, Tech Lead, Design) и конкретная дата закрытия комментариев.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-47">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 47</div>
            <div class="widget-subtitle">Проверьте системное мышление и лидерство уровня Staff+</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset47">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer47"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Senior vs Staff vs Principal Scope Comparator */
    let activeScase = 'tables';
    let activeSlevel = 'senior';

    const scaseBtns = rootEl.querySelectorAll('#scopeCaseBtns47 [data-scase]');
    const slevelBtns = rootEl.querySelectorAll('#scopeLevelTabs47 [data-slevel]');
    const scopeCanvas = rootEl.querySelector('#scopeCanvas47');
    const scopeMetrics = rootEl.querySelector('#scopeMetrics47');

    const scopeData = {
      tables: {
        context: 'В B2B-платформе 6 продуктовых команд. За два года в продукте появилось 4 несовместимые реализации таблиц: разные фильтры, сортировки, шорткаты и экспорт. Операторы путаются, фронтенд тратит 30% спринта на дублирование багфиксов.',
        senior: {
          teamsHit: 1,
          horizon: '1–2 спринта',
          artifact: 'Идеальный редизайн таблицы в своём разделе «Заказы» + передача в разработку.',
          action: 'Исследует сценарий своих операторов, проектирует удобную таблицу с быстрыми фильтрами, правильными состояниями и клавиатурной навигацией. Проблема в разделе «Заказы» решена.',
          limit: 'Соседние 5 команд продолжают поддерживать свои 3 старые таблицы — глобальный UX платформы стал даже более фрагментированным (теперь таблиц пять).',
          success: 'В своём модуле время обработки заказа упало на 22%.'
        },
        staff: {
          teamsHit: 5,
          horizon: '2–3 квартала',
          artifact: 'Design RFC «Единый паттерн Data Grid» + пилотная миграция 2 команд + общие Figma-слоты и токены.',
          action: 'Собирает аудит всех 4 таблиц и жалоб поддержки, договаривается с лидом дизайн-системы и двумя техлидами, пишет Design RFC с чёткими Non-Goals и запускает пилот в двух командах, чтобы доказать ускорение разработки.',
          limit: 'Если пытаться заставить все 6 команд мигрировать в один спринт без поддержки техдолга в роудмапе, команды взбунтуются.',
          success: '4 из 6 команд перешли на единый паттерн, время сборки нового реестра сократилось с 3 недель до 4 дней.'
        },
        principal: {
          teamsHit: 6,
          horizon: '1–2 года',
          artifact: 'Платформенная стратегия работы с данными (Vision Prototype в коде + инвестиционный кейс для VP Product / CTO).',
          action: 'Видит корневую причину глубже UI: у компании нет единого API фильтрации, пагинации и сохранённых представлений. Выравнивает VP Engineering и VP Product вокруг платформенной инициативы: общий data-layer + универсальный компонент таблицы + единые горячие клавиши по всей экосистеме.',
          limit: 'Важно не утонуть в политике и выпустить первый рабочий кусок (Phase 1) уже в текущем квартале.',
          success: 'Все 6 вертикалей работают на единой платформе данных; NPS корпоративных клиентов вырос на +14 пунктов.'
        }
      },
      ai: {
        context: 'После бума LLM пять команд в компании независимо встроили AI-кнопки в свои разделы: у одних чат справа, у других «магическая палочка» без отмены, у третьих модель молча перезаписывает текст. Клиенты жалуются на непредсказуемость и не доверяют AI.',
        senior: {
          teamsHit: 1,
          horizon: '1 квартал',
          artifact: 'Продуманный AI-ассистент в своём модуле отчётов с превью diff и кнопкой отмены.',
          action: 'Проводит тесты с пользователями, убирает галлюцинации через ссылки на источники и добавляет шаг подтверждения (Human-in-the-Loop). В его модуле AI реально помогает.',
          limit: 'В соседних четырёх разделах AI по-прежнему ломает доверие к бренду и путает клиентов разными паттернами.',
          success: 'Принятие AI-подсказок в модуле отчётов выросло с 18% до 54%.'
        },
        staff: {
          teamsHit: 4,
          horizon: '2–3 квартала',
          artifact: 'Кросс-командный AI UX Playbook + Design RFC паттернов доверия (превью, источники, Undo, состояния ошибки).',
          action: 'Собирает рабочую группу из дизайнеров и ML-инженеров пяти команд, классифицирует все AI-сценарии по уровню риска (автодействие vs подтверждение), создаёт библиотеку переиспользуемых AI-компонентов и проводит серию общих дизайн-критик.',
          limit: 'Нельзя заблокировать эксперименты команд жёсткой бюрократией — гайд должен ускорять запуск, а не тормозить.',
          success: 'Все новые AI-фичи выходят с единым паттерном контроля; жалобы на «AI испортил данные» упали на 70%.'
        },
        principal: {
          teamsHit: 6,
          horizon: '1–2 года',
          artifact: 'Северная звезда AI-native опыта (живой код-прототип) + продуктовая рамка оценки качества (UX + ML evals).',
          action: 'Меняет сам подход компании: вместо «прикрутить чат к каждому экрану» проектирует единого контекстного агента поверх всего графа данных продукта и связывает дизайн-метрики доверия с ML-оценками (evals) на уровне релизных ворот.',
          limit: 'Требует плотного союза с CTO, Head of AI и CEO, чтобы стратегия попала в годовые OKR.',
          success: 'AI превратился из разрозненных игрушек в главный драйвер удержания и апсейла корпоративного тарифа.'
        }
      }
    };

    function renderScope() {
      if (!scopeCanvas || !scopeMetrics) return;
      const c = scopeData[activeScase];
      const lv = c[activeSlevel];
      const totalTeams = 6;
      const teamNodes = Array.from({ length: totalTeams }, (_, idx) => {
        const active = idx < lv.teamsHit;
        return `
          <div style="padding:8px 6px; border-radius:8px; text-align:center; font-size:11.5px; font-weight:700; border:1px solid ${active ? 'var(--accent)' : 'var(--border)'}; background:${active ? 'var(--accent-soft)' : 'var(--bg)'}; color:${active ? 'var(--accent)' : 'var(--text-muted)'};">
            Команда ${idx + 1}
          </div>`;
      }).join('');

      scopeCanvas.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 18px; margin-bottom:14px;">
          <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:5px;">Контекст организации</div>
          <p style="margin:0; font-size:13.5px; color:var(--text-secondary);">${c.context}</p>
        </div>

        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 18px;">
          <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:8px;">Охват команд (${lv.teamsHit} из ${totalTeams})</div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(85px, 1fr)); gap:8px; margin-bottom:14px;">${teamNodes}</div>
          <p style="margin:0 0 9px; font-size:14px;"><strong>Как действует:</strong> ${lv.action}</p>
          <p style="margin:0 0 9px; font-size:14px;"><strong>Главный артефакт:</strong> ${lv.artifact}</p>
          <p style="margin:0 0 9px; font-size:14px; color:var(--emerald);"><strong>Критерий успеха:</strong> ${lv.success}</p>
          <div class="level-verdict"><strong>Ограничение / риск уровня:</strong> ${lv.limit}</div>
        </div>
      `;

      scopeMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Горизонт</div>
          <div class="metric-card-val" style="font-size:16px;">${lv.horizon}</div>
          <div class="metric-card-sub">Глубина планирования</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Охват команд</div>
          <div class="metric-card-val" style="color:var(--accent);">${lv.teamsHit} / ${totalTeams}</div>
          <div class="metric-card-sub">Зона прямого эффекта</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Рычаг влияния</div>
          <div class="metric-card-val" style="font-size:15px;">${activeSlevel === 'senior' ? 'Личный вклад' : activeSlevel === 'staff' ? 'Система и RFC' : 'Стратегия и OKR'}</div>
          <div class="metric-card-sub">Как масштабируется труд</div>
        </div>
      `;
    }

    scaseBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScase = btn.dataset.scase;
        scaseBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderScope();
      });
    });

    slevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSlevel = btn.dataset.slevel;
        slevelBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderScope();
      });
    });
    renderScope();

    /* 2. Interactive Design RFC Builder */
    let activeRfcTopic = 'nav';
    let activeRfcSec = 0;
    let rfcQuality = 'staff';

    const rfcTopics = {
      nav: {
        title: 'RFC-014: Унификация глобальной навигации и Command Bar (Cmd+K)',
        sections: [
          {
            num: '01',
            name: 'Проблема',
            draft: 'У нас старое и неудобное меню. В трёх разделах разная шапка, пользователи жалуются, что не могут найти настройки. Пора сделать современный сайдбар как у Linear.',
            staff: 'За год добавилось 4 новых модуля, и левое меню выросло до 19 пунктов. По данным PostHog и 140 тикетов поддержки за квартал, 28% новых администраторов тратят более 90 секунд на поиск раздела биллинга и прав доступа. Три команды поддерживают собственные верхние бары, что удваивает время онбординга и баги адаптивности.'
          },
          {
            num: '02',
            name: 'Не-цели',
            draft: '(Секция отсутствует — в итоге на ревью просят заодно переделать права доступа, профиль и дашборд).',
            staff: 'В этот RFC НЕ входят: (1) изменение ролевой модели RBAC; (2) редизайн внутренних экранов разделов; (3) полная переработка мобильного приложения (только адаптив веба ≥ 768px). Это позволяет уложиться в 1 квартал.'
          },
          {
            num: '03',
            name: 'Варианты',
            draft: 'Предлагаю сделать сворачиваемый сайдбар + поиск сверху. Это лучший и самый чистый вариант.',
            staff: 'Вариант A (Оставить как есть + поиск): быстро, но 19 пунктов всё равно перегружают экран. Вариант B (Группировка в 5 доменов + Cmd+K + липкий контекст, РЕКОМЕНДУЕМ): закрывает 90% сценариев по результатам Tree Test (успешность выросла с 54% до 89%), переиспользует текущий роутер. Вариант C (Настраиваемое меню): +6 недель разработки, низкий спрос у сегмента SMB.'
          },
          {
            num: '04',
            name: 'Риски',
            draft: 'Особых рисков нет, нужно просто аккуратно сверстать и предупредить пользователей.',
            staff: 'Риск 1: Привыкшие опытные операторы потеряют привычные пункты → даём 30-дневный переключатель «Новый / Старый вид» + короткую подсказку при переносе раздела. Риск 2: Разные фронтенд-репозитории → выносим Shell-компонент в общий пакет дизайн-системы.'
          },
          {
            num: '05',
            name: 'Раскатка',
            draft: 'Сделаем макеты за 2 недели, потом все команды переедут к концу квартала.',
            staff: 'Фаза 1 (недели 1–3): сборка Shell-пакета + пилот на команде «Заказы» (10% трафика) + замер времени поиска раздела. Фаза 2 (недели 4–7): подключение остальных 4 команд по готовому гайду миграции. Критерий успеха: падение тикетов «где найти» ≥ 40% и 0 просадки по частоте ключевых действий.'
          }
        ]
      },
      tokens: {
        title: 'RFC-021: Переход на W3C Design Tokens (DTCG) и палитру OKLCH',
        sections: [
          {
            num: '01',
            name: 'Проблема',
            draft: 'Наши цвета в Figma и коде не совпадают, тёмная тема местами нечитаема. Хочу перевести всё на OKLCH и Figma Variables.',
            staff: 'В коде 47 захардкоженных оттенков серого и 3 несинхронизированные таблицы цветов между Web, iOS и Android. Из-за ручного переноса 14 экранов тёмной темы не проходят контраст APCA Lc ≥ 60, а смена брендового акцента у крупного white-label клиента занимает 3 недели инженеров.'
          },
          {
            num: '02',
            name: 'Не-цели',
            draft: '(Не указано — бизнес пугается, что дизайн хочет перерисовать весь продукт с нуля).',
            staff: 'НЕ меняем геометрию, сетки и бизнес-логику экранов; НЕ делаем визуальный ребрендинг; НЕ переписываем legacy-модуль отчётов, который выводится из эксплуатации в Q4.'
          },
          {
            num: '03',
            name: 'Варианты',
            draft: 'Подключаем Figma Variables и сразу меняем все CSS-файлы во всех репозиториях.',
            staff: 'Вариант A (Ручной аудит CSS без токенов): временно чинит контраст, но расхождение вернётся через 2 месяца. Вариант B (Единый JSON в формате W3C DTCG → автосборка в CSS/Swift/Kotlin + алиасы поверх старых переменных, РЕКОМЕНДУЕМ): позволяет мигрировать экран за экраном без поломки продакшена.'
          },
          {
            num: '04',
            name: 'Риски',
            draft: 'Старые браузеры могут не понять OKLCH.',
            staff: 'Риск 1: Устаревшие корпоративные браузеры → автоматический sRGB fallback на этапе сборки Style Dictionary. Риск 2: Сопротивление команд из-за объёма правок → поставляем линтер-правило, которое блокирует только новые хардкоды и постепенно подсвечивает старые.'
          },
          {
            num: '05',
            name: 'Раскатка',
            draft: 'Сделаем общую презентацию и попросим всех перейти со следующего спринта.',
            staff: 'Неделя 1–2: сборка пайплайна Figma ↔ Git + проверка 12 ключевых пар по APCA. Неделя 3–4: пилот на 5 базовых компонентах (Button, Input, Card, Modal, Table). Неделя 5–8: постепенная замена токенов по продуктовым командам с визуальными снапшот-тестами.'
          }
        ]
      },
      hitl: {
        title: 'RFC-029: Единый паттерн Human-in-the-Loop для AI-действий',
        sections: [
          {
            num: '01',
            name: 'Проблема',
            draft: 'Наши AI-фичи работают по-разному и иногда ошибаются, поэтому пользователи ими не пользуются.',
            staff: 'В 4 продуктовых модулях запущены генеративные функции без единой модели подтверждения: в двух местах модель сразу отправляет письма и меняет статусы без превью. Доля отмены и ручного отката достигла 31%, а корпоративные клиенты просят отключить AI полностью из-за страха ошибок.'
          },
          {
            num: '02',
            name: 'Не-цели',
            draft: '(Нет границ — ML-команда думает, что RFC требует сменить языковую модель).',
            staff: 'НЕ выбираем провайдера LLM и не меняем промпты бэкенда; НЕ запрещаем автоматизацию для обратимых черновиков; фокусируемся только на UX-слое прозрачности, превью и отката.'
          },
          {
            num: '03',
            name: 'Варианты',
            draft: 'Поставим везде модальное окно «Вы уверены, что доверяете AI?» перед каждым действием.',
            staff: 'Вариант A (Подтверждение на всё): убивает скорость и вызывает слепое кликанье «Да». Вариант B (Трёхступенчатая матрица риска, РЕКОМЕНДУЕМ): низкий риск → автодействие + мгновенный Undo; средний риск → инлайн-превью diff с источниками; высокий риск (деньги/внешняя отправка) → явное подтверждение с подсветкой изменений.'
          },
          {
            num: '04',
            name: 'Риски',
            draft: 'Пользователям может не понравиться дополнительный клик.',
            staff: 'Риск 1: Лишнее трение в массовых сценариях → разрешаем пакетное одобрение («Принять 12 безопасных правок»). Риск 2: Долгая генерация (>3 сек) → обязательный стриминг и кнопка «Остановить генерацию».'
          },
          {
            num: '05',
            name: 'Раскатка',
            draft: 'Опубликуем гайд в Notion и попросим всех соблюдать.',
            staff: 'Неделя 1–2: выпуск 3 готовых UI-компонентов (AI Diff Card, Source Citation Pill, Undo Toast) + аудит 4 существующих фич. Неделя 3–6: перевод высокорисковых действий на превью diff; критерий успеха — падение откатов ниже 10% и рост повторного использования AI на +25%.'
          }
        ]
      }
    };

    const rfcTopicBtns = rootEl.querySelectorAll('#rfcTopicBtns47 [data-rtopic]');
    const rfcQualityBtns = rootEl.querySelectorAll('#rfcQualityBtns47 [data-rq]');
    const rfcTrack = rootEl.querySelector('#rfcSectionsTrack47');
    const rfcPreview = rootEl.querySelector('#rfcPreview47');
    const rfcCopyBtn = rootEl.querySelector('#rfcCopyBtn47');

    function renderRfc() {
      if (!rfcTrack || !rfcPreview) return;
      const topic = rfcTopics[activeRfcTopic];
      const sec = topic.sections[activeRfcSec];

      rfcTrack.innerHTML = topic.sections
        .map(
          (s, idx) => `
          <button type="button" class="timeline-step ${idx === activeRfcSec ? 'active' : ''}" data-rsec="${idx}">
            <div class="timeline-step-num">Секция ${s.num}</div>
            <div class="timeline-step-name">${s.name}</div>
          </button>`
        )
        .join('');

      const isStaff = rfcQuality === 'staff';
      const accentCol = isStaff ? 'var(--emerald)' : 'var(--rose)';
      const badgeCls = isStaff ? 'badge-emerald' : 'badge-rose';
      const badgeText = isStaff ? 'Сильный Design RFC' : 'Слабый черновик (вероятный отказ)';
      const bodyText = isStaff ? sec.staff : sec.draft;

      rfcPreview.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-left:4px solid ${accentCol}; border-radius:12px; padding:18px 20px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
            <strong style="font-size:15px;">${topic.title}</strong>
            <span class="badge ${badgeCls}">${badgeText}</span>
          </div>
          <div style="font-family:var(--font-mono); font-size:11.5px; color:var(--text-muted); margin-bottom:8px;">
            Автор: Staff Product Designer · Статус: На ревью · Дедлайн комментариев: Чт 17:00
          </div>
          <div style="font-size:15px; font-weight:750; color:${accentCol}; margin-bottom:6px;">${sec.num}. ${sec.name}</div>
          <p style="margin:0; font-size:14px; line-height:1.6; color:var(--text);">${bodyText}</p>
        </div>
      `;

      rfcTrack.querySelectorAll('[data-rsec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeRfcSec = Number(btn.dataset.rsec);
          renderRfc();
        });
      });
    }

    rfcTopicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRfcTopic = btn.dataset.rtopic;
        rfcTopicBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderRfc();
      });
    });

    rfcQualityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        rfcQuality = btn.dataset.rq;
        rfcQualityBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderRfc();
      });
    });

    if (rfcCopyBtn) {
      rfcCopyBtn.addEventListener('click', () => {
        const topic = rfcTopics[activeRfcTopic];
        const md = [
          `# ${topic.title}`,
          'Статус: Draft / На ревью | Ревьюеры: PM, Tech Lead, Design | Дедлайн: [дата]',
          '',
          ...topic.sections.map((s) => `## ${s.num}. ${s.name}\n${s.staff}\n`)
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(md)
            .then(() => helpers.showToast('Шаблон Design RFC скопирован'))
            .catch(() => helpers.showToast('Не удалось скопировать автоматически'));
        } else {
          helpers.showToast('Шаблон готов — откройте Конспект (N) для записи');
        }
      });
    }

    renderRfc();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 3. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer47'), rootEl.querySelector('#quizReset47'), [
      {
        q: '1. Чем Staff Product Designer принципиально отличается от сильного Senior Designer?',
        options: [
          'Staff рисует макеты в два раза быстрее и знает больше плагинов Figma.',
          'Staff переходит в управление людьми и проводит оценку зарплат дизайнеров.',
          'Staff решает размытые кросс-командные задачи, задаёт системные стандарты через RFC/Vision и умножает эффект соседних команд.',
          'Staff вообще перестаёт открывать Figma и занимается только презентациями.'
        ],
        answer: 2,
        explanation: 'Staff+ — индивидуальный трек (IC), где главный критерий — масштаб влияния на несколько команд и архитектуру продукта без перехода в people-менеджмент.'
      },
      {
        q: '2. Зачем в Design RFC обязательно нужна секция «Не-цели (Non-Goals)»?',
        options: [
          'Чтобы искусственно увеличить объём документа до трёх страниц.',
          'Чтобы заранее отсечь смежные «хотелки», защитить сроки и снять страх у команд, что инициатива переломает весь продукт.',
          'Чтобы переложить ответственность за баги на соседние команды.',
          'Эта секция нужна только бэкенд-архитекторам, дизайнерам она лишняя.'
        ],
        answer: 1,
        explanation: 'Чёткие Non-Goals экономят недели споров на ревью и делают системную задачу реалистичной для запуска.'
      },
      {
        q: '3. Вы подготовили Vision Prototype (Северную звезду) на 18 месяцев вперёд, но продакты говорят: «Красиво, но у нас горят квартальные цели». Чего не хватает вашей стратегии?',
        options: [
          'Более яркой анимации и 3D-иллюстраций на слайдах.',
          'Приказа от генерального директора внедрить макет.',
          'Конкретного первого шага (Phase 1), который можно выкатить в ближайшем квартале и связать с текущими метриками команд.',
          'Отдельного документа на 50 страниц с описанием всех экранов.'
        ],
        answer: 2,
        explanation: 'Северная звезда работает только в связке с практичным мостиком в ближайший квартал, дающим раннюю пользу.'
      },
      {
        q: '4. Как Staff-дизайнеру поднимать планку качества (Raising the Quality Bar), не превращаясь в узкое горлышко для 6 команд?',
        options: [
          'Запретить любой релиз без своего личного одобрения в Figma.',
          'Перерисовывать за младшими дизайнерами все макеты по ночам.',
          'Выстроить общие чек-листы, регулярные дизайн-критики на примерах, библиотеку токенов/компонентов и менторить 1–2 сильных дизайнеров как носителей стандарта.',
          'Разослать письмо с требованием повысить качество на 30%.'
        ],
        answer: 2,
        explanation: 'Масштабирование качества достигается через ритуалы, общие инструменты и рост людей, а не через ручной контроль каждого пикселя.'
      },
      {
        q: '5. Почему в Design RFC важно включать вариант «Ничего не менять» и минимум одну альтернативу?',
        options: [
          'Чтобы показать руководству цену бездействия и доказать, что рекомендованное решение осознанно взвешено по срокам и рискам.',
          'Потому что так требует шаблон в Confluence.',
          'Чтобы техлид сам выбрал, какой дизайн ему проще верстать.',
          'Включать «Ничего не менять» вредно — вдруг руководство выберет его.'
        ],
        answer: 0,
        explanation: 'Сравнение с базовым сценарием («что будет через полгода, если ничего не делать») лучше всего обосновывает инвестиции в системную работу.'
      },
      {
        q: '6. Staff-дизайнер заметил, что 80% его недели съедают случайные созвоны, а собственные системные задачи встали. Какая мера сработает лучше всего?',
        options: [
          'Молча перестать ходить на все встречи и отключить уведомления.',
          'Ввести предсказуемые Office Hours (2–3 часа в неделю) и правило асинхронного контекста до созвона, освободив блоки под глубокую работу.',
          'Работать по выходным, чтобы успевать всё.',
          'Попросить понизить грейд обратно до Middle.'
        ],
        answer: 1,
        explanation: 'Управление личным вниманием и перевод части запросов в асинхрон/Office Hours — обязательный навык выживания и эффективности на уровне Staff+.'
      }
    ]);
  }
};
