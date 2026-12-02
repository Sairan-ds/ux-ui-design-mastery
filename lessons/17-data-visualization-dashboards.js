window.UX_LESSONS['17-data-visualization-dashboards'] = {
  lead: 'Аналитический экран делают не ради красивых графиков в презентации, а чтобы человек за 5 секунд понял, что случилось и какое решение принять. Разбираем выбор графика под вопрос, принцип Data-Ink Ratio Тафти и железные правила читаемых таблиц.',
  html: `
    <section class="lesson-section">
      <h2 id="chart-selection-17">Выбор графика под бизнес-вопрос (и почему Pie Chart почти всегда проигрывает)</h2>
      <p>Мозг человека с разной точностью оценивает зрительные каналы (шкала Кливленда и Макгилла). Лучше всего мы сравниваем <strong>позицию на общей шкале</strong> (линейный график, точки) и <strong>длину столбцов от общего нуля</strong>. Хуже всего — углы, площади секторов и объёмы в 3D.</p>
      <p>Именно поэтому круговая диаграмма (Pie Chart) с шестью долями почти всегда проигрывает обычному горизонтальному барчарту: вы не можете без цифр отличить сектор 17% от сектора 19%, а 3D-перспектива ещё и искажает ближний сектор, визуально раздувая его на 20–30%. Единственный рабочий сценарий для круговой или пончиковой диаграммы — <strong>2–3 части целого (100%)</strong>, когда нужно выделить одну главную долю (например, «74% заказов — через мобильное приложение»).</p>

      <div class="widget-card" id="chartSelectorWidget17">
        <div class="widget-header">
          <div>
            <div class="widget-title">Селектор типа графика под бизнес-вопрос</div>
            <div class="widget-subtitle">Выберите задачу продукта — сравните верный график с частой ошибкой</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" style="margin-bottom:14px;">
            <button type="button" class="pill-toggle active" data-cq17="trend">Тренд за 12 мес.</button>
            <button type="button" class="pill-toggle" data-cq17="compare">Сравнение 7 каналов</button>
            <button type="button" class="pill-toggle" data-cq17="share">Доля 2 сегментов</button>
            <button type="button" class="pill-toggle" data-cq17="dist">Разброс времени доставки</button>
            <button type="button" class="pill-toggle" data-cq17="corr">Скидка vs средний чек</button>
          </div>
          <div id="chartSelectorBody17"></div>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Бизнес-вопрос</th>
              <th>Рабочий тип графика</th>
              <th>Частая ошибка</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Как метрика меняется во времени?</td>
              <td>Линейный график (Line) или Area с мягкой заливкой</td>
              <td>Столбики по 90 дням подряд (превращаются в частокол).</td>
            </tr>
            <tr>
              <td>Какая категория больше и на сколько?</td>
              <td>Горизонтальные столбцы, отсортированные от большего к меньшему</td>
              <td>Круговая диаграмма на 8 сегментов или вертикальные столбцы с наклонными подписями.</td>
            </tr>
            <tr>
              <td>Где узкое место и сколько дошло до конца?</td>
              <td>Воронка (Funnel) с абсолютным числом и % конверсии шага</td>
              <td>Просто список процентов без базы (непонятно, 50% от 10 000 или от 12 человек).</td>
            </tr>
            <tr>
              <td>Как распределены значения и где выбросы?</td>
              <td>Гистограмма или Box Plot / Strip Plot</td>
              <td>Показывать только среднее арифметическое (прячет длинный хвост опозданий).</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="data-ink-ratio-17">Принцип Data-Ink Ratio Эдварда Тафти: режем визуальный шум</h2>
      <p>Эдвард Тафти предложил простой критерий чистоты визуализации — <strong>Data-Ink Ratio</strong>: доля чернил (пикселей) на графике, которые непосредственно передают данные, относительно всех нарисованных элементов. Чем меньше на диаграмме декоративных рамок, тяжёлых чёрных сеток, теней, 3D-граней и дублирующих легенд, тем быстрее глаз находит ответ.</p>
      <p>Пять быстрых правок, которые превращают «график из Excel» в дашборд уровня Stripe:</p>
      <ul>
        <li>Удалите внешнюю рамку вокруг области графика и фон-подложку — воздух справляется лучше.</li>
        <li>Замените яркую координатную сетку на еле заметные горизонтальные линии (или уберите сетку и подпишите значения прямо над столбцами — <em>direct labeling</em>).</li>
        <li>Откажитесь от легенды, если на графике одна серия данных (название уже есть в заголовке).</li>
        <li>Убирайте лишние нули: вместо <code>120 000 ₽</code> на каждом делении оси Y пишите <code>120 тыс.</code>, а единицу измерения вынесите в подзаголовок.</li>
        <li>Приглушите фоновые столбцы нейтральным серым и выделите акцентом только тот столбец или период, вокруг которого строится вывод.</li>
      </ul>

      <div class="widget-card" id="tufteLabWidget17">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория Data-Ink Ratio на живом SVG-графике</div>
            <div class="widget-subtitle">Включайте и выключайте слои шума — следите, как растёт доля полезных чернил</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="btn btn-sm btn-secondary" id="tufteDirtyBtn17">Шумный Excel</button>
            <button type="button" class="btn btn-sm btn-primary" id="tufteCleanBtn17">Чистый Тафти</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" style="margin-bottom:14px;">
            <button type="button" class="pill-toggle active" data-tf17="no3d">Убрать 3D и тени</button>
            <button type="button" class="pill-toggle active" data-tf17="noGrid">Убрать тяжёлую сетку и рамку</button>
            <button type="button" class="pill-toggle active" data-tf17="direct">Прямые подписи (без легенды)</button>
            <button type="button" class="pill-toggle active" data-tf17="shortY">Сократить нули оси</button>
            <button type="button" class="pill-toggle active" data-tf17="focus">Выделить пиковый месяц</button>
            <button type="button" class="pill-toggle active" data-tf17="avg">Показать линию среднего</button>
          </div>

          <div class="studio-canvas" id="tufteCanvas17"></div>
          <div class="metrics-strip" id="tufteMetrics17"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tables-typography-17">Анатомия читаемой таблицы: <code>tabular-nums</code> и выравнивание</h2>
      <p>В 70% аналитических продуктов пользователь после взгляда на график спускается в таблицу — сверить конкретные заказы, счета или SKU. И именно таблицы чаще всего ломаются из-за типографических мелочей:</p>
      <ol>
        <li><strong>Текст — по левому краю, числа — по правому:</strong> когда суммы выровнены вправо, единицы стоят под единицами, тысячи под тысячами, и вы мгновенно видите, где <code>12 400 ₽</code>, а где <code>1 240 000 ₽</code> — просто по ширине числа.</li>
        <li><strong>Обязательно <code>font-variant-numeric: tabular-nums</code>:</strong> в обычных пропорциональных шрифтах цифра «1» почти вдвое уже цифры «8». Без табличных цифр столбцы «пляшут» зигзагом и дёргаются при обновлении счётчиков в реальном времени.</li>
        <li><strong>Выравнивание шапки совпадает с данными:</strong> если колонка «Выручка» выровнена вправо, её заголовок тоже стоит справа.</li>
        <li><strong>Фиксируйте ключевые оси:</strong> на таблицах в 12–15 колонок закрепляйте шапку (<code>position: sticky; top: 0</code>) и первую колонку-идентификатор слева (<code>left: 0</code>), чтобы при горизонтальном скролле человек не терял название клиента или номер заказа.</li>
        <li><strong>Никаких вертикальных клеток:</strong> тонкие горизонтальные разделители и достаточная высота строки (<code>40–48 px</code>) читаются легче, чем решётка со всех сторон.</li>
      </ol>

      <div class="widget-card" id="tableCompareWidget17">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение таблицы: пропорциональные цифры vs <code>tabular-nums</code></div>
            <div class="widget-subtitle">Включите линии разрядов, чтобы увидеть разницу сканирования чисел</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-tbl17="broken">Сломанная (левый край)</button>
            <button type="button" class="pill-toggle active" data-tbl17="clean">Чистая (tabular + правый)</button>
            <button type="button" class="pill-toggle active" id="tblGuideBtn17">Оси разрядов: вкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="tableCanvas17"></div>
          <div class="metrics-strip" id="tableMetrics17"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="dashboard-architecture-17">KPI с контекстом, спарклайны и доступность для дальтоников</h2>
      <p>Карточка с одной огромной цифрой <code>1 428 заказов</code> ничего не говорит руководителю — это хорошо или катастрофа? По правилу Стивена Фью каждой KPI-метрике нужен <strong>контекст сравнения</strong>: изменение к прошлому периоду (<code>+14.2% к прошлой неделе</code>), процент выполнения цели (<code>92% от плана</code>) или компактный <strong>спарклайн</strong> — мини-график тренда без осей, который сразу показывает, растём мы или падаем третий день подряд.</p>
      <p>Не полагайтесь исключительно на пару «зелёный = хорошо / красный = плохо». Около 8% мужчин не различают красно-зелёные оттенки (дейтанопия/протанопия). Всегда дублируйте цвет вторым сигналом: стрелкой <code>▲ / ▼</code>, знаком <code>+ / −</code>, разницей светлоты в OKLCH или палитрой «синий / оранжевый» (colorblind-safe).</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 1. Обрезанная ось Y на столбчатой диаграмме</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Если столбцы 96% и 98% нарисовать от оси Y = 95%, второй столбец окажется визуально в три раза выше первого, хотя реальная разница всего 2%. <strong>Столбчатые и площадные графики обязаны начинаться с нуля.</strong> Обрезать ось допустимо только на линейном графике (например, курс валюты или пульс), явно указав разрыв шкалы.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 2. Две независимые оси Y на одном графике</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Совмещая на одном холсте «Выручку в млн ₽» слева и «Конверсию в %» справа, можно подогнать масштаб так, что любые две линии красиво пересекутся. Пользователи ошибочно считывают точку пересечения как важный факт. Разнесите графики вертикально друг под другом с общей осью времени (Small Multiples) — сравнивать корреляцию станет честнее и проще.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 3. «Стена из 18 KPI-карточек»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Если на первом экране дашборда 16 одинаковых плашек с цифрами, глаз не знает, за что зацепиться. Ограничьте верхний ряд <strong>3–5 ключевыми KPI</strong>, а второстепенные срезы спустите ниже в таблицы или вкладки с прогрессивным раскрытием.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 4. Интерактивный тултип, который прячет сам график</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>На линейных и столбчатых графиках делайте вертикальную линию-перекрестье (crosshair), срабатывающую по всей колонке X, а не только при снайперском попадании в точку 4×4 px. В тултипе показывайте точную дату, абсолютное значение и сравнение с прошлым периодом.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-17">Практическое задание: дашборд SaaS-продукта за 5 секунд</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 17 · 45 минут</div>
        <h3 style="margin-top:0;">Спроектируйте аналитический экран с KPI, графиком и финансовой таблицей</h3>
        <p>Соберите экран аналитики (1280 px): сверху 4 KPI-карточки (MRR, Активные команды, Churn Rate, Средний чек), под ними основной график динамики с переключателем периода (7д / 30д / 12м), внизу таблица последних 8 транзакций или счетов.</p>
        <ul class="checklist" data-checklist-id="l17-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Каждая KPI-карточка содержит контекст: дельту к прошлому периоду со знаком <code>+/-</code>, стрелкой <code>▲/▼</code> и мини-спарклайном.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Основной график очищен по Тафти: нет внешней рамки, нет 3D, оси сокращены, а главный вывод или текущий период выделен акцентом.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>На столбчатом графике ось Y начинается строго с 0.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>В таблице текст выровнен влево, суммы и проценты — вправо, включены <code>tabular-nums</code>, а выравнивание шапки совпадает со столбцами.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Статусы и дельты читаются даже в оттенках серого (не держатся только на красно-зелёной паре).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Продуманы состояния «Нет данных за выбранный период» и тултип при наведении на точку графика.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-17">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 17</div>
            <div class="widget-subtitle">Типы графиков, Data-Ink Ratio, таблицы и доступность данных</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset17">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer17"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Chart Selector Widget */
    const cqBody = rootEl.querySelector('#chartSelectorBody17');
    const cqBtns = rootEl.querySelectorAll('[data-cq17]');

    const cqData = {
      trend: {
        question: '«Как менялся ежемесячный доход (MRR) последние 12 месяцев и где ускорился рост?»',
        goodTitle: 'Линейный график (Line Chart)',
        goodWhy: 'Непрерывная линия мгновенно показывает наклон, перелом тренда и сезонность без визуальной тяжести.',
        badTitle: 'Антипаттерн: 12 секторов в круговой диаграмме',
        badWhy: 'Круг разрушает порядок времени — невозможно глазами проследить динамику и темп роста.',
        goodSvg: `
          <line x1="24" y1="112" x2="256" y2="112" stroke="var(--border-strong)" stroke-width="1" />
          <path d="M24 96 L52 90 L80 86 L108 78 L136 82 L164 66 L192 52 L220 40 L248 26 L248 112 L24 112 Z" fill="var(--accent-soft)" opacity="0.7" />
          <path d="M24 96 L52 90 L80 86 L108 78 L136 82 L164 66 L192 52 L220 40 L248 26" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="248" cy="26" r="4.5" fill="var(--accent)" />
          <text x="242" y="18" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent)">4.8 млн ₽</text>
        `,
        badSvg: `
          <circle cx="140" cy="64" r="46" fill="var(--accent-soft)" stroke="var(--surface)" stroke-width="2" />
          <path d="M140 64 L140 18 A46 46 0 0 1 182 46 Z" fill="var(--accent)" opacity="0.8" />
          <path d="M140 64 L182 46 A46 46 0 0 1 174 96 Z" fill="var(--emerald)" opacity="0.75" />
          <path d="M140 64 L174 96 A46 46 0 0 1 124 107 Z" fill="var(--amber)" opacity="0.75" />
          <path d="M140 64 L124 107 A46 46 0 0 1 95 54 Z" fill="var(--coral)" opacity="0.7" />
          <text x="140" y="124" text-anchor="middle" font-size="10" fill="var(--rose)">Время не читается по кругу</text>
        `
      },
      compare: {
        question: '«Какой из 7 рекламных каналов приносит больше всего оплат?»',
        goodTitle: 'Отсортированный горизонтальный барчарт',
        goodWhy: 'Длинные названия каналов удобно читаются слева горизонтально, а сортировка по убыванию сразу выстраивает рейтинг.',
        badTitle: 'Антипаттерн: Pie Chart на 7 долей',
        badWhy: 'Доли 14%, 13% и 11% глазами неразличимы; пользователю приходится прыгать между легендой и секторами.',
        goodSvg: `
          <g font-size="9.5" fill="var(--text-secondary)">
            <text x="64" y="24" text-anchor="end">Поиск</text><rect x="70" y="14" width="166" height="13" rx="3" fill="var(--accent)" /><text x="242" y="24" font-weight="700" fill="var(--text)">412</text>
            <text x="64" y="45" text-anchor="end">Органика</text><rect x="70" y="35" width="128" height="13" rx="3" fill="var(--border-strong)" /><text x="204" y="45">318</text>
            <text x="64" y="66" text-anchor="end">Рефералы</text><rect x="70" y="56" width="96" height="13" rx="3" fill="var(--border-strong)" /><text x="172" y="66">240</text>
            <text x="64" y="87" text-anchor="end">Telegram</text><rect x="70" y="77" width="70" height="13" rx="3" fill="var(--border-strong)" /><text x="146" y="87">174</text>
            <text x="64" y="108" text-anchor="end">Партнёры</text><rect x="70" y="98" width="44" height="13" rx="3" fill="var(--border-strong)" /><text x="120" y="108">109</text>
          </g>
        `,
        badSvg: `
          <g font-size="9" fill="var(--text-muted)">
            <rect x="28" y="34" width="22" height="72" fill="var(--accent)" opacity="0.7" />
            <rect x="60" y="52" width="22" height="54" fill="var(--emerald)" opacity="0.7" />
            <rect x="92" y="64" width="22" height="42" fill="var(--amber)" opacity="0.7" />
            <rect x="124" y="76" width="22" height="30" fill="var(--violet)" opacity="0.7" />
            <rect x="156" y="84" width="22" height="22" fill="var(--coral)" opacity="0.7" />
            <rect x="188" y="88" width="22" height="18" fill="var(--rose)" opacity="0.7" />
            <text x="38" y="118" transform="rotate(-35 38 118)">Поиск</text>
            <text x="70" y="118" transform="rotate(-35 70 118)">Органика</text>
            <text x="102" y="118" transform="rotate(-35 102 118)">Рефералы</text>
            <text x="134" y="118" transform="rotate(-35 134 118)">Telegram</text>
            <text x="166" y="118" transform="rotate(-35 166 118)">Партнёры</text>
          </g>
        `
      },
      share: {
        question: '«Какая доля заказов оформляется со смартфона против десктопа?»',
        goodTitle: 'Пончиковая (Donut) или 100% полоса с 1 акцентом',
        goodWhy: 'Всего две части, сумма 100%, в центре крупная главная цифра — считывается за долю секунды.',
        badTitle: 'Антипаттерн: 3D-пирог с тенями и раздвинутыми кусками',
        badWhy: 'Наклон в 3D искажает пропорцию: ближние 26% визуально кажутся почти равными 40%.',
        goodSvg: `
          <circle cx="90" cy="64" r="38" fill="none" stroke="var(--border)" stroke-width="14" />
          <circle cx="90" cy="64" r="38" fill="none" stroke="var(--accent)" stroke-width="14" stroke-dasharray="177 240" transform="rotate(-90 90 64)" />
          <text x="90" y="68" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text)">74%</text>
          <text x="150" y="54" font-size="11.5" font-weight="700" fill="var(--accent)">● Смартфон · 74%</text>
          <text x="150" y="76" font-size="11.5" fill="var(--text-secondary)">● Десктоп · 26%</text>
        `,
        badSvg: `
          <ellipse cx="140" cy="74" rx="68" ry="26" fill="var(--border-strong)" />
          <ellipse cx="140" cy="62" rx="68" ry="26" fill="var(--accent)" opacity="0.85" />
          <path d="M140 62 L208 62 A68 26 0 0 1 112 86 Z" fill="var(--rose)" opacity="0.9" />
          <text x="140" y="118" text-anchor="middle" font-size="10" fill="var(--rose)">3D-наклон завышает ближний сектор</text>
        `
      },
      dist: {
        question: '«За сколько минут курьеры реально доставляют заказы и много ли опозданий?»',
        goodTitle: 'Гистограмма распределения (Histogram) + медиана',
        goodWhy: 'Сразу виден пик в 25–35 мин и опасный «хвост» заказов дольше 60 мин, который прятало бы среднее.',
        badTitle: 'Антипаттерн: одна карточка «Среднее: 34 мин»',
        badWhy: 'Среднее 34 минуты скрывает, что 14% клиентов ждут заказ больше часа и уходят навсегда.',
        goodSvg: `
          <line x1="24" y1="104" x2="256" y2="104" stroke="var(--border-strong)" stroke-width="1" />
          <rect x="30" y="84" width="24" height="20" rx="2" fill="var(--border-strong)" />
          <rect x="58" y="52" width="24" height="52" rx="2" fill="var(--accent)" />
          <rect x="86" y="28" width="24" height="76" rx="2" fill="var(--accent)" />
          <rect x="114" y="46" width="24" height="58" rx="2" fill="var(--accent)" opacity="0.8" />
          <rect x="142" y="72" width="24" height="32" rx="2" fill="var(--border-strong)" />
          <rect x="170" y="86" width="24" height="18" rx="2" fill="var(--rose)" opacity="0.85" />
          <rect x="198" y="92" width="24" height="12" rx="2" fill="var(--rose)" />
          <line x1="168" y1="20" x2="168" y2="104" stroke="var(--rose)" stroke-dasharray="3 3" stroke-width="1.5" />
          <text x="174" y="32" font-size="9.5" font-weight="700" fill="var(--rose)">SLA 60 мин</text>
          <text x="98" y="118" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Пик 25–35 мин</text>
        `,
        badSvg: `
          <rect x="44" y="26" width="192" height="72" rx="10" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="140" y="64" text-anchor="middle" font-size="24" font-weight="800" fill="var(--text)">34 мин</text>
          <text x="140" y="84" text-anchor="middle" font-size="10" fill="var(--rose)">Хвост опозданий не виден вообще</text>
        `
      },
      corr: {
        question: '«Растёт ли средний чек клиента при увеличении размера скидки?»',
        goodTitle: 'Диаграмма рассеяния (Scatter Plot)',
        goodWhy: 'Каждая точка — пара (скидка, чек); сразу видна зависимость, кластеры и аномальные сделки.',
        badTitle: 'Антипаттерн: два несвязанных столбца',
        badWhy: 'Сводные средние не показывают, действительно ли две метрики связаны между собой.',
        goodSvg: `
          <line x1="28" y1="106" x2="250" y2="106" stroke="var(--border-strong)" />
          <line x1="28" y1="18" x2="28" y2="106" stroke="var(--border-strong)" />
          <line x1="36" y1="96" x2="236" y2="30" stroke="var(--emerald)" stroke-width="1.5" stroke-dasharray="4 3" />
          <circle cx="54" cy="90" r="4" fill="var(--accent)" /><circle cx="72" cy="82" r="4" fill="var(--accent)" />
          <circle cx="96" cy="78" r="4" fill="var(--accent)" /><circle cx="118" cy="64" r="4" fill="var(--accent)" />
          <circle cx="144" cy="58" r="4" fill="var(--accent)" /><circle cx="170" cy="52" r="4" fill="var(--accent)" />
          <circle cx="196" cy="44" r="4" fill="var(--accent)" /><circle cx="220" cy="34" r="4" fill="var(--accent)" />
          <circle cx="190" cy="92" r="4.5" fill="var(--rose)" />
          <text x="198" y="96" font-size="9" fill="var(--rose)">Аномалия</text>
        `,
        badSvg: `
          <rect x="64" y="42" width="44" height="62" rx="4" fill="var(--accent)" opacity="0.7" />
          <rect x="164" y="28" width="44" height="76" rx="4" fill="var(--emerald)" opacity="0.7" />
          <text x="86" y="118" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Ср. скидка</text>
          <text x="186" y="118" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Ср. чек</text>
        `
      }
    };

    function renderChartSelector(key) {
      const item = cqData[key];
      if (!cqBody || !item) return;
      cqBody.innerHTML = `
        <div style="font-size:14.5px; font-weight:750; color:var(--text); margin-bottom:12px;">${item.question}</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px;">
          <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:12px; padding:14px;">
            <span class="badge badge-emerald" style="margin-bottom:8px;">Рекомендация</span>
            <div style="font-weight:750; font-size:14px; margin-bottom:8px;">${item.goodTitle}</div>
            <div class="studio-canvas" style="padding:10px; margin-bottom:8px;">
              <svg viewBox="0 0 280 130" style="width:100%; height:auto; display:block;">${item.goodSvg}</svg>
            </div>
            <div style="font-size:12.5px; color:var(--text-secondary); line-height:1.45;">${item.goodWhy}</div>
          </div>
          <div style="background:var(--surface); border:1px solid var(--rose-border); border-radius:12px; padding:14px;">
            <span class="badge badge-rose" style="margin-bottom:8px;">Избегайте</span>
            <div style="font-weight:750; font-size:14px; margin-bottom:8px;">${item.badTitle}</div>
            <div class="studio-canvas" style="padding:10px; margin-bottom:8px;">
              <svg viewBox="0 0 280 130" style="width:100%; height:auto; display:block;">${item.badSvg}</svg>
            </div>
            <div style="font-size:12.5px; color:var(--text-secondary); line-height:1.45;">${item.badWhy}</div>
          </div>
        </div>
      `;
    }

    cqBtns.forEach((b) => {
      b.addEventListener('click', () => {
        cqBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderChartSelector(b.dataset.cq17);
      });
    });
    renderChartSelector('trend');

    /* 2. Tufte Data-Ink Ratio Lab */
    const tufteCanvas = rootEl.querySelector('#tufteCanvas17');
    const tufteMetrics = rootEl.querySelector('#tufteMetrics17');
    const tfBtns = rootEl.querySelectorAll('[data-tf17]');
    const tufteDirtyBtn = rootEl.querySelector('#tufteDirtyBtn17');
    const tufteCleanBtn = rootEl.querySelector('#tufteCleanBtn17');

    const tfState = {
      no3d: true,
      noGrid: true,
      direct: true,
      shortY: true,
      focus: true,
      avg: true
    };

    const tfData = [
      { m: 'Янв', v: 420 },
      { m: 'Фев', v: 480 },
      { m: 'Мар', v: 455 },
      { m: 'Апр', v: 540 },
      { m: 'Май', v: 695, peak: true },
      { m: 'Июн', v: 610 }
    ];

    function syncTfButtons() {
      tfBtns.forEach((b) => {
        b.classList.toggle('active', Boolean(tfState[b.dataset.tf17]));
      });
    }

    function renderTufte() {
      if (!tufteCanvas || !tufteMetrics) return;
      const maxVal = 800;
      const avgVal = Math.round(tfData.reduce((s, d) => s + d.v, 0) / tfData.length);
      const chartTop = 36;
      const chartBottom = 186;
      const chartH = chartBottom - chartTop;
      const leftX = tfState.shortY ? 46 : 74;
      const rightX = 500;

      const bgBox = tfState.noGrid
        ? ''
        : `<rect x="${leftX}" y="${chartTop}" width="${rightX - leftX}" height="${chartH}" fill="var(--bg-subtle)" stroke="var(--text-muted)" stroke-width="1.5" />`;

      const yTicks = [0, 200, 400, 600, 800];
      const gridSvg = yTicks
        .map((tick) => {
          const y = chartBottom - (tick / maxVal) * chartH;
          const lbl = tfState.shortY ? (tick === 0 ? '0' : `${tick}к`) : `${tick} 000,00 ₽`;
          const line =
            tfState.noGrid && tfState.direct
              ? tick === 0
                ? `<line x1="${leftX}" y1="${y}" x2="${rightX}" y2="${y}" stroke="var(--border-strong)" stroke-width="1" />`
                : ''
              : `<line x1="${leftX}" y1="${y}" x2="${rightX}" y2="${y}" stroke="${tfState.noGrid ? 'var(--border)' : 'var(--text-muted)'}" stroke-width="${tfState.noGrid ? '1' : '1.2'}" ${tfState.noGrid ? 'stroke-dasharray="2 4"' : ''} />`;
          const yText =
            tfState.direct && tfState.noGrid
              ? ''
              : `<text x="${leftX - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="var(--text-muted)" font-family="var(--font-mono)">${lbl}</text>`;
          return line + yText;
        })
        .join('');

      const vertGrid = tfState.noGrid
        ? ''
        : tfData
            .map((_, i) => {
              const x = leftX + ((i + 1) * (rightX - leftX)) / tfData.length;
              return `<line x1="${x}" y1="${chartTop}" x2="${x}" y2="${chartBottom}" stroke="var(--text-muted)" stroke-width="0.9" opacity="0.5" />`;
            })
            .join('');

      const barW = 42;
      const step = (rightX - leftX) / tfData.length;
      const barsSvg = tfData
        .map((d, i) => {
          const h = (d.v / maxVal) * chartH;
          const x = leftX + i * step + (step - barW) / 2;
          const y = chartBottom - h;
          const fill = tfState.focus
            ? d.peak
              ? 'var(--accent)'
              : 'var(--border-strong)'
            : '#3B82F6';

          const extrude3d = tfState.no3d
            ? ''
            : `<polygon points="${x + barW},${y} ${x + barW + 9},${y - 7} ${x + barW + 9},${chartBottom - 7} ${x + barW},${chartBottom}" fill="#1E3A8A" opacity="0.65" />
               <polygon points="${x},${y} ${x + 9},${y - 7} ${x + barW + 9},${y - 7} ${x + barW},${y}" fill="#93C5FD" opacity="0.85" />`;

          const directVal = tfState.direct
            ? `<text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" font-size="11.5" font-weight="${d.peak && tfState.focus ? '800' : '600'}" fill="${d.peak && tfState.focus ? 'var(--accent)' : 'var(--text-secondary)'}" font-family="var(--font-mono)">${d.v}к</text>`
            : '';

          return `
            ${extrude3d}
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="${tfState.no3d ? '5' : '0'}" fill="${fill}" />
            ${directVal}
            <text x="${x + barW / 2}" y="${chartBottom + 18}" text-anchor="middle" font-size="11.5" font-weight="${d.peak && tfState.focus ? '700' : '500'}" fill="${d.peak && tfState.focus ? 'var(--text)' : 'var(--text-muted)'}">${d.m}</text>
          `;
        })
        .join('');

      const avgY = chartBottom - (avgVal / maxVal) * chartH;
      const avgSvg = tfState.avg
        ? `<line x1="${leftX}" y1="${avgY}" x2="${rightX}" y2="${avgY}" stroke="var(--emerald)" stroke-width="1.5" stroke-dasharray="5 4" />
           <text x="${rightX}" y="${avgY - 5}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--emerald)">Среднее: ${avgVal}к ₽</text>`
        : '';

      const legendSvg = tfState.direct
        ? ''
        : `<rect x="350" y="6" width="146" height="22" rx="4" fill="var(--surface)" stroke="var(--text-muted)" />
           <rect x="360" y="13" width="10" height="8" fill="#3B82F6" />
           <text x="376" y="21" font-size="10" fill="var(--text-secondary)">Выручка, руб. (2026)</text>`;

      tufteCanvas.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
            <div style="font-size:15px; font-weight:750; color:var(--text);">Выручка по месяцам, тыс. ₽</div>
            <div style="font-size:12px; color:var(--text-muted);">${tfState.focus ? 'Пик в мае (+30% к среднему)' : 'I полугодие 2026'}</div>
          </div>
          <svg viewBox="0 0 530 218" style="width:100%; height:auto; display:block;">
            ${bgBox}
            ${gridSvg}
            ${vertGrid}
            ${barsSvg}
            ${avgSvg}
            ${legendSvg}
          </svg>
        </div>
      `;

      const score =
        30 +
        (tfState.no3d ? 16 : 0) +
        (tfState.noGrid ? 16 : 0) +
        (tfState.direct ? 14 : 0) +
        (tfState.shortY ? 8 : 0) +
        (tfState.focus ? 10 : 0);
      const col = score >= 82 ? 'var(--emerald)' : score >= 58 ? 'var(--amber)' : 'var(--rose)';
      const readTime = score >= 82 ? '1.8 сек' : score >= 58 ? '4.2 сек' : '7.5+ сек';

      tufteMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Data-Ink Ratio</div>
          <div class="metric-card-val" style="color:${col};">${score}%</div>
          <div class="metric-card-sub">${score >= 82 ? 'Минимум шума' : 'Много декоративных чернил'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Время на вывод</div>
          <div class="metric-card-val">${readTime}</div>
          <div class="metric-card-sub">Цель дашборда: ≤ 5 сек</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Слой контекста</div>
          <div class="metric-card-val">${tfState.avg ? 'Есть бенчмарк' : 'Нет ориентира'}</div>
          <div class="metric-card-sub">${tfState.avg ? `Линия среднего (${avgVal}к)` : 'Сложно оценить норму'}</div>
        </div>
      `;
    }

    tfBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.tf17;
        tfState[k] = !tfState[k];
        syncTfButtons();
        renderTufte();
      });
    });
    if (tufteDirtyBtn) {
      tufteDirtyBtn.addEventListener('click', () => {
        Object.keys(tfState).forEach((k) => (tfState[k] = false));
        syncTfButtons();
        renderTufte();
      });
    }
    if (tufteCleanBtn) {
      tufteCleanBtn.addEventListener('click', () => {
        Object.keys(tfState).forEach((k) => (tfState[k] = true));
        syncTfButtons();
        renderTufte();
      });
    }
    renderTufte();

    /* 3. Table Tabular-Nums & Alignment Comparison */
    const tblCanvas = rootEl.querySelector('#tableCanvas17');
    const tblMetrics = rootEl.querySelector('#tableMetrics17');
    const tblBtns = rootEl.querySelectorAll('[data-tbl17]');
    const tblGuideBtn = rootEl.querySelector('#tblGuideBtn17');

    let tblMode = 'clean';
    let tblGuides = true;

    const tblRows = [
      { name: 'Северная Логистика', orders: '1 118', rev: '1 114 210 ₽', delta: '+18.4%', up: true },
      { name: 'Альфа-Ритейл', orders: '842', rev: '889 800 ₽', delta: '+4.2%', up: true },
      { name: 'Вектор Склад', orders: '94', rev: '88 450 ₽', delta: '−11.6%', up: false },
      { name: 'Гранд Фарма', orders: '1 904', rev: '2 480 990 ₽', delta: '+26.1%', up: true }
    ];

    function renderTableLab() {
      if (!tblCanvas || !tblMetrics) return;
      const isClean = tblMode === 'clean';
      const numAlign = isClean ? 'right' : 'left';
      const numVariant = isClean ? 'tabular-nums' : 'proportional-nums';
      const numFont = isClean ? 'var(--font-sans)' : 'Georgia, serif';
      const guideLine = tblGuides
        ? `background-image:linear-gradient(to ${isClean ? 'left' : 'right'}, transparent 0px, transparent 14px, rgba(217,78,42,0.22) 14px, rgba(217,78,42,0.22) 15px, transparent 15px);`
        : '';

      const borderStyle = isClean ? 'border-bottom:1px solid var(--border);' : 'border:1px solid var(--border-strong);';

      tblCanvas.innerHTML = `
        <div style="overflow-x:auto; background:var(--surface); border:1px solid var(--border); border-radius:12px;">
          <table style="width:100%; border-collapse:collapse; font-size:13.5px;">
            <thead>
              <tr style="background:var(--bg-subtle); color:var(--text-muted); font-size:12px;">
                <th style="padding:10px 14px; text-align:left; ${borderStyle}">Клиент</th>
                <th style="padding:10px 14px; text-align:${numAlign}; ${borderStyle}">Заказы</th>
                <th style="padding:10px 14px; text-align:${numAlign}; ${borderStyle}">Выручка</th>
                <th style="padding:10px 14px; text-align:${numAlign}; ${borderStyle}">К прошлому мес.</th>
              </tr>
            </thead>
            <tbody>
              ${tblRows
                .map(
                  (r) => `
                <tr>
                  <td style="padding:11px 14px; font-weight:600; color:var(--text); ${borderStyle}">${r.name}</td>
                  <td style="padding:11px 14px; text-align:${numAlign}; font-family:${numFont}; font-variant-numeric:${numVariant}; color:var(--text-secondary); ${borderStyle} ${guideLine}">${r.orders}</td>
                  <td style="padding:11px 14px; text-align:${numAlign}; font-family:${numFont}; font-variant-numeric:${numVariant}; font-weight:650; color:var(--text); ${borderStyle} ${guideLine}">${r.rev}</td>
                  <td style="padding:11px 14px; text-align:${numAlign}; font-variant-numeric:${numVariant}; font-weight:700; color:${r.up ? 'var(--emerald)' : 'var(--rose)'}; ${borderStyle}">
                    ${isClean ? (r.up ? '▲ ' : '▼ ') : ''}${r.delta}
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

      tblMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Сравнение порядков</div>
          <div class="metric-card-val" style="color:${isClean ? 'var(--emerald)' : 'var(--rose)'};">${isClean ? 'Мгновенное' : 'Нужно читать цифру за цифрой'}</div>
          <div class="metric-card-sub">${isClean ? '88 450 сразу видна короче 2 480 990' : '88 450 и 1 114 210 начинаются с одной линии'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">CSS-свойство</div>
          <div class="metric-card-val mono" style="font-size:13px;">${numVariant}</div>
          <div class="metric-card-sub">Одинаковая ширина каждой цифры 0–9</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Доступность дельт</div>
          <div class="metric-card-val">${isClean ? 'Цвет + ▲/▼ + знак' : 'Только цвет и знак'}</div>
          <div class="metric-card-sub">Читается при дальтонизме</div>
        </div>
      `;
    }

    tblBtns.forEach((b) => {
      b.addEventListener('click', () => {
        tblMode = b.dataset.tbl17;
        tblBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderTableLab();
      });
    });
    if (tblGuideBtn) {
      tblGuideBtn.addEventListener('click', () => {
        tblGuides = !tblGuides;
        tblGuideBtn.classList.toggle('active', tblGuides);
        tblGuideBtn.textContent = tblGuides ? 'Оси разрядов: вкл' : 'Оси разрядов: выкл';
        renderTableLab();
      });
    }
    renderTableLab();

    /* 4. Accordions, Checklists & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer17'),
      rootEl.querySelector('#quizReset17'),
      [
        {
          q: '1. Вам нужно показать на дашборде выручку по 8 региональным филиалам и быстро найти аутсайдеров. Какой график выбрать?',
          options: [
            'Круговую диаграмму (Pie Chart) с 8 цветами',
            'Горизонтальную столбчатую диаграмму, отсортированную по убыванию, с прямыми подписями значений',
            '3D-цилиндры с легендой снизу',
            'Радарную (паутинную) диаграмму'
          ],
          answer: 1,
          explanation: 'Горизонтальные столбцы легко вмещают длинные названия филиалов, позволяют точно сравнивать длины от общего нуля и с сортировкой сразу показывают лидеров и аутсайдеров.'
        },
        {
          q: '2. Зачем в финансовых и аналитических таблицах обязательно включать font-variant-numeric: tabular-nums и выравнивание чисел по правому краю?',
          options: [
            'Чтобы браузер не переносил числа на вторую строку',
            'Чтобы все цифры имели одинаковую ширину, а разряды (единицы, тысячи, миллионы) выстраивались строго друг под другом',
            'Чтобы заменить пробелы на запятые',
            'Чтобы уменьшить размер шрифта на 2 px'
          ],
          answer: 1,
          explanation: 'Табличные цифры и правое выравнивание позволяют оценивать порядок величин боковым зрением за доли секунды без вчитывания в каждую строку.'
        },
        {
          q: '3. Менеджер просит обрезать ось Y на столбчатом графике с 0% до 92%, чтобы рост SLA с 94% до 97% выглядел «впечатляюще». Почему это опасная ошибка?',
          options: [
            'График станет слишком медленно рендериться',
            'Столбцы кодируют значение своей длиной от нуля — обрезанная ось визуально преувеличивает разницу в несколько раз и вводит руководство в заблуждение',
            'CSS не позволяет задать минимум оси Y больше нуля',
            'Подписи столбцов перестанут помещаться'
          ],
          answer: 1,
          explanation: 'Для столбчатых диаграмм нулевая база обязательна. Если нужно рассмотреть колебания в узком коридоре 94–97%, переходите на линейный график с явной маркировкой шкалы.'
        },
        {
          q: '4. Что напрямую повышает Data-Ink Ratio графика по принципу Эдварда Тафти?',
          options: [
            'Добавление фоновой фотографии и 3D-градиента на столбцы',
            'Удаление лишних рамок, тяжёлой сетки, дублирующей легенды и вынос подписей прямо к данным',
            'Увеличение толщины всех линий сетки до 2 px',
            'Добавление ярких цветов каждому из 12 месяцев'
          ],
          answer: 1,
          explanation: 'Чем выше доля пикселей, непосредственно несущих числа и тренды, тем быстрее и точнее человек считывает график.'
        },
        {
          q: '5. Как правильно оформить изменение метрики «Конверсия» в KPI-карточке, чтобы её без труда понял человек с красно-зелёным дальтонизмом?',
          options: [
            'Покрасить цифру в ярко-зелёный или ярко-красный без дополнительных символов',
            'Сочетать цвет с явным знаком (+/-), стрелкой направления (▲/▼) и понятным контекстом периода («+3.4% к прошлой неделе»)',
            'Сделать шрифт курсивом при падении',
            'Убрать цвета полностью со всего дашборда'
          ],
          answer: 1,
          explanation: 'Дублирование цвета формой и текстом гарантирует, что смысл дельты сохранится при любом нарушении цветовосприятия и на чёрно-белой печати.'
        },
        {
          q: '6. В таблице 14 колонок с данными по отгрузкам, и она прокручивается по горизонтали. Что критично сделать для удобства работы?',
          options: [
            'Сжать все 14 колонок в 1200 px со шрифтом 9 px',
            'Закрепить (sticky) шапку сверху и колонку с номером/названием заказа слева, плюс дать настройку скрытия лишних колонок',
            'Повернуть заголовки колонок вертикально на 90 градусов',
            'Убрать горизонтальный скролл и обрезать последние 5 колонок'
          ],
          answer: 1,
          explanation: 'Sticky-идентификатор слева и sticky-шапка удерживают контекст строки и столбца при прокрутке, а настройка колонок позволяет каждому сотруднику оставить только нужные поля.'
        }
      ]
    );
  }
};
