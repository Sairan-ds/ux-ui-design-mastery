window.UX_LESSONS['40-handoff-design-qa'] = {
  lead: 'Макет в Figma сам по себе ничего не приносит пользователю — продукт живёт только в продакшене. Разбираем, как передавать решения без потерь через ранний pairing, проводить системный Design QA на стенде и править мелкий UI напрямую в Git.',
  html: `
    <section class="lesson-section">
      <h2 id="hot-potato-40">Почему «кинул ссылку на Figma» не работает: процесс Hot Potato</h2>
      <p>Классический «водопадный» handoff выглядит одинаково: дизайнер две недели рисует идеальный макет в изоляции, ставит статус <em>Ready for Dev</em>, кидает ссылку в Jira и уходит в следующую задачу. Через три дня разработчик открывает файл и обнаруживает, что нужного поля нет в API, таблица на 10 000 строк тормозит браузер, а для состояния ошибки вообще нет экрана. Начинаются срочные компромиссы прямо в коде.</p>
      <p>Сильные команды работают по принципу <strong>Hot Potato Process</strong> (Дэн Молл) и раннего <strong>Design-Dev Pairing</strong>: мяч перекидывают между дизайном и разработкой короткими пасами с первого дня, а не один раз в конце спринта. Пока решение ещё в черновых набросках, поправить архитектуру стоит 15 минут созвона. После мержа в основную ветку — в 10–20 раз дороже.</p>

      <div class="widget-card" id="handoffTimeline40">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный процесс: 5 пасов Design ↔ Engineering</div>
            <div class="widget-subtitle">Кликайте по этапам, чтобы увидеть артефакты, вопросы инженеру и цену ошибки</div>
          </div>
          <span class="badge badge-accent" id="handoffCostBadge40">Цена правки: 1×</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="handoffSteps40">
            <button type="button" class="timeline-step active" data-step="0">
              <div class="timeline-step-num">01 · День 1</div>
              <div class="timeline-step-name">Discovery &amp; Spike</div>
            </button>
            <button type="button" class="timeline-step" data-step="1">
              <div class="timeline-step-num">02 · День 3</div>
              <div class="timeline-step-name">Черновик + FE-синк</div>
            </button>
            <button type="button" class="timeline-step" data-step="2">
              <div class="timeline-step-num">03 · День 5</div>
              <div class="timeline-step-name">Спека и состояния</div>
            </button>
            <button type="button" class="timeline-step" data-step="3">
              <div class="timeline-step-num">04 · День 8</div>
              <div class="timeline-step-name">Превью-стенд</div>
            </button>
            <button type="button" class="timeline-step" data-step="4">
              <div class="timeline-step-num">05 · День 10</div>
              <div class="timeline-step-name">Design QA &amp; PR</div>
            </button>
          </div>
          <div class="timeline-detail" id="handoffDetail40"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="spec-checklist-40">Анатомия спецификации, после которой не нужно 20 уточнений</h2>
      <p>В 2026 году <strong>Figma Dev Mode</strong> и <strong>Code Connect</strong> сняли механическую рутину: отступы, цвета, токены и имена компонентов разработчик видит прямо в инспекторе рядом с импортами реального React/Vue/Swift-кода. Поэтому дизайнеру не нужно обрисовывать красными стрелками «16px от края». Зато то, чего инспектор не знает, дизайнер обязан описать явно:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Зона спеки</th>
              <th>Что фиксируем рядом с экраном</th>
              <th>Типичный провал, если пропустить</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Крайние состояния</strong></td>
              <td>Empty, Loading/Skeleton, Error (сеть, 403, 500), частичные данные, 0 и 999+ элементов.</td>
              <td>Инженер ставит дефолтный браузерный <code>alert()</code> или белый пустой экран.</td>
            </tr>
            <tr>
              <td><strong>Поведение текстов</strong></td>
              <td>Перенос строк (wrap) или обрезка (<code>line-clamp</code> / <code>ellipsis</code> + тултип) для длинных имён, адресов и локализаций (+35% длины).</td>
              <td>Длинная фамилия выталкивает кнопку «Сохранить» за правую границу экрана.</td>
            </tr>
            <tr>
              <td><strong>Адаптив и брейкпоинты</strong></td>
              <td>Что происходит между 360px, 768px и 1440px: что сворачивается в шторку, какая колонка сжимается, какие колонки таблицы закреплены (<code>sticky</code>).</td>
              <td>На планшете 820px боковая панель съедает половину контента.</td>
            </tr>
            <tr>
              <td><strong>Клавиатура и фокус</strong></td>
              <td>Порядок <code>Tab</code>, куда возвращается фокус после закрытия модалки, горячие клавиши (<code>Esc</code>, <code>Enter</code>, <code>Cmd+K</code>).</td>
              <td>Модальное окно не закрывается по <code>Esc</code>, а после закрытия фокус улетает в начало страницы.</td>
            </tr>
            <tr>
              <td><strong>Анимация и переходы</strong></td>
              <td>Длительность (150–250 мс), тип кривой (<code>ease-out</code> / spring) и упрощённый переход при <code>prefers-reduced-motion</code>.</td>
              <td>Либо всё дёргается рывком без переходов, либо шторка плывёт мучительные 600 мс.</td>
            </tr>
            <tr>
              <td><strong>Аналитика (трекинг)</strong></td>
              <td>Ключевые события и свойства на экранах и CTA до старта разработки.</td>
              <td>Фича вышла в прод, а команда не может ответить, нажимает ли кто-то на кнопку.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="design-qa-lab-40">Тренажёр Design QA: найдите 5 расхождений на тестовом стенде</h2>
      <p><strong>Design QA (дизайн-ревью живой сборки)</strong> проводится на превью-ветке (Vercel Preview, Storybook, dev-стенд) до выката в продакшен, а не по скриншотам в чате. Хороший дизайнер всегда тестирует минимум четыре режима: обычные данные, стресс-данные (длинная фамилия / 0 записей), тёмную тему и навигацию с клавиатуры.</p>

      <div class="widget-card" id="qaWidget40">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный стенд Design QA: карточка участника команды</div>
            <div class="widget-subtitle">Переключайте тему и длину данных, кликайте по 5 дефектам вёрстки и собирайте готовый баг-репорт</div>
          </div>
          <span class="badge badge-rose" id="qaCounterBadge40">Найдено: 0 / 5</span>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
            <div class="pill-toggle-group" id="qaThemeToggle40">
              <button type="button" class="pill-toggle active" data-theme="light">Светлая тема стенда</button>
              <button type="button" class="pill-toggle" data-theme="dark">Тёмная тема стенда (Dark QA)</button>
            </div>
            <div class="pill-toggle-group" id="qaDataToggle40">
              <button type="button" class="pill-toggle active" data-stress="normal">Короткое имя</button>
              <button type="button" class="pill-toggle" data-stress="long">Стресс-тест: длинная фамилия</button>
            </div>
          </div>

          <div class="studio-canvas" id="qaCanvas40" style="transition:background-color 0.2s;">
            <div class="audit-stage" id="qaStage40" style="max-width:520px; padding:0; overflow:visible; transition:background-color 0.2s, border-color 0.2s, color 0.2s;">
              <!-- Bug 1: Wrong outer padding (11px instead of 16px token) -->
              <div id="qaCardShell40" style="border-radius:16px; border:1px solid var(--border); overflow:hidden;">
                <div class="audit-target" data-bug="padding" style="padding:11px 11px 6px 11px; display:flex; align-items:center; justify-content:space-between; gap:8px; border-bottom:1px dashed var(--border);">
                  <span class="audit-badge-pin">1</span>
                  <span class="mono" style="font-size:11px; opacity:0.75;">padding: 11px (нарушен шаг 8pt)</span>
                  <span style="font-size:11.5px; opacity:0.7;">ID #4821</span>
                </div>

                <div style="padding:14px 11px; display:flex; flex-direction:column; gap:14px;">
                  <!-- Top row: Avatar + Bug 2 (broken long name overflow) + Bug 5 (hardcoded light color badge) -->
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
                    <div style="display:flex; align-items:center; gap:10px; flex:1;">
                      <div style="width:40px; height:40px; border-radius:999px; background:var(--accent); color:#fff; font-weight:800; font-size:14px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">АК</div>
                      <div class="audit-target" data-bug="overflow" style="padding:4px 6px; overflow:visible;">
                        <span class="audit-badge-pin">2</span>
                        <div id="qaNameText40" style="font-weight:750; font-size:15px; white-space:nowrap;">Алексей Крылов</div>
                        <div style="font-size:12.5px; opacity:0.72;">Lead Product Designer</div>
                      </div>
                    </div>

                    <!-- Bug 5: Hardcoded #FFFFFF background & #111827 text breaks in Dark Mode -->
                    <div class="audit-target" data-bug="hardcode" style="flex-shrink:0; background:#FFFFFF; color:#111827; border:1px solid #E5E7EB; padding:5px 10px; border-radius:999px; font-size:12px; font-weight:700;">
                      <span class="audit-badge-pin">5</span>
                      ● Активен
                    </div>
                  </div>

                  <!-- Inner panel with Bug 3: Non-concentric radius (14px inside 16px outer with padding) -->
                  <div class="audit-target" data-bug="radius" style="padding:12px; border-radius:14px; border:1.5px solid var(--border-strong); background:var(--bg-subtle); display:flex; justify-content:space-between; align-items:center; gap:10px;">
                    <span class="audit-badge-pin">3</span>
                    <div>
                      <div style="font-size:12px; opacity:0.7;">Права доступа</div>
                      <div style="font-size:13.5px; font-weight:700;">Администратор биллинга</div>
                    </div>
                    <span class="mono" style="font-size:11px; opacity:0.7;">R=14px внутри R=16px</span>
                  </div>

                  <!-- Action bar with Bug 4: Missing hover/focus-visible on CTA -->
                  <div style="display:flex; justify-content:flex-end; gap:8px;">
                    <span style="padding:8px 12px; border-radius:8px; border:1px solid var(--border); font-size:13px; font-weight:600; opacity:0.8;">Лог входов</span>
                    <div class="audit-target" data-bug="focus" style="display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border-radius:8px; background:var(--accent); color:#fff; font-size:13px; font-weight:700;">
                      <span class="audit-badge-pin">4</span>
                      Изменить роль (нет :focus-visible)
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style="text-align:center; font-size:12px; color:var(--text-muted); margin-top:12px;">
              Подсказка: включите «Тёмная тема стенда» и «Стресс-тест: длинная фамилия», чтобы два скрытых дефекта проявились максимально ярко.
            </div>
          </div>

          <div class="audit-findings-list" id="qaFindingsList40"></div>

          <div style="margin-top:16px; background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
              <span class="badge badge-violet">Автосборка баг-репорта для Jira / Linear</span>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-sm btn-secondary" id="qaRevealAll40">Показать все 5</button>
                <button type="button" class="btn btn-sm btn-primary" id="qaCopyReport40">Скопировать репорт</button>
              </div>
            </div>
            <pre class="mono" id="qaReportBox40" style="margin:0; font-size:12px; line-height:1.55; white-space:pre-wrap; color:var(--text-secondary);">Кликните по найденным дефектам на стенде выше — здесь соберётся структурированный тикет с ожидаемым поведением, токенами и приоритетом.</pre>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="git-pr-40">Как оформлять UI-баги без конфликтов и когда править код самому в Git/PR</h2>
      <p>Разработчиков раздражает не сам Design QA, а три вещи: поток из 30 разрозненных сообщений в мессенджере, вкусовые правки под видом багов («давай сделаем чуть свежее») и отсутствие приоритетов, когда опечатка в футере блокирует релиз наравне со сломанной оплатой.</p>

      <h3>Матрица приоритетов Design QA</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Приоритет</th>
              <th>Что попадает</th>
              <th>Решение по релизу</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="badge badge-rose">P0 · Blocker</span></td>
              <td>Нельзя завершить сценарий, кнопка перекрыта, провален контраст текста, нет фокуса на главном действии.</td>
              <td>Фиксим строго до релиза.</td>
            </tr>
            <tr>
              <td><span class="badge badge-amber">P1 · High</span></td>
              <td>Сломана вёрстка на длинных строках или в тёмной теме, нет состояния ошибки или загрузки.</td>
              <td>Фиксим в текущем спринте / до раскатки на 100% трафика.</td>
            </tr>
            <tr>
              <td><span class="badge badge-accent">P2 · Polish</span></td>
              <td>Отступ 12px вместо 16px, неверный радиус, неидеальная кривая анимации.</td>
              <td>Оформляем одним сгруппированным тикетом или правим сами в коротком PR.</td>
            </tr>
            <tr>
              <td><span class="badge">P3 · Enhancement</span></td>
              <td>Новая идея, пришедшая во время просмотра стенда («а было бы здорово добавить фильтр»).</td>
              <td>Не вешаем на текущий PR — уносим в бэклог следующей итерации.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="bugStyleWidget40">
        <div class="widget-header">
          <div>
            <div class="widget-title">Три способа сообщить об одном и том же UI-дефекте</div>
            <div class="widget-subtitle">Сравните реакцию разработки на размытый коммент, точный тикет и самостоятельный Pull Request</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="bugStyleTabs40">
            <button type="button" class="tab-btn active" data-tab="toxic">Слабый коммент в чате</button>
            <button type="button" class="tab-btn" data-tab="ticket">Инженерный тикет</button>
            <button type="button" class="tab-btn" data-tab="pr">Правка в Git / PR (Design Engineer)</button>
          </div>

          <div class="tab-panel active" data-panel="toxic">
            <div style="background:var(--rose-soft); border:1px solid var(--rose); border-radius:10px; padding:14px; font-size:14px;">
              <div style="font-weight:700; margin-bottom:6px;">Сообщение в Telegram в 18:45:</div>
              <p style="margin:0;">«Привет, посмотрел стенд — карточка участника выглядит как-то грязновато, отступы кривые и в тёмной теме вообще жесть какая-то, поправь плз как в Фигме 🙏»</p>
            </div>
            <div class="level-verdict">
              <strong>Последствие:</strong> инженер тратит 20 минут, пытаясь угадать, какой именно отступ и на каком экране имеется в виду, злится из-за субъективной оценки и откладывает правку на потом.
            </div>
          </div>

          <div class="tab-panel" data-panel="ticket">
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px; font-size:13.5px;">
              <div style="font-weight:700; margin-bottom:6px;">Тикет [Design QA · P1] Карточка участника — 3 правки токенов и переноса</div>
              <ul style="margin:0;">
                <li><strong>Среда:</strong> Preview PR #412, Chrome 134, 390px и 1440px, Dark Theme.</li>
                <li><strong>1. Статус «Активен» (P1):</strong> хардкод <code>#FFFFFF</code> — заменить на токен <code>var(--surface-elevated)</code> и <code>var(--text-primary)</code>.</li>
                <li><strong>2. Длинное имя (P1):</strong> добавить <code>min-width: 0</code> flex-родителю + <code>overflow: hidden; text-overflow: ellipsis</code>.</li>
                <li><strong>3. Отступ шапки (P2):</strong> сейчас <code>11px</code>, по спеке <code>var(--space-4)</code> (<code>16px</code>).</li>
              </ul>
            </div>
            <div class="level-verdict">
              <strong>Последствие:</strong> разработчик закрывает все 3 пункта за 7 минут без единого уточняющего вопроса.
            </div>
          </div>

          <div class="tab-panel" data-panel="pr">
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px;">
              <div style="font-weight:700; font-size:13.5px; margin-bottom:8px;">Короткий Pull Request <code>fix/member-card-tokens</code> (4 строки diff):</div>
              <pre class="mono" style="margin:0; font-size:12px; line-height:1.55; overflow-x:auto; color:var(--text);">- .member-card__head { padding: 11px; }
+ .member-card__head { padding: var(--space-4); }

- .member-card__status { background: #fff; color: #111827; }
+ .member-card__status { background: var(--emerald-soft); color: var(--emerald); }

+ .member-card__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }</pre>
            </div>
            <div class="level-verdict">
              <strong>Когда идти в Git самому:</strong> правки CSS-токенов, отступов, радиусов, текстов и состояний <code>:focus-visible</code> без изменения бизнес-логики и API. Инженер лишь проверяет PR за 2 минуты и жмёт <em>Approve</em> — релиз выходит вдвое быстрее.
            </div>
          </div>
        </div>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Помощь AI в Design QA в 2026 году</div>
        <p>В Cursor или Claude Code дизайнер может открыть ветку превью-стенда, попросить агента найти в компоненте все захардкоженные HEX-цвета вместо CSS-переменных, проверить наличие <code>:focus-visible</code> и собрать аккуратный diff на 10 строк — без риска случайно сломать стейт-менеджер или тесты.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-40">Практическое задание: проведите Design QA живой страницы</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 40 · 40 минут</div>
        <h3 style="margin-top:0;">Найдите 5 воспроизводимых UI-дефектов на живом продукте и оформите инженерный отчёт</h3>
        <p>Возьмите рабочую страницу вашего проекта (или публичный веб-сервис), проверьте её на стенде через DevTools в нескольких режимах и сведите находки в один аккуратный баг-репорт с приоритетами.</p>
        <ul class="checklist" data-checklist-id="l40-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проверили экран на двух ширинах: мобильной (360–390px) и десктопной (1280–1440px).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Прогнали стресс-тест контента через DevTools: подставили длинную фамилию (35+ символов) и проверили отсутствие горизонтального скролла.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Прошли все интерактивные элементы клавишей <code>Tab</code> — убедились, что виден фокус и модалка закрывается по <code>Esc</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проверили тёмную тему (или системную контрастность) на наличие захардкоженных белых/чёрных фонов и теней.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Оформили 5 тикетов по шаблону: Среда → Факт → Ожидание (токен/CSS) → Скриншот с выделением → Приоритет P0–P2.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Отделили реальные баги от новых идей (P3 Enhancement), чтобы не раздувать скоуп текущего релиза.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-40">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Handoff, Design QA и работе с Git</div>
            <div class="widget-subtitle">Проверьте умение доводить дизайн до продакшена без трения</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset40">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer40"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Hot Potato Timeline */
    const stepsData = [
      {
        cost: 'Цена правки: 1×',
        badge: 'badge badge-emerald',
        title: '01. Discovery & Технический Spike (15–30 мин созвона)',
        artifacts: 'Описание проблемы, ограничения API/БД, карта существующих компонентов дизайн-системы.',
        questions: '«Какие данные уже есть в ответе бэкенда? Что тормозит на больших объёмах? Какие готовые компоненты переиспользуем?»',
        risk: 'Если пропустить этап — дизайнер нарисует фильтрацию по полю, которого нет в индексе БД, и задача встанет на две недели.'
      },
      {
        cost: 'Цена правки: 2×',
        badge: 'badge badge-emerald',
        title: '02. Черновой прототип + FE-синк (до визуальной полировки)',
        artifacts: 'Вайрфрейм или черновой интерактивный прототип ключевого сценария.',
        questions: '«Где здесь скрытая сложность вёрстки? Какие крайние состояния мы забыли?»',
        risk: 'Именно на этом этапе отсекается 70% «дорогих, но ненужных» усложнений интерфейса.'
      },
      {
        cost: 'Цена правки: 4×',
        badge: 'badge badge-accent',
        title: '03. Спецификация + Edge Cases + Трекинг-план',
        artifacts: 'Чистая страница Ready for Dev с привязанными Variables, состояниями Empty/Loading/Error, правилами переноса строк и событиями аналитики.',
        questions: '«Хватает ли контекста в спеке, чтобы начать без созвонов? Пройдёмся 10 минут по крайним случаям?»',
        risk: 'Отсутствие состояний ошибок гарантирует случайный UI на проде при первом же сбое сети.'
      },
      {
        cost: 'Цена правки: 8×',
        badge: 'badge badge-amber',
        title: '04. Разработка на превью-стенде (Review App)',
        artifacts: 'Живая ссылка на ветку, Storybook или тестовый стенд с реальными данными.',
        questions: 'Дизайнер проверяет живой рендер, не дожидаясь полного завершения всей фичи — короткий Loom на 2 минуты экономит часы.',
        risk: 'Ждать до самого конца спринта опасно: за день до релиза в код уже боятся вносить структурные правки.'
      },
      {
        cost: 'Цена правки: 15×+',
        badge: 'badge badge-rose',
        title: '05. Design QA, приоритеты и точечный PR',
        artifacts: 'Единый сгруппированный список находок (P0–P2) или короткий PR с правками токенов/отступов от дизайнера.',
        questions: '«Что реально блокирует релиз (P0), а что правим косметическим PR после выката?»',
        risk: 'Правка после выхода на 100% пользователей требует нового цикла тестирования, релиза и миграции.'
      }
    ];

    const stepsWrap = rootEl.querySelector('#handoffSteps40');
    const detailBox = rootEl.querySelector('#handoffDetail40');
    const costBadge = rootEl.querySelector('#handoffCostBadge40');

    function renderHandoffStep(idx) {
      const s = stepsData[idx];
      if (!s || !detailBox) return;
      costBadge.className = s.badge;
      costBadge.textContent = s.cost;
      detailBox.innerHTML = `
        <div style="font-weight:750; font-size:15px; margin-bottom:8px; color:var(--text);">${s.title}</div>
        <div style="font-size:13.5px; margin-bottom:6px;"><strong>Артефакты:</strong> ${s.artifacts}</div>
        <div style="font-size:13.5px; margin-bottom:6px;"><strong>Главный вопрос команде:</strong> ${s.questions}</div>
        <div style="font-size:13px; color:var(--text-secondary);"><strong>Цена пропуска:</strong> ${s.risk}</div>
      `;
    }

    if (stepsWrap) {
      stepsWrap.querySelectorAll('.timeline-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          stepsWrap.querySelectorAll('.timeline-step').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderHandoffStep(Number(btn.dataset.step));
        });
      });
      renderHandoffStep(0);
    }

    /* 2. Interactive Design QA Trainer */
    const bugsMeta = [
      {
        id: 'padding',
        num: 1,
        priority: 'P2 · Polish',
        title: 'Кривой внешний отступ шапки карточки (11px вместо 16px)',
        fact: 'У шапки и боковых полей задан произвольный `padding: 11px`, нарушена 8pt-сетка и вертикальная ось с внутренним блоком.',
        expect: 'Заменить на семантический токен `padding: var(--space-4)` (`16px`).'
      },
      {
        id: 'overflow',
        num: 2,
        priority: 'P1 · High',
        title: 'Сломанный перенос длинного имени (выход за границы контейнера)',
        fact: 'При длинной фамилии строка с `white-space: nowrap` наползает на бейдж статуса и ломает ширину карточки.',
        expect: 'Flex-родителю добавить `min-width: 0`, тексту имени — `overflow: hidden; text-overflow: ellipsis` + `title` с полным именем.'
      },
      {
        id: 'radius',
        num: 3,
        priority: 'P2 · Polish',
        title: 'Неверный внутренний радиус скругления (14px внутри 16px)',
        fact: 'При внешнем радиусе `16px` и отступе `12px` внутренний блок получил `border-radius: 14px` — углы выглядят «раздутыми».',
        expect: 'Применить формулу концентричности `R_inner = max(6px, R_outer − padding)` → токен `var(--radius-sm)` (`8px`).'
      },
      {
        id: 'focus',
        num: 4,
        priority: 'P0 · Blocker (a11y)',
        title: 'Пропавшие состояния `:hover` и `:focus-visible` у главной CTA',
        fact: 'Кнопка «Изменить роль» сверстана без нативного `<button>` и не даёт визуального отклика при наведении и фокусе с клавиатуры.',
        expect: 'Использовать `<button type="button">` с токеном `--accent-hover` и контуром `outline: 2px solid var(--accent); outline-offset: 2px` на `:focus-visible`.'
      },
      {
        id: 'hardcode',
        num: 5,
        priority: 'P1 · High (Dark Mode)',
        title: 'Хардкод `#FFFFFF` / `#111827` на бейдже статуса в тёмной теме',
        fact: 'Бейдж «Активен» залит жёстким белым цветом вместо токена — в тёмной теме превращается в яркое инородное пятно.',
        expect: 'Заменить на семантические токены `background: var(--emerald-soft); color: var(--emerald); border-color: var(--emerald-border)`.'
      }
    ];

    const foundSet = new Set();
    const qaCanvas = rootEl.querySelector('#qaCanvas40');
    const qaStage = rootEl.querySelector('#qaStage40');
    const qaCardShell = rootEl.querySelector('#qaCardShell40');
    const qaNameText = rootEl.querySelector('#qaNameText40');
    const qaCounter = rootEl.querySelector('#qaCounterBadge40');
    const qaFindings = rootEl.querySelector('#qaFindingsList40');
    const qaReportBox = rootEl.querySelector('#qaReportBox40');
    const qaThemeToggle = rootEl.querySelector('#qaThemeToggle40');
    const qaDataToggle = rootEl.querySelector('#qaDataToggle40');
    const qaRevealAll = rootEl.querySelector('#qaRevealAll40');
    const qaCopyReport = rootEl.querySelector('#qaCopyReport40');

    function renderQaState() {
      const count = foundSet.size;
      qaCounter.textContent = `Найдено: ${count} / ${bugsMeta.length}`;
      qaCounter.className = count === bugsMeta.length ? 'badge badge-emerald' : count > 0 ? 'badge badge-amber' : 'badge badge-rose';

      if (qaStage) {
        qaStage.querySelectorAll('.audit-target').forEach((el) => {
          el.classList.toggle('found', foundSet.has(el.dataset.bug));
        });
      }

      if (qaFindings) {
        qaFindings.innerHTML = bugsMeta
          .map((b) => {
            const isFound = foundSet.has(b.id);
            if (!isFound) {
              return `<div class="audit-finding-item"><strong>#${b.num} · Не найден</strong> — осмотрите стенд (попробуйте переключить тему и длину имени)</div>`;
            }
            return `
              <div class="audit-finding-item revealed">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                  <strong>#${b.num} · ${b.title}</strong>
                  <span class="badge ${b.priority.startsWith('P0') ? 'badge-rose' : b.priority.startsWith('P1') ? 'badge-amber' : 'badge-accent'}">${b.priority}</span>
                </div>
                <div><strong>Факт:</strong> ${b.fact}</div>
                <div><strong>Ожидание:</strong> ${b.expect}</div>
              </div>
            `;
          })
          .join('');
      }

      if (qaReportBox) {
        if (count === 0) {
          qaReportBox.textContent = 'Кликните по найденным дефектам на стенде выше — здесь соберётся структурированный тикет с ожидаемым поведением, токенами и приоритетом.';
        } else {
          const lines = [
            `[Design QA] Карточка участника команды — найдено ${count}/${bugsMeta.length} расхождений`,
            'Среда: Preview PR #412 · Light/Dark Mode · Stress data (35+ chars)',
            ''
          ];
          bugsMeta
            .filter((b) => foundSet.has(b.id))
            .forEach((b) => {
              lines.push(`${b.num}. [${b.priority}] ${b.title}`);
              lines.push(`   Факт: ${b.fact}`);
              lines.push(`   Ожидание: ${b.expect}`);
            });
          qaReportBox.textContent = lines.join('\n');
        }
      }
    }

    if (qaStage) {
      qaStage.querySelectorAll('.audit-target').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const bugId = el.dataset.bug;
          if (!foundSet.has(bugId)) {
            foundSet.add(bugId);
            helpers.showToast(`Дефект зафиксирован (${foundSet.size}/${bugsMeta.length})`);
            renderQaState();
          }
        });
      });
    }

    if (qaThemeToggle) {
      qaThemeToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          qaThemeToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const dark = btn.dataset.theme === 'dark';
          if (qaCanvas) qaCanvas.style.backgroundColor = dark ? '#0D1017' : '';
          if (qaStage) {
            qaStage.style.backgroundColor = dark ? '#161B26' : '';
            qaStage.style.color = dark ? '#ECEFF6' : '';
            qaStage.style.borderColor = dark ? '#2A3244' : '';
          }
          if (qaCardShell) qaCardShell.style.borderColor = dark ? '#2A3244' : 'var(--border)';
        });
      });
    }

    if (qaDataToggle) {
      qaDataToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          qaDataToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (qaNameText) {
            qaNameText.textContent =
              btn.dataset.stress === 'long'
                ? 'Александр Константинопольский-Рождественский'
                : 'Алексей Крылов';
          }
        });
      });
    }

    if (qaRevealAll) {
      qaRevealAll.addEventListener('click', () => {
        bugsMeta.forEach((b) => foundSet.add(b.id));
        renderQaState();
        helpers.showToast('Открыты все 5 дефектов стенда');
      });
    }

    if (qaCopyReport) {
      qaCopyReport.addEventListener('click', () => {
        if (foundSet.size === 0) {
          helpers.showToast('Сначала отметьте хотя бы один дефект на стенде');
          return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(qaReportBox.textContent).catch(() => {});
        }
        helpers.showToast('Баг-репорт скопирован в буфер');
      });
    }
    renderQaState();

    /* 3. Bug Report Style Tabs */
    const tabsWrap = rootEl.querySelector('#bugStyleTabs40');
    const bugWidget = rootEl.querySelector('#bugStyleWidget40');
    if (tabsWrap && bugWidget) {
      tabsWrap.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tab;
          tabsWrap.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
          bugWidget.querySelectorAll('.tab-panel').forEach((p) => {
            p.classList.toggle('active', p.dataset.panel === target);
          });
        });
      });
    }

    /* 4. Checklist & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer40'),
      rootEl.querySelector('#quizReset40'),
      [
        {
          q: '1. В какой момент процесса лучше всего впервые показать задачу фронтенд- и бэкенд-разработчикам?',
          options: [
            'Только после полного утверждения финальных макетов у директора',
            'На этапе Discovery / чернового прототипа, чтобы сразу учесть ограничения API, данных и существующих компонентов',
            'После того как дизайнер соберёт все анимации и иконки',
            'В день релиза, во время Design QA'
          ],
          answer: 1,
          explanation: 'Ранний синк (Hot Potato Process) ловит ограничения данных и производительности за 15 минут до того, как на визуальную полировку уйдут дни.'
        },
        {
          q: '2. Команда подключила Figma Dev Mode и Code Connect. Что дизайнеру всё равно нужно явно прописывать в спеке?',
          options: [
            'HEX-код каждого цвета вручную под каждой кнопкой',
            'Крайние состояния (Empty/Error/Loading), правила обрезки длинных строк, поведение фокуса с клавиатуры и события аналитики',
            'Точную ширину каждой буквы в пикселях',
            'Ничего — Dev Mode заменяет любую коммуникацию'
          ],
          answer: 1,
          explanation: 'Dev Mode показывает статические стили и привязку к коду компонентов, но не объясняет логику крайних состояний, порядок Tab и трекинг.'
        },
        {
          q: '3. На Design QA вы нашли 4 дефекта: сломанная кнопка оплаты с клавиатуры (нет focus), опечатка в заголовке, отступ 12px вместо 16px и идею «добавить сортировку по дате». Что блокирует релиз (P0)?',
          options: [
            'Все 4 пункта одинаково блокируют релиз',
            'Только сломанная доступность главной кнопки оплаты; отступ и опечатка — P1/P2, а новая сортировка уходит в бэклог (P3)',
            'Только идея добавить сортировку',
            'Отступ 12px вместо 16px, потому что нарушена 8pt-сетка'
          ],
          answer: 1,
          explanation: 'Чёткая приоритизация сохраняет доверие инженеров: релиз тормозят только реальные блокеры сценария и доступности, а новые фичи не протаскивают через Design QA.'
        },
        {
          q: '4. В тёмной теме на тестовом стенде один из бейджей статуса светится ярко-белым прямоугольником. В чём почти наверняка причина?',
          options: [
            'Браузер сломал рендер CSS Grid',
            'В стилях бейджа захардкожен цвет `#FFFFFF` вместо семантического токена поверхности/статуса',
            'У бейджа не задан `box-sizing: border-box`',
            'Слишком маленький размер шрифта'
          ],
          answer: 1,
          explanation: 'Когда элемент игнорирует смену темы, почти всегда внутри стилей осталась жёсткая константа HEX вместо CSS-переменной.'
        },
        {
          q: '5. Какую правку дизайнер уровня Design Engineer может безопасно сделать сам через небольшой Pull Request?',
          options: [
            'Переписать схему миграции базы данных пользователей',
            'Заменить захардкоженный цвет на семантический токен, поправить padding по сетке или добавить `:focus-visible` без изменения бизнес-логики',
            'Отключить автотесты в CI, чтобы ветка быстрее смержилась',
            'Заменить фреймворк приложения с Vue на React'
          ],
          answer: 1,
          explanation: 'Небольшие, изолированные PR по токенам, отступам, текстам и состояниям CSS ускоряют доставку и легко проверяются инженером за пару минут.'
        },
        {
          q: '6. Почему на Design QA обязательно проверять экран с длинной фамилией («Константинопольский-Рождественский») и медленной сетью (Slow 4G)?',
          options: [
            'Чтобы проверить максимальную частоту кадров монитора',
            'Реальные данные пользователей ломают макеты, нарисованные под «Иван Иванов», а медленная сеть выявляет прыгающие скелетоны и потерянные состояния загрузки',
            'Это требуется только для мобильных игр',
            'Иначе Figma не экспортирует SVG-иконки'
          ],
          answer: 1,
          explanation: 'Идеальные тестовые данные на гигабитном Wi-Fi маскируют 80% реальных проблем вёрстки, с которыми столкнутся пользователи в продакшене.'
        }
      ]
    );
  }
};
