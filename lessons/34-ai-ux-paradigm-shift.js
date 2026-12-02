window.UX_LESSONS['34-ai-ux-paradigm-shift'] = {
  lead: 'Первая волна AI-продуктов приклеила пустое окно чата сбоку от любого экрана — и заставила пользователей гадать, что туда писать. Разбираем переход от прямого манипулирования к AI-native паттернам, спектр автономности и границы, за которыми нейросеть только мешает.',
  html: `
    <section class="lesson-section">
      <h2 id="blank-canvas-34">Почему пустой чат-бокс проигрывает встроенному UI</h2>
      <p>В 2023–2024 годах десятки SaaS-продуктов добавили правую панель с полем «Спросите AI о чём угодно» и иконкой звёздочек. Через пару месяцев продуктовые аналитики увидели одну и ту же картину: в первую неделю люди открывают панель из любопытства, а к четвёртой неделе ею пользуются меньше 8% активной аудитории.</p>
      <p>Причина — <strong>проблема чистого листа (Blank Canvas Problem)</strong>. Чтобы получить пользу от чата, человек должен остановиться посреди рабочей задачи, сформулировать скрытые правила своего контекста текстом, угадать возможности модели, проверить длинный ответ и вручную перенести результат обратно в интерфейс. Чат перекладывает проектирование сценария с дизайнера на плечи пользователя.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий</th>
              <th>Детерминированный GUI</th>
              <th>Чат-сайдбар (Blank Canvas)</th>
              <th>AI-native встроенный UI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Способ действия</strong></td>
              <td>Прямое манипулирование: клик, фильтр, перетаскивание.</td>
              <td>Письменное описание намерения с нуля в текстовом поле.</td>
              <td>Контекстный триггер в 1 клик + точечная корректировка.</td>
            </tr>
            <tr>
              <td><strong>Когнитивная нагрузка</strong></td>
              <td>Низкая на типовых задачах, растёт при сотнях настроек.</td>
              <td>Высокая: нужно помнить команды и переносить контекст.</td>
              <td>Низкая: система сама видит открытый экран и предлагает варианты.</td>
            </tr>
            <tr>
              <td><strong>Предсказуемость</strong></td>
              <td>100%: одна кнопка всегда даёт один результат.</td>
              <td>Низкая: формулировка промпта меняет структуру ответа.</td>
              <td>Управляемая: результат приходит в жёсткий UI-шаблон или diff.</td>
            </tr>
            <tr>
              <td><strong>Где сильнее всего</strong></td>
              <td>Точные фильтры, переводы денег, смена статуса, настройки.</td>
              <td>Открытое исследование, брейншторм, редкий нестандартный вопрос.</td>
              <td>Черновики писем, разбор входящих, сводки, массовое обогащение данных.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Сдвиг парадигмы по Якобу Нильсену (Intent-Based Outcome Specification)</div>
        <p>Шестьдесят лет интерфейсы строились на командном управлении: человек шаг за шагом говорил компьютеру, <em>как</em> выполнить задачу. Модели LLM принесли новый слой — описание желаемого <em>результата</em>. Сильный AI-дизайн 2026 года не выбрасывает кнопки ради текста, а скрещивает два мира: модель берёт на себя разбор неструктурированного контекста, а привычный GUI задаёт рамки, ограничения и быстрый контроль.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-chat-vs-native-34">Лаборатория: пустой чат-сайдбар против AI-native экрана</h2>
      <p>Перед вами реальный рабочий экран менеджера B2B-поддержки в CRM. Клиент прислал письмо: просит перенести доставку на среду, уточняет расхождение по счёту <code>#4812</code> и ждёт обновлённый акт. Переключите два подхода и попробуйте решить задачу — сравните число действий и потерю фокуса.</p>

      <div class="widget-card" id="compareWidget34">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение в действии: CRM-почта и обработка запроса клиента</div>
            <div class="widget-subtitle">Выполните задачу в обоих режимах и сравните метрики трения</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-view34="chat">Чат-бокс сбоку</button>
            <button type="button" class="pill-toggle" data-view34="native">AI-native UI</button>
            <button type="button" class="pill-toggle" id="resetLab34">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="crmCanvas34"></div>
          <div class="metrics-strip" id="crmMetrics34"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ai-native-patterns-34">Пять AI-native паттернов без отдельного чата</h2>
      <p>Если убрать боковую панель с перепиской, освобождается место для гораздо более точных механик. В зрелых продуктах вроде Linear, Notion, Figma, Superhuman и GitHub модель прячется прямо в рабочую поверхность:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Паттерн</th>
              <th>Как выглядит в интерфейсе</th>
              <th>Пример из практики</th>
              <th>Риск при плохой реализации</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Контекстные inline-чипы</strong></td>
              <td>2–3 коротких действия прямо под объектом, подобранные по его содержимому.</td>
              <td>Над письмом о встрече появляется чип «Предложить 2 слота из календаря».</td>
              <td>Показ 8 общих чипов подряд превращается в визуальный мусор.</td>
            </tr>
            <tr>
              <td><strong>2. Предзаполнение (Smart Defaults)</strong></td>
              <td>Форма открывается с уже заполненными полями и мягкой подсветкой, что подставила модель.</td>
              <td>При загрузке накладной PDF сразу заполняются ИНН, сумма и дата поставки.</td>
              <td>Нет визуальной метки AI — человек не знает, какое поле перепроверить.</td>
            </tr>
            <tr>
              <td><strong>3. Действие по выделению</strong></td>
              <td>Всплывающая мини-панель над выделенным фрагментом текста, ячейкой или строкой кода.</td>
              <td>Выделили абзац в документе → «Сократить вдвое» или «Превратить в таблицу».</td>
              <td>Перезапись текста без показа diff и возможности откатить правку.</td>
            </tr>
            <tr>
              <td><strong>4. Структурированный холст (Canvas)</strong></td>
              <td>Слева короткая инструкция, справа — живой редактируемый артефакт (документ, таблица, схема).</td>
              <td>Сборка ТЗ или медиаплана, где можно править отдельные блоки вручную и через AI.</td>
              <td>Модель переписывает весь документ заново, стирая ручные правки человека.</td>
            </tr>
            <tr>
              <td><strong>5. Фоновая сортировка (Ambient AI)</strong></td>
              <td>Система размечает, группирует и подсвечивает аномалии до того, как человек открыл экран.</td>
              <td>Входящие тикеты уже разделены на «Срочный сбой оплаты» и «Вопрос по тарифу».</td>
              <td>Тихие ошибки без лога: важный тикет попал в спам, и никто не заметил.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="autonomy-spectrum-34">Спектр автономности: от Assist к Autopilot</h2>
      <p>Главная ошибка при проектировании AI-функций — задать всем задачам одинаковый уровень самостоятельности. Одно дело — предложить три тега для заметки, другое — перевести деньги поставщику или разослать письмо на 15 000 клиентов. Уровень автономности выбирают от <strong>цены ошибки</strong> и <strong>обратимости</strong>.</p>

      <div class="widget-card" id="autonomyWidget34">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор уровня автономности (Assist → Copilot → Autopilot)</div>
            <div class="widget-subtitle">Выберите сценарий продукта и проверьте, какой уровень автономии безопасен</div>
          </div>
          <span class="badge badge-violet" id="autonomyVerdictBadge34">Оценка риска</span>
        </div>
        <div class="widget-body">
          <div class="control-group" style="margin-bottom:14px;">
            <div class="control-label">
              <span>1. Выберите продуктовую задачу</span>
            </div>
            <div class="pill-toggle-group" id="scenarioPills34"></div>
          </div>

          <div class="control-group" style="margin-bottom:16px;">
            <div class="control-label">
              <span>2. Уровень автономности интерфейса</span>
              <span class="control-value" id="autonomyLevelLabel34">Copilot</span>
            </div>
            <input type="range" id="autonomySlider34" min="0" max="3" step="1" value="2" />
            <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--text-muted); margin-top:2px;">
              <span>0 · Ручной + подсказка</span>
              <span>1 · Assist (по клику)</span>
              <span>2 · Copilot (план + аппрув)</span>
              <span>3 · Autopilot (в фоне)</span>
            </div>
          </div>

          <div class="studio-canvas" id="autonomyPreview34"></div>
          <div class="metrics-strip" id="autonomyMetrics34"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="when-no-ai-34">Когда AI вообще не нужен: 5 антипаттернов «наклейки»</h2>
      <p>Признак зрелого продуктового дизайнера — умение отговорить команду от добавления LLM туда, где обычный интерфейс работает за 150 миллисекунд и без вероятностных сбоев. Нажмите на каждый антипаттерн, чтобы увидеть замену.</p>

      <div class="accordion" id="antiPatternsAcc34">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Чат вместо фильтров и сортировки каталога</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Проблема:</strong> чтобы найти кроссовки 42 размера до 12 000 ₽, человеку проще сделать 2 клика по чипам, чем печатать предложение и ждать 4 секунды. <strong>Замена:</strong> оставить быстрые фасетные фильтры, а естественный язык подключить в строку поиска как переводчик запроса в те же видимые чипы фильтров (которые потом можно снять одним кликом).
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Переписывание простой формы в диалог с ботом</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Проблема:</strong> когда бот задаёт 7 вопросов по очереди, пользователь не видит объём анкеты, не может быстро исправить ответ на второй вопрос и тратит в 2 раза больше времени. <strong>Замена:</strong> обычная одноколоночная форма с автозаполнением; AI подключается только если нужно разобрать вставленный кусок текста или загруженный документ.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Расчёты, цены и остатки, сгенерированные моделью</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Проблема:</strong> языковые модели плохо считают арифметику без вызова детерминированного кода и легко округляют налог или скидку «на глаз». <strong>Замена:</strong> расчёты всегда делает формула или бэкенд-инструмент, а интерфейс явно помечает, откуда взята цифра.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Иконка звёздочек без понятного глагола действия</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Проблема:</strong> кнопка «✨ Магия AI» не объясняет, что произойдёт при нажатии: текст удалится, переведётся или отправится клиенту? Пользователи боятся нажимать. <strong>Замена:</strong> конкретный глагол результата — «Сократить до 3 пунктов», «Собрать сводку звонка», «Заполнить поля из PDF».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Принудительный AI-ответ поверх прямого результата</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Проблема:</strong> человек ищет конкретный заказ <code>#4812</code>, а сверху на пол-экрана три секунды крутится генеративная сводка, сдвигая нужную строку вниз (layout shift). <strong>Замена:</strong> точное совпадение показывать мгновенно наверху, а AI-сводку — по запросу или в отдельной неблокирующей карточке сбоку.
          </div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило отбора Staff-дизайнера</div>
        <p>Перед добавлением LLM задайте один вопрос: <strong>«Входные данные здесь структурированы или хаотичны?»</strong> Если на входе чёткие поля и строгие правила (дата, статус, сумма) — побеждает детерминированный UI. Если на входе хаос (письмо, запись звонка, 40 отзывов, фото документа) — AI убирает рутину, переводя хаос обратно в структуру интерфейса.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-34">Практическое задание: встройте AI без чата</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 34 · 35–45 минут</div>
        <h3 style="margin-top:0;">Перепроектируйте один SaaS-экран в AI-native формате</h3>
        <p>Возьмите знакомый рабочий экран (почта, CRM-сделка, трекер задач вроде Jira/Linear или кабинет продавца). Запрещено добавлять боковое окно чата. Встройте AI прямо в поток действий и проверьте себя по чек-листу:</p>
        <ul class="checklist" data-checklist-id="l34-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Определена 1 конкретная задача с неструктурированным входом (письмо, заметки, PDF, отзывы), где AI реально экономит время.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Пользователь запускает помощь максимум за 1–2 клика без написания промпта с нуля (чип, контекстное меню или автозаполнение).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Все AI-кнопки подписаны конкретными глаголами результата вместо размытого «Спросить AI» или одинокой иконки звёздочек.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Выбран и обоснован уровень автономности (Assist / Copilot / Autopilot) исходя из цены ошибки и обратимости действия.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Результат модели ложится в структурированный элемент UI (поля формы, черновик, карточку задачи) с явной пометкой того, что предложил AI.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Названа минимум 1 часть этого же экрана, где AI осознанно НЕ добавляли, потому что обычная кнопка быстрее и надёжнее.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesPractice34">Открыть конспект для разбора</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-34">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 34</div>
            <div class="widget-subtitle">Проверьте умение выбирать AI-native паттерны и уровень автономности</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset34">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer34"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Chat Sidebar vs AI-Native CRM Lab */
    const crmCanvas = rootEl.querySelector('#crmCanvas34');
    const crmMetrics = rootEl.querySelector('#crmMetrics34');
    const viewBtns = rootEl.querySelectorAll('#compareWidget34 [data-view34]');
    const resetLabBtn = rootEl.querySelector('#resetLab34');

    const labState = {
      view: 'chat',
      chatStep: 0, // 0: blank, 1: pasted & typed, 2: got text wall, 3: manually copied
      nativeDone: { reply: false, task: false, invoice: false }
    };

    function renderCrmLab() {
      if (!crmCanvas || !crmMetrics) return;

      const emailBox = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <div>
              <div style="font-weight:750; font-size:13.5px;">Re: Поставка и счёт #4812 — ООО «Вектор»</div>
              <div style="font-size:11.5px; color:var(--text-muted);">От: Е. Морозова · 10:14 · Сделка #904</div>
            </div>
            <span class="badge badge-amber">Ждёт ответа</span>
          </div>
          <p style="margin:0; font-size:13px; color:var(--text-secondary); line-height:1.55;">
            Коллеги, добрый день! Склад не сможет принять машину завтра утром — перенесите, пожалуйста, отгрузку на <strong>среду к 14:00</strong>. И проверьте счёт <strong>#4812</strong>: у нас в договоре сумма 142 000 ₽, а в PDF указано 154 000 ₽. Пришлите корректный акт.
          </p>
        </div>
      `;

      if (labState.view === 'chat') {
        const chatStepsText = [
          `<div style="padding:12px; border-radius:8px; border:1px dashed var(--border-strong); color:var(--text-muted); font-size:12.5px; text-align:center;">
            Пустое окно чата. Модель не видит открытую сделку и биллинг.<br/>Придётся скопировать текст письма и описать, что нужно сделать.
          </div>`,
          `<div style="padding:10px 12px; border-radius:8px; background:var(--accent-soft); border:1px solid var(--accent-border); font-size:12.5px; margin-bottom:8px;">
            <strong>Вы (42 слова вручную):</strong> «Вот письмо клиента Е. Морозовой... Просит перенести доставку на среду 14:00 и пишет про счёт #4812 на 154 000 вместо 142 000. Напиши вежливый ответ и напомни мне создать задачу на склад...»
          </div>`,
          `<div style="padding:10px 12px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:12.5px; margin-bottom:8px; color:var(--text-secondary);">
            <strong>AI-бот:</strong> «Уважаемая Елена! Благодарим за обращение. Мы зафиксировали перенос... Уточните, пожалуйста, в вашей бухгалтерии сумму по счёту #4812, так как у меня нет доступа к биллингу...»
          </div>
          <div style="font-size:11.5px; color:var(--rose);">Ответ шаблонный, сумму пришлось проверять вручную в соседней вкладке, задачу — заводить руками.</div>`,
          `<div style="padding:10px 12px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:12.5px; color:var(--emerald);">
            <strong>Задача закрыта вручную:</strong> вы скопировали ответ, поправили сумму после проверки биллинга, переключились в календарь и создали задачу на среду 14:00.
          </div>`
        ];

        const nextBtnLabel =
          labState.chatStep === 0
            ? 'Шаг 1: Скопировать письмо и написать промпт'
            : labState.chatStep === 1
            ? 'Шаг 2: Получить стену текста от бота'
            : labState.chatStep === 2
            ? 'Шаг 3: Сверить биллинг и перенести всё руками'
            : 'Сценарий завершён (нажмите «Сбросить»)';

        crmCanvas.innerHTML = `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:14px; align-items:start;">
            <div>
              <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">Рабочая область CRM</div>
              ${emailBox}
            </div>
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="font-weight:750; font-size:13px;">✨ AI Чат-ассистент</span>
                <span class="badge">Шаг ${labState.chatStep} / 3</span>
              </div>
              <div style="min-height:112px; margin-bottom:10px;">
                ${chatStepsText.slice(0, labState.chatStep + 1).slice(-2).join('')}
              </div>
              <button type="button" class="btn btn-sm btn-primary" id="chatNextStep34" style="width:100%;" ${labState.chatStep >= 3 ? 'disabled' : ''}>
                ${nextBtnLabel}
              </button>
            </div>
          </div>
        `;

        const clicks = labState.chatStep * 3;
        const sec = labState.chatStep === 0 ? 0 : labState.chatStep === 1 ? 24 : labState.chatStep === 2 ? 36 : 58;
        crmMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Время на задачу</div><div class="metric-card-val" style="color:var(--rose);">${sec} сек</div><div class="metric-card-sub">Копирование, ввод промпта, сверка</div></div>
          <div class="metric-card"><div class="metric-card-label">Действий / переключений</div><div class="metric-card-val" style="color:var(--rose);">${clicks}</div><div class="metric-card-sub">3 вкладки + ручной перенос</div></div>
          <div class="metric-card"><div class="metric-card-label">Риск ошибки</div><div class="metric-card-val" style="color:var(--amber);">Высокий</div><div class="metric-card-sub">Бот не видит реальный счёт</div></div>
        `;

        const nextBtn = crmCanvas.querySelector('#chatNextStep34');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (labState.chatStep < 3) {
              labState.chatStep += 1;
              renderCrmLab();
            }
          });
        }
      } else {
        const d = labState.nativeDone;
        const doneCount = [d.invoice, d.task, d.reply].filter(Boolean).length;

        crmCanvas.innerHTML = `
          <div style="max-width:640px; margin:0 auto;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
              <span style="font-size:11.5px; font-weight:700; color:var(--accent); text-transform:uppercase;">AI-native контекстная панель · 0 промптов</span>
              <span class="badge ${doneCount === 3 ? 'badge-emerald' : 'badge-accent'}">Выполнено: ${doneCount} / 3</span>
            </div>
            ${emailBox}

            <div style="margin-top:10px; padding:12px 14px; border-radius:10px; background:var(--surface); border:1px solid var(--accent-border);">
              <div style="font-size:12px; font-weight:700; color:var(--text-secondary); margin-bottom:8px;">Контекстные действия (система уже сопоставила письмо со сделкой #904):</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" class="pill-toggle ${d.invoice ? 'active' : ''}" data-native-act="invoice">
                  ${d.invoice ? '✓ Счёт #4812 сверен' : '1. Сверить счёт #4812 с договором'}
                </button>
                <button type="button" class="pill-toggle ${d.task ? 'active' : ''}" data-native-act="task">
                  ${d.task ? '✓ Слот Ср 14:00 создан' : '2. Перенести отгрузку → Ср 14:00'}
                </button>
                <button type="button" class="pill-toggle ${d.reply ? 'active' : ''}" data-native-act="reply">
                  ${d.reply ? '✓ Черновик ответа готов' : '3. Собрать ответ с верным актом'}
                </button>
              </div>

              <div style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
                ${
                  d.invoice
                    ? `<div style="padding:10px 12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px;">
                        <strong>Сверка биллинга (детерминированный запрос):</strong> в счёте #4812 лишняя строка «Экспресс-доставка +12 000 ₽». По договору сумма — <strong>142 000 ₽</strong>. Сформирован исправленный акт <code>#4812-v2.pdf</code>.
                      </div>`
                    : ''
                }
                ${
                  d.task
                    ? `<div style="padding:10px 12px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:12.5px;">
                        <strong>Задача на склад #T-319 создана:</strong> отгрузка по сделке #904 перенесена на <strong>Среду, 14:00</strong>. Ответственный: Склад-Север. <span style="text-decoration:underline; color:var(--accent);">Отменить</span>
                      </div>`
                    : ''
                }
                ${
                  d.reply
                    ? `<div style="padding:10px 12px; border-radius:8px; background:var(--bg); border:1px solid var(--border); font-size:12.5px;">
                        <div style="font-size:11px; font-weight:700; color:var(--accent); margin-bottom:4px;">ЧЕРНОВИК ПИСЬМА (ПРОВЕРЬТЕ ПЕРЕД ОТПРАВКОЙ)</div>
                        «Елена, здравствуйте! Перенесли отгрузку на среду к 14:00. По счёту #4812 нашли ошибку — убрали лишнюю позицию доставки 12 000 ₽. Во вложении обновлённый акт на 142 000 ₽.»
                      </div>`
                    : ''
                }
                ${
                  doneCount === 0
                    ? `<div style="font-size:12px; color:var(--text-muted);">Нажмите на любой чип выше — задача решается внутри экрана без копирования текста в чат.</div>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;

        const sec = doneCount * 3;
        crmMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Время на задачу</div><div class="metric-card-val" style="color:var(--emerald);">${sec} сек</div><div class="metric-card-sub">В ~6 раз быстрее чата</div></div>
          <div class="metric-card"><div class="metric-card-label">Кликов / промптов</div><div class="metric-card-val" style="color:var(--emerald);">${doneCount} / 0</div><div class="metric-card-sub">Контекст подтянут автоматически</div></div>
          <div class="metric-card"><div class="metric-card-label">Контроль человека</div><div class="metric-card-val" style="color:var(--emerald);">100%</div><div class="metric-card-sub">Письмо уходит только после проверки</div></div>
        `;

        crmCanvas.querySelectorAll('[data-native-act]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const key = btn.dataset.nativeAct;
            labState.nativeDone[key] = !labState.nativeDone[key];
            renderCrmLab();
          });
        });
      }
    }

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        labState.view = btn.dataset.view34;
        viewBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCrmLab();
      });
    });

    if (resetLabBtn) {
      resetLabBtn.addEventListener('click', () => {
        labState.chatStep = 0;
        labState.nativeDone = { reply: false, task: false, invoice: false };
        renderCrmLab();
        helpers.showToast('Симулятор сброшен');
      });
    }
    renderCrmLab();

    /* 2. Autonomy Spectrum Calculator */
    const scenarios34 = [
      {
        id: 'tags',
        label: 'Тегирование входящих тикетов',
        risk: 'Низкий',
        reversible: 'Легко откатить',
        ideal: 3,
        idealText: 'Autopilot (в фоне) с возможностью поправить тег в 1 клик',
        uiByLevel: [
          'Человек сам выбирает тег из списка, AI лишь подсвечивает частые — слишком медленно для 500 тикетов в день.',
          'Менеджер жмёт «Подобрать теги» в каждом тикете — лишний ручной клик при нулевом риске.',
          'Агент предлагает теги и ждёт подтверждения каждого тикета — создаёт усталость от кликов (approval fatigue).',
          'Оптимум: тикеты размечаются в фоне автоматически, спорные (<75% уверенности) помечаются жёлтой точкой для быстрой правки.'
        ]
      },
      {
        id: 'reply',
        label: 'Черновик ответа VIP-клиенту',
        risk: 'Средний',
        reversible: 'Письмо нельзя отозвать',
        ideal: 1,
        idealText: 'Assist: готовый черновик по клику, отправка строго вручную',
        uiByLevel: [
          'Человек пишет письмо с нуля — теряет 4 минуты на поиск деталей сделки.',
          'Оптимум: в поле ответа лежит готовый черновик с подсветкой фактов из CRM, человек читает и жмёт «Отправить».',
          'Допустимо для типовых писем, если есть явный превью-экран перед отправкой.',
          'Опасно: одна выдуманная скидка или неверный тон испортят контракт. Автопилот без проверки здесь запрещён.'
        ]
      },
      {
        id: 'budget',
        label: 'Перераспределение бюджета 400 000 ₽',
        risk: 'Критический',
        reversible: 'Частично необратимо',
        ideal: 2,
        idealText: 'Copilot: расчёт плана, diff и явное подтверждение директора',
        uiByLevel: [
          'Ручной расчёт в Excel — высокий шанс пропустить выгорание кампании.',
          'Подсказки в отдельных кампаниях не показывают общую картину перераспределения.',
          'Оптимум: Copilot собирает план переноса, показывает таблицу «Было / Стало», прогноз и ждёт явного аппрува.',
          'Критическая ошибка дизайна: автономное списание бюджета при сбое атрибуции сожжёт деньги за ночь.'
        ]
      },
      {
        id: 'refund',
        label: 'Возврат оплаты 14 900 ₽ на карту',
        risk: 'Высокий',
        reversible: 'Необратимо после клиринга',
        ideal: 2,
        idealText: 'Copilot с жёлтым Checkpoint перед списанием',
        uiByLevel: [
          'Оператор вручную ищет транзакцию в трёх системах — долго и много опечаток.',
          'Assist собирает данные чека, но оператору всё равно делать 4 шага руками.',
          'Оптимум: агент сам проверяет дубль списания и готовит возврат, останавливается на жёлтом барьере «Одобрить возврат 14 900 ₽».',
          'Опасно: уязвимость к промпт-инъекции в тексте жалобы и неконтролируемые финансовые потери.'
        ]
      },
      {
        id: 'sql',
        label: 'Аналитический SQL-запрос (только чтение)',
        risk: 'Низкий (read-only)',
        reversible: 'Без последствий',
        ideal: 2,
        idealText: 'Copilot: автозапуск read-only запроса + показ SQL для проверки логики',
        uiByLevel: [
          'Аналитик пишет весь SQL с нуля даже для типового среза.',
          'Генерация кода без запуска требует лишнего копирования в консоль.',
          'Оптимум: система сразу показывает таблицу + свернутый SQL-запрос, чтобы проверить фильтры и не обмануться на метрике.',
          'Если скрыть сам запрос и показывать только итоговую цифру, легко принять ошибку JOIN за реальный рост выручки.'
        ]
      }
    ];

    const levelNames34 = ['Ручной + подсказка', 'Assist (по клику)', 'Copilot (план + аппрув)', 'Autopilot (в фоне)'];
    const scenarioPills = rootEl.querySelector('#scenarioPills34');
    const autonomySlider = rootEl.querySelector('#autonomySlider34');
    const autonomyLevelLabel = rootEl.querySelector('#autonomyLevelLabel34');
    const autonomyPreview = rootEl.querySelector('#autonomyPreview34');
    const autonomyMetrics = rootEl.querySelector('#autonomyMetrics34');
    const autonomyBadge = rootEl.querySelector('#autonomyVerdictBadge34');

    let selectedScenarioIdx = 0;

    function renderAutonomy() {
      if (!scenarioPills || !autonomySlider || !autonomyPreview || !autonomyMetrics) return;
      const sc = scenarios34[selectedScenarioIdx];
      const lvl = Number(autonomySlider.value);

      scenarioPills.innerHTML = scenarios34
        .map(
          (item, idx) =>
            `<button type="button" class="pill-toggle ${idx === selectedScenarioIdx ? 'active' : ''}" data-sc34="${idx}">${item.label}</button>`
        )
        .join('');

      scenarioPills.querySelectorAll('[data-sc34]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedScenarioIdx = Number(btn.dataset.sc34);
          renderAutonomy();
        });
      });

      if (autonomyLevelLabel) autonomyLevelLabel.textContent = levelNames34[lvl];

      const diff = lvl - sc.ideal;
      let statusColor = 'var(--emerald)';
      let statusLabel = 'Оптимальный баланс';
      let badgeClass = 'badge badge-emerald';
      if (diff > 0) {
        statusColor = 'var(--rose)';
        statusLabel = diff >= 2 ? 'Опасный перекос автономности' : 'Завышенный риск';
        badgeClass = 'badge badge-rose';
      } else if (diff < 0) {
        statusColor = 'var(--amber)';
        statusLabel = 'Слишком много ручного трения';
        badgeClass = 'badge badge-amber';
      }

      if (autonomyBadge) {
        autonomyBadge.className = badgeClass;
        autonomyBadge.textContent = statusLabel;
      }

      autonomyPreview.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <strong style="font-size:14.5px;">${sc.label} → ${levelNames34[lvl]}</strong>
            <span style="font-size:12px; font-weight:700; color:${statusColor};">${statusLabel}</span>
          </div>
          <p style="margin:0 0 12px; font-size:13.5px; color:var(--text-secondary);">${sc.uiByLevel[lvl]}</p>
          <div style="padding:10px 12px; border-radius:8px; background:var(--bg); border-left:3px solid var(--accent); font-size:12.5px;">
            <strong>Рекомендуемый паттерн для этой задачи:</strong> ${sc.idealText}.
          </div>
        </div>
      `;

      const speedScore = ['25%', '55%', '80%', '98%'][lvl];
      const safetyScore = diff > 0 ? (diff >= 2 ? 'Низкая' : 'Средняя') : 'Высокая';
      autonomyMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Цена ошибки</div><div class="metric-card-val">${sc.risk}</div><div class="metric-card-sub">${sc.reversible}</div></div>
        <div class="metric-card"><div class="metric-card-label">Скорость работы</div><div class="metric-card-val">${speedScore}</div><div class="metric-card-sub">При уровне «${levelNames34[lvl].split(' ')[0]}»</div></div>
        <div class="metric-card"><div class="metric-card-label">Безопасность</div><div class="metric-card-val" style="color:${statusColor};">${safetyScore}</div><div class="metric-card-sub">${diff === 0 ? 'Точное попадание' : diff > 0 ? 'Нужен барьер проверки' : 'Можно ускорить'}</div></div>
      `;
    }

    if (autonomySlider) {
      autonomySlider.addEventListener('input', renderAutonomy);
    }
    renderAutonomy();

    /* 3. Notes button, Accordions, Checklists */
    const openNotesBtn = rootEl.querySelector('#openNotesPractice34');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 4. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer34'), rootEl.querySelector('#quizReset34'), [
      {
        q: '1. Почему боковая панель «Спросите AI о чём угодно» в B2B-сервисах часто показывает низкую возвращаемость после первой недели?',
        options: [
          'Потому что современные модели не понимают русский язык в деловой переписке.',
          'Из-за проблемы чистого листа: пользователю нужно самому придумывать промпт, переносить контекст и копировать результат обратно.',
          'Потому что пользователям нравятся только голосовые помощники.',
          'Из-за того, что панель занимает меньше 300px по ширине.'
        ],
        answer: 1,
        explanation: 'Пустой чат перекладывает проектирование сценария на пользователя. Контекстные действия в 1–2 клика внутри рабочего экрана снимают это трение.'
      },
      {
        q: '2. В CRM нужно помочь менеджеру заполнять карточку контрагента из присланного PDF-договора. Какой AI-native паттерн подойдёт лучше всего?',
        options: [
          'Открыть пустой чат и попросить менеджера загрузить файл и написать промпт.',
          'Smart Defaults: распарсить PDF, предзаполнить поля формы и подсветить, что подставил AI для быстрой проверки.',
          'Скрыть поля формы и показывать только текстовый пересказ договора.',
          'Включить Autopilot, который без показа сохраняет реквизиты и сразу подписывает договор.'
        ],
        answer: 1,
        explanation: 'Предзаполнение формы с визуальной пометкой AI-значений экономит 90% времени и оставляет человеку простой контроль точности реквизитов.'
      },
      {
        q: '3. Над кнопкой в редакторе стоит только иконка звёздочек (✨) без подписи. В чём главная проблема с точки зрения UX?',
        options: [
          'Иконка звёздочек нарушает стандарт WCAG 2.2 по цвету.',
          'Она не объясняет, какое именно действие произойдёт при клике, вызывая страх испортить текущий текст.',
          'Такие иконки запрещены в Apple HIG.',
          'Никакой проблемы нет — пользователи уже привыкли к этому символу.'
        ],
        answer: 1,
        explanation: 'Без конкретного глагола («Сократить», «Исправить тон», «Собрать сводку») человек не понимает масштаб и последствия клика.'
      },
      {
        q: '4. Команда хочет заменить 6 фильтров в таблице заказов (статус, дата, сумма, склад) на одно поле AI-чата. Как отреагирует зрелый продуктовый дизайнер?',
        options: [
          'Поддержит идею — чат выглядит современнее и экономит место на экране.',
          'Предложит оставить детерминированные фильтры для быстрой работы, а естественный язык сделать опциональным вводом, который включает те же видимые чипы.',
          'Уберёт таблицу и оставит только текстовые сводки по запросу.',
          'Попросит обучить собственную LLM на базе заказов.'
        ],
        answer: 1,
        explanation: 'Для структурированных данных прямые фильтры быстрее и надёжнее. Если и добавлять ввод на естественном языке, он должен транслироваться в прозрачные видимые фильтры.'
      },
      {
        q: '5. Какой уровень автономности оптимален для задачи «Массовая разметка 800 входящих отзывов по 5 темам для аналитики»?',
        options: [
          'Только вручную — AI нельзя доверять работу с текстами.',
          'Assist по клику на каждом отдельном отзыве.',
          'Autopilot (фоновая разметка) с подсветкой низкой уверенности и возможностью точечно поправить тег.',
          'Copilot с обязательным диалогом подтверждения на каждый отзыв.'
        ],
        answer: 2,
        explanation: 'Цена ошибки одного тега низкая, действие полностью обратимо, а объём большой. Фоновая автоматизация с маркировкой спорных случаев даёт максимум скорости без approval fatigue.'
      },
      {
        q: '6. Какое правило лучше всего помогает решить, нужна ли вообще LLM в конкретном месте интерфейса?',
        options: [
          'Если конкурент добавил AI — нужно добавить такой же блок в следующем спринте.',
          'LLM оправдана там, где на входе неструктурированный хаос (текст, файлы, звук), а для точных расчётов и строгих правил лучше детерминированный UI.',
          'LLM нужна везде, где на экране больше 4 кнопок.',
          'LLM стоит подключать только в платных тарифах Enterprise.'
        ],
        answer: 1,
        explanation: 'Главное преимущество LLM — превращение неструктурированных данных в структуру. Для точных вычислений, статусов и фильтров обычный код быстрее и надёжнее.'
      }
    ]);
  }
};
