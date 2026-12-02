window.UX_LESSONS['28-design-system-governance'] = {
  lead: 'Большинство дизайн-систем гибнет не из-за кривого Auto Layout, а из-за сломанных процессов: месячных очередей на ревью, внезапных ломающих релизов и тихого саботажа продуктовых команд. Разбираем оргмодели, Contribution Model, SemVer и честные метрики здоровья ДС.',
  html: `
    <section class="lesson-section">
      <h2 id="governance-models-28">Четыре оргмодели поддержки дизайн-системы</h2>
      <p>Дизайн-система — живой продукт. Как только команда публикует первую версию и расходится по «важным задачам», библиотека устаревает за два квартала. Натан Кёртис описал четыре базовые модели управления ДС: каждая хороша на своём масштабе и ломается, если перерасти её.</p>

      <div class="widget-card" id="orgModelWidget28">
        <div class="widget-header">
          <div>
            <div class="widget-title">Навигатор оргмоделей ДС: Solitary, Centralized, Federated, Cyclical</div>
            <div class="widget-subtitle">Выберите модель или подберите её под ваш масштаб команды — увидите роли, бюджет и точку слома</div>
          </div>
          <span class="badge badge-accent" id="orgModelBadge28">Centralized</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="orgModelTrack28">
            <button type="button" class="timeline-step" data-model="solitary">
              <div class="timeline-step-num">Модель 01</div>
              <div class="timeline-step-name">Solitary (Одиночка)</div>
            </button>
            <button type="button" class="timeline-step active" data-model="centralized">
              <div class="timeline-step-num">Модель 02</div>
              <div class="timeline-step-name">Centralized (Ядро)</div>
            </button>
            <button type="button" class="timeline-step" data-model="federated">
              <div class="timeline-step-num">Модель 03</div>
              <div class="timeline-step-name">Federated (Федерация)</div>
            </button>
            <button type="button" class="timeline-step" data-model="cyclical">
              <div class="timeline-step-num">Модель 04</div>
              <div class="timeline-step-name">Cyclical (Гибрид)</div>
            </button>
          </div>
          <div class="timeline-detail" id="orgModelDetail28"></div>
          <div class="metrics-strip" id="orgModelMetrics28"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Почему в крупных компаниях побеждает Cyclical (гибрид)</div>
        <p>Чисто централизованная команда со временем отрывается от боли продуктов и превращается в «бутылочное горлышко». Чисто федеративная разваливается на несовместимые стили, потому что у продуктовых дизайнеров горят свои KPI. Гибрид работает так: маленькое ядро (2–5 человек) держит архитектуру токенов, качество и скорость релизов, а продуктовые команды приносят проверенные паттерны через лёгкий Contribution Process.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="contribution-workflow-28">Contribution Model без узкого горлышка</h2>
      <p>Главный страх продуктового дизайнера: «Чтобы добавить один вариант бейджа, мне нужно пройти три комитета и ждать месяц — проще отсоединить компонент (Detach) и нарисовать руками». Если контрибьюция занимает больше времени, чем обход системы, систему будут обходить.</p>
      <p>Здоровый процесс строится вокруг простого фильтра — <strong>правила трёх продуктов</strong> (или трёх сценариев):</p>
      <ul>
        <li><strong>Нужно только в одном экране (эксперимент, A/B-тест, промо):</strong> живёт локально в файле продукта как «снежинка» (Snowflake). В ДС не тащим — не мешаем команде двигаться быстро.</li>
        <li><strong>Повторилось в 2–3 сценариях / продуктах:</strong> кандидат на перенос в общую систему через короткий RFC.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Этап</th>
              <th>Артефакт</th>
              <th>SLA по времени</th>
              <th>Кто участвует</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Идея / Триаж</strong></td>
              <td>Короткий тикет или 15 минут на Office Hours</td>
              <td>Ответ за 2 рабочих дня</td>
              <td>Автор + 1 представитель Core DS</td>
            </tr>
            <tr>
              <td><strong>2. Спека / RFC</strong></td>
              <td>1 страница: проблема, API пропсов, состояния, a11y</td>
              <td>Ревью за 3 рабочих дня</td>
              <td>Автор + дизайнер ДС + дизайн-инженер</td>
            </tr>
            <tr>
              <td><strong>3. Сборка (Figma + Код)</strong></td>
              <td>Ветка в Figma Library + PR в Storybook с тестами</td>
              <td>1–2 спринта (делает автор при поддержке ядра)</td>
              <td>Продуктовая команда + ментор из ДС</td>
            </tr>
            <tr>
              <td><strong>4. Приёмка и релиз</strong></td>
              <td>Проверка токенов, контраста, клавиатуры, Changelog</td>
              <td>Релиз в ближайший еженедельный поезд</td>
              <td>Core DS Team</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="semver-simulator-28">Версионирование (SemVer), Deprecation и миграции</h2>
      <p>Продуктовые инженеры перестают обновлять пакет дизайн-системы в тот момент, когда минорный релиз внезапно ломает им продакшн. Доверие держится на строгом соблюдении <strong>Semantic Versioning (MAJOR.MINOR.PATCH)</strong>, например <code>3.4.2</code>:</p>
      <ul>
        <li><strong>PATCH (<code>3.4.2 → 3.4.3</code>):</strong> исправления багов, контраста и a11y без смены API и без неожиданных визуальных сдвигов вёрстки.</li>
        <li><strong>MINOR (<code>3.4.2 → 3.5.0</code>):</strong> новые компоненты, новые необязательные пропсы или варианты с полной обратной совместимостью.</li>
        <li><strong>MAJOR (<code>3.4.2 → 4.0.0</code>):</strong> любое ломающее изменение — удаление/переименование пропса, смена дефолтного поведения, заметное изменение габаритов, ломающее вёрстку страниц.</li>
      </ul>

      <div class="widget-card" id="semverWidget28">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор SemVer и план безопасной миграции</div>
            <div class="widget-subtitle">Выберите реальное изменение в компоненте — получите вердикт версии, риск и чек-лист выпуска</div>
          </div>
          <span class="badge badge-emerald" id="semverBadge28">PATCH · 3.4.3</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="semverCases28" style="margin-bottom:16px;"></div>

          <div class="studio-canvas">
            <div id="semverResult28" style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 20px;"></div>
          </div>
        </div>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Правило «тихого» Deprecation</div>
        <p>Никогда не удаляйте старый компонент или пропс в один день. Правильный цикл: в <code>v3.6.0</code> помечаете старый пропс тегом <code>@deprecated</code> в TypeScript и префиксом <code>[Deprecated]</code> в Figma + выводите предупреждение в dev-консоли с ссылкой на замену. Даёте командам 1–2 квартала (и скрипт-codemod для автозамены), и только в <code>v4.0.0</code> удаляете старый код.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ds-metrics-adoption-28">Метрики здоровья ДС и Office Hours</h2>
      <p>Фраза «мы сделали 40 компонентов в Figma» — метрика тщеславия. Руководству и самой команде ДС нужны метрики, которые показывают реальное использование в продакшне и скорость работы команд.</p>

      <div class="widget-card" id="dsHealthWidget28">
        <div class="widget-header">
          <div>
            <div class="widget-title">Диагностика здоровья дизайн-системы по 4 метрикам</div>
            <div class="widget-subtitle">Подкрутите показатели своей команды и проверьте, какая системная болезнь скрывается за цифрами</div>
          </div>
          <span class="badge badge-emerald" id="healthVerdictBadge28">Здоровый рост</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Adoption Rate (в коде)</span><span class="control-value" id="hmAdoptVal28">72%</span></div>
              <input type="range" id="hmAdoptRange28" min="10" max="98" value="72" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Detach Rate (в Figma)</span><span class="control-value" id="hmDetachVal28">6%</span></div>
              <input type="range" id="hmDetachRange28" min="0" max="45" value="6" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Время ревью RFC / PR</span><span class="control-value" id="hmSlaVal28">2 дн.</span></div>
              <input type="range" id="hmSlaRange28" min="1" max="21" value="2" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Покрытие токенами</span><span class="control-value" id="hmTokVal28">84%</span></div>
              <input type="range" id="hmTokRange28" min="15" max="100" value="84" />
            </div>
          </div>

          <div class="level-verdict" id="healthDiagBox28" style="margin-top:0;"></div>
          <div class="metrics-strip" id="healthMetrics28"></div>
        </div>
      </div>

      <h3>Внутренний маркетинг: как сделать так, чтобы ДС любили</h3>
      <ul>
        <li><strong>Еженедельные Office Hours (45 мин):</strong> открытый слот в календаре без повестки, куда любой дизайнер или фронтендер приходит показать макет, спросить про сложный кейс и за 10 минут получить решение вместо переписки на неделю.</li>
        <li><strong>Короткий визуальный Changelog:</strong> раз в две недели пост в общий канал — 3 скриншота «Было / Стало», список новых компонентов и благодарность контрибьюторам из продуктовых команд.</li>
        <li><strong>Разбор Detach в Figma Library Analytics:</strong> если компонент <code>Table</code> отсоединяют в 30% случаев — не ругайте дизайнеров. Это сигнал, что компоненту не хватает нужного слота или варианта.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="practice-28">Практическое задание: одностраничный регламент Contribution Process</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 28 · 40 минут</div>
        <h3 style="margin-top:0;">Опишите правила жизни дизайн-системы на одной странице</h3>
        <p>Составьте компактный рабочий регламент (Notion / Confluence / Markdown) для компании на 30–60 человек, который уберёт страх перед контрибьюциями и задаст понятные правила релизов.</p>
        <ul class="checklist" data-checklist-id="l28-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выбрана оргмодель (Centralized / Federated / Cyclical) и чётко прописана граница: что живёт в ядре ДС, а что — локально в продукте.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Описан путь от идеи нового компонента до релиза с конкретными SLA ответа (например, триаж ≤ 2 дня).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Составлен чек-лист критериев приёмки компонента (токены, API Figma=код, крайние состояния, a11y, документация).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Зафиксированы правила SemVer и Deprecation Policy (окно поддержки перед удалением, формат миграции).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Определены 4 метрики квартального отчёта (Adoption, Detach, Token Coverage, SLA ревью) и расписание Office Hours.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-28">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 28</div>
            <div class="widget-subtitle">Оргмодели, Contribution Workflow, SemVer и метрики ДС</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset28">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer28"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Governance Org Models Navigator */
    const models28 = {
      solitary: {
        badge: 'Solitary · до 10–12 чел.',
        title: 'Solitary (Герой-одиночка)',
        how: 'Один инициативный дизайнер или фронтендер собирает общую библиотеку параллельно с основными задачами продукта.',
        pros: 'Нулевые накладные расходы на согласования, быстрый старт за пару недель.',
        bottleneck: 'Автобусный фактор = 1. Когда автор уходит в отпуск или на срочный запуск, система замирает, а другие боятся её трогать.',
        whenNext: 'Пора переходить к Centralized, когда в продукте больше 2–3 дизайнеров и 8+ фронтендеров, а вопросы по библиотеке съедают > 40% времени автора.',
        scale: '1 продукт, < 12 чел.',
        speed: 'Высокая вначале',
        risk: 'Выгорание автора'
      },
      centralized: {
        badge: 'Centralized · 15–60 чел.',
        title: 'Centralized (Выделенная Core-команда)',
        how: 'Отдельная команда ДС (2–5 человек) проектирует, разрабатывает, документирует и релизит всю систему как внутренний продукт.',
        pros: 'Высочайшая цельность API, сильная доступность, предсказуемые релизы и единый стиль.',
        bottleneck: 'Очередь запросов от продуктов. Команда ДС рискует оторваться от живых бизнес-задач и стать «полицией дизайна».',
        whenNext: 'Пора открывать Cyclical-модель, когда бэклог запросов превышает 2 квартала, а команды массово делают Detach.',
        scale: '2–5 продуктов, 15–60 чел.',
        speed: 'Средняя, высокая надёжность',
        risk: 'Узкое горлышко'
      },
      federated: {
        badge: 'Federated · 20–80 чел.',
        title: 'Federated (Федерация продуктовых команд)',
        how: 'Выделенного ядра нет: представители разных продуктовых команд собираются в комитет и выделяют по 15–20% времени на общую ДС.',
        pros: 'Компоненты рождаются из реальных нужд продуктов, высокий уровень вовлечённости на старте.',
        bottleneck: 'Продуктовые дедлайны всегда побеждают системные задачи. Без единого архитектора API и нейминг быстро разъезжаются.',
        whenNext: 'Добавьте хотя бы 1–2 выделенных FTE в ядро (переход в Cyclical), чтобы кто-то отвечал за целостность и релизы каждый день.',
        scale: '3–6 команд, сильная культура',
        speed: 'Нестабильная',
        risk: 'Разброд API и заброшенность'
      },
      cyclical: {
        badge: 'Cyclical · 50–300+ чел.',
        title: 'Cyclical (Гибридная модель: ядро + контрибьюторы)',
        how: 'Выделенная Core-команда держит токены, инфраструктуру, ревью и базовые примитивы, а продуктовые команды приносят новые компоненты и паттерны через RFC.',
        pros: 'Сочетает качество архитектуры с реальной скоростью бизнеса. Масштабируется на десятки продуктов и платформ.',
        bottleneck: 'Требует зрелых процессов: понятного RFC, быстрых SLA на ревью (≤ 3 дней) и времени наставничества от ядра.',
        whenNext: 'Устойчивая целевая модель для крупных продуктовых компаний и экосистем.',
        scale: '5+ продуктов, 50+ чел.',
        speed: 'Высокая на масштабе',
        risk: 'Нужна дисциплина ревью'
      }
    };

    const orgBadge = rootEl.querySelector('#orgModelBadge28');
    const orgDetail = rootEl.querySelector('#orgModelDetail28');
    const orgMetrics = rootEl.querySelector('#orgModelMetrics28');

    function renderOrgModel(key) {
      const m = models28[key];
      if (!m || !orgDetail) return;
      orgBadge.textContent = m.badge;
      orgDetail.innerHTML = `
        <div style="font-size:16px; font-weight:750; margin-bottom:8px;">${m.title}</div>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Как устроено:</strong> ${m.how}</p>
        <p style="margin:0 0 8px; font-size:14px; color:var(--emerald);"><strong>Сильная сторона:</strong> ${m.pros}</p>
        <p style="margin:0 0 8px; font-size:14px; color:var(--rose);"><strong>Узкое место:</strong> ${m.bottleneck}</p>
        <p style="margin:0; font-size:13.5px; color:var(--text-secondary);"><strong>Сигнал к переходу:</strong> ${m.whenNext}</p>
      `;
      orgMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Рабочий масштаб</div>
          <div class="metric-card-val" style="font-size:14.5px;">${m.scale}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Скорость поставок</div>
          <div class="metric-card-val" style="font-size:14.5px;">${m.speed}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Главный риск</div>
          <div class="metric-card-val" style="font-size:14.5px; color:var(--amber);">${m.risk}</div>
        </div>
      `;
    }

    rootEl.querySelectorAll('#orgModelTrack28 .timeline-step').forEach((step) => {
      step.addEventListener('click', () => {
        rootEl.querySelectorAll('#orgModelTrack28 .timeline-step').forEach((s) => s.classList.remove('active'));
        step.classList.add('active');
        renderOrgModel(step.dataset.model);
      });
    });
    renderOrgModel('centralized');

    /* 2. SemVer Simulator */
    const semverCases = [
      {
        id: 'contrast',
        short: 'Починили контраст hover у Button',
        ver: 'PATCH',
        next: '3.4.3',
        cls: 'badge-emerald',
        why: 'Исправление бага доступности без смены API и габаритов. Существующие экраны только выиграют.',
        changelog: 'fix(button): поднят контраст текста в состоянии hover для соответствия WCAG AA (4.8:1)',
        steps: ['Проверить визуальную регрессию в Chromatic/Playwright', 'Выпустить 3.4.3 без миграций со стороны продуктов']
      },
      {
        id: 'newsize',
        short: 'Добавили опциональный size="xs"',
        ver: 'MINOR',
        next: '3.5.0',
        cls: 'badge-accent',
        why: 'Новая возможность с полной обратной совместимостью: старый код с `sm | md | lg` продолжает работать как раньше.',
        changelog: 'feat(button): добавлен компактный размер size="xs" (28px) для плотных B2B-таблиц',
        steps: ['Обновить типы TypeScript и Figma Variants', 'Добавить пример в Storybook и пост в Changelog']
      },
      {
        id: 'renameprop',
        short: 'Переименовали пропс `type` → `variant`',
        ver: 'MAJOR (Breaking)',
        next: '4.0.0',
        cls: 'badge-rose',
        why: 'Ломает компиляцию и внешний вид у всех потребителей, которые передавали `<Button type="primary" />`.',
        changelog: 'BREAKING CHANGE(button): удалён устаревший пропс `type` в пользу `variant`',
        steps: [
          'Шаг 1 (в 3.x): поддержать оба пропса и повесить `@deprecated` + dev-warning на `type`',
          'Шаг 2: дать кодемод `npx ds-codemod button-variant` для автозамены по репозиториям',
          'Шаг 3 (в 4.0.0): удалить старый пропс после окна поддержки (1–2 квартала)'
        ]
      },
      {
        id: 'padding',
        short: 'Увеличили высоту Input с 40px до 48px',
        ver: 'MAJOR (Breaking)',
        next: '4.0.0',
        cls: 'badge-rose',
        why: 'Даже если имена пропсов не менялись, заметное изменение геометрии «поедет» вёрстку плотных форм, шапок и таблиц в продакшне — это визуальный breaking change!',
        changelog: 'BREAKING CHANGE(input): базовая высота `size="md"` изменена с 40px на 48px под новый ритм сетки',
        steps: [
          'Скрыть изменение за флагом темы/плотности или выпустить только в мажорной версии',
          'Предупредить команды за 2 спринта и показать скриншоты «Было / Стало» на ключевых формах'
        ]
      },
      {
        id: 'defaulttype',
        short: 'Сменили дефолт `<button>` с submit на button',
        ver: 'MAJOR (Breaking)',
        next: '4.0.0',
        cls: 'badge-rose',
        why: 'Смена поведения по умолчанию тихо сломает все формы, где `<Button>Отправить</Button>` полагалась на нативный `type="submit"`.',
        changelog: 'BREAKING CHANGE(button): дефолтный HTML-атрибут теперь `type="button"`, для отправки формы указывайте `type="submit"` явно',
        steps: [
          'Просканировать кодовую базу команд на `<Button>` внутри `<form>` без явного `type`',
          'Выпустить правило ESLint перед мажорным релизом'
        ]
      },
      {
        id: 'deprecate',
        short: 'Пометили `OldSelect` как `@deprecated`',
        ver: 'MINOR',
        next: '3.5.0',
        cls: 'badge-amber',
        why: 'Ничего ещё не удалено и не сломано — мы лишь предупреждаем команды и предлагаем новый `Combobox` рядом.',
        changelog: 'chore(select): компонент `OldSelect` помечен `@deprecated`, используйте `Combobox` (удаление запланировано в v4.0)',
        steps: [
          'Добавить префикс `[Deprecated]` в описание Figma-компонента (не удаляя из файла)',
          'Вложить ссылку на гайд миграции в JSDoc и Storybook'
        ]
      }
    ];

    const svCasesEl = rootEl.querySelector('#semverCases28');
    const svBadge = rootEl.querySelector('#semverBadge28');
    const svRes = rootEl.querySelector('#semverResult28');
    let activeCase = semverCases[0].id;

    function renderSemver() {
      if (!svCasesEl || !svRes) return;
      svCasesEl.innerHTML = semverCases
        .map(
          (c) => `<button type="button" class="pill-toggle ${c.id === activeCase ? 'active' : ''}" data-sv="${c.id}">${c.short}</button>`
        )
        .join('');

      svCasesEl.querySelectorAll('button[data-sv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCase = btn.dataset.sv;
          renderSemver();
        });
      });

      const cur = semverCases.find((c) => c.id === activeCase);
      svBadge.className = `badge ${cur.cls}`;
      svBadge.textContent = `${cur.ver} · v${cur.next}`;

      svRes.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <div style="font-size:15.5px; font-weight:750;">Изменение: ${cur.short}</div>
          <span class="mono" style="font-size:13px; font-weight:700; color:var(--accent);">v3.4.2 → v${cur.next}</span>
        </div>
        <p style="margin:0 0 12px; font-size:14px; color:var(--text-secondary);"><strong>Почему именно ${cur.ver}:</strong> ${cur.why}</p>
        <div style="padding:10px 12px; border-radius:8px; background:var(--code-bg); color:var(--code-text); font-family:var(--font-mono); font-size:12.5px; margin-bottom:12px;">${cur.changelog}</div>
        <div style="font-size:13px; font-weight:700; margin-bottom:6px;">План выпуска и миграции:</div>
        <ul style="margin:0 0 0 18px; padding:0; font-size:13.5px; color:var(--text-secondary); line-height:1.55;">
          ${cur.steps.map((s) => `<li style="margin-bottom:4px;">${s}</li>`).join('')}
        </ul>
      `;
    }
    renderSemver();

    /* 3. DS Health Metrics Diagnostics */
    const hmAdopt = rootEl.querySelector('#hmAdoptRange28');
    const hmDetach = rootEl.querySelector('#hmDetachRange28');
    const hmSla = rootEl.querySelector('#hmSlaRange28');
    const hmTok = rootEl.querySelector('#hmTokRange28');
    const hmAdoptVal = rootEl.querySelector('#hmAdoptVal28');
    const hmDetachVal = rootEl.querySelector('#hmDetachVal28');
    const hmSlaVal = rootEl.querySelector('#hmSlaVal28');
    const hmTokVal = rootEl.querySelector('#hmTokVal28');
    const healthBadge = rootEl.querySelector('#healthVerdictBadge28');
    const healthDiag = rootEl.querySelector('#healthDiagBox28');
    const healthMetrics = rootEl.querySelector('#healthMetrics28');

    function renderHealth() {
      if (!hmAdopt || !healthDiag) return;
      const adopt = Number(hmAdopt.value);
      const detach = Number(hmDetach.value);
      const sla = Number(hmSla.value);
      const tok = Number(hmTok.value);

      hmAdoptVal.textContent = `${adopt}%`;
      hmDetachVal.textContent = `${detach}%`;
      hmSlaVal.textContent = `${sla} дн.`;
      hmTokVal.textContent = `${tok}%`;

      let verdict = 'Здоровый рост';
      let badgeCls = 'badge badge-emerald';
      const findings = [];

      if (detach >= 18) {
        findings.push('<strong>Высокий Detach Rate (&ge; 18%):</strong> дизайнеры массово отсоединяют компоненты. Откройте Figma Library Analytics, найдите топ-3 отсоединяемых компонента — скорее всего, им не хватает слотов или гибких пропсов.');
      }
      if (sla >= 7) {
        findings.push('<strong>Узкое горлышко в ревью (&ge; 7 дней):</strong> команды устали ждать согласований и начинают писать локальные костыли. Запустите еженедельные Office Hours и сократите SLA триажа до 2 дней.');
      }
      if (adopt < 50) {
        findings.push('<strong>Низкий Adoption (&lt; 50%):</strong> система живёт отдельно от продакшна. Возможно, нет миграционного плана, кодемодов или компоненты в Figma опережают пакет в коде.');
      }
      if (tok < 60) {
        findings.push('<strong>Слабое покрытие токенами (&lt; 60%):</strong> при запуске тёмной темы или редизайна половина интерфейса «поплывёт». Подключите линтер на запрет новых хардкодов.');
      }

      if (findings.length >= 2) {
        verdict = 'Риск саботажа ДС';
        badgeCls = 'badge badge-rose';
      } else if (findings.length === 1) {
        verdict = 'Есть точка трения';
        badgeCls = 'badge badge-amber';
      }

      healthBadge.className = badgeCls;
      healthBadge.textContent = verdict;

      healthDiag.innerHTML = findings.length
        ? findings.join('<br /><br />')
        : '<strong>Отличный баланс!</strong> Высокое внедрение в коде, низкий Detach (до 10%), быстрые ревью и зрелое покрытие токенами. Продолжайте замерять время сборки типового экрана и собирать обратную связь раз в квартал.';

      healthMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Целевой Adoption</div>
          <div class="metric-card-val" style="color:${adopt >= 70 ? 'var(--emerald)' : adopt >= 50 ? 'var(--amber)' : 'var(--rose)'};">${adopt}%</div>
          <div class="metric-card-sub">Ориентир зрелой ДС: 70–85%</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Целевой Detach</div>
          <div class="metric-card-val" style="color:${detach <= 10 ? 'var(--emerald)' : detach <= 17 ? 'var(--amber)' : 'var(--rose)'};">${detach}%</div>
          <div class="metric-card-sub">Норма: до 10% (эксперименты)</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Скорость ревью</div>
          <div class="metric-card-val" style="color:${sla <= 3 ? 'var(--emerald)' : sla <= 6 ? 'var(--amber)' : 'var(--rose)'};">${sla} дн.</div>
          <div class="metric-card-sub">Цель: ≤ 3 рабочих дня</div>
        </div>
      `;
    }

    [hmAdopt, hmDetach, hmSla, hmTok].forEach((el) => {
      if (el) el.addEventListener('input', renderHealth);
    });
    renderHealth();

    /* 4. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer28'),
      rootEl.querySelector('#quizReset28'),
      [
        {
          q: '1. Почему в крупных компаниях (50+ дизайнеров и инженеров) гибридная модель Cyclical обычно работает лучше чисто централизованной?',
          options: [
            'В Cyclical вообще не нужна команда ДС',
            'Маленькое ядро отвечает за целостность, токены и релизы, а продуктовые команды могут сами приносить нужные паттерны без многомесячной очереди',
            'В Cyclical запрещено обновлять компоненты чаще раза в год',
            'Она позволяет отказаться от Figma и Storybook'
          ],
          answer: 1,
          explanation: 'Гибрид снимает главный дефект централизованной модели (бутылочное горлышко) и главный дефект федеративной (потерю архитектурной целостности).'
        },
        {
          q: '2. Продуктовая команда запускает двухнедельный A/B-тест необычной промо-карточки в одном разделе. Стоит ли сразу вносить её в общую дизайн-систему?',
          options: [
            'Да, иначе нарушается консистентность',
            'Нет: локальные эксперименты («снежинки») живут в библиотеке продукта, а в ядро ДС переходят, только если паттерн подтвердил ценность и повторился в 2–3 сценариях',
            'Да, но только без токенов',
            'Нужно запретить команде проводить A/B-тест'
          ],
          answer: 1,
          explanation: 'Дизайн-система ускоряет работу, а не тормозит гипотезы. Правило 3 сценариев защищает ядро от мусора.'
        },
        {
          q: '3. Вы изменили высоту базового `Input` (`size="md"`) с 40px на 48px, не меняя названия пропсов. Какой это тип релиза по SemVer?',
          options: [
            'PATCH, ведь имена пропсов остались прежними',
            'MINOR, потому что поле стало удобнее нажимать',
            'MAJOR (Breaking Change), потому что изменение геометрии способно сломать плотные формы, тулбары и таблицы в продуктах',
            'Версию менять вообще не нужно'
          ],
          answer: 2,
          explanation: 'В UI-библиотеках ломающим изменением считается не только смена TypeScript-типов, но и заметный визуальный сдвиг габаритов или дефолтного поведения.'
        },
        {
          q: '4. Аналитика Figma показывает, что компонент `Modal` отсоединяют (Detach) в 34% макетов. Какая правильная реакция лида ДС?',
          options: [
            'Написать строгое письмо с запретом на Detach',
            'Посмотреть реальные макеты и поговорить с дизайнерами: высокий Detach почти всегда означает, что компоненту не хватает слотов или нужных состояний',
            'Удалить `Modal` из библиотеки',
            'Скрыть метрику Detach Rate из отчёта'
          ],
          answer: 1,
          explanation: 'Detach Rate — это не штрафной счётчик для дизайнеров, а диагностический датчик неудобства вашего компонента.'
        },
        {
          q: '5. Как безопасно удалить устаревший пропс в пакете дизайн-системы, которым пользуются 12 продуктовых команд?',
          options: [
            'Удалить сразу в патч-релизе, чтобы быстрее избавиться от техдолга',
            'В минорном релизе пометить `@deprecated` + дать dev-warning и кодемод, выдержать окно поддержки и удалить только в следующем MAJOR-релизе',
            'Переименовать пакет целиком',
            'Предупредить устно на одном созвоне и удалить завтра'
          ],
          answer: 1,
          explanation: 'Предсказуемый цикл Deprecation + кодемод сохраняют доверие инженеров и позволяют командам обновляться без авралов.'
        },
        {
          q: '6. Какая цель у еженедельных Design System Office Hours?',
          options: [
            'Проверять отработанное время продуктовых дизайнеров',
            'Дать командам быстрый неформальный канал за 10–15 минут разобрать сложный макет, решить вопрос о контрибьюции и снять блокеры без бюрократии',
            'Заменить документацию в Storybook',
            'Проводить собеседования кандидатов'
          ],
          answer: 1,
          explanation: 'Office Hours превращают команду ДС из «контролёров» в партнёров и закрывают 80% вопросов раньше, чем они превратятся в конфликты.'
        }
      ]
    );
  }
};
