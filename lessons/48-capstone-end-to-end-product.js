window.UX_LESSONS['48-capstone-end-to-end-product'] = {
  lead: 'Финальный проект собирает все десять модулей курса в один осязаемый артефакт уровня Middle+/Senior: от пяти живых интервью и дерева возможностей до палитры OKLCH на Figma Variables, рабочего прототипа в коде и сильного кейса в портфолио.',
  html: `
    <section class="lesson-section">
      <h2 id="capstone-briefs">Шаг 0. Выберите продуктовый бриф дипломного проекта</h2>
      <p>Учебные проекты проваливаются на собеседованиях, когда в них нет ограничений: вымышленный идеальный клиент, бесконечные сроки и ноль инженерных условий. Ниже — три реалистичных продуктовых брифа 2026 года с жёсткими ограничениями, метриками и крайними состояниями. Выберите один домен, который ближе к вашей карьерной цели.</p>

      <div class="widget-card" id="capstoneBriefs48">
        <div class="widget-header">
          <div>
            <div class="widget-title">Генератор-селектор дипломного брифа</div>
            <div class="widget-subtitle">Сравните 3 продуктовых направления и зафиксируйте выбранное задание</div>
          </div>
          <span class="badge badge-accent" id="briefSelectedBadge48">Бриф не зафиксирован</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="briefTabs48" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-brief="ai-b2c">A · B2C AI-сервис</button>
            <button type="button" class="pill-toggle" data-brief="b2b-saas">B · B2B SaaS-диспетчерская</button>
            <button type="button" class="pill-toggle" data-brief="fintech-mob">C · Mobile Fintech</button>
          </div>

          <div class="studio-canvas" id="briefCanvas48"></div>
          <div class="metrics-strip" id="briefMetrics48"></div>

          <div style="margin-top:14px; display:flex; flex-wrap:wrap; gap:10px; justify-content:flex-end;">
            <button type="button" class="btn btn-sm btn-secondary" id="briefCopyBtn48">Скопировать ТЗ брифа</button>
            <button type="button" class="btn btn-sm btn-primary" id="briefLockBtn48">Зафиксировать этот бриф</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="capstone-roadmap">4 этапа сквозного цикла: от гипотезы до живого кейса</h2>
      <p>Не пытайтесь открыть Figma в первый же вечер. Пройдите дипломный проект четырьмя последовательными спринтами — каждый этап опирается на пройденные модули курса и заканчивается конкретным проверяемым артефактом. Нажимайте на этапы ниже.</p>

      <div class="widget-card" id="capstoneFlow48">
        <div class="widget-header">
          <div>
            <div class="widget-title">Дорожная карта дипломного проекта (4 спринта)</div>
            <div class="widget-subtitle">Вход, обязательные артефакты, стек 2026 и критерий перехода дальше</div>
          </div>
          <span class="badge badge-emerald">End-to-End · 2–4 недели</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="capstoneTrack48"></div>
          <div class="timeline-detail" id="capstoneDetail48"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="capstone-rubric">Сквозная рубрика самооценки уровня Middle+ / Senior</h2>
      <p>Эта рубрика проверяет качество дипломной работы глазами нанимающего дизайн-лида. Отмечайте пункты по мере выполнения всех четырёх этапов — прогресс сохраняется в браузере автоматически и сразу показывает текущий уровень готовности проекта.</p>

      <div class="widget-card" id="capstoneRubric48">
        <div class="widget-header">
          <div>
            <div class="widget-title">Чек-лист приёмки диплома (20 критериев по 4 этапам)</div>
            <div class="widget-subtitle">Цель для уверенного уровня Middle+/Senior — минимум 17 из 20 пунктов</div>
          </div>
          <span class="badge badge-violet" id="rubricScore48">0 / 20</span>
        </div>
        <div class="widget-body">
          <div style="margin-bottom:18px;">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; font-size:13px; margin-bottom:6px;">
              <span>Текущая оценка готовности: <strong id="rubricGrade48" style="color:var(--accent);">Старт проекта</strong></span>
              <span class="mono" id="rubricPct48" style="font-size:12px; color:var(--text-muted);">0%</span>
            </div>
            <div style="height:9px; background:var(--bg-subtle); border-radius:999px; overflow:hidden; border:1px solid var(--border);">
              <div id="rubricBar48" style="height:100%; width:0%; background:var(--accent); transition:width 0.25s, background 0.25s;"></div>
            </div>
          </div>

          <h3 style="margin-top:8px;">Этап 1 · Discovery и постановка задачи (Модули 01, 02)</h3>
          <ul class="checklist" data-checklist-id="l48-stage-1">
            <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проведены минимум 5 глубинных интервью по правилам «The Mom Test» (о прошлом опыте, без наводящих вопросов) с прямыми цитатами.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Сформулированы Jobs-to-be-Done (функциональная, эмоциональная и социальная работы) вместо выдуманной персоны.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Построено Opportunity Solution Tree (цель → 3 ветки возможностей → 2–3 гипотезы → выбранная ставка).</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Зафиксированы реальные ограничения проекта (платформа, задержки API, роли доступа, приватность) и 1 первичная + 1 контрметрика.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описана самая рискованная гипотеза, которую нужно проверить раньше вёрстки.</span></li>
          </ul>

          <h3>Этап 2 · Архитектура, сценарии и юзабилити-тесты (Модули 03, 08)</h3>
          <ul class="checklist" data-checklist-id="l48-stage-2">
            <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Спроектирована информационная архитектура и полный User Flow главного сценария с ветвлениями и возвратами.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Продуманы минимум 6 состояний интерфейса: Ideal, Empty, Loading/Skeleton, Partial, Error и Offline/Permission.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Все UX-тексты, подписи форм и сообщения об ошибках очищены от канцелярита и проверены на длинных строках (стресс-тест данных).</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проведены 5 модерируемых юзабилити-тестов на кликабельном прототипе с таблицей критичности находок (Rainbow Spreadsheet).</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Зафиксированы минимум 2 конкретные итерации «Было в V1 → сломалось на тесте → исправили в V2».</span></li>
          </ul>

          <h3>Этап 3 · Визуальная система, Figma Variables, a11y и живой код (Модули 04, 05, 06, 07)</h3>
          <ul class="checklist" data-checklist-id="l48-stage-3">
            <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Собрана мини-дизайн-система на 8pt-сетке: палитра OKLCH (Light + Dark Modes через Figma Variables) и семантические токены W3C DTCG.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Проверена доступность: контраст WCAG 2.2 AA и APCA Lc ≥ 60, видимый focus-ring, клавиатурная навигация и проверка на дальтонизм.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Компоненты собраны через Auto Layout, Component Properties и паттерн слотов без раздувания вариантов; соблюдены концентрические радиусы и иерархия.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Собран живой интерактивный прототип ключевого сценария в браузере (HTML/CSS/JS или React через v0 / Cursor / Claude Code) с реальным вводом и состояниями.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проведён этический аудит: нет тёмных паттернов, честные условия оплаты/отмены и прозрачный Human-in-the-Loop (если есть AI).</span></li>
          </ul>

          <h3>Этап 4 · Метрики, защита и сборка кейса в портфолио (Модули 09, 10)</h3>
          <ul class="checklist" data-checklist-id="l48-stage-4">
            <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Составлен трекинг-план (события воронки) и карточка первого A/B-эксперимента или замера до/после с критерием успеха.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Оформлен кейс по принципу перевёрнутой пирамиды: заголовок с эффектом, живой экран на обложке, контекст за 30 секунд.</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Показаны 2–3 ключевые дизайн-развилки, отброшенные альтернативы и честный блок «Компромиссы и что бы я улучшил сейчас».</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="4" /><span>К кейсу приложена живая ссылка на рабочий прототип (или короткое 45-секундное видео живого взаимодействия).</span></li>
            <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Подготовлена и отрепетирована 8-минутная устная защита проекта (с ответами на 3 жёстких вопроса стейкхолдеров).</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="capstone-defense">Защита диплома и план на следующие 90 дней</h2>
      <p>Готовый дипломный проект — это ваш главный рычаг на собеседованиях. Чтобы он действительно работал на оффер, не кладите его «в стол» в ожидании идеального момента: опубликуйте первую чистую версию и обкатайте рассказ на живых людях.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Период после курса</th>
              <th>Главная цель</th>
              <th>Конкретные действия</th>
              <th>Ожидаемый результат</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Дни 1–30</strong></td>
              <td>Завершить и опубликовать дипломный кейс.</td>
              <td>Довести 4 этапа до ≥ 17/20 по рубрике, задеплоить живой прототип (GitHub Pages / Vercel), получить 2 ревью от коллег.</td>
              <td>Флагманский кейс, который проходит 60-секундный скрининг.</td>
            </tr>
            <tr>
              <td><strong>Дни 31–60</strong></td>
              <td>Откалибровать портфолио и прогнать тренировочные интервью.</td>
              <td>Оставить в портфолио 3 сильных проекта, провести 3 мок-сессии Whiteboard Challenge и 3 App Critique с таймером.</td>
              <td>Спокойная, структурная речь на реальных собеседованиях.</td>
            </tr>
            <tr>
              <td><strong>Дни 61–90</strong></td>
              <td>Закрепить привычки Senior/Staff на реальном продукте.</td>
              <td>Внедрить в своей команде 1 системное улучшение (мини-RFC, аудит доступности APCA, переход на Figma Variables или быстрые код-прототипы).</td>
              <td>Осязаемый рост влияния, оффер или переход на следующий грейд.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Главный принцип роста после курса</div>
        <p>Инструменты продолжат меняться каждые полгода — появятся новые AI-модели, функции Figma и фреймворки. Не устаревает только связка четырёх опор: <strong>понимание живого человека и бизнеса</strong>, <strong>ясная система и визуальный вкус</strong>, <strong>привычка быстро проверять гипотезы в реальной среде</strong> и <strong>умение спокойно договариваться с командой</strong>. Всё остальное вы всегда освоите за выходные.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-48">Финальное задание: публикация и защита сквозного проекта</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Дипломная приёмка · Урок 48</div>
        <h3 style="margin-top:0;">Доведите диплом до публичной ссылки и 8-минутного питча</h3>
        <p>Когда в рубрике выше набрано минимум 17 из 20 пунктов, пройдите финальный чек-лист запуска вашего проекта в мир.</p>
        <ul class="checklist" data-checklist-id="l48-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выбран и зафиксирован 1 бриф (или реальная рабочая задача с сопоставимой глубиной ограничений).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Ссылка на Figma-файл с Variables и аккуратными страницами открывается без запроса доступа.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Живой интерактивный прототип открыт по публичному URL и корректно работает на десктопе и мобильном (360px).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Страница кейса проверена по правилу 60 секунд на двух независимых зрителях (дизайнер + разработчик или PM).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Записана 5–8-минутная репетиция устной защиты кейса с демонстрацией живого прототипа.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Пройден финальный экзаменационный тест по всему курсу ниже с результатом не ниже 7 / 8.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesCapstone48">Открыть конспект для плана диплома</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-48">Финальный итоговый тест по всему курсу (Модули 01–10)</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">8 сквозных вопросов по всей программе UX/UI Design Mastery</div>
            <div class="widget-subtitle">Проверьте целостность мышления от психологии и OKLCH до AI, A/B-тестов и Staff-лидерства</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset48">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer48"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Capstone Brief Selector */
    const BRIEF_STORAGE_KEY = 'ux_mastery_capstone_brief';
    const briefs = {
      'ai-b2c': {
        tag: 'B2C · AI-Native · Web + Mobile',
        title: 'Бриф A · «PulseBudget» — трекер подписок и личного бюджета с AI-помощником',
        goal: 'Помочь людям с 8–15 регулярными подписками и спонтанными тратами заранее замечать лишние списания и без стресса планировать месяц — с AI-анализом трат под полным контролем человека.',
        audience: 'Активные пользователи 24–40 лет с 2–3 банковскими картами, которые бросали ручные таблицы расходов через неделю.',
        constraints: [
          'Банковские транзакции иногда приходят с задержкой до 24 часов и с кривыми названиями («POS 4921 MSK»).',
          'AI не имеет права самостоятельно отменять подписки или переводить деньги — обязателен паттерн Human-in-the-Loop с превью и источниками.',
          'Нужны светлая и тёмная темы (OKLCH + APCA) и корректный вид при 0 транзакций (первый вход).'
        ],
        metrics: 'Первичная: % пользователей, вернувшихся на 4-ю неделю (W4 Retention) и отменивших/пересмотревших ≥1 трату. Контрметрика: доля отмены/жалоб на неточную AI-категоризацию.',
        states: 'Пустой онбординг без подключённой карты · Стриминг ответа AI · Ошибка классификации с ручным исправлением · Уведомление о списании за 48 часов.',
        artifacts: '5 интервью + OST · User Flow + 5 тестов · OKLCH Variables (Light/Dark) · Живой прототип AI-разбора трат в браузере · Кейс.'
      },
      'b2b-saas': {
        tag: 'B2B SaaS · Enterprise · Desktop-first',
        title: 'Бриф B · «RouteGrid» — рабочее место логистического диспетчера',
        goal: 'Сократить время ежедневного распределения рейсов и разбора инцидентов (опоздания, нехватка документов) для диспетчеров, которые проводят в системе по 8 часов в день.',
        audience: 'Логисты и диспетчеры автопарка (150–600 рейсов в смену), работающие с клавиатуры на мониторах 1366–1920px.',
        constraints: [
          'Таблица на 12–15 колонок, длинные названия контрагентов и адресов, необходимость режимов плотности (Compact / Comfortable).',
          'Массовые действия (bulk assign, смена статуса 20 рейсов сразу) с защитой от разрушительной ошибки и журналом изменений.',
          'Ролевая модель (RBAC): младший диспетчер видит ставки, но не может менять тариф; возможен кратковременный обрыв сети на складе.'
        ],
        metrics: 'Первичная: медианное время обработки одного проблемного рейса и % операций с клавиатуры. Контрметрика: доля ошибочных назначений (откатов статуса).',
        states: '10 000 строк с фильтрами и нулевой выдачей · Конфликт одновременного редактирования двумя диспетчерами · Массовая операция с частичной ошибкой (18 ок / 2 сбой) · Потеря соединения.',
        artifacts: '5 интервью/наблюдений с операторами · ИА и сложная таблица · Figma Slots + Tokens + a11y · Живой код-прототип таблицы с Cmd+K и bulk actions · Кейс.'
      },
      'fintech-mob': {
        tag: 'Mobile Fintech · iOS / Android · High Trust',
        title: 'Бриф C · «SplitWay» — совместные расходы и мгновенные расчёты в поездках',
        goal: 'Убрать хаос с общими чеками, разными валютами и неловким «кто кому сколько должен» в групповых поездках на 3–8 человек, сохранив абсолютную прозрачность комиссий.',
        audience: 'Компании друзей и семьи в путешествиях, оплачивающие отели, такси и ужины в 2–4 валютах при нестабильном роуминге.',
        constraints: [
          'Курсы валют меняются ежедневно — пользователь должен чётко видеть зафиксированный курс и итог до подтверждения перевода.',
          'Нулевая терпимость к тёмным паттернам: никаких скрытых комиссий, навязанных страховок или запутанных отмен.',
          'Использование одной рукой на ходу, при ярком солнце (высокий контраст APCA) и в офлайне (самолёт/роуминг) с отложенной синхронизацией.'
        ],
        metrics: 'Первичная: доля поездок, где все расчёты закрыты за 48 часов после возврата. Контрметрика: тикеты поддержки по расхождению сумм и отказы на экране оплаты.',
        states: 'Офлайн-добавление чека в самолёте · Ошибка распознавания чека · Упрощение графа долгов (1 перевод вместо 7) · Сбой банковского шлюза с защитой от двойного списания.',
        artifacts: '5 интервью + JTBD · Сценарий + 5 мобильных тестов · OKLCH Tokens + строгий чекаут · Кликабельный мобильный прототип в браузере (360–430px) · Кейс.'
      }
    };

    let activeBriefId = 'ai-b2c';
    let lockedBriefId = null;
    try {
      const saved = localStorage.getItem(BRIEF_STORAGE_KEY);
      if (saved && briefs[saved]) {
        lockedBriefId = saved;
        activeBriefId = saved;
      }
    } catch (_) {}

    const briefTabs = rootEl.querySelectorAll('#briefTabs48 [data-brief]');
    const briefCanvas = rootEl.querySelector('#briefCanvas48');
    const briefMetrics = rootEl.querySelector('#briefMetrics48');
    const briefBadge = rootEl.querySelector('#briefSelectedBadge48');
    const briefLockBtn = rootEl.querySelector('#briefLockBtn48');
    const briefCopyBtn = rootEl.querySelector('#briefCopyBtn48');

    function renderBrief() {
      if (!briefCanvas || !briefMetrics) return;
      const b = briefs[activeBriefId];

      briefTabs.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.brief === activeBriefId);
      });

      if (briefBadge) {
        if (lockedBriefId) {
          const shortNames = { 'ai-b2c': 'Бриф A · AI B2C', 'b2b-saas': 'Бриф B · B2B SaaS', 'fintech-mob': 'Бриф C · Fintech' };
          briefBadge.textContent = `Выбран: ${shortNames[lockedBriefId]}`;
          briefBadge.className = 'badge badge-emerald';
        } else {
          briefBadge.textContent = 'Бриф не зафиксирован';
          briefBadge.className = 'badge badge-accent';
        }
      }

      if (briefLockBtn) {
        briefLockBtn.textContent = lockedBriefId === activeBriefId ? '✓ Этот бриф зафиксирован' : 'Зафиксировать этот бриф';
      }

      briefCanvas.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 20px;">
          <div style="margin-bottom:8px;"><span class="badge badge-violet">${b.tag}</span></div>
          <div style="font-size:16.5px; font-weight:750; margin-bottom:10px; color:var(--text);">${b.title}</div>
          <p style="margin:0 0 10px; font-size:14px;"><strong>Бизнес-цель:</strong> ${b.goal}</p>
          <p style="margin:0 0 10px; font-size:14px;"><strong>Аудитория:</strong> ${b.audience}</p>
          <div style="margin-bottom:10px;">
            <strong style="font-size:14px; display:block; margin-bottom:5px;">Жёсткие ограничения (как в реальном продукте):</strong>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; color:var(--text-secondary);">
              ${b.constraints.map((c) => `<li style="margin-bottom:4px;">${c}</li>`).join('')}
            </ul>
          </div>
          <p style="margin:0 0 8px; font-size:13.5px;"><strong>Метрики успеха:</strong> ${b.metrics}</p>
          <p style="margin:0; font-size:13.5px; color:var(--text-secondary);"><strong>Обязательные крайние состояния:</strong> ${b.states}</p>
        </div>
      `;

      briefMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Обязательные артефакты</div>
          <div class="metric-card-val" style="font-size:13px; font-family:var(--font-sans); font-weight:650; line-height:1.4;">${b.artifacts}</div>
        </div>
      `;
    }

    briefTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBriefId = btn.dataset.brief;
        renderBrief();
      });
    });

    if (briefLockBtn) {
      briefLockBtn.addEventListener('click', () => {
        lockedBriefId = activeBriefId;
        try {
          localStorage.setItem(BRIEF_STORAGE_KEY, lockedBriefId);
        } catch (_) {}
        renderBrief();
        helpers.showToast('Дипломный бриф зафиксирован');
      });
    }

    if (briefCopyBtn) {
      briefCopyBtn.addEventListener('click', () => {
        const b = briefs[activeBriefId];
        const text = `${b.title}\n\nЦель: ${b.goal}\nАудитория: ${b.audience}\nОграничения:\n- ${b.constraints.join('\n- ')}\nМетрики: ${b.metrics}\nКрайние состояния: ${b.states}\nАртефакты: ${b.artifacts}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(() => helpers.showToast('ТЗ дипломного брифа скопировано'))
            .catch(() => helpers.showToast('Не удалось скопировать автоматически'));
        } else {
          helpers.showToast('Откройте Конспект (N), чтобы записать план брифа');
        }
      });
    }

    renderBrief();

    /* 2. 4-Stage Capstone Roadmap */
    const stages = [
      {
        num: '01',
        name: 'Discovery',
        modules: 'Модули 01, 02',
        time: '3–5 дней',
        goal: 'Понять реальную боль аудитории и выбрать одну точную ставку вместо попытки решить всё сразу.',
        deliverables: '5 коротких интервью (скрипт Mom Test + прямые цитаты), JTBD, Opportunity Solution Tree, фиксация ограничений и метрик.',
        gate: 'Вы можете в одном предложении назвать главную боль, подтверждённую минимум тремя респондентами, и объяснить, почему выбрали именно эту гипотезу.'
      },
      {
        num: '02',
        name: 'ИА, Сценарии и Тесты',
        modules: 'Модули 03, 08',
        time: '4–6 дней',
        goal: 'Проверить логику, крайние состояния и понятность текстов до визуальной полировки.',
        deliverables: 'Информационная архитектура, User Flow, матрица 6 состояний, черновой кликабельный прототип, 5 юзабилити-тестов и 2 документально зафиксированные итерации.',
        gate: 'Все 5 участников второго прогона завершают главный сценарий без подсказок, а для каждой ошибки и пустого экрана написан ясный текст.'
      },
      {
        num: '03',
        name: 'Токены, Крафт и Код',
        modules: 'Модули 04, 05, 06, 07',
        time: '5–8 дней',
        goal: 'Собрать системный UI на переменных, пройти проверку доступности и оживить ключевой экран в реальном браузере.',
        deliverables: 'Палитра OKLCH (Light/Dark через Figma Variables + W3C DTCG JSON), проверка WCAG 2.2 / APCA, компоненты на слотах и Auto Layout, живой HTML/React прототип.',
        gate: 'Макет не разваливается на длинных текстах и ширине 360px, все пары текст/фон проходят APCA Lc ≥ 60, а живой прототип кликается в браузере.'
      },
      {
        num: '04',
        name: 'Метрики и Кейс',
        modules: 'Модули 09, 10',
        time: '3–4 дня',
        goal: 'Упаковать работу в кейс, который проходит 60-секундный скрининг, и подготовить уверенную устную защиту.',
        deliverables: 'Трекинг-план и карточка A/B-эксперимента, одностраничный кейс с развилками и честными компромиссами, публичная ссылка на прототип, 8-минутный питч.',
        gate: 'Независимый коллега за 60 секунд сканирования понимает задачу, ваш личный вклад, главные развилки и проверяет живой прототип.'
      }
    ];

    let activeStageIdx = 0;
    const capTrack = rootEl.querySelector('#capstoneTrack48');
    const capDetail = rootEl.querySelector('#capstoneDetail48');

    function renderCapRoadmap() {
      if (!capTrack || !capDetail) return;
      capTrack.innerHTML = stages
        .map(
          (s, idx) => `
          <button type="button" class="timeline-step ${idx === activeStageIdx ? 'active' : ''}" data-stidx="${idx}">
            <div class="timeline-step-num">Этап ${s.num} · ${s.time}</div>
            <div class="timeline-step-name">${s.name}</div>
          </button>`
        )
        .join('');

      const cur = stages[activeStageIdx];
      capDetail.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <strong style="font-size:16px;">Этап ${cur.num}. ${cur.name}</strong>
          <span class="badge badge-violet">Опора: ${cur.modules}</span>
        </div>
        <p style="margin:0 0 8px;"><strong>Цель этапа:</strong> ${cur.goal}</p>
        <p style="margin:0 0 8px;"><strong>Обязательные артефакты:</strong> ${cur.deliverables}</p>
        <p style="margin:0; color:var(--emerald);"><strong>Критерий готовности (Gate):</strong> ${cur.gate}</p>
      `;

      capTrack.querySelectorAll('[data-stidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeStageIdx = Number(btn.dataset.stidx);
          renderCapRoadmap();
        });
      });
    }
    renderCapRoadmap();

    /* 3. Bind Checklists & Live Self-Assessment Rubric */
    helpers.bindChecklists(rootEl);

    const rubricRoot = rootEl.querySelector('#capstoneRubric48');
    const rubricScoreEl = rootEl.querySelector('#rubricScore48');
    const rubricGradeEl = rootEl.querySelector('#rubricGrade48');
    const rubricPctEl = rootEl.querySelector('#rubricPct48');
    const rubricBarEl = rootEl.querySelector('#rubricBar48');

    function updateRubricProgress() {
      if (!rubricRoot) return;
      const boxes = Array.from(rubricRoot.querySelectorAll('input[type="checkbox"]'));
      const total = boxes.length;
      const checked = boxes.filter((b) => b.checked).length;
      const pct = total ? Math.round((checked / total) * 100) : 0;

      if (rubricScoreEl) rubricScoreEl.textContent = `${checked} / ${total}`;
      if (rubricPctEl) rubricPctEl.textContent = `${pct}%`;

      let gradeText = 'Старт проекта — отметьте первые выполненные критерии';
      let color = 'var(--accent)';
      if (checked >= 17) {
        gradeText = 'Middle+ / Senior — диплом готов к защите и публикации в портфолио ✓';
        color = 'var(--emerald)';
      } else if (checked >= 12) {
        gradeText = 'Уверенный Middle — дожмите финальные критерии до Senior-планки';
        color = 'var(--violet)';
      } else if (checked >= 6) {
        gradeText = 'Крепкая база (Junior+) — продолжайте двигаться по этапам';
        color = 'var(--amber)';
      }

      if (rubricGradeEl) {
        rubricGradeEl.textContent = gradeText;
        rubricGradeEl.style.color = color;
      }
      if (rubricBarEl) {
        rubricBarEl.style.width = `${pct}%`;
        rubricBarEl.style.background = color;
      }
    }

    if (rubricRoot) {
      rubricRoot.addEventListener('click', () => {
        setTimeout(updateRubricProgress, 0);
      });
      rubricRoot.addEventListener('change', updateRubricProgress);
    }
    updateRubricProgress();

    const notesBtn = rootEl.querySelector('#openNotesCapstone48');
    if (notesBtn) {
      notesBtn.addEventListener('click', () => helpers.openNotes());
    }

    /* 4. Final Course-Wide Exam Quiz (8 Questions across Modules 01-10) */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer48'), rootEl.querySelector('#quizReset48'), [
      {
        q: '1. [Модуль 01 · Психология и иерархия] В карточке товара заголовок, описание и кнопка «В корзину» прижаты друг к другу с одинаковым отступом 12px, а соседние карточки тоже разделены 12px. Какое правило нарушено?',
        options: [
          'Закон Якоба: нужно скопировать отступы из Apple HIG.',
          'Правило близости («внутреннее ≤ внешнее»): элементы внутри карточки визуально сливаются с соседними карточками.',
          'Порог Доэрти: интерфейс отвечает медленнее 400 мс.',
          'Никакого нарушения нет, главное — кратность 4px.'
        ],
        answer: 1,
        explanation: 'Чтобы глаз мгновенно отделял одну группу от другой без лишних рамок, отступы внутри логической группы должны быть заметно меньше внешних отступов между группами.'
      },
      {
        q: '2. [Модуль 01 · Цвет и доступность] Почему в 2026 году для создания светлой и тёмной палитр предпочитают OKLCH и APCA вместо классического HSL?',
        options: [
          'Потому что OKLCH поддерживается только в Figma, а HSL устарел в CSS.',
          'В HSL одинаковая Lightness у жёлтого и синего даёт разную реальную яркость для глаза, а OKLCH и APCA учитывают перцептивное восприятие яркости и полярность темы.',
          'Потому что OKLCH автоматически переводит интерфейс на тёмную тему без дизайнера.',
          'APCA отменяет требования к контрасту для мелкого текста.'
        ],
        answer: 1,
        explanation: 'Перцептивная равномерность OKLCH позволяет строить предсказуемые шкалы оттенков, а APCA точнее оценивает читаемость текста в зависимости от размера, веса и полярности фона.'
      },
      {
        q: '3. [Модуль 02 · Discovery и исследования] Какой вопрос на глубинном интервью даст самый надёжный факт по правилам «The Mom Test»?',
        options: [
          '«Вам понравилась бы функция автоматической разбивки чека с AI?»',
          '«Сколько вы готовы платить в месяц за удобный трекер подписок?»',
          '«Вспомните последний раз, когда с вас неожиданно списали деньги за забытую подписку: как вы об этом узнали и что сделали в следующие 10 минут?»',
          '«Считаете ли вы, что контроль финансов — полезная привычка?»'
        ],
        answer: 2,
        explanation: 'Вопросы о конкретном прошлом опыте дают проверяемые факты поведения, тогда как гипотетические вопросы о будущем провоцируют вежливые комплименты.'
      },
      {
        q: '4. [Модуль 03 · Состояния и формы] Бэкенд сохраняет отметку «Избранное» за 350 мс, но в редких случаях (1%) возвращает ошибку сети. Какой паттерн даст лучшее ощущение скорости и надёжности?',
        options: [
          'Блокировать весь экран полноэкранным спиннером до ответа сервера.',
          'Optimistic UI: сразу перекрасить иконку на клиенте, а при редком сбое мягко откатить состояние с понятным тостом и кнопкой «Повторить».',
          'Вообще не показывать ошибку, чтобы не расстраивать пользователя.',
          'Попросить пользователя подтвердить добавление в модальном окне.'
        ],
        answer: 1,
        explanation: 'Optimistic UI делает интерфейс мгновенным для 99% частых действий, а мягкий откат сохраняет честность при реальном сбое.'
      },
      {
        q: '5. [Модули 05–06 · Figma Variables и Design Tokens] Как правильно организовать переменные цвета, чтобы смена темы Light/Dark и бренда работала без ручной перекраски экранов?',
        options: [
          'Назначить на каждый фрейм прямой hex-код и менять его через поиск и замену.',
          'Разделить коллекции на примитивы (Primitives) и семантические алиасы (Semantic: bg.surface, text.primary, border.subtle) с режимами Modes и синхронизацией в W3C DTCG JSON.',
          'Создать по 256 вариантов каждого компонента для светлой и тёмной темы.',
          'Использовать только прозрачность белого поверх чёрного.'
        ],
        answer: 1,
        explanation: 'Семантический слой алиасов отвязывает компоненты от конкретных оттенков и позволяет переключать темы, контрастность и бренды централизованно в Figma и коде.'
      },
      {
        q: '6. [Модуль 08 · AI-интерфейсы] AI-агент в корпоративной CRM предлагает массово разослать 40 писем клиентам с обновлёнными ценами. Какой UX-паттерн здесь обязателен?',
        options: [
          'Автоматическая отправка без предупреждения — так быстрее всего.',
          'Human-in-the-Loop: прозрачный список изменений (diff), ссылки на источники расчёта, возможность отредактировать исключения и явное подтверждение перед отправкой.',
          'Скрыть, что письма написал AI, чтобы клиенты не волновались.',
          'Заменить весь интерфейс на пустое текстовое поле чата.'
        ],
        answer: 1,
        explanation: 'Для внешних и необратимых действий с высоким риском обязательны прозрачность источников, превью изменений и осознанное подтверждение человека.'
      },
      {
        q: '7. [Модуль 09 · Эксперименты и этика] После запуска A/B-теста на чекауте конверсия в первую оплату выросла на +9% за счёт заранее проставленной галочки платной страховки, но возвраты и обращения в поддержку выросли втрое. Какой вердикт верен?',
        options: [
          'Раскатываем на 100%, ведь первичная метрика конверсии выросла.',
          'Отклоняем вариант: это тёмный паттерн (Sneak into Basket), который провалил контрметрики (возвраты, доверие, LTV) и несёт регуляторные риски.',
          'Оставляем тест ещё на два месяца в надежде, что жалобы стихнут.',
          'Прячем кнопку обращения в поддержку, чтобы выровнять контрметрику.'
        ],
        answer: 1,
        explanation: 'Контрметрики защищают продукт от ложных побед: манипулятивный рост первой транзакции разрушает удержание, репутацию и нарушает законы вроде DSA/FTC.'
      },
      {
        q: '8. [Модуль 10 · Критика, портфолио и Staff+] В компании 4 команды поддерживают разные версии фильтров, что тормозит разработку и путает клиентов. Какой первый шаг соответствует уровню Staff Product Designer?',
        options: [
          'Молча перерисовать фильтры в своей команде и выложить скриншот в общий чат.',
          'Пожаловаться CEO, чтобы он приказом запретил командам делать свои фильтры.',
          'Собрать аудит цены расхождения в данных, подготовить короткий Design RFC с Non-Goals, альтернативами и планом пилота на 1–2 командах, предварительно выровнявшись с техлидами.',
          'Отложить задачу до найма отдельного дизайн-менеджера.'
        ],
        answer: 2,
        explanation: 'Staff-лидерство опирается на факты, ясную письменную архитектуру (Design RFC), предварительное выравнивание с инженерией и поэтапную раскатку через пилот.'
      }
    ]);
  }
};
