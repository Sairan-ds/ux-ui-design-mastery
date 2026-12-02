window.UX_LESSONS['41-product-metrics-heart-funnels'] = {
  lead: 'Редизайн без измеримой цели превращается в вкусовой спор. Разбираем, как связать экран в Figma с выручкой через дерево метрик, фреймворк Google HEART, воронки активации и контрметрики, защищающие продукт от «токсичного роста».',
  html: `
    <section class="lesson-section">
      <h2 id="metrics-tree-41">Дерево метрик: как связать кнопку в интерфейсе с деньгами бизнеса</h2>
      <p>Частая ошибка — пытаться оценивать работу дизайнера напрямую по квартальной выручке. На выручку одновременно влияют реклама, сезонность, цены и работа отдела продаж. С другой стороны, оценка по «красоте» или числу кликов по баннеру оторвана от пользы продукта. Рабочий мост — <strong>дерево метрик</strong> из трёх слоёв:</p>
      <ul>
        <li><strong>Бизнес-метрики (запаздывающие):</strong> MRR/ARR, маржа, LTV/CAC, чистый отток выручки. Они меняются медленно — через недели и месяцы.</li>
        <li><strong>Продуктовые метрики и North Star:</strong> единица доставленной ценности (например, «число команд, завершивших минимум 3 проекта в неделю» или «доля заказов без обращения в поддержку»), Activation Rate, Retention D7/D30.</li>
        <li><strong>UX-метрики (опережающие — на них напрямую влияет дизайн):</strong> доля успешного завершения сценария (Task Success), время до первой ценности (Time-to-Value), частота ошибок в форме (Error Rate), скорость поиска нужного пункта.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Метрика тщеславия (Vanity)</th>
              <th>Почему вводит в заблуждение</th>
              <th>Рабочая метрика (Actionable)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Всего зарегистрированных аккаунтов</td>
              <td>Растёт всегда, даже если 95% людей ушли через минуту и не вернулись.</td>
              <td>Доля новых пользователей, дошедших до первого целевого действия в первые 24 часа (Activation).</td>
            </tr>
            <tr>
              <td>Число просмотров экрана онбординга</td>
              <td>Не показывает, понял ли человек продукт или в панике листал назад.</td>
              <td>Процент завершивших онбординг + Time-to-Value (медианное время до Aha-moment).</td>
            </tr>
            <tr>
              <td>Время, проведённое на странице оплаты</td>
              <td>Рост с 30 секунд до 3 минут обычно означает, что человек застрял в непонятной форме, а не «вовлечён».</td>
              <td>Конверсия чекаута (Checkout Completion) + частота ошибок валидации на поле.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="heart-framework-41">Фреймворк Google HEART и формула Goal → Signal → Metric</h2>
      <p>Исследователи Google (Керри Родден) предложили фреймворк <strong>HEART</strong>, чтобы команды не тонули в сотне графиков, а выбирали 2–3 точные UX-метрики под конкретную задачу. Пять осей HEART: <strong>H</strong>appiness (удовлетворённость), <strong>E</strong>ngagement (глубина вовлечения), <strong>A</strong>doption (освоение новой фичи), <strong>R</strong>etention (возвращаемость) и <strong>T</strong>ask Success (успешность, скорость и безошибочность задачи).</p>
      <p>Главное правило: не берите все пять осей сразу и не начинайте с цифр. Сначала сформулируйте <strong>Цель (Goal)</strong> человеческим языком, затем наблюдаемое поведение (<strong>Signal</strong>) и только в конце — формулу (<strong>Metric</strong>).</p>

      <div class="widget-card" id="heartWidget41">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор матрицы Google HEART: Goal → Signal → Metric</div>
            <div class="widget-subtitle">Выберите тип продукта и ось HEART — получите готовый набор метрик, дизайн-рычаг и контрметрику</div>
          </div>
          <div class="pill-toggle-group" id="heartProductToggle41">
            <button type="button" class="pill-toggle active" data-prod="saas">B2B SaaS</button>
            <button type="button" class="pill-toggle" data-prod="fintech">Финтех / Банк</button>
            <button type="button" class="pill-toggle" data-prod="ecom">Маркетплейс</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="heartAxes41">
            <button type="button" class="timeline-step active" data-axis="H">
              <div class="timeline-step-num">H</div>
              <div class="timeline-step-name">Happiness</div>
            </button>
            <button type="button" class="timeline-step" data-axis="E">
              <div class="timeline-step-num">E</div>
              <div class="timeline-step-name">Engagement</div>
            </button>
            <button type="button" class="timeline-step" data-axis="A">
              <div class="timeline-step-num">A</div>
              <div class="timeline-step-name">Adoption</div>
            </button>
            <button type="button" class="timeline-step" data-axis="R">
              <div class="timeline-step-num">R</div>
              <div class="timeline-step-name">Retention</div>
            </button>
            <button type="button" class="timeline-step" data-axis="T">
              <div class="timeline-step-num">T</div>
              <div class="timeline-step-name">Task Success</div>
            </button>
          </div>

          <div class="timeline-detail" id="heartOutput41"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="funnel-lab-41">Воронка активации, поиск главного рычага и контрметрики</h2>
      <p>Воронка показывает последовательные переходы от первого касания до оплаты. Но у воронки есть математическая особенность: итоговая конверсия равна <strong>произведению</strong> всех шагов. Относительный прирост на узком шаге (например, подъём онбординга с 35% до 45%, то есть +29% относительно базы) часто даёт больше денег, чем попытка выжать ещё пару процентов на уже оптимизированной странице оплаты.</p>
      <p>Ещё опаснее оптимизировать один шаг вслепую — без <strong>контрметрик (Guardrail Metrics)</strong>. Если заставить пользователя привязать карту до того, как он понял пользу сервиса, конверсия Шага 4 на дашборде вырастет. Но через 2 недели взлетят возвраты, жалобы в поддержку и отток, а 6-месячный LTV когорты провалится.</p>

      <div class="widget-card" id="funnelLab41">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой калькулятор воронки активации и контрметрик</div>
            <div class="widget-subtitle">База: 10 000 новых визитов/мес · Чек подписки: 2 500 ₽/мес. Крутите шаги и проверьте эффект агрессивного давления на Шаг 4</div>
          </div>
          <span class="badge badge-accent" id="funnelLeverBadge41">Главный рычаг: Шаг 4</span>
        </div>
        <div class="widget-body">
          <div style="margin-bottom:16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
            <span style="font-size:13px; font-weight:700; color:var(--text-secondary);">Стратегия на шаге оплаты (Шаг 4):</span>
            <div class="pill-toggle-group" id="funnelStrategyToggle41">
              <button type="button" class="pill-toggle active" data-strategy="honest">Честный пейвол после ценности</button>
              <button type="button" class="pill-toggle" data-strategy="aggressive">Агрессивный пейвол (карта сразу + скрытый пропуск)</button>
            </div>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Шаг 1 · Вход / Регистрация</span><span class="control-value" id="fStep1Val41">65%</span></div>
              <input type="range" id="fStep1Range41" min="20" max="90" value="65" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Шаг 2 · Онбординг</span><span class="control-value" id="fStep2Val41">48%</span></div>
              <input type="range" id="fStep2Range41" min="15" max="90" value="48" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Шаг 3 · Первое действие (Aha)</span><span class="control-value" id="fStep3Val41">55%</span></div>
              <input type="range" id="fStep3Range41" min="15" max="90" value="55" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Шаг 4 · Переход к оплате</span><span class="control-value" id="fStep4Val41">18%</span></div>
              <input type="range" id="fStep4Range41" min="5" max="60" value="18" />
            </div>
          </div>

          <div class="studio-canvas">
            <div id="funnelBars41" style="display:flex; flex-direction:column; gap:10px;"></div>
            <div id="funnelInsightBox41" class="level-verdict" style="margin-top:14px;"></div>
          </div>

          <div class="metrics-strip" id="funnelMetrics41"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило «+10 процентных пунктов»</div>
        <p>В воронке, где шаги идут последовательно, добавление +10 п.п. к шагу с <strong>наименьшей текущей конверсией</strong> даёт наибольший относительный прирост всей цепочки. Исключение — если поднятие шага «искусственное» (через давление) и разрушает удержание последующих когорт, что вы только что увидели в переключателе стратегии.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tracking-plan-41">Трекинг-план на этапе макета и 4 ловушки аналитики</h2>
      <p>Если события аналитики не описаны до старта разработки, команда выпускает фичу «вслепую», а потом тратит ещё один спринт на добавление трекинга. Хороший дизайнер прикладывает мини-таблицу событий прямо рядом с ключевыми экранами в Figma по схеме <code>object_action</code> (существительное + глагол в прошедшем времени).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Событие (<code>object_action</code>)</th>
              <th>Триггер в интерфейсе</th>
              <th>Обязательные свойства (properties)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>onboarding_step_viewed</code></td>
              <td>Показ каждого шага мастера настройки</td>
              <td><code>step_number</code>, <code>step_name</code>, <code>entry_source</code></td>
            </tr>
            <tr>
              <td><code>first_project_created</code></td>
              <td>Успешное создание первого рабочего объекта (Aha-moment)</td>
              <td><code>template_used</code>, <code>seconds_since_signup</code> (считает TTV)</td>
            </tr>
            <tr>
              <td><code>checkout_error_shown</code></td>
              <td>Показ ошибки валидации или отказа платежа</td>
              <td><code>field_name</code>, <code>error_code</code>, <code>payment_method</code></td>
            </tr>
            <tr>
              <td><code>subscription_cancel_completed</code></td>
              <td>Подтверждение отмены тарифа</td>
              <td><code>cancel_reason</code>, <code>days_since_payment</code> (сигнал раннего оттока)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 1 · Закон Гудхарта: когда метрика становится самоцелью</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            «Когда показатель становится целью, он перестаёт быть хорошим показателем». Команде поставили KPI «поднять кликабельность пуш-уведомлений» — маркетинг стал слать кликбейт. CTR вырос на 40%, а через месяц 60% пользователей отключили уведомления в настройках iOS. Защита: у любой метрики роста обязательна парная контрметрика (opt-out rate, отписки, жалобы).
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 2 · Смешение когорт («средняя температура по больнице»)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Общая конверсия сайта может выглядеть стабильной, хотя на мобильном Safari после вчерашнего релиза она упала вдвое — просто одновременно вырос десктопный трафик с рассылки. Всегда разрезайте метрики минимум по трём сегментам: платформа (iOS / Android / Desktop Web), новые против вернувшихся, источник трафика.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 3 · Неверный знак метрики в утилитарных сервисах</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            В соцсетях и стримингах рост времени в приложении — победа. В банковском переводе, B2B-логистике или вызове такси цель обратная: человек хочет закрыть задачу как можно быстрее. Уменьшение времени перевода с 45 до 18 секунд — отличный продуктовый результат.
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 4 · Оптимизация без качественного «почему?»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            Воронка показывает, <em>где</em> отвалились 52% пользователей (на Шаге 2 онбординга), но не говорит, <em>почему</em>: им непонятен текст, падает SMS-код или они не готовы вводить ИНН компании. После нахождения узкого места в аналитике открывайте записи сессий и проводите 5 коротких интервью.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-41">Практическое задание: дерево метрик, матрица HEART и трекинг-план</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 41 · 40 минут</div>
        <h3 style="margin-top:0;">Соберите измеримую модель успеха для одного ключевого сценария продукта</h3>
        <p>Выберите продукт (ваш рабочий проект, доставку еды, финтех или B2B SaaS) и опишите на одной странице в Notion/Figma, как вы будете доказывать эффективность своего дизайна после релиза.</p>
        <ul class="checklist" data-checklist-id="l41-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Зафиксировали 1 бизнес-цель, 1 North Star Metric и 3 опережающие UX-метрики, связанные между собой логической цепочкой.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Разобрали 3 релевантные оси Google HEART по схеме Goal → Signal → Metric без пустых vanity-цифр.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Описали 4-шаговую воронку активации и явно определили Aha-moment + способ замера Time-to-Value.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Добавили минимум 2 контрметрики (guardrails), которые остановят раскатку при росте возвратов, ошибок или обращений в поддержку.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Составили трекинг-план из 5 событий в формате <code>object_action</code> с набором свойств (properties) для аналитика и фронтенда.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Указали 3 обязательных разреза сегментации (например: Mobile vs Desktop, новые vs вернувшиеся, тариф).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-41">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по продуктовым метрикам, HEART и воронкам</div>
            <div class="widget-subtitle">Проверьте умение отличать здоровый рост от накрутки цифр</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset41">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer41"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Google HEART Interactive Matrix */
    const heartData = {
      saas: {
        H: {
          goal: 'Команда легко разбирается в инструменте без боли и рекомендует его коллегам.',
          signal: 'Высокие оценки после завершения ключевых сценариев, минимум негатива в тикетах.',
          metric: 'CSAT после настройки первого проекта (≥ 4.4/5) + CES (усилия на задачу ≤ 2/7).',
          lever: 'Сократить пустой экран до 3 стартовых шаблонов и убрать лишние шаги приглашения команды.',
          guardrail: 'Доля ответов «не понял, с чего начать» в микроопросе при закрытии.'
        },
        E: {
          goal: 'Пользователи регулярно возвращаются в рабочее пространство и решают там ежедневные задачи.',
          signal: 'Стабильные сессии, создание и обновление задач, работа с комментариями и фильтрами.',
          metric: 'Доля активных команд, выполняющих ≥ 5 ключевых действий в неделю (WAU/MAU stickiness).',
          lever: 'Горячие клавиши, сохранённые фильтры и быстрый поиск Cmd+K.',
          guardrail: 'Количество «пустых» визитов без целевого действия и число rage clicks.'
        },
        A: {
          goal: 'Пользователи замечают и начинают применять новую функцию (например, AI-отчёт).',
          signal: 'Первый запуск новой функции и повторное использование в течение 14 дней.',
          metric: 'Adoption Rate: % активных аккаунтов, использовавших фичу ≥ 2 раза за 14 дней.',
          lever: 'Контекстная точка входа рядом с таблицей вместо отдельной спрятанной вкладки.',
          guardrail: 'Процент пользователей, отменивших результат AI-отчёта сразу после генерации.'
        },
        R: {
          goal: 'Клиенты остаются в продукте после первого месяца и продлевают подписку.',
          signal: 'Регулярный возврат команды на 7-й и 30-й день, отсутствие массовых отмен.',
          metric: 'Cohort Retention D30 (доля когорты, активной через 30 дней) и Net Revenue Retention.',
          lever: 'Снижение Time-to-Value до < 5 минут и понятные еженедельные дайджесты прогресса.',
          guardrail: 'Доля возвратов (refund rate) в первые 14 дней после списания.'
        },
        T: {
          goal: 'Сотрудник создаёт отчёт или назначает задачу с первого раза без ошибок.',
          signal: 'Быстрое завершение формы, минимум исправлений и отмен.',
          metric: 'Task Success Rate (≥ 92%), медианное Time-on-Task, Form Error Rate (< 4%).',
          lever: 'Одноколоночная форма, умные значения по умолчанию, inline-валидация.',
          guardrail: 'Число обращений в поддержку по теме настройки прав и экспорта.'
        }
      },
      fintech: {
        H: {
          goal: 'Клиент чувствует контроль и безопасность при операциях с деньгами.',
          signal: 'Спокойное завершение переводов без перепроверки статуса в чате поддержки.',
          metric: 'CSAT экрана перевода и доля оценок 4–5 в сторах после обновления.',
          lever: 'Прозрачная разбивка комиссии до нажатия «Перевести» и мгновенный статус платежа.',
          guardrail: 'Обращения в поддержку «где мои деньги / списалось дважды».'
        },
        E: {
          goal: 'Приложение становится основным ежедневным банком клиента.',
          signal: 'Частые входы для проверки баланса, оплат по QR, переводов и анализа трат.',
          metric: 'Среднее число финансовых операций на активного клиента в месяц.',
          lever: 'Быстрые шаблоны регулярных платежей на главном экране.',
          guardrail: 'Случайные ошибочные переводы и отмены в первые 60 секунд.'
        },
        A: {
          goal: 'Держатели карт подключают автоплатежи или накопительные счета.',
          signal: 'Завершённая настройка нового финансового инструмента.',
          metric: '% активных клиентов, открывших накопительный счёт в первые 30 дней после анонса.',
          lever: 'Наглядный калькулятор дохода с реальной суммой вместо мелкой сноски со ставкой.',
          guardrail: 'Закрытие счёта в первые 7 дней (признак навязанного подключения).'
        },
        R: {
          goal: 'Клиент не уводит остаток и зарплату в другой банк.',
          signal: 'Повторяющиеся входящие и исходящие транзакции из месяца в месяц.',
          metric: 'Retention M3 / M6 по транзакционной активности.',
          lever: 'Предсказуемые уведомления о подписках и честный кэшбэк без скрытых лимитов.',
          guardrail: 'Отток остатков (balance churn) после изменения тарифа.'
        },
        T: {
          goal: 'Перевод по номеру телефона или оплата ЖКХ проходит за 15–20 секунд без ошибок.',
          signal: 'Прохождение экрана с первой попытки без возврата назад.',
          metric: 'Transfer Completion Rate (≥ 97%) и медианное время операции.',
          lever: 'Автоопределение банка, маска номера, крупные кнопки быстрого выбора суммы.',
          guardrail: 'Процент сбоев 3DS / таймаутов и повторных дублирующихся попыток.'
        }
      },
      ecom: {
        H: {
          goal: 'Покупатель доволен точностью выбора и прозрачностью доставки.',
          signal: 'Высокая оценка заказа после получения и отсутствие сюрпризов по цене.',
          metric: 'Post-delivery CSAT и доля отзывов без жалоб на несоответствие товара.',
          lever: 'Честная итоговая цена с доставкой ещё в карточке и реальные фото покупателей.',
          guardrail: 'Доля возвратов товара по причине «ожидал другое».'
        },
        E: {
          goal: 'Покупатель легко находит релевантные товары и сохраняет подборки.',
          signal: 'Использование фильтров, сравнений, избранного и поиска.',
          metric: 'Глубина релевантного просмотра (доля сессий с добавлением в корзину).',
          lever: 'Быстрые фасетные фильтры (размер, срок доставки «завтра») и чипы сброса.',
          guardrail: 'Доля поисковых запросов с нулевой выдачей (Zero-Result Rate).'
        },
        A: {
          goal: 'Покупатели пользуются новым сценарием «Оплата частями» или «Примерка».',
          signal: 'Выбор новой опции при оформлении заказа.',
          metric: '% заказов, оформленных с новой опцией в целевых категориях.',
          lever: 'Понятный график списаний прямо под ценой без перехода на сторонний лендинг.',
          guardrail: 'Рост отказов на шаге подтверждения оплаты (checkout drop-off).'
        },
        R: {
          goal: 'Клиент возвращается за повторной покупкой без дорогой рекламы.',
          signal: 'Второй и третий заказ в течение 60–90 дней.',
          metric: 'Repeat Purchase Rate 60d (доля купивших повторно за 60 дней).',
          lever: 'Простой повтор заказа в один клик и точный трекинг курьера.',
          guardrail: 'Процент отписок от уведомлений и возвратов в поддержку.'
        },
        T: {
          goal: 'Чекаут от корзины до подтверждения заказа проходит без брошенных корзин.',
          signal: 'Минимум шагов назад и ошибок в адресе или карте.',
          metric: 'Checkout Conversion Rate + среднее время оформления (< 60 сек).',
          lever: 'Гостевой чекаут, автозаполнение адреса, сохранение корзины между устройствами.',
          guardrail: 'Ошибки адреса доставки и звонки курьера для уточнения подъезда.'
        }
      }
    };

    let currentProd = 'saas';
    let currentAxis = 'H';
    const prodToggle = rootEl.querySelector('#heartProductToggle41');
    const axesWrap = rootEl.querySelector('#heartAxes41');
    const heartOutput = rootEl.querySelector('#heartOutput41');

    function renderHeart() {
      if (!heartOutput) return;
      const item = heartData[currentProd][currentAxis];
      heartOutput.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; margin-bottom:12px;">
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:12px;">
            <div class="mono" style="font-size:11px; color:var(--accent); font-weight:700; margin-bottom:4px;">1. GOAL (Цель)</div>
            <div style="font-size:13.5px;">${item.goal}</div>
          </div>
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:12px;">
            <div class="mono" style="font-size:11px; color:var(--violet); font-weight:700; margin-bottom:4px;">2. SIGNAL (Поведение)</div>
            <div style="font-size:13.5px;">${item.signal}</div>
          </div>
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:12px;">
            <div class="mono" style="font-size:11px; color:var(--emerald); font-weight:700; margin-bottom:4px;">3. METRIC (Формула)</div>
            <div style="font-size:13.5px; font-weight:650;">${item.metric}</div>
          </div>
        </div>
        <div style="font-size:13.5px; margin-bottom:6px;"><strong>Дизайн-рычаг:</strong> ${item.lever}</div>
        <div style="font-size:13.5px; color:var(--rose);"><strong>Контрметрика (Guardrail):</strong> ${item.guardrail}</div>
      `;
    }

    if (prodToggle) {
      prodToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          prodToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          currentProd = btn.dataset.prod;
          renderHeart();
        });
      });
    }
    if (axesWrap) {
      axesWrap.querySelectorAll('.timeline-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          axesWrap.querySelectorAll('.timeline-step').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          currentAxis = btn.dataset.axis;
          renderHeart();
        });
      });
    }
    renderHeart();

    /* 2. Activation Funnel & Guardrail Metrics Calculator */
    const s1 = rootEl.querySelector('#fStep1Range41');
    const s2 = rootEl.querySelector('#fStep2Range41');
    const s3 = rootEl.querySelector('#fStep3Range41');
    const s4 = rootEl.querySelector('#fStep4Range41');
    const s1Val = rootEl.querySelector('#fStep1Val41');
    const s2Val = rootEl.querySelector('#fStep2Val41');
    const s3Val = rootEl.querySelector('#fStep3Val41');
    const s4Val = rootEl.querySelector('#fStep4Val41');
    const strategyToggle = rootEl.querySelector('#funnelStrategyToggle41');
    const funnelBars = rootEl.querySelector('#funnelBars41');
    const funnelInsight = rootEl.querySelector('#funnelInsightBox41');
    const funnelMetrics = rootEl.querySelector('#funnelMetrics41');
    const leverBadge = rootEl.querySelector('#funnelLeverBadge41');

    let paywallStrategy = 'honest';

    function formatRub(num) {
      return Math.round(num).toLocaleString('ru-RU') + ' ₽';
    }

    function renderFunnel() {
      if (!s1 || !funnelBars) return;
      const baseUsers = 10000;
      const arpu = 2500;

      const r1 = Number(s1.value) / 100;
      const r2 = Number(s2.value) / 100;
      const r3 = Number(s3.value) / 100;
      const baseR4 = Number(s4.value) / 100;

      // Aggressive paywall boosts Day-1 checkout conversion by +38% relative (capped at 85%),
      // but triggers high refund rate, support load, and destroys D30 retention & 6-month LTV.
      const effectiveR4 = paywallStrategy === 'aggressive' ? Math.min(0.85, baseR4 * 1.38) : baseR4;

      s1Val.textContent = `${Math.round(r1 * 100)}%`;
      s2Val.textContent = `${Math.round(r2 * 100)}%`;
      s3Val.textContent = `${Math.round(r3 * 100)}%`;
      s4Val.textContent =
        paywallStrategy === 'aggressive'
          ? `${Math.round(baseR4 * 100)}% → ${Math.round(effectiveR4 * 100)}% (давление)`
          : `${Math.round(baseR4 * 100)}%`;

      const u1 = Math.round(baseUsers * r1);
      const u2 = Math.round(u1 * r2);
      const u3 = Math.round(u2 * r3);
      const u4 = Math.round(u3 * effectiveR4);
      const totalCr = (u4 / baseUsers) * 100;

      // Calculate leverage of +10 percentage points on each step
      const stepsMeta = [
        { name: 'Шаг 1 · Регистрация', rate: r1, users: u1, prev: baseUsers, color: 'var(--accent)' },
        { name: 'Шаг 2 · Онбординг', rate: r2, users: u2, prev: u1, color: 'var(--violet)' },
        { name: 'Шаг 3 · Первое действие (Aha)', rate: r3, users: u3, prev: u2, color: 'var(--emerald)' },
        { name: 'Шаг 4 · Оплата подписки', rate: effectiveR4, users: u4, prev: u3, color: paywallStrategy === 'aggressive' ? 'var(--rose)' : 'var(--amber)' }
      ];

      let bestIdx = 0;
      let bestGain = -1;
      stepsMeta.forEach((st, idx) => {
        const bumped = Math.min(0.95, st.rate + 0.1);
        const factor = st.rate > 0 ? bumped / st.rate : 1;
        const extraPaid = u4 * (factor - 1);
        st.extraPaid = Math.round(extraPaid);
        if (extraPaid > bestGain) {
          bestGain = extraPaid;
          bestIdx = idx;
        }
      });

      leverBadge.textContent = `Макс. рычаг: ${stepsMeta[bestIdx].name.split('·')[0].trim()} (+${stepsMeta[bestIdx].extraPaid} оплат)`;
      leverBadge.className = paywallStrategy === 'aggressive' ? 'badge badge-rose' : 'badge badge-emerald';

      funnelBars.innerHTML = stepsMeta
        .map((st, idx) => {
          const widthPct = Math.max(4, (st.users / baseUsers) * 100);
          const drop = st.prev - st.users;
          const isBest = idx === bestIdx;
          return `
            <div style="background:var(--surface); border:1px solid ${isBest ? 'var(--accent)' : 'var(--border)'}; border-radius:9px; padding:10px 12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; font-size:13px; margin-bottom:6px;">
                <strong>${st.name} ${isBest ? '<span class="badge badge-accent" style="margin-left:4px;">Лучший рычаг +10 п.п.</span>' : ''}</strong>
                <span class="mono" style="font-size:12px;"><strong>${st.users.toLocaleString('ru-RU')}</strong> чел. (${Math.round(st.rate * 100)}% от пред. · −${drop.toLocaleString('ru-RU')} отвал)</span>
              </div>
              <div style="height:10px; background:var(--bg-subtle); border-radius:999px; overflow:hidden;">
                <div style="height:100%; width:${widthPct.toFixed(1)}%; background:${st.color}; border-radius:999px; transition:width 0.15s;"></div>
              </div>
            </div>
          `;
        })
        .join('');

      // Guardrail economics (6-month cohort LTV)
      const refundRate = paywallStrategy === 'aggressive' ? 0.24 : 0.03;
      const d30Retention = paywallStrategy === 'aggressive' ? 0.28 : 0.68;
      const avgMonths = paywallStrategy === 'aggressive' ? 1.55 : 3.9;
      const supportCostPerPaid = paywallStrategy === 'aggressive' ? 680 : 120;

      const month1Gross = u4 * arpu;
      const net6mLtv = u4 * (1 - refundRate) * arpu * avgMonths - u4 * supportCostPerPaid;

      // Compare with honest baseline when aggressive is active
      const honestU4 = Math.round(u3 * baseR4);
      const honestNet6m = honestU4 * (1 - 0.03) * arpu * 3.9 - honestU4 * 120;

      if (paywallStrategy === 'aggressive') {
        const diff6m = net6mLtv - honestNet6m;
        funnelInsight.style.borderLeftColor = 'var(--rose)';
        funnelInsight.innerHTML = `<strong>Ловушка контрметрик сработала:</strong> на 1-й день агрессивный пейвол поднял оплаты с <strong>${honestU4}</strong> до <strong>${u4}</strong> (+${Math.round(((u4 - honestU4) / Math.max(1, honestU4)) * 100)}%). Но возвраты подскочили до <strong>24%</strong>, D30 Retention обвалился до <strong>28%</strong>, и за 6 месяцев когорта приносит <strong>${diff6m < 0 ? 'на ' + formatRub(Math.abs(diff6m)) + ' МЕНЬШЕ' : formatRub(diff6m)}</strong>, чем при честной модели.`;
      } else {
        funnelInsight.style.borderLeftColor = 'var(--emerald)';
        funnelInsight.innerHTML = `<strong>Где искать рост:</strong> если поднять конверсию на <strong>${stepsMeta[bestIdx].name}</strong> на +10 п.п., число платящих вырастет на <strong>+${stepsMeta[bestIdx].extraPaid} чел./мес</strong> (дополнительно ~${formatRub(stepsMeta[bestIdx].extraPaid * (1 - refundRate) * arpu * avgMonths)} за 6 мес.). Попробуйте переключить стратегию оплаты на агрессивную, чтобы увидеть удар по контрметрикам.`;
      }

      funnelMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Сквозная конверсия</div>
          <div class="metric-card-val">${totalCr.toFixed(2)}%</div>
          <div class="metric-card-sub">${u4.toLocaleString('ru-RU')} оплат / 10 000</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Выручка 1-го мес. (Gross)</div>
          <div class="metric-card-val">${formatRub(month1Gross)}</div>
          <div class="metric-card-sub">Красиво в отчёте за 1 мес.</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Контрметрика · Возвраты / D30</div>
          <div class="metric-card-val" style="color:${paywallStrategy === 'aggressive' ? 'var(--rose)' : 'var(--emerald)'};">${Math.round(refundRate * 100)}% / ${Math.round(d30Retention * 100)}%</div>
          <div class="metric-card-sub">${paywallStrategy === 'aggressive' ? 'Красная зона: шквал отмен' : 'Здоровое удержание'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Чистый 6-мес. LTV когорты</div>
          <div class="metric-card-val" style="color:${paywallStrategy === 'aggressive' ? 'var(--rose)' : 'var(--emerald)'};">${formatRub(net6mLtv)}</div>
          <div class="metric-card-sub">За вычетом возвратов и поддержки</div>
        </div>
      `;
    }

    [s1, s2, s3, s4].forEach((el) => {
      if (el) el.addEventListener('input', renderFunnel);
    });
    if (strategyToggle) {
      strategyToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          strategyToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          paywallStrategy = btn.dataset.strategy;
          renderFunnel();
        });
      });
    }
    renderFunnel();

    /* 3. Accordions, Checklist & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer41'),
      rootEl.querySelector('#quizReset41'),
      [
        {
          q: '1. Вы упростили форму перевода в банковском приложении. Среднее время на экране перевода упало с 48 до 19 секунд. Как трактовать результат?',
          options: [
            'Это плохо — упала вовлечённость пользователей',
            'Если Task Success Rate вырос и нет всплеска ошибок/отмен, это сильный успех: в утилитарном сценарии экономия времени означает меньшее трение',
            'Нужно вернуть старую форму, чтобы люди дольше смотрели на бренд',
            'Время на экране вообще нельзя измерять в финтехе'
          ],
          answer: 1,
          explanation: 'Знак метрики всегда зависит от задачи пользователя. В переводе денег скорость без ошибок — прямое улучшение Task Success.'
        },
        {
          q: '2. В воронке 4 шага: 70% → 40% → 65% → 15%. Подъём какого шага на +10 процентных пунктов даст наибольший прирост итоговых оплат (при прочих равных)?',
          options: [
            'Шаг 1 (70% → 80%)',
            'Шаг 2 (40% → 50%)',
            'Шаг 3 (65% → 75%)',
            'Шаг 4 (15% → 25%), так как относительный прирост +66.7% максимален'
          ],
          answer: 3,
          explanation: 'Итоговая конверсия — произведение шагов. Переход с 15% до 25% умножает финал на 1.67×, тогда как с 70% до 80% — лишь на 1.14×. Но при этом обязательно проверяйте контрметрики.'
        },
        {
          q: '3. Команда хочет убрать кнопку «Пропустить» на экране привязки карты во время онбординга, чтобы поднять конверсию в триал. Какую пару контрметрик должен потребовать дизайнер?',
          options: [
            'Количество скачиваний логотипа и размер CSS-бандла',
            'Долю возвратов/чарджбэков, обращения в поддержку, отвал на шаге онбординга и Retention D30',
            'Среднее разрешение экрана пользователей',
            'Только количество кликов по кнопке «Продолжить»'
          ],
          answer: 1,
          explanation: 'Контрметрики защищают долгосрочное здоровье продукта от краткосрочного перекоса в пользу одной метрики на 1-м шаге.'
        },
        {
          q: '4. В какой последовательности правильно заполнять матрицу Google HEART?',
          options: [
            'Metric → Signal → Goal',
            'Goal (цель) → Signal (наблюдаемое поведение) → Metric (формула)',
            'Сначала выбрать все 5 осей HEART, потом придумать к ним фичу',
            'Взять только NPS, потому что остальные оси не относятся к UX'
          ],
          answer: 1,
          explanation: 'Движение от цели к сигналу и лишь затем к формуле защищает команду от измерения случайных цифр, которые проще всего выгрузить из базы.'
        },
        {
          q: '5. Какой из вариантов относится к «метрикам тщеславия» (Vanity Metrics)?',
          options: [
            'Медианное Time-to-Value до первого созданного документа',
            'Накопленное число регистраций за всю историю проекта («у нас 1 000 000 аккаунтов!»)',
            'Cohort Retention D30',
            'Form Error Rate по каждому полю чекаута'
          ],
          answer: 1,
          explanation: 'Накопительный счётчик регистраций всегда растёт и скрывает, пользуются ли продуктом живые люди прямо сейчас.'
        },
        {
          q: '6. Когда дизайнеру правильнее всего согласовывать трекинг-план (список событий аналитики)?',
          options: [
            'Через месяц после релиза, когда спросит директор',
            'На этапе спецификации макета до начала разработки, чтобы инженеры встроили события сразу в код фичи',
            'Только во время юзабилити-теста на 5 пользователях',
            'Дизайнер не должен знать про события аналитики'
          ],
          answer: 1,
          explanation: 'Встроенный в спеку трекинг-план гарантирует, что в первый же день после выката у команды будут данные по воронке и ошибкам.'
        }
      ]
    );
  }
};
