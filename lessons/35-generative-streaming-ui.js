window.UX_LESSONS['35-generative-streaming-ui'] = {
  lead: 'Обычный интерфейс отвечает за 150 миллисекунд, а языковая модель с вызовом инструментов — за 4–30 секунд. Разбираем, как проектировать стриминг, видимые шаги рассуждения, живые компоненты (Generative UI), управление контекстом и точечную доработку без переписывания всего с нуля.',
  html: `
    <section class="lesson-section">
      <h2 id="waiting-streaming-35">Анатомия ожидания: от 400 мс до 30 секунд</h2>
      <p>В классическом UX действует порог Доэрти: отклик быстрее 400 мс ощущается мгновенным, а задержка дольше 10 секунд заставляет человека переключиться в другую вкладку. В AI-продуктах модель может сначала подумать, затем обратиться к базе данных, прочитать два PDF и только потом начать писать ответ. Если показать на всё это время обычный крутящийся спиннер, пользователь решит, что сервис завис.</p>
      <p>Хороший генеративный интерфейс разбивает длинное ожидание на наблюдаемые микроэтапы и снижает <strong>TTFT (Time to First Token)</strong> — время до первого осмысленного сигнала на экране.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Фаза ответа</th>
              <th>Типичное время</th>
              <th>Что показывать пользователю</th>
              <th>Главная ошибка дизайна</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Планирование (Thinking)</strong></td>
              <td>0.5–4 сек</td>
              <td>Короткая сворачиваемая строка статуса: «Сверяю условия тарифа и отток за Q4…»</td>
              <td>Вываливать 40 строк сырых внутренних размышлений поверх основного ответа.</td>
            </tr>
            <tr>
              <td><strong>2. Вызов инструментов (Tool Calls)</strong></td>
              <td>1–8 сек</td>
              <td>Чипы с реальными шагами: <code>CRM: сделки Q4 ✓</code>, <code>Биллинг: когорты…</code></td>
              <td>Писать фейковое «Думаю над ответом…» без указания, куда система реально ходила.</td>
            </tr>
            <tr>
              <td><strong>3. Потоковый вывод (Streaming)</strong></td>
              <td>2–15 сек</td>
              <td>Плавный поток текста или поэтапная сборка карточек + активная кнопка <strong>«Стоп»</strong>.</td>
              <td>Жёсткий автоскролл, который вырывает страницу из рук, когда человек читает начало.</td>
            </tr>
            <tr>
              <td><strong>4. Частичный обрыв / Стоп</strong></td>
              <td>В любой момент</td>
              <td>Сохранение уже полученного фрагмента, плашка причины и кнопка «Продолжить».</td>
              <td>Стирать весь сгенерированный текст при нажатии «Стоп» или при потере сети.</td>
            </tr>
            <tr>
              <td><strong>5. Длинная задача (&gt;30 сек)</strong></td>
              <td>30 сек – 5 мин</td>
              <td>Перевод в фон, индикатор в шапке и уведомление «Отчёт готов — открыть».</td>
              <td>Блокировать экран модальным окном и запрещать работать с приложением.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Generative UI: почему таблица и карточка бьют простыню текста</div>
        <p>Когда пользователь спрашивает «Какие клиенты рискуют уйти в этом месяце?», обычный чат выдаёт 5 абзацев маркированного списка. С ними ничего нельзя сделать — ни отсортировать по сумме контракта, ни кликнуть в карточку клиента. <strong>Generative UI</strong> (Vercel AI SDK, Claude Artifacts, OpenAI Canvas) рендерит вместо текста настоящие интерактивные компоненты вашей дизайн-системы: сортируемую таблицу, графики, кнопки действий и фильтры.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-genui-sim-35">Лаборатория: живой симулятор Streaming &amp; Generative UI</h2>
      <p>Нажмите <strong>«Запустить ответ»</strong>, чтобы увидеть, как система проходит рассуждение, вызов инструментов и потоковый рендер. Попробуйте переключить формат со «Стены текста» на «Generative UI», прервать вывод кнопкой <strong>«Стоп»</strong> и подкрутить ползунки точечной итерации без перезапуска всей таблицы.</p>

      <div class="widget-card" id="genUiWidget35">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор генеративного ответа и точечной итерации</div>
            <div class="widget-subtitle">Запрос: «Покажи клиентов с риском оттока за Q4 и предложи план удержания»</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-fmt35="genui">Generative UI</button>
            <button type="button" class="pill-toggle" data-fmt35="text">Стена текста</button>
          </div>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; margin-bottom:14px;">
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn btn-sm btn-primary" id="runStreamBtn35">▶ Запустить ответ</button>
              <button type="button" class="btn btn-sm btn-secondary" id="stopStreamBtn35" disabled>■ Стоп</button>
              <button type="button" class="btn btn-sm btn-secondary" id="regenSummaryBtn35" disabled>↻ Переписать только вывод</button>
            </div>
            <span class="badge" id="streamStatusBadge35">Готов к запуску</span>
          </div>

          <div class="controls-grid" style="margin-bottom:14px; padding:12px 14px; background:var(--bg); border:1px solid var(--border); border-radius:10px;">
            <div class="control-group">
              <div class="control-label">
                <span>Точечная итерация · Длина вывода</span>
                <span class="control-value" id="lenVal35">Сбалансировано</span>
              </div>
              <input type="range" id="lenSlider35" min="0" max="2" step="1" value="1" />
              <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted);">
                <span>Короче (тезисы)</span>
                <span>Средне</span>
                <span>Подробнее</span>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Точечная итерация · Тон текста</span>
                <span class="control-value" id="toneVal35">Деловой</span>
              </div>
              <input type="range" id="toneSlider35" min="0" max="2" step="1" value="1" />
              <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted);">
                <span>Строгий (CFO)</span>
                <span>Деловой</span>
                <span>Дружелюбный</span>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="streamCanvas35"></div>
          <div class="metrics-strip" id="streamMetrics35"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="context-transparency-35">Прозрачность контекста, квоты и восстановление после сбоя</h2>
      <p>Самая частая причина «глупых» ответов AI — рассинхрон между тем, что видит человек на экране, и тем, что реально попало в контекстное окно модели. Если пользователь загрузил три файла, а модель ответила по устаревшему прайсу из памяти прошлого месяца, доверие падает до нуля.</p>
      <p>Зрелый интерфейс делает контекст <strong>явным и редактируемым</strong>: показывает прикреплённые источники в виде съёмных чипов, предупреждает о переполнении или конфликте файлов и мягко обрабатывает обрыв сети.</p>

      <div class="widget-card" id="contextWidget35">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор панели контекста и диагностика сбоев</div>
            <div class="widget-subtitle">Включайте источники контекста и проверьте реакцию UI на типовые ошибки генерации</div>
          </div>
          <span class="badge badge-accent" id="ctxTokensBadge35">0 токенов</span>
        </div>
        <div class="widget-body">
          <div class="control-group" style="margin-bottom:14px;">
            <div class="control-label"><span>1. Активные источники, которые модель видит прямо сейчас</span></div>
            <div class="pill-toggle-group" id="ctxChipsGroup35"></div>
          </div>

          <div class="control-group" style="margin-bottom:16px;">
            <div class="control-label"><span>2. Смоделировать крайний случай во время генерации</span></div>
            <div class="pill-toggle-group" id="faultPills35">
              <button type="button" class="pill-toggle active" data-fault35="ok">Штатная работа</button>
              <button type="button" class="pill-toggle" data-fault35="disconnect">Обрыв сети на 60%</button>
              <button type="button" class="pill-toggle" data-fault35="quota">Лимит квоты</button>
              <button type="button" class="pill-toggle" data-fault35="conflict">Конфликт 2 файлов</button>
            </div>
          </div>

          <div class="studio-canvas" id="ctxPreview35"></div>
          <div class="metrics-strip" id="ctxMetrics35"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="iteration-patterns-35">Пять деталей высокого ремесла в генеративных интерфейсах</h2>
      <p>Разницу между поделкой выходного дня и продуктом уровня Cursor, Perplexity или Notion AI выдают мелкие взаимодействия, о которых вспоминают только на реальных пользователях.</p>

      <div class="accordion" id="craftAcc35">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Умный автоскролл, который не спорит с читателем</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Пока пользователь находится в самом низу ленты, экран мягко едет за потоком токенов. Как только человек крутанул колесо мыши вверх на 20 пикселей, автоскролл мгновенно отключается и появляется аккуратная кнопка «↓ К концу ответа». Дергать экран обратно вниз против воли читателя — грубый UX-дефект.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Точечная регенерация вместо «Напиши всё заново»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            В ответе из пяти секций четыре могут быть идеальны, а одна — слишком длинной. Если пользователь просит поправить один абзац, интерфейс должен обновлять только выделенный блок (с подсветкой изменений), а не перегенерировать весь документ с риском сломать остальные четыре секции.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Стабильная высота и защита от прыжков вёрстки (CLS)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда модель стримит таблицу или график, сначала отдавайте структурированный скелетон с известными колонками, а затем наполняйте строки. Хаотичное перестроение ширины колонок на каждом новом слове утомляет глаза и мешает нажать кнопку «Стоп».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Ветвление и история версий (v1 / v2 / v3)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Повторная генерация часто оказывается хуже предыдущей. Храните переключатель <code>&lt; 2 / 3 &gt;</code> прямо под блоком, чтобы человек мог в один клик вернуться к удачной первой формулировке, не теряя работу.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Копирование без разметки-мусора и экспорт в рабочий формат</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Люди почти никогда не оставляют ответ внутри AI-окна: они несут его в письмо, Slack, Excel или Figma. Помимо «Копировать текст» давайте целевой экспорт: «Вставить в черновик», «Скачать CSV», «Создать 3 задачи в трекере».
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-35">Практическое задание: сценарий генерации отчёта</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 35 · 40–50 минут</div>
        <h3 style="margin-top:0;">Спроектируйте полный поток от прикрепления источников до точечной правки</h3>
        <p>Соберите в Figma (или в коде) последовательность из 4 экранов для генерации аналитического отчёта по 3 прикреплённым источникам. Пройдитесь по чек-листу:</p>
        <ul class="checklist" data-checklist-id="l35-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Видна панель активного контекста: 3 источника в виде чипов, каждый можно отключить до повторного запуска.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Показана промежуточная фаза ожидания: сворачиваемый блок шагов (Tool Calls) и активная кнопка «Стоп».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Минимум часть ответа рендерится как Generative UI (интерактивная таблица или карточки метрик), а не сплошной Markdown.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Предусмотрена точечная итерация одного блока (например, смена длины/тона или регенерация только выводов без потери таблицы).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описано состояние обрыва сети на середине стрима: сохранение полученной части и ясная кнопка восстановления.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Добавлен целевой экспорт результата в рабочий инструмент (CSV, задача, черновик письма) и переключатель версий.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesPractice35">Открыть конспект для работы</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-35">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 35</div>
            <div class="widget-subtitle">Проверьте решения по стримингу, Generative UI и управлению контекстом</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset35">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer35"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Streaming & Generative UI Simulator */
    const streamCanvas = rootEl.querySelector('#streamCanvas35');
    const streamMetrics = rootEl.querySelector('#streamMetrics35');
    const runBtn = rootEl.querySelector('#runStreamBtn35');
    const stopBtn = rootEl.querySelector('#stopStreamBtn35');
    const regenBtn = rootEl.querySelector('#regenSummaryBtn35');
    const statusBadge = rootEl.querySelector('#streamStatusBadge35');
    const fmtBtns = rootEl.querySelectorAll('#genUiWidget35 [data-fmt35]');
    const lenSlider = rootEl.querySelector('#lenSlider35');
    const toneSlider = rootEl.querySelector('#toneSlider35');
    const lenVal = rootEl.querySelector('#lenVal35');
    const toneVal = rootEl.querySelector('#toneVal35');

    const tableRows = [
      { client: 'ООО «СеверЛогистик»', mrr: 185000, drop: -42, reason: '3 сбоя выгрузки API за 14 дней', owner: 'И. Петров' },
      { client: 'ГК «АлтайСтрой»', mrr: 140000, drop: -31, reason: 'Снизилось число активных мест (18 → 7)', owner: 'М. Соколова' },
      { client: 'ТД «Орбита»', mrr: 96000, drop: -24, reason: 'Открытый тикет по биллингу 9 дней', owner: 'Д. Волков' }
    ];

    const summariesMatrix = {
      '0-0': 'Риск оттока за Q4: 3 контракта на 421 000 ₽/мес. Приоритет — закрыть API-инцидент «СеверЛогистик» (185 000 ₽) до пятницы.',
      '0-1': 'Под риском 3 ключевых клиента на 421 000 ₽/мес. Главная причина — технические сбои и задержки в биллинге; начните с «СеверЛогистик».',
      '0-2': 'Нашли 3 аккаунта, которым сейчас нужна наша забота (всего 421 000 ₽/мес). Давайте сначала поможем «СеверЛогистик» с выгрузкой API!',
      '1-0': 'Выявлено 3 аккаунта группы риска с совокупным MRR 421 000 ₽ (−32% активности в среднем). Критический кейс — ООО «СеверЛогистик» (185 000 ₽): три сбоя API за две недели. Рекомендуемые меры: эскалация на инженера дежурной смены и персональный созвон до 18:00.',
      '1-1': 'В зоне риска за Q4 оказались 3 компании на общую сумму 421 000 ₽/мес. Самый срочный сигнал у «СеверЛогистик» из-за серии сбоев API, у «АлтайСтрой» упала загрузка лицензий, а «Орбита» 9 дней ждёт решения по счёту. Стоит распределить точечные созвоны между аккаунт-менеджерами сегодня.',
      '1-2': 'Похоже, трём нашим крупным командам (421 000 ₽/мес) сейчас непросто работать с продуктом. У «СеверЛогистик» трижды падала выгрузка, в «АлтайСтрой» стало меньше активных коллег, а «Орбита» всё ещё ждёт ответ по счёту. Предлагаю разобрать их по очереди и вернуться к ним с готовым решением уже сегодня.',
      '2-0': 'Отчёт по удержанию Q4. Под угрозой расторжения 3 контракта совокупным объёмом 421 000 ₽/мес (5,05 млн ₽ ARR). 1) ООО «СеверЛогистик» (185 000 ₽, −42%): зафиксировано 3 отказа webhook API; требуется патч и компенсация SLA. 2) ГК «АлтайСтрой» (140 000 ₽, −31%): падение DAU с 18 до 7 пользователей после смены руководителя отдела; назначить повторный онбординг. 3) ТД «Орбита» (96 000 ₽, −24%): просрочка SLA по тикету #8812 (9 дней); закрыть перерасчёт сегодня.',
      '2-1': 'Разбор риска оттока за Q4: всего под угрозой 421 000 ₽/мес по трём крупным клиентам. У «СеверЛогистик» (185 000 ₽) главная боль техническая — три сбоя выгрузки API за две недели, поэтому им нужен инженер на созвоне и чёткий срок фикса. В «АлтайСтрой» (140 000 ₽) активность просела после смены команды — поможет короткая сессия обучения. В «Орбите» (96 000 ₽) завис вопрос по счёту на 9 дней; быстрый перерасчёт сразу снимет напряжение.',
      '2-2': 'Собрали полную картину по клиентам, которых важно поддержать в этом месяце (421 000 ₽/мес). Больше всего внимания просит «СеверЛогистик» (185 000 ₽) — ребята столкнулись с тремя сбоями API, и им важно увидеть, что инженеры уже чинят проблему. Команде «АлтайСтрой» (140 000 ₽) стоит предложить дружеский повторный онбординг для новых сотрудников. А для «Орбиты» (96 000 ₽) будет здорово сегодня же закрыть зависший тикет по биллингу и извиниться за ожидание.'
    };

    const lenLabels = ['Короче (тезисы)', 'Сбалансировано', 'Подробнее'];
    const toneLabels = ['Строгий (CFO)', 'Деловой', 'Дружелюбный'];

    const sim35 = {
      format: 'genui',
      phase: 'idle', // idle | thinking | tools | streaming | stopped | done
      stepIdx: 0,
      tokensShown: 0,
      sortBy: 'mrr',
      selectedClient: null,
      version: 1,
      timers: []
    };

    function clearSimTimers() {
      sim35.timers.forEach((id) => clearTimeout(id));
      sim35.timers = [];
    }

    function getCurrentSummary() {
      const l = lenSlider ? lenSlider.value : '1';
      const t = toneSlider ? toneSlider.value : '1';
      return summariesMatrix[`${l}-${t}`] || summariesMatrix['1-1'];
    }

    function renderStreamUI() {
      if (!streamCanvas || !streamMetrics) return;
      if (lenVal && lenSlider) lenVal.textContent = lenLabels[Number(lenSlider.value)];
      if (toneVal && toneSlider) toneVal.textContent = toneLabels[Number(toneSlider.value)];

      const isRunning = sim35.phase === 'thinking' || sim35.phase === 'tools' || sim35.phase === 'streaming';
      if (runBtn) {
        runBtn.disabled = isRunning;
        runBtn.textContent = sim35.phase === 'stopped' ? '▶ Продолжить / заново' : '▶ Запустить ответ';
      }
      if (stopBtn) stopBtn.disabled = !isRunning;
      if (regenBtn) regenBtn.disabled = !(sim35.phase === 'done' || sim35.phase === 'stopped');

      const badgeMap = {
        idle: ['badge', 'Готов к запуску'],
        thinking: ['badge badge-violet', 'Фаза 1 · Рассуждение…'],
        tools: ['badge badge-amber', 'Фаза 2 · Вызов инструментов…'],
        streaming: ['badge badge-accent', 'Фаза 3 · Потоковый вывод…'],
        stopped: ['badge badge-rose', 'Остановлено пользователем'],
        done: ['badge badge-emerald', `Готово · Версия v${sim35.version}`]
      };
      if (statusBadge) {
        statusBadge.className = badgeMap[sim35.phase][0];
        statusBadge.textContent = badgeMap[sim35.phase][1];
      }

      if (sim35.phase === 'idle') {
        streamCanvas.innerHTML = `
          <div style="text-align:center; padding:26px 14px; color:var(--text-muted); font-size:13.5px;">
            Нажмите <strong>«▶ Запустить ответ»</strong>, чтобы посмотреть пошаговый стриминг: рассуждение → вызов CRM и биллинга → потоковый рендер ${
              sim35.format === 'genui' ? 'интерактивной таблицы и карточек' : 'обычного текста'
            }.
          </div>
        `;
        streamMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">TTFT (первый сигнал)</div><div class="metric-card-val">—</div><div class="metric-card-sub">Ожидаем запуск</div></div>
          <div class="metric-card"><div class="metric-card-label">Формат вывода</div><div class="metric-card-val">${sim35.format === 'genui' ? 'GenUI' : 'Текст'}</div><div class="metric-card-sub">${sim35.format === 'genui' ? 'Сортируемые виджеты' : 'Сплошной Markdown'}</div></div>
          <div class="metric-card"><div class="metric-card-label">Прерываемость</div><div class="metric-card-val" style="color:var(--emerald);">Да</div><div class="metric-card-sub">Кнопка «Стоп» сохраняет часть</div></div>
        `;
        return;
      }

      const stepsHTML = `
        <div style="margin-bottom:12px; padding:10px 12px; border-radius:9px; background:var(--surface); border:1px solid var(--border); font-size:12px;">
          <div style="font-weight:700; color:var(--text-secondary); margin-bottom:6px;">Прозрачность шагов (Reasoning &amp; Tool Calls)</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="badge ${sim35.stepIdx >= 1 ? 'badge-emerald' : 'badge-violet'}">${sim35.stepIdx >= 1 ? '✓' : '◌'} План анализа Q4</span>
            ${
              sim35.stepIdx >= 1
                ? `<span class="badge ${sim35.stepIdx >= 2 ? 'badge-emerald' : 'badge-amber'}">${sim35.stepIdx >= 2 ? '✓' : '◌'} query_crm_deals(Q4)</span>`
                : ''
            }
            ${
              sim35.stepIdx >= 2
                ? `<span class="badge ${sim35.stepIdx >= 3 ? 'badge-emerald' : 'badge-amber'}">${sim35.stepIdx >= 3 ? '✓' : '◌'} calc_churn_cohorts()</span>`
                : ''
            }
          </div>
        </div>
      `;

      const fullSummary = getCurrentSummary();
      const words = fullSummary.split(' ');
      const shownText =
        sim35.phase === 'done'
          ? fullSummary
          : words.slice(0, sim35.tokensShown).join(' ') + (sim35.phase === 'streaming' ? ' ▍' : '');

      let bodyHTML = '';
      if (sim35.stepIdx < 3) {
        bodyHTML = `
          <div style="padding:14px; border-radius:10px; background:var(--surface); border:1px dashed var(--border-strong); color:var(--text-muted); font-size:13px;">
            Собираем данные из CRM и биллинга… Вы можете нажать «Стоп» в любой момент.
          </div>
        `;
      } else if (sim35.format === 'text') {
        const textList =
          sim35.tokensShown >= 12 || sim35.phase === 'done'
            ? `<p style="margin:10px 0 0; font-size:13px; color:var(--text-secondary); line-height:1.6;">
                • ООО «СеверЛогистик» — 185 000 ₽/мес, падение −42%, 3 сбоя API (менеджер И. Петров).<br/>
                • ГК «АлтайСтрой» — 140 000 ₽/мес, падение −31%, снижение активных мест с 18 до 7 (М. Соколова).<br/>
                • ТД «Орбита» — 96 000 ₽/мес, падение −24%, открытый тикет по биллингу 9 дней (Д. Волков).
              </p>
              <div style="margin-top:10px; font-size:11.5px; color:var(--amber);">Ограничение «стены текста»: строки нельзя отсортировать, открыть карточку или создать задачу в 1 клик.</div>`
            : '';

        bodyHTML = `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
            <div style="font-size:13.5px; line-height:1.6;">${shownText}</div>
            ${textList}
          </div>
        `;
      } else {
        const sorted = [...tableRows].sort((a, b) => (sim35.sortBy === 'mrr' ? b.mrr - a.mrr : a.drop - b.drop));
        const showTable = sim35.tokensShown >= 8 || sim35.phase === 'done' || sim35.phase === 'stopped';
        const rowsHTML = sorted
          .map(
            (r) => `
            <tr data-client-row35="${r.client}" style="cursor:pointer; background:${sim35.selectedClient === r.client ? 'var(--accent-soft)' : 'transparent'};">
              <td><strong>${r.client}</strong><div style="font-size:11.5px; color:var(--text-muted);">${r.owner}</div></td>
              <td class="mono" style="white-space:nowrap;">${r.mrr.toLocaleString('ru-RU')} ₽</td>
              <td><span class="badge badge-rose">${r.drop}%</span></td>
              <td style="font-size:12.5px; color:var(--text-secondary);">${r.reason}</td>
            </tr>`
          )
          .join('');

        bodyHTML = `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
              <span style="font-size:11.5px; font-weight:700; color:var(--accent); text-transform:uppercase;">Вывод (реагирует на ползунки длины и тона)</span>
              <span class="badge">v${sim35.version}</span>
            </div>
            <p style="margin:0 0 12px; font-size:13.5px; line-height:1.58;">${shownText}</p>
            ${
              showTable
                ? `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                  <span style="font-size:12px; font-weight:700;">Generative UI · Живая таблица риска (421 000 ₽ MRR)</span>
                  <div class="pill-toggle-group">
                    <button type="button" class="pill-toggle ${sim35.sortBy === 'mrr' ? 'active' : ''}" data-sort35="mrr">По сумме</button>
                    <button type="button" class="pill-toggle ${sim35.sortBy === 'drop' ? 'active' : ''}" data-sort35="drop">По падению</button>
                  </div>
                </div>
                <div class="table-wrap" style="margin:0;">
                  <table>
                    <thead><tr><th>Клиент</th><th>MRR</th><th>Активность</th><th>Причина</th></tr></thead>
                    <tbody>${rowsHTML}</tbody>
                  </table>
                </div>
                ${
                  sim35.selectedClient
                    ? `<div style="margin-top:10px; padding:10px 12px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:12.5px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                        <span>Выбран <strong>${sim35.selectedClient}</strong> — можно сразу создать задачу удержания без копирования текста.</span>
                        <button type="button" class="btn btn-sm btn-primary" id="quickTaskBtn35">Создать задачу в CRM</button>
                      </div>`
                    : `<div style="margin-top:8px; font-size:11.5px; color:var(--text-muted);">Нажмите на любую строку таблицы, чтобы открыть быстрое действие.</div>`
                }
              `
                : `<div style="padding:12px; border-radius:8px; background:var(--bg); font-size:12px; color:var(--text-muted);">Подгружаем интерактивную таблицу клиентов…</div>`
            }
          </div>
        `;
      }

      const stopNote =
        sim35.phase === 'stopped'
          ? `<div style="margin-top:10px; padding:8px 12px; border-radius:8px; background:var(--rose-soft); border:1px solid var(--rose-border); font-size:12px; color:var(--rose);">Генерация остановлена вручную — уже полученные токены и таблица сохранены, ничего не пропало.</div>`
          : '';

      streamCanvas.innerHTML = stepsHTML + bodyHTML + stopNote;

      streamCanvas.querySelectorAll('[data-sort35]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sim35.sortBy = btn.dataset.sort35;
          renderStreamUI();
        });
      });

      streamCanvas.querySelectorAll('[data-client-row35]').forEach((tr) => {
        tr.addEventListener('click', () => {
          sim35.selectedClient = tr.dataset.clientRow35;
          renderStreamUI();
        });
      });

      const quickTaskBtn = streamCanvas.querySelector('#quickTaskBtn35');
      if (quickTaskBtn) {
        quickTaskBtn.addEventListener('click', () => {
          helpers.showToast(`Задача удержания создана для ${sim35.selectedClient}`);
        });
      }

      streamMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">TTFT (первый сигнал)</div><div class="metric-card-val" style="color:var(--emerald);">0.4 сек</div><div class="metric-card-sub">Статус шагов снял тревогу</div></div>
        <div class="metric-card"><div class="metric-card-label">Слов в потоке</div><div class="metric-card-val">${sim35.phase === 'done' ? words.length : sim35.tokensShown} / ${words.length}</div><div class="metric-card-sub">Длина: ${lenLabels[Number(lenSlider ? lenSlider.value : 1)]}</div></div>
        <div class="metric-card"><div class="metric-card-label">Интерактивность</div><div class="metric-card-val" style="color:${sim35.format === 'genui' ? 'var(--emerald)' : 'var(--amber)'};">${sim35.format === 'genui' ? 'Высокая' : 'Нулевая'}</div><div class="metric-card-sub">${sim35.format === 'genui' ? 'Сортировка + действие в 1 клик' : 'Только чтение и копирование'}</div></div>
      `;
    }

    function startStream() {
      clearSimTimers();
      sim35.phase = 'thinking';
      sim35.stepIdx = 0;
      sim35.tokensShown = 0;
      renderStreamUI();

      sim35.timers.push(
        setTimeout(() => {
          if (!document.contains(rootEl)) return;
          sim35.phase = 'tools';
          sim35.stepIdx = 1;
          renderStreamUI();
        }, 650)
      );

      sim35.timers.push(
        setTimeout(() => {
          if (!document.contains(rootEl)) return;
          sim35.stepIdx = 2;
          renderStreamUI();
        }, 1350)
      );

      sim35.timers.push(
        setTimeout(() => {
          if (!document.contains(rootEl)) return;
          sim35.phase = 'streaming';
          sim35.stepIdx = 3;
          const totalWords = getCurrentSummary().split(' ').length;

          function tickWord() {
            if (!document.contains(rootEl) || sim35.phase !== 'streaming') return;
            sim35.tokensShown += 3;
            if (sim35.tokensShown >= totalWords) {
              sim35.tokensShown = totalWords;
              sim35.phase = 'done';
              renderStreamUI();
              return;
            }
            renderStreamUI();
            sim35.timers.push(setTimeout(tickWord, 120));
          }
          tickWord();
        }, 2050)
      );
    }

    if (runBtn) runBtn.addEventListener('click', startStream);
    if (stopBtn) {
      stopBtn.addEventListener('click', () => {
        clearSimTimers();
        sim35.phase = 'stopped';
        renderStreamUI();
        helpers.showToast('Стрим остановлен, частичный ответ сохранён');
      });
    }
    if (regenBtn) {
      regenBtn.addEventListener('click', () => {
        sim35.version += 1;
        sim35.phase = 'done';
        sim35.tokensShown = getCurrentSummary().split(' ').length;
        renderStreamUI();
        helpers.showToast(`Переписан только текстовый вывод (v${sim35.version}), таблица сохранена`);
      });
    }

    fmtBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        sim35.format = btn.dataset.fmt35;
        fmtBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderStreamUI();
      });
    });

    [lenSlider, toneSlider].forEach((sl) => {
      if (!sl) return;
      sl.addEventListener('input', () => {
        if (sim35.phase === 'done' || sim35.phase === 'stopped') {
          sim35.tokensShown = getCurrentSummary().split(' ').length;
        }
        renderStreamUI();
      });
    });

    renderStreamUI();

    /* 2. Context Transparency & Fault Recovery Lab */
    const ctxSources = [
      { id: 'spec', label: 'ТЗ_релиз_4.2.pdf', tokens: 6400, active: true, quality: 35, noise: 5 },
      { id: 'pricing', label: 'Тарифы_2026.csv', tokens: 2100, active: true, quality: 30, noise: 5 },
      { id: 'old_pricing', label: 'Тарифы_2024_архив.pdf', tokens: 4800, active: false, quality: -15, noise: 35 },
      { id: 'history', label: 'История чата (28 сообщ.)', tokens: 14500, active: false, quality: 5, noise: 30 },
      { id: 'brand', label: 'Память: голос бренда', tokens: 900, active: true, quality: 20, noise: 2 }
    ];

    let activeFault = 'ok';
    const ctxChipsGroup = rootEl.querySelector('#ctxChipsGroup35');
    const faultPills = rootEl.querySelectorAll('#faultPills35 [data-fault35]');
    const ctxPreview = rootEl.querySelector('#ctxPreview35');
    const ctxMetrics = rootEl.querySelector('#ctxMetrics35');
    const ctxTokensBadge = rootEl.querySelector('#ctxTokensBadge35');

    function renderContextLab() {
      if (!ctxChipsGroup || !ctxPreview || !ctxMetrics) return;

      ctxChipsGroup.innerHTML = ctxSources
        .map(
          (s) =>
            `<button type="button" class="pill-toggle ${s.active ? 'active' : ''}" data-ctx35="${s.id}">${s.active ? '✓ ' : '+ '}${s.label} (${(
              s.tokens / 1000
            ).toFixed(1)}k)</button>`
        )
        .join('');

      ctxChipsGroup.querySelectorAll('[data-ctx35]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = ctxSources.find((x) => x.id === btn.dataset.ctx35);
          if (item) {
            item.active = !item.active;
            renderContextLab();
          }
        });
      });

      const activeList = ctxSources.filter((s) => s.active);
      const totalTokens = activeList.reduce((acc, s) => acc + s.tokens, 0);
      const totalNoise = activeList.reduce((acc, s) => acc + s.noise, 0);
      const hasConflict = activeList.some((s) => s.id === 'pricing') && activeList.some((s) => s.id === 'old_pricing');

      if (ctxTokensBadge) ctxTokensBadge.textContent = `${totalTokens.toLocaleString('ru-RU')} токенов`;

      const barPct = Math.min(100, Math.round((totalTokens / 32000) * 100));
      const barColor = barPct > 75 || hasConflict ? 'var(--rose)' : barPct > 45 ? 'var(--amber)' : 'var(--emerald)';

      let faultCard = '';
      if (activeFault === 'ok') {
        faultCard = hasConflict
          ? `<div style="padding:10px 12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px;">
              <strong>Обнаружен конфликт источников:</strong> одновременно подключены <code>Тарифы_2026.csv</code> и <code>Тарифы_2024_архив.pdf</code>. Хороший UI сразу предлагает отключить устаревший файл до запуска ответа.
            </div>`
          : `<div style="padding:10px 12px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:12.5px; color:var(--emerald);">
              <strong>Чистый контекст:</strong> человек точно видит ${activeList.length} прикреплённых источника и может снять лишний за 1 клик.
            </div>`;
      } else if (activeFault === 'disconnect') {
        faultCard = `
          <div style="padding:12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px;">
            <div style="font-weight:750; margin-bottom:4px;">Потеряно соединение на 60% генерации</div>
            <p style="margin:0 0 8px;">Правильный паттерн: оставляем уже выведенные 3 абзаца на экране (не стираем!), фиксируем позицию и показываем кнопку <strong>«Продолжить с места обрыва»</strong>.</p>
            <button type="button" class="btn btn-sm btn-primary" id="resumeMockBtn35">↻ Продолжить с места обрыва</button>
          </div>`;
      } else if (activeFault === 'quota') {
        faultCard = `
          <div style="padding:12px; border-radius:8px; background:var(--rose-soft); border:1px solid var(--rose-border); font-size:12.5px;">
            <div style="font-weight:750; color:var(--rose); margin-bottom:4px;">Исчерпан дневной лимит тяжёлой модели</div>
            <p style="margin:0;">Правильный паттерн: не выбрасывать «Ошибка 429», а объяснить время сброса лимита (через 2 ч 14 мин) и предложить переключиться на быструю модель в один клик, сохранив набранный запрос.</p>
          </div>`;
      } else if (activeFault === 'conflict') {
        faultCard = `
          <div style="padding:12px; border-radius:8px; background:var(--violet-soft); border:1px solid var(--violet-border); font-size:12.5px;">
            <div style="font-weight:750; color:var(--violet); margin-bottom:4px;">Противоречие между файлами</div>
            <p style="margin:0;">Вместо тихой выдумки средней цены интерфейс выводит плашку: «В файле A тариф Pro — 1 990 ₽, в файле B — 2 490 ₽. Какой документ считать актуальным?» с двумя кнопками выбора.</p>
          </div>`;
      }

      ctxPreview.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
          <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:6px;">
            <span style="font-weight:700;">Заполнение рабочего контекста</span>
            <span class="mono" style="color:${barColor}; font-weight:700;">${barPct}% окна</span>
          </div>
          <div style="height:8px; border-radius:999px; background:var(--bg-subtle); overflow:hidden; margin-bottom:12px;">
            <div style="height:100%; width:${barPct}%; background:${barColor}; transition:width 0.2s;"></div>
          </div>
          ${faultCard}
        </div>
      `;

      const resumeBtn = ctxPreview.querySelector('#resumeMockBtn35');
      if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
          activeFault = 'ok';
          faultPills.forEach((p) => p.classList.toggle('active', p.dataset.fault35 === 'ok'));
          renderContextLab();
          helpers.showToast('Соединение восстановлено, генерация продолжена');
        });
      }

      const clarity = activeList.length === 0 ? 'Нет опоры' : totalNoise > 35 ? 'Много шума' : 'Высокая';
      ctxMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Источников</div><div class="metric-card-val">${activeList.length}</div><div class="metric-card-sub">Явно видны пользователю</div></div>
        <div class="metric-card"><div class="metric-card-label">Точность опоры</div><div class="metric-card-val" style="color:${clarity === 'Высокая' ? 'var(--emerald)' : 'var(--amber)'};">${clarity}</div><div class="metric-card-sub">${hasConflict ? 'Конфликт прайсов!' : 'Без противоречий'}</div></div>
        <div class="metric-card"><div class="metric-card-label">Индекс шума</div><div class="metric-card-val">${totalNoise}%</div><div class="metric-card-sub">${totalNoise > 35 ? 'Отключите старую историю' : 'Оптимальный объём'}</div></div>
      `;
    }

    faultPills.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFault = btn.dataset.fault35;
        faultPills.forEach((b) => b.classList.toggle('active', b === btn));
        renderContextLab();
      });
    });
    renderContextLab();

    /* 3. Notes, Accordions, Checklists */
    const openNotesBtn = rootEl.querySelector('#openNotesPractice35');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 4. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer35'), rootEl.querySelector('#quizReset35'), [
      {
        q: '1. Модель собирает ответ 14 секунд, обращаясь к CRM и базе знаний. Что лучше всего показать пользователю в первые 500 мс?',
        options: [
          'Пустой экран до полной готовности, чтобы не отвлекать внимание.',
          'Сворачиваемую строку прогресса с реальными шагами (Tool Calls) и активную кнопку «Стоп».',
          'Модальное окно «Подождите, идёт загрузка» с блокировкой всей страницы.',
          'Декоративную анимацию бесконечного спиннера без подписей.'
        ],
        answer: 1,
        explanation: 'Быстрый первый сигнал (TTFT) и прозрачные шаги работы инструментов снижают тревогу ожидания и подтверждают, что система реально ищет данные, а не зависла.'
      },
      {
        q: '2. Когда Generative UI (интерактивная таблица, карточки, фильтры) заметно лучше обычного текстового ответа?',
        options: [
          'Когда нужно написать короткое поздравление коллеге.',
          'Когда пользователю нужно сравнить несколько сущностей, отсортировать их и сразу совершить действие по строке.',
          'Всегда, даже для ответа «Да / Нет».',
          'Только на мобильных экранах шире 430px.'
        ],
        answer: 1,
        explanation: 'Структурированные сравнения и списки задач в виде живых компонентов экономят время на ручной перенос данных и позволяют действовать прямо внутри результата.'
      },
      {
        q: '3. Пользователь читает первый абзац длинного ответа, пока снизу продолжают допечатываться токены. Как должен вести себя скролл?',
        options: [
          'Принудительно возвращать экран в самый низ каждые 200 мс.',
          'Остановить автоскролл, как только пользователь прокрутил вверх, и показать кнопку «К концу ответа».',
          'Запретить прокрутку до полного завершения генерации.',
          'Остановить генерацию, если пользователь прокрутил вверх.'
        ],
        answer: 1,
        explanation: 'Принудительный автоскролл мешает читать. Уважение к ручной прокрутке плюс мягкая кнопка возврата вниз — стандарт зрелых стриминговых интерфейсов.'
      },
      {
        q: '4. Что должно произойти при обрыве интернета на 60% потокового ответа?',
        options: [
          'Очистить блок ответа и показать «Ошибка 500».',
          'Сохранить уже сгенерированный фрагмент, объяснить обрыв и дать кнопку «Продолжить».',
          'Автоматически перезагрузить всю вкладку браузера.',
          'Скрыть чат до следующего входа в аккаунт.'
        ],
        answer: 1,
        explanation: 'Уничтожение уже полученного результата — самый болезненный сценарий при долгой генерации. Частичный вывод нужно сохранять и давать ясное продолжение.'
      },
      {
        q: '5. В документе из 5 разделов пользователю не понравился только вывод внизу — он слишком длинный. Какой паттерн итерации оптимален?',
        options: [
          'Попросить пользователя написать новый промпт с нуля в пустом окне.',
          'Точечная правка выделенного блока (ползунок длины / кнопка «Короче») с сохранением остальных 4 разделов и версий.',
          'Полная перегенерация всего документа, включая таблицу и графики.',
          'Запретить правку после завершения генерации.'
        ],
        answer: 1,
        explanation: 'Точечная итерация сохраняет удачную часть работы и экономит и время пользователя, и стоимость токенов.'
      },
      {
        q: '6. Зачем показывать панель прикреплённых источников (Context Chips) рядом с полем запроса?',
        options: [
          'Чтобы экран выглядел более техническим и сложным.',
          'Чтобы пользователь точно знал, на какие файлы и память опирается модель, и мог в один клик убрать устаревший источник.',
          'Чтобы увеличить высоту шапки на 80 пикселей.',
          'Это нужно только разработчикам для отладки.'
        ],
        answer: 1,
        explanation: 'Прозрачность контекста защищает от скрытых ошибок, когда модель опирается на старую переписку или неактуальный файл, о котором пользователь уже забыл.'
      }
    ]);
  }
};
