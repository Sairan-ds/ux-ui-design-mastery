window.UX_LESSONS['05-product-discovery-jtbd'] = {
  lead: 'Большинство слабых интерфейсов проваливаются ещё до открытия Figma — команда решает выдуманную проблему. Разбираем, как заменить картонные персоны на Jobs-to-be-Done, считать силы переключения и раскладывать продуктовую метрику в Opportunity Solution Tree.',
  html: `
    <section class="lesson-section">
      <h2 id="persona-vs-jtbd-05">Почему «Мария, 28 лет, любит кофе» не помогает проектировать интерфейс</h2>
      <p>В учебниках десятилетней давности любой проект начинали с демографической персоны: стоковое фото, возраст, город, зарплата и строка «любит путешествовать и утренний латте». На практике эта карточка висит в углу доски Miro и никак не подсказывает, какую кнопку убрать с экрана и почему люди бросают оплату.</p>
      <p>Причина простая: <strong>демография почти не объясняет поведение в момент выбора</strong>. Два человека одного возраста, дохода и пола могут покупать один и тот же сервис по противоположным причинам — и один и тот же человек в 8 утра в метро и в 22:00 дома на диване ведёт себя как два разных пользователя.</p>

      <div class="widget-card" id="personaCompareWidget05">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение: Персона-пустышка vs JTBD-карточка</div>
            <div class="widget-subtitle">Переключайте домен и формат, чтобы увидеть разницу в дизайн-решениях</div>
          </div>
          <div class="pill-toggle-group" id="personaDomainGroup05">
            <button type="button" class="pill-toggle active" data-domain="delivery">Доставка еды</button>
            <button type="button" class="pill-toggle" data-domain="fintech">Учёт финансов</button>
            <button type="button" class="pill-toggle" data-domain="b2b">B2B-календарь</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="personaModeTabs05" role="tablist">
            <button type="button" class="tab-btn active" data-mode="persona">Персона-пустышка (демография)</button>
            <button type="button" class="tab-btn" data-mode="jtbd">JTBD-карточка (контекст и работа)</button>
          </div>
          <div class="studio-canvas" id="personaStage05"></div>
          <div class="metrics-strip" id="personaMetrics05"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Когда сегментация пользователей всё же нужна</div>
        <p>Отказ от картонных персон не означает, что все пользователи одинаковые. Роли и сегменты критичны там, где различаются <strong>права доступа, частота работы и цена ошибки</strong>: например, «новый покупатель без карты» против «постоянного клиента с сохранённым адресом» или «логист на смене» против «руководителя отдела». Опирайтесь на поведенческие сегменты и контекст задачи, а не на выдуманные хобби.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="jtbd-anatomy-05">Анатомия Jobs-to-be-Done и четыре силы прогресса</h2>
      <p>Подход Jobs-to-be-Done (Клейтон Кристенсен, Боб Моэста, Алан Клемент) предлагает смотреть на продукт глазами человека, который «нанимает» решение для перехода из неудобного текущего состояния в более спокойное, быстрое или предсказуемое будущее. У каждой работы три слоя — и если закрыть только первый, интерфейс будет проигрывать конкурентам.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Измерение работы</th>
              <th>На какой вопрос отвечает</th>
              <th>Пример (онлайн-бухгалтерия для ИП)</th>
              <th>Следствие для UI/UX</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Функциональное</strong></td>
              <td>Какую измеримую задачу нужно закрыть?</td>
              <td>Рассчитать налог за квартал и отправить платёж за 10 минут без формул в Excel.</td>
              <td>Автозагрузка выписки из банка, готовая сумма к оплате, кнопка «Сформировать платёжку».</td>
            </tr>
            <tr>
              <td><strong>Эмоциональное</strong></td>
              <td>Что человек хочет чувствовать (или перестать чувствовать)?</td>
              <td>Перестать бояться штрафа, блокировки счёта и пропущенного срока.</td>
              <td>Чёткий статус «До 25 апреля всё оплачено», прозрачная расшифровка расчёта, календарь без тревожного красного шума.</td>
            </tr>
            <tr>
              <td><strong>Социальное</strong></td>
              <td>Как человек хочет выглядеть в глазах других?</td>
              <td>Выглядеть перед клиентами и партнёрами аккуратным бизнесом, а не хаотичным фрилансером.</td>
              <td>Чистые счета и акты в PDF с логотипом компании, быстрая отправка ссылки контрагенту.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Даже сильная функциональная ценность не заставит человека сменить привычный инструмент. По модели Боба Моэсты в момент выбора работают четыре силы: две толкают к новому (<strong>Push</strong> текущей боли и <strong>Pull</strong> притяжения новинки), а две удерживают на месте (<strong>Anxiety</strong> — страх нового и <strong>Habit</strong> — сила привычки). Переключение случается, только когда <code>Push + Pull &gt; Anxiety + Habit</code>.</p>

      <div class="widget-card" id="jtbdBuilderWidget05">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор JTBD + симулятор 4 сил переключения</div>
            <div class="widget-subtitle">Соберите формулировку «Когда… я хочу… чтобы…» и проверьте, переключится ли человек</div>
          </div>
          <span class="badge badge-accent">Интерактивная лаборатория</span>
        </div>
        <div class="widget-body">
          <div style="margin-bottom:14px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:6px;">1. Выберите ситуацию-триггер (Когда…)</div>
            <div class="pill-toggle-group" id="jtbdWhenGroup05"></div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:6px;">2. Выберите мотивацию (Я хочу…)</div>
            <div class="pill-toggle-group" id="jtbdWantGroup05"></div>
          </div>

          <div style="margin-bottom:16px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:6px;">3. Выберите желаемый результат (Чтобы…)</div>
            <div class="pill-toggle-group" id="jtbdSoGroup05"></div>
          </div>

          <div class="studio-canvas" id="jtbdPreview05" style="margin-bottom:18px;"></div>

          <div style="font-size:13px; font-weight:750; margin-bottom:10px;">Баланс четырёх сил переключения (подвиньте ползунки)</div>
          <div class="controls-grid">
            <div class="control-group">
              <label class="control-label" for="forcePush05"><span>Push (боль текущего)</span><span class="control-value" id="forcePushVal05">7 / 10</span></label>
              <input type="range" id="forcePush05" min="1" max="10" value="7" />
            </div>
            <div class="control-group">
              <label class="control-label" for="forcePull05"><span>Pull (притяжение нового)</span><span class="control-value" id="forcePullVal05">6 / 10</span></label>
              <input type="range" id="forcePull05" min="1" max="10" value="6" />
            </div>
            <div class="control-group">
              <label class="control-label" for="forceAnxiety05"><span>Anxiety (тревога и риски)</span><span class="control-value" id="forceAnxietyVal05">7 / 10</span></label>
              <input type="range" id="forceAnxiety05" min="1" max="10" value="7" />
            </div>
            <div class="control-group">
              <label class="control-label" for="forceHabit05"><span>Habit (инерция привычки)</span><span class="control-value" id="forceHabitVal05">5 / 10</span></label>
              <input type="range" id="forceHabit05" min="1" max="10" value="5" />
            </div>
          </div>

          <div class="metrics-strip" id="forcesMetrics05"></div>
          <div class="level-verdict" id="forcesAdvice05"></div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Типичная ошибка в JTBD: прятать готовое решение внутри мотивации</div>
        <p>Фраза <em>«Когда я планирую отпуск, я хочу получить AI-чат с подбором отелей, чтобы быстрее выбрать жильё»</em> — плохая JTBD. Вы заранее зафиксировали форму решения («AI-чат») и закрыли глаза на фильтры, карты, подборки и сравнение цен. Чистая формулировка не называет UI-элемент: <em>«я хочу за 10 минут сравнить варианты по реальным отзывам и итоговой цене со сборами»</em>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ost-tree-05">Opportunity Solution Tree (Teresa Torres): путь от метрики к проверке гипотез</h2>
      <p>В сильных продуктовых командах Product Discovery идёт непрерывно (Continuous Discovery), а не раз в полгода перед большим редизайном. Тереза Торрес предложила простой визуальный каркас — <strong>Opportunity Solution Tree (OST)</strong>. Он не даёт команде влюбиться в первую же фичу из чата и связывает каждую кнопку в макете с измеримой целью.</p>
      <p>Дерево строится сверху вниз в четыре уровня: <strong>Outcome</strong> (одна продуктовая метрика) → <strong>Opportunities</strong> (боли, потребности и желания, добытые из живых интервью) → <strong>Solutions</strong> (несколько разных идей под каждую возможность) → <strong>Assumption Tests</strong> (дешёвые эксперименты, проверяющие самый опасный риск за 1–2 дня). Кликайте по веткам дерева ниже.</p>

      <div class="widget-card" id="ostWidget05">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивное Дерево возможностей (OST)</div>
            <div class="widget-subtitle">Кейс: снизить отток на первом экране онбординга B2B-трекера задач с 48% до 30%</div>
          </div>
          <span class="badge badge-emerald">Continuous Discovery</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="ostCanvas05"></div>
          <div class="timeline-detail" id="ostDetail05" style="margin-top:16px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="risk-prioritization-05">Четыре продуктовых риска и ловушки Discovery</h2>
      <p>После того как в дереве появились решения, нельзя тащить их в разработку по принципу «кто громче защитил идею на созвоне». Марти Каган делит риск любой продуктовой гипотезы на четыре категории. Сильный дизайнер проверяет самые дорогие допущения до того, как инженер напишет первую строчку продакшен-кода.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип риска</th>
              <th>Главный вопрос</th>
              <th>Кто держит фокус</th>
              <th>Как дёшево проверить за 1–3 дня</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ценность (Value)</strong></td>
              <td>Нужно ли это людям настолько, чтобы потратить время или деньги?</td>
              <td>PM + Product Designer</td>
              <td>Тест «ложной двери» (Fake Door), кликабельный прототип на интервью, разбор прошлых трат и обходных путей.</td>
            </tr>
            <tr>
              <td><strong>Удобство (Usability)</strong></td>
              <td>Сможет ли человек разобраться и дойти до цели без подсказок?</td>
              <td>Product Designer</td>
              <td>5 коротких юзабилити-сессий на прототипе в Figma или в живом коде (v0 / HTML).</td>
            </tr>
            <tr>
              <td><strong>Реализуемость (Feasibility)</strong></td>
              <td>Хватит ли данных, времени, API и производительности команды?</td>
              <td>Tech Lead / Инженеры</td>
              <td>Технический спайк (1–2 дня), проверка контрактов API и ограничений latency на реальных данных.</td>
            </tr>
            <tr>
              <td><strong>Бизнес (Viability)</strong></td>
              <td>Сходится ли экономика, маркетинг, поддержка и юридические нормы?</td>
              <td>PM + Бизнес / Юристы</td>
              <td>Расчёт юнит-экономики, сверка с комплаенсом, оценка нагрузки на колл-центр и возвраты.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="accordion" id="discoveryTrapsAcc05">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Переодевать готовые фичи в «возможности» внутри OST</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если на уровне возможностей написано «Нет тёмной темы» или «Не хватает кнопки экспорта в CSV», это замаскированные решения. Возможность формулируется на языке боли человека: «Мне тяжело читать отчёты вечером в дороге» или «Я каждую пятницу вручную переписываю цифры в таблицу для финансового директора». Тогда открывается 3–4 разных способа закрыть проблему.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Сравнивать только одно решение против «ничего не делать»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда на столе лежит один вариант, команда спорит «нравится / не нравится». Привычка Терезы Торрес «Compare and Contrast» требует приносить минимум три разных решения на одну возможность. Так исчезает привязанность к первому черновику и сразу видны компромиссы по стоимости разработки.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Застревать в бесконечном «анализ-параличе» Discovery</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Цель Discovery — не достичь 100% уверенности (её не бывает), а быстро убрать самые опасные слепые зоны. Для обратимого решения (текст кнопки, порядок полей, мелкий шаг онбординга) дешевле запустить A/B-тест или выкатить под фичефлагом, чем три недели спорить в Miro.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Проводить Discovery в одиночку без инженера и PM</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда дизайнер один ходит на интервью и потом пересказывает их команде на презентации, половина контекста теряется, а разработчики воспринимают задачу как спуск сверху. Продуктовое трио (PM + Designer + Tech Lead) вместе слушает хотя бы 1–2 записи в неделю и вместе строит дерево возможностей.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-05">Практическое задание: соберите Opportunity Solution Tree</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 05 · 35–45 минут</div>
        <h3 style="margin-top:0;">Разложите продуктовую метрику в дерево возможностей и проверьте главный риск</h3>
        <p>Выберите реальную проблему знакомого сервиса (например: отток на первом экране онбординга, брошенные корзины при выборе доставки или низкий возврат в трекер привычек на 7-й день). Откройте заметки курса (<kbd>N</kbd>) или пустой фрейм в Figma/FigJam и пройдите чек-лист ниже.</p>

        <ul class="checklist" data-checklist-id="l05-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Зафиксирована одна измеримая целевая метрика (Outcome) с текущим и желаемым значением.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Написана 1 сильная JTBD-формулировка («Когда… я хочу… чтобы…») без упоминания конкретных кнопок или фич.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Выделены 3 отдельные ветки возможностей (боли/потребности) и разложены 4 силы переключения (Push, Pull, Anxiety, Habit).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Для самой приоритетной ветки предложены минимум 3 разных решения, а не одно.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Определено самое опасное допущение (Ценность, Удобство, Реализуемость или Бизнес) и описан тест за 1–2 дня без полной разработки.</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice05">Открыть конспект для дерева OST</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-05">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 05</div>
            <div class="widget-subtitle">Проверьте умение отличать проблему от решения и выбирать точный эксперимент</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset05">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer05"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Persona vs JTBD Widget */
    const personaCases = {
      delivery: {
        persona: {
          title: 'Анна, 29 лет · Маркетолог · Москва',
          tags: ['Доход 160 000 ₽', 'iPhone 15', 'Любит пилатес и спешелти-кофе'],
          bio: 'Живёт в центре, ценит эстетику и эко-упаковку, часто заказывает еду, подписана на 15 лайфстайл-каналов.',
          designTrap: 'Команда начинает обсуждать пастельные иллюстрации, сторис с рецептами и «эко-бейдж», хотя причина брошенных корзин — непредсказуемое время доставки.',
          metrics: [
            { label: 'Решения для UI', val: 'Размыты', sub: 'Непонятно, что убрать с чекаута', col: 'var(--rose)' },
            { label: 'Контекст момента', val: 'Нет', sub: 'Не видно, где и зачем открыт экран', col: 'var(--rose)' },
            { label: 'Риск ложной фичи', val: 'Высокий', sub: 'Делаем «красиво» вместо быстро', col: 'var(--amber)' }
          ]
        },
        jtbd: {
          title: 'Работа: «Накормить себя между созвонами за 35 минут без срыва встречи»',
          tags: ['Триггер: 13:15, до следующего звонка 45 мин', 'Функция: уложиться в окно', 'Эмоция: не опоздать и не остаться голодным'],
          bio: 'Человек открывает приложение одной рукой, у него 2 минуты на выбор. Ему не важен каталог из 400 ресторанов — критичны реальное время доставки до двери и быстрый повтор проверенного заказа.',
          designTrap: 'Интерфейс сразу меняется: на первом экране появляются блок «Привезут за 25–30 мин», кнопка «Повторить прошлый обед в 1 тап» и честный интервал с запасом вместо обманчивых «от 15 минут».',
          metrics: [
            { label: 'Решения для UI', val: 'Точные', sub: 'Повтор заказа + фильтр по времени', col: 'var(--emerald)' },
            { label: 'Контекст момента', val: 'Ясный', sub: 'Спешка, одна рука, страх опоздания', col: 'var(--emerald)' },
            { label: 'Связь с метрикой', val: 'Прямая', sub: 'Время до чекаута и повторный заказ', col: 'var(--emerald)' }
          ]
        }
      },
      fintech: {
        persona: {
          title: 'Дмитрий, 34 года · Разработчик · Казань',
          tags: ['Доход 280 000 ₽', 'Женат', 'Увлекается бегом и гаджетами'],
          bio: 'Технологичный пользователь, любит графики и тёмную тему, хочет грамотно распоряжаться личным бюджетом.',
          designTrap: 'Дизайнеры рисуют сложный дашборд с 12 круговыми диаграммами и ручным вводом каждой покупки — а 70% людей бросают приложение на пятый день.',
          metrics: [
            { label: 'Решения для UI', val: 'Перегруз', sub: 'Сразу рисуем сложную аналитику', col: 'var(--rose)' },
            { label: 'Причина оттока', val: 'Скрыта', sub: 'Не учтён барьер ручного ввода', col: 'var(--rose)' },
            { label: 'Риск ложной фичи', val: 'Высокий', sub: 'Тёмная тема не спасёт удержание', col: 'var(--amber)' }
          ]
        },
        jtbd: {
          title: 'Работа: «Понять в конце месяца, куда утекла зарплата, не тратя по 10 минут каждый вечер»',
          tags: ['Триггер: 25-е число, на карте меньше ожидаемого', 'Боль: стыд и раздражение от ручного ввода', 'Конкурент: заметки и банковская выписка'],
          bio: 'Людям не нужен «учёт ради учёта». Им нужен короткий ответ раз в неделю: какие 3 категории выросли, какие регулярные подписки списались и сколько безопасно тратить до зарплаты.',
          designTrap: 'Фокус смещается на автоимпорт операций, детектор скрытых подписок и один главный экран «Свободный остаток на день» вместо 40 категорий ручного ввода.',
          metrics: [
            { label: 'Решения для UI', val: 'Фокусные', sub: 'Автоимпорт + свободный остаток', col: 'var(--emerald)' },
            { label: 'Барьер привычки', val: 'Снят', sub: 'Ноль ручного ввода каждый день', col: 'var(--emerald)' },
            { label: 'Связь с метрикой', val: 'Прямая', sub: 'Удержание на 14-й и 30-й день', col: 'var(--emerald)' }
          ]
        }
      },
      b2b: {
        persona: {
          title: 'Ольга, 37 лет · Руководитель отдела продаж',
          tags: ['Опыт 10 лет', 'Целеустремлённая', 'Читает бизнес-книги'],
          bio: 'Отвечает за выполнение плана командой из 14 менеджеров, работает в офисе и в командировках, ценит эффективность.',
          designTrap: 'Фраза «ценит эффективность» подходит к любому продукту на планете. Команда добавляет ещё одну вкладку с общими настройками календаря.',
          metrics: [
            { label: 'Решения для UI', val: 'Общие слова', sub: '«Удобно и эффективно» ни о чём', col: 'var(--rose)' },
            { label: 'Реальные конфликты', val: 'Не видны', sub: 'Непонятен сценарий согласования', col: 'var(--rose)' },
            { label: 'Риск ложной фичи', val: 'Высокий', sub: 'Растёт сложность без пользы', col: 'var(--amber)' }
          ]
        },
        jtbd: {
          title: 'Работа: «Назначить демо клиенту за 1 сообщение без 6 писем “а вам удобно в четверг?”»',
          tags: ['Триггер: клиент созрел на звонок в чате', 'Эмоция: не упустить горячую сделку', 'Социальное: выглядеть организованно'],
          bio: 'Пока менеджер согласовывает слот с техническим инженером и клиентом по почте, интерес остывает. Критично быстро показать общие свободные окна двух сотрудников в часовом поясе клиента.',
          designTrap: 'Проектируем генерацию одноразовой ссылки на коллективный слот (round-robin) с автоопределением часового пояса и мгновенным переносом без регистрации клиента.',
          metrics: [
            { label: 'Решения для UI', val: 'Конкретные', sub: 'Ссылка на слот + авто-таймзона', col: 'var(--emerald)' },
            { label: 'Экономия шагов', val: '6 → 1', sub: 'Одно сообщение вместо переписки', col: 'var(--emerald)' },
            { label: 'Связь с метрикой', val: 'Прямая', sub: 'Конверсия лида в проведённое демо', col: 'var(--emerald)' }
          ]
        }
      }
    };

    let activeDomain05 = 'delivery';
    let activeMode05 = 'persona';
    const stage05 = rootEl.querySelector('#personaStage05');
    const metrics05 = rootEl.querySelector('#personaMetrics05');
    const domainBtns05 = rootEl.querySelectorAll('#personaDomainGroup05 [data-domain]');
    const modeBtns05 = rootEl.querySelectorAll('#personaModeTabs05 [data-mode]');

    function renderPersonaCompare05() {
      if (!stage05 || !metrics05) return;
      const data = personaCases[activeDomain05][activeMode05];
      const isJtbd = activeMode05 === 'jtbd';
      const accentColor = isJtbd ? 'var(--emerald)' : 'var(--rose)';
      const softBg = isJtbd ? 'var(--emerald-soft)' : 'var(--rose-soft)';
      const borderCol = isJtbd ? 'var(--emerald-border)' : 'var(--rose-border)';

      stage05.innerHTML = `
        <div style="background:var(--surface); border:1px solid ${borderCol}; border-radius:12px; padding:18px; box-shadow:var(--shadow-xs);">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
            <strong style="font-size:15.5px; color:var(--text);">${data.title}</strong>
            <span class="badge ${isJtbd ? 'badge-emerald' : 'badge-rose'}">${isJtbd ? 'Рабочий JTBD' : 'Картонная персона'}</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
            ${data.tags.map((t) => `<span style="font-size:12px; padding:3px 9px; border-radius:6px; background:var(--bg-subtle); color:var(--text-secondary); border:1px solid var(--border);">${t}</span>`).join('')}
          </div>
          <p style="margin:0 0 12px; font-size:14px; color:var(--text-secondary);">${data.bio}</p>
          <div style="padding:11px 13px; border-radius:8px; background:${softBg}; border-left:3px solid ${accentColor}; font-size:13.5px; color:var(--text);">
            <strong>${isJtbd ? 'Что это меняет в интерфейсе:' : 'Почему команда попадает в ловушку:'}</strong> ${data.designTrap}
          </div>
        </div>
      `;

      metrics05.innerHTML = data.metrics
        .map(
          (m) => `
          <div class="metric-card">
            <div class="metric-card-label">${m.label}</div>
            <div class="metric-card-val" style="color:${m.col};">${m.val}</div>
            <div class="metric-card-sub">${m.sub}</div>
          </div>`
        )
        .join('');
    }

    domainBtns05.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDomain05 = btn.dataset.domain;
        domainBtns05.forEach((b) => b.classList.toggle('active', b === btn));
        renderPersonaCompare05();
      });
    });

    modeBtns05.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMode05 = btn.dataset.mode;
        modeBtns05.forEach((b) => b.classList.toggle('active', b === btn));
        renderPersonaCompare05();
      });
    });
    renderPersonaCompare05();

    /* 2. JTBD Builder + 4 Forces Simulator */
    const jtbdOptions05 = {
      when: [
        { id: 'w1', label: 'Получил первый крупный платёж как ИП', text: 'я получаю оплату от клиента и приближается конец квартала' },
        { id: 'w2', label: 'Переезжаю с командой в новый трекер', text: 'наша команда выросла до 12 человек и задачи теряются в чатах' },
        { id: 'w3', label: 'Выбираю билет в срочную командировку', text: 'мне нужно срочно купить перелёт и отель за 15 минут до конца рабочего дня' }
      ],
      want: [
        { id: 'm1', label: 'Увидеть точную сумму без расчётов', text: 'за пару минут увидеть готовую сумму и проверить, откуда взялась каждая цифра' },
        { id: 'm2', label: 'Собрать все статусы в одном месте', text: 'перенести текущие задачи без ручного копирования и сразу увидеть, кто чем занят' },
        { id: 'm3', label: 'Сравнить итоговую цену с правилами возврата', text: 'сравнить 3 лучших варианта по честной цене с багажом и условиями обмена' }
      ],
      so: [
        { id: 's1', label: 'Не бояться штрафа и закрыть вопрос', text: 'спокойно закрыть обязательства с первого раза и не возвращаться к бумагам' },
        { id: 's2', label: 'Не дёргать людей в личке каждый час', text: 'перестать тратить утро на микроменеджмент и видеть срывы сроков заранее' },
        { id: 's3', label: 'Успеть согласовать чек с бухгалтерией', text: 'сразу отправить закрывающие документы и не переплачивать из своего кармана' }
      ]
    };

    const jtbdState05 = { when: 0, want: 0, so: 0 };
    const whenGroup05 = rootEl.querySelector('#jtbdWhenGroup05');
    const wantGroup05 = rootEl.querySelector('#jtbdWantGroup05');
    const soGroup05 = rootEl.querySelector('#jtbdSoGroup05');
    const jtbdPreview05 = rootEl.querySelector('#jtbdPreview05');

    function renderJtbdButtons05() {
      const build = (groupEl, list, key) => {
        if (!groupEl) return;
        groupEl.innerHTML = list
          .map((item, idx) => `<button type="button" class="pill-toggle ${jtbdState05[key] === idx ? 'active' : ''}" data-idx="${idx}">${item.label}</button>`)
          .join('');
        groupEl.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            jtbdState05[key] = Number(btn.dataset.idx);
            renderJtbdButtons05();
            renderJtbdStatement05();
          });
        });
      };
      build(whenGroup05, jtbdOptions05.when, 'when');
      build(wantGroup05, jtbdOptions05.want, 'want');
      build(soGroup05, jtbdOptions05.so, 'so');
    }

    function renderJtbdStatement05() {
      if (!jtbdPreview05) return;
      const w = jtbdOptions05.when[jtbdState05.when].text;
      const m = jtbdOptions05.want[jtbdState05.want].text;
      const s = jtbdOptions05.so[jtbdState05.so].text;

      jtbdPreview05.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--accent-border); border-radius:12px; padding:18px;">
          <div class="mono" style="font-size:11px; color:var(--accent); font-weight:700; text-transform:uppercase; margin-bottom:8px;">Готовая JTBD-формулировка</div>
          <div style="font-size:16px; line-height:1.65; color:var(--text);">
            <strong style="color:var(--accent);">Когда</strong> ${w},
            <strong style="color:var(--emerald);">я хочу</strong> ${m},
            <strong style="color:var(--violet);">чтобы</strong> ${s}.
          </div>
          <div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border); display:flex; flex-wrap:wrap; gap:8px; font-size:12px; color:var(--text-secondary);">
            <span class="badge badge-emerald">Без привязки к конкретной фиче</span>
            <span class="badge badge-accent">Есть триггер момента</span>
            <span class="badge badge-violet">Виден критерий успеха</span>
          </div>
        </div>
      `;
    }

    const pushInput05 = rootEl.querySelector('#forcePush05');
    const pullInput05 = rootEl.querySelector('#forcePull05');
    const anxInput05 = rootEl.querySelector('#forceAnxiety05');
    const habInput05 = rootEl.querySelector('#forceHabit05');
    const pushVal05 = rootEl.querySelector('#forcePushVal05');
    const pullVal05 = rootEl.querySelector('#forcePullVal05');
    const anxVal05 = rootEl.querySelector('#forceAnxietyVal05');
    const habVal05 = rootEl.querySelector('#forceHabitVal05');
    const forcesMetrics05 = rootEl.querySelector('#forcesMetrics05');
    const forcesAdvice05 = rootEl.querySelector('#forcesAdvice05');

    function renderForces05() {
      if (!pushInput05 || !forcesMetrics05 || !forcesAdvice05) return;
      const push = Number(pushInput05.value);
      const pull = Number(pullInput05.value);
      const anx = Number(anxInput05.value);
      const hab = Number(habInput05.value);

      if (pushVal05) pushVal05.textContent = `${push} / 10`;
      if (pullVal05) pullVal05.textContent = `${pull} / 10`;
      if (anxVal05) anxVal05.textContent = `${anx} / 10`;
      if (habVal05) habVal05.textContent = `${hab} / 10`;

      const forward = push + pull;
      const resist = anx + hab;
      const delta = forward - resist;

      let verdict = 'Сомневается';
      let verdictCol = 'var(--amber)';
      let advice = '';

      if (delta >= 3) {
        verdict = 'Переключится';
        verdictCol = 'var(--emerald)';
        advice = '<strong>Дизайн-рычаг:</strong> мотивация сильнее страхов. Не ставьте лишние барьеры на старте — дайте короткий путь к первому результату (Time-to-Value до 2 минут), пока импульс свежий.';
      } else if (delta <= -1) {
        verdict = 'Останется на старом';
        verdictCol = 'var(--rose)';
        if (anx >= hab) {
          advice = '<strong>Главный тормоз — тревога (Anxiety = ' + anx + '):</strong> обещания на лендинге не сработают. Снижайте страх ошибки: уберите привязку карты в триале, покажите живую песочницу без регистрации и гарантируйте безопасный откат.';
        } else {
          advice = '<strong>Главный тормоз — привычка (Habit = ' + hab + '):</strong> люди не хотят терять накопленные данные и мышечную память. Спроектируйте импорт из старого инструмента в 1 клик и знакомые шорткаты.';
        }
      } else {
        verdict = 'На грани (отложит)';
        verdictCol = 'var(--amber)';
        advice = '<strong>Дизайн-рычаг:</strong> перевеса почти нет — человек закроет вкладку «на потом». Усильте Pull демонстрацией результата на реальных данных и снимите самый острый страх (' + (anx >= hab ? 'Anxiety' : 'Habit') + ') прямо на экране онбординга.';
      }

      forcesMetrics05.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Тяга к переходу (Push+Pull)</div>
          <div class="metric-card-val" style="color:var(--emerald);">${forward}</div>
          <div class="metric-card-sub">Максимум 20 баллов</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Сопротивление (Anx+Habit)</div>
          <div class="metric-card-val" style="color:var(--rose);">${resist}</div>
          <div class="metric-card-sub">Максимум 20 баллов</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Баланс сил</div>
          <div class="metric-card-val" style="color:${verdictCol};">${delta > 0 ? '+' + delta : delta}</div>
          <div class="metric-card-sub">${verdict}</div>
        </div>
      `;
      forcesAdvice05.innerHTML = advice;
    }

    [pushInput05, pullInput05, anxInput05, habInput05].forEach((inp) => {
      if (inp) inp.addEventListener('input', renderForces05);
    });
    renderJtbdButtons05();
    renderJtbdStatement05();
    renderForces05();

    /* 3. Interactive Opportunity Solution Tree (OST) */
    const ostBranches05 = [
      {
        id: 'opp1',
        oppCode: 'Возможность 01',
        oppTitle: '«Не понимаю, с чего начать на пустом экране»',
        quote: '«Зашёл после регистрации, передо мной пустая таблица и 15 кнопок. Закрыл, решил разобраться на выходных — и забыл». (Респондент R02, 09:14)',
        solutions: [
          {
            id: 's1a',
            title: 'Шаблон рабочего пространства под роль в 1 клик',
            riskType: 'Ценность (Value)',
            riskDesc: 'Шаблон окажется слишком общим, и людям всё равно придётся удалять 20 тестовых карточек вручную.',
            experiment: 'Дать 5 новым пользователям выбор из 3 живых шаблонов в кликабельном прототипе и замерить, сколько из них оставят структуру и добавят свою задачу за 3 минуты.'
          },
          {
            id: 's1b',
            title: 'Интерактивный тур из 8 всплывающих подсказок',
            riskType: 'Удобство (Usability)',
            riskDesc: 'Люди рефлекторно нажимают «Пропустить» на 2-м шаге тултипов и ничего не запоминают.',
            experiment: 'Проверить аналитику прошлых туров и прогнать 5 коридорных тестов: почти всегда пошаговый тур проигрывает живому стартовому шаблону.'
          }
        ]
      },
      {
        id: 'opp2',
        oppCode: 'Возможность 02',
        oppTitle: '«Страшно звать коллег, пока доска пустая»',
        quote: '«Экран сразу требует ввести 5 email команды. Я сам ещё не понял, норм сервис или нет, зачем мне спамить коллегам?» (Респондент R05, 14:40)',
        solutions: [
          {
            id: 's2a',
            title: 'Отложить шаг инвайта до создания первой задачи',
            riskType: 'Бизнес (Viability)',
            riskDesc: 'В краткосроке может упасть число отправленных инвайтов на первом шаге, но вырастет доля команд, реально начавших работу.',
            experiment: 'A/B-тест на 20% новых регистраций: убрать обязательный экран инвайта и перенести приглашение в контекстный момент «Назначить исполнителя».'
          },
          {
            id: 's2b',
            title: 'Режим «Личная песочница» + демо-коллега',
            riskType: 'Реализуемость (Feasibility)',
            riskDesc: 'Нужно аккуратно отделить тестовые данные от реальных, чтобы демо-карточки не попали в отчёты компании.',
            experiment: 'Технический спайк на 1 день с фронтом и бэком + проверка прототипа: понимают ли люди, как одной кнопкой очистить демо-данные.'
          }
        ]
      },
      {
        id: 'opp3',
        oppCode: 'Возможность 03',
        oppTitle: '«Слишком долго переносить старые задачи из Trello/Excel»',
        quote: '«У нас 140 активных задач в таблице. Увидел, что заводить надо по одной — сразу закрыл вкладку». (Респондент R04, 21:05)',
        solutions: [
          {
            id: 's3a',
            title: 'Импорт CSV / вставка таблицы через Ctrl+V с авторазметкой',
            riskType: 'Реализуемость + Удобство',
            riskDesc: 'Грязные колонки в реальных таблицах клиентов сломают парсер и выдадут ошибку без объяснения.',
            experiment: 'Собрать 10 обезличенных реальных таблиц у клиентов, прогнать через быстрый парсер на прототипе и проверить экран сопоставления колонок на 5 людях.'
          },
          {
            id: 's3b',
            title: 'Консьерж-перенос за 2 часа для команд от 10 человек',
            riskType: 'Бизнес (Viability)',
            riskDesc: 'Ручной перенос не масштабируется на мелкие тарифы, но может окупиться на годовых B2B-подписках.',
            experiment: 'Поставить кнопку «Перенесём ваши задачи за вас» на экране импорта на 1 неделю (Fake Door / Concierge) и посчитать реальный спрос и конверсию в оплату.'
          }
        ]
      }
    ];

    let selectedOstOpp05 = 0;
    let selectedOstSol05 = 0;
    const ostCanvas05 = rootEl.querySelector('#ostCanvas05');
    const ostDetail05 = rootEl.querySelector('#ostDetail05');

    function renderOst05() {
      if (!ostCanvas05 || !ostDetail05) return;
      const curOpp = ostBranches05[selectedOstOpp05];
      const curSol = curOpp.solutions[selectedOstSol05];

      const oppCardsHtml = ostBranches05
        .map((b, bIdx) => {
          const isOppActive = bIdx === selectedOstOpp05;
          const solsHtml = b.solutions
            .map((s, sIdx) => {
              const isSolActive = isOppActive && sIdx === selectedOstSol05;
              return `
                <button type="button" data-opp="${bIdx}" data-sol="${sIdx}" style="width:100%; text-align:left; padding:9px 10px; border-radius:8px; border:1px solid ${isSolActive ? 'var(--accent)' : 'var(--border)'}; background:${isSolActive ? 'var(--accent-soft)' : 'var(--bg)'}; cursor:pointer; font-size:12.5px; line-height:1.4; color:var(--text); transition:all 0.14s;">
                  <div class="mono" style="font-size:10px; font-weight:700; color:${isSolActive ? 'var(--accent)' : 'var(--text-muted)'}; margin-bottom:2px;">Решение ${bIdx + 1}.${sIdx + 1}</div>
                  <div style="font-weight:${isSolActive ? '700' : '600'};">${s.title}</div>
                </button>
              `;
            })
            .join('');

          return `
            <div style="background:var(--surface); border:1px solid ${isOppActive ? 'var(--emerald)' : 'var(--border)'}; border-radius:12px; padding:12px; display:flex; flex-direction:column; gap:8px; box-shadow:${isOppActive ? 'var(--shadow-sm)' : 'none'};">
              <button type="button" data-opp="${bIdx}" data-sol="0" style="text-align:left; background:transparent; border:none; padding:0; cursor:pointer;">
                <div class="mono" style="font-size:10.5px; font-weight:700; color:${isOppActive ? 'var(--emerald)' : 'var(--text-muted)'};">${b.oppCode}</div>
                <div style="font-size:13.5px; font-weight:750; color:var(--text); margin-top:2px; line-height:1.35;">${b.oppTitle}</div>
              </button>
              <div style="display:flex; flex-direction:column; gap:6px; margin-top:4px; padding-top:8px; border-top:1px dashed var(--border);">
                ${solsHtml}
              </div>
            </div>
          `;
        })
        .join('');

      ostCanvas05.innerHTML = `
        <div style="text-align:center; margin-bottom:14px;">
          <div style="display:inline-block; padding:10px 18px; border-radius:10px; background:var(--accent); color:#fff; font-weight:750; font-size:13.5px; box-shadow:var(--shadow-xs);">
            Outcome: снизить отток на 1-м экране онбординга с 48% до 30%
          </div>
          <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">Нажмите на любую возможность или решение ниже, чтобы увидеть цитату, риск и эксперимент</div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px;">
          ${oppCardsHtml}
        </div>
      `;

      ostDetail05.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="font-size:15.5px;">${curOpp.oppCode} → ${curSol.title}</strong>
          <span class="badge badge-amber">Главный риск: ${curSol.riskType}</span>
        </div>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Сигнал из интервью:</strong> <span style="color:var(--text-secondary);">${curOpp.quote}</span></p>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Опасное допущение:</strong> <span style="color:var(--rose);">${curSol.riskDesc}</span></p>
        <p style="margin:0; font-size:14px;"><strong>Проверка за 1–2 дня (Assumption Test):</strong> <span style="color:var(--emerald); font-weight:600;">${curSol.experiment}</span></p>
      `;

      ostCanvas05.querySelectorAll('button[data-opp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedOstOpp05 = Number(btn.dataset.opp);
          selectedOstSol05 = Number(btn.dataset.sol);
          renderOst05();
        });
      });
    }
    renderOst05();

    /* 4. Accordions & Checklists */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    const notesBtn05 = rootEl.querySelector('#openNotesFromPractice05');
    if (notesBtn05) {
      notesBtn05.addEventListener('click', () => helpers.openNotes());
    }

    /* 5. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer05'),
      rootEl.querySelector('#quizReset05'),
      [
        {
          q: '1. Команда маркетинга передала вам персону: «Игорь, 32 года, менеджер, ездит на кроссовере, любит подкасты». Почему на неё опасно опираться при переработке чекаута?',
          options: [
            'Потому что не указан знак зодиака и семейное положение',
            'Потому что демография и хобби не объясняют контекст выбора, страхи и цель человека в момент оплаты',
            'Потому что персоны запрещены в современных B2C-продуктах',
            'Потому что для чекаута достаточно посмотреть на макет конкурента'
          ],
          answer: 1,
          explanation: 'Интерфейсные решения зависят от контекста ситуации, барьеров и желаемого прогресса (JTBD), а не от выдуманных увлечений.'
        },
        {
          q: '2. Какая из формулировок JTBD написана чисто — без подмены проблемы готовым решением?',
          options: [
            '«Когда я веду бюджет, я хочу виджет с круговой диаграммой, чтобы видеть расходы»',
            '«Когда я планирую поездку, я хочу нажать на кнопку AI-помощника, чтобы он выбрал отель»',
            '«Когда приходит конец месяца, я хочу за 2 минуты увидеть, на какие категории ушли лишние деньги, чтобы не уйти в минус до следующей зарплаты»',
            '«Когда я открываю сайт, я хочу современный минималистичный интерфейс»'
          ],
          answer: 2,
          explanation: 'Третий вариант описывает триггер, измеримую мотивацию и результат, не диктуя заранее конкретный UI-виджет или технологию.'
        },
        {
          q: '3. По данным интервью у пользователей сильная боль от старого сервиса (Push = 8), им нравится ваш продукт (Pull = 7), но они боятся потерять базу клиентов при переезде (Anxiety = 9) и привыкли к старым горячим клавишам (Habit = 7). Что сработает сильнее всего?',
          options: [
            'Добавить ещё 3 баннера со скидкой 10% на главную страницу',
            'Снизить Anxiety и Habit: сделать безопасный импорт с предпросмотром, песочницу без удаления старых данных и привычные шорткаты',
            'Перерисовать логотип и иллюстрации на странице регистрации',
            'Обязать пользователей смотреть 5-минутный видеоурок при первом входе'
          ],
          answer: 1,
          explanation: 'Push + Pull (15) меньше, чем Anxiety + Habit (16). Пока вы не снимете страх потери данных и барьер переезда, скидки и баннеры почти не сдвинут конверсию.'
        },
        {
          q: '4. В Opportunity Solution Tree вы сформулировали ветку «Пользователям нужен экспорт в PDF». Что с ней не так?',
          options: [
            'Экспорт в PDF слишком сложен для фронтенда',
            'Это решение, замаскированное под возможность; нужно выяснить, какую боль человек решает этим PDF (например, отчёт для руководителя или печать на складе)',
            'В дереве нельзя писать больше трёх слов в одном блоке',
            'Эту ветку нужно перенести на уровень Outcome'
          ],
          answer: 1,
          explanation: 'Если записать «экспорт в PDF» как возможность, команда не узнает, что на самом деле человеку нужна публичная ссылка для бухгалтера или автоотправка раз в неделю.'
        },
        {
          q: '5. Какой из четырёх продуктовых рисков Марти Кагана проверяет юзабилити-тест на кликабельном прототипе?',
          options: [
            'Только риск реализуемости (Feasibility)',
            'Преимущественно риск удобства (Usability) — сможет ли человек понять интерфейс и выполнить задачу',
            'Риск юридического комплаенса и маржинальности',
            'Гарантированный спрос на платную подписку через год'
          ],
          answer: 1,
          explanation: 'Юзабилити-тест показывает, понятен ли интерфейс. То, что человек успешно кликнул кнопку в тесте, ещё не доказывает, что он заплатит за функцию в жизни (Value/Viability).'
        },
        {
          q: '6. Зачем Тереза Торрес рекомендует приносить минимум три разных решения на одну возможность в OST?',
          options: [
            'Чтобы занять дизайнера работой на всю неделю',
            'Чтобы уйти от спора «нравится / не нравится» вокруг первой идеи и сравнить компромиссы по риску и цене разработки',
            'Чтобы отдать разработчикам все три варианта одновременно в продакшен',
            'Потому что в Figma удобно располагать ровно три фрейма в ряд'
          ],
          answer: 1,
          explanation: 'Сравнение нескольких контрастных вариантов (Compare and Contrast) снимает привязанность к первому эскизу и помогает выбрать самое дешёвое и точное решение.'
        }
      ]
    );
  }
};
