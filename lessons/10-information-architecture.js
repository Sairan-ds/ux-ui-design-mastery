window.UX_LESSONS['10-information-architecture'] = {
  lead: 'Если человек не находит нужную функцию за десять секунд, визуальный блеск экрана ему не поможет. Разбираем, как проектировать структуру разделов под ментальную модель людей, а не под оргструктуру компании, и проверяем решения через карточную сортировку и Tree Test.',
  html: `
    <section class="lesson-section">
      <h2 id="ia-conway-10">Ментальная модель пользователя против закона Конвея</h2>
      <p>В 1967 году программист Мелвин Конвей сформулировал наблюдение: архитектура любой системы неизбежно копирует структуру коммуникаций внутри компании, которая её делает. В интерфейсах закон Конвея проявляется моментально. Если в банке есть департамент розничных карт, управление комплаенса и юридический отдел, в главном меню приложения появляются пункты «Карточные продукты», «Финмониторинг» и «Справочно-правовой блок».</p>
      <p>Клиент не знает и не обязан знать, какой отдел отвечает за справку для визы или смену ПИН-кода. У него в голове своя <strong>ментальная модель</strong> — представление о том, как устроен сервис и где логично искать ответ на текущую задачу. Задача информационной архитектуры (IA) — сблизить структуру интерфейса с этой моделью, а не с внутренним справочником компании.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Схема организации</th>
              <th>Как устроена</th>
              <th>Где работает лучше всего</th>
              <th>Главный риск</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Иерархия (дерево)</strong></td>
              <td>Разделы → подразделы → конкретные страницы или объекты.</td>
              <td>Главное меню, настройки, справка, структура B2B-кабинета.</td>
              <td>Один объект подходит в две ветки, а в глубину 5+ уровней люди перестают кликать.</td>
            </tr>
            <tr>
              <td><strong>Фасеты (атрибуты)</strong></td>
              <td>Один и тот же объект фильтруется по нескольким независимым осям: цена, статус, дата, ответственный.</td>
              <td>Каталоги товаров, списки заказов, CRM, вакансии, медиатеки.</td>
              <td>Слишком много редких фасетов перегружает экран и даёт нулевую выдачу.</td>
            </tr>
            <tr>
              <td><strong>Теги и связи</strong></td>
              <td>Плоское облако меток и перекрёстные ссылки между связанными сущностями.</td>
              <td>Базы знаний, заметки, трекеры задач (Linear, Notion), медиа.</td>
              <td>Без модерации плодятся синонимы («баг», «ошибка», «defect») и структура рассыпается.</td>
            </tr>
            <tr>
              <td><strong>Последовательность</strong></td>
              <td>Линейный маршрут шаг за шагом с жёстким порядком экранов.</td>
              <td>Онбординг, оформление заказа, подача заявки на кредит, обучение.</td>
              <td>Опытным пользователям тесно, если нельзя вернуться на шаг назад или пропустить лишнее.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило Staff-дизайнера: одна схема редко закрывает весь продукт</div>
        <p>Сильная архитектура комбинирует схемы: верхний уровень строится как неглубокая иерархия (4–7 опорных разделов), внутри списков работают фасеты, а сложные сценарии вроде оформления заявки идут последовательностью. Путаница начинается, когда дизайнер пытается заменить фасеты бесконечным деревом подкатегорий.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="card-sorting-lab-10">Лаборатория: карточная сортировка (Card Sorting)</h2>
      <p>Карточная сортировка — самый быстрый способ увидеть, как люди группируют функции в своей голове. В <strong>открытой сортировке</strong> участники сами придумывают названия группам (идеально на старте проектирования). В <strong>закрытой</strong> — раскладывают карточки по уже готовым категориям, чтобы проверить гипотезу. В <strong>гибридной</strong> — используют базовые группы, но могут дописать свои.</p>
      <p>Пройдите мини-сортировку ниже: распределите 8 реальных функций банковского приложения по клиентским категориям, а затем сравните результат с тем, как те же функции раскидали бы по «отделам компании».</p>

      <div class="widget-card" id="cardSortWidget10">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор карточной сортировки: 8 функций банка</div>
            <div class="widget-subtitle">Выберите карточку и нажмите на подходящую категорию (или используйте автозаполнение)</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="badge badge-accent" id="csProgressBadge10">Разложено: 0 / 8</span>
            <button type="button" class="btn btn-sm btn-secondary" id="csAutoClient10">Как клиент</button>
            <button type="button" class="btn btn-sm btn-secondary" id="csReset10">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="csStage10">
            <div style="margin-bottom:14px;">
              <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:8px;">
                Нераспределённые карточки <span id="csHint10" style="text-transform:none; font-weight:500; color:var(--accent);">— кликните на карточку, затем на корзину ниже</span>
              </div>
              <div id="csDeck10" style="display:flex; flex-wrap:wrap; gap:8px; min-height:42px;"></div>
            </div>

            <div id="csBuckets10" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;"></div>
          </div>

          <div style="margin-top:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <div class="pill-toggle-group" id="csCompareToggle10">
              <button type="button" class="pill-toggle active" data-view="mental">Ментальная модель клиента</button>
              <button type="button" class="pill-toggle" data-view="org">Структура отделов компании (Закон Конвея)</button>
            </div>
            <button type="button" class="btn btn-sm btn-primary" id="csCheckBtn10">Показать сравнение моделей</button>
          </div>

          <div id="csReport10" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="depth-vs-breadth-10">Глубина против ширины дерева и проверка через Tree Test</h2>
      <p>Вечный спор при проектировании меню: сделать 4 широких раздела с четырьмя уровнями вложенности внутри, или вынести 7–8 разделов сразу на верхний уровень, но сократить вложенность до двух кликов? Исследования NN/g и замеры на крупных порталах показывают устойчивый перекос в пользу <strong>более широкой и плоской структуры</strong>.</p>
      <p>Причина простая: каждое дополнительное погружение в глубину — это ставка вслепую. Если пользователь ошибся веткой на первом уровне, он тратит 3 клика вниз, натыкается на тупик и прыгает обратно вверх (эффект <strong>pogo-sticking</strong>). При этом слишком широкое меню (12+ пунктов верхнего уровня без группировки) тоже вредит: возрастает время сканирования и падает узнаваемость границ между разделами.</p>

      <div class="widget-card" id="treeLabWidget10">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория: Ширина vs Глубина + мини Tree Test</div>
            <div class="widget-subtitle">Подвигайте ползунки для каталога из 120 экранов и пройдите проверку находимости</div>
          </div>
          <div class="pill-toggle-group" id="treeModeTabs10">
            <button type="button" class="pill-toggle active" data-tmode="balance">Баланс дерева</button>
            <button type="button" class="pill-toggle" data-tmode="test">Пройти Tree Test (3 задачи)</button>
          </div>
        </div>
        <div class="widget-body">
          <div id="treeBalancePanel10">
            <div class="controls-grid">
              <div class="control-group">
                <label class="control-label" for="iaBreadthRange10">
                  <span>Разделов 1-го уровня (ширина)</span>
                  <span class="control-value" id="iaBreadthVal10">6</span>
                </label>
                <input type="range" id="iaBreadthRange10" min="3" max="12" value="6" />
              </div>
              <div class="control-group">
                <label class="control-label" for="iaDepthRange10">
                  <span>Уровней вложенности (глубина)</span>
                  <span class="control-value" id="iaDepthVal10">3</span>
                </label>
                <input type="range" id="iaDepthRange10" min="2" max="5" value="3" />
              </div>
            </div>

            <div class="studio-canvas" id="iaTreeCanvas10"></div>
            <div class="metrics-strip" id="iaTreeMetrics10"></div>
            <div class="level-verdict" id="iaTreeVerdict10"></div>
          </div>

          <div id="treeTestPanel10" style="display:none;">
            <div class="studio-canvas" id="treeTestCanvas10"></div>
            <div class="metrics-strip" id="treeTestMetrics10"></div>
          </div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Как проводить настоящий Tree Test за один день</div>
        <p>Уберите весь визуальный дизайн, поиск и баннеры — оставьте только текстовое раскрывающееся дерево меню (в Optimal Workshop, Maze, Useberry или обычном кликабельном HTML). Дайте 10–15 людям 5–7 реальных задач, сформулированных без слов из самого меню. Смотрите две цифры: <strong>Success Rate</strong> (нашли ли правильный лист) и <strong>Directness</strong> (пришли ли туда с первой попытки без возвратов назад). Цель для здоровой архитектуры — выше 80% успеха и выше 70% прямых проходов.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ooux-10">Объектно-ориентированный UX (OOUX) и архитектура для AI-эпохи</h2>
      <p>В сложных продуктах (CRM, маркетплейсы, логистика, образовательные платформы) меню быстро обрастает «глаголами» и случайными экранами: «Создать отчёт», «Быстрая отправка», «Мои черновики», «Архив». Чтобы интерфейс не превратился в свалку одноразовых страниц, используют подход <strong>OOUX (Object-Oriented UX)</strong> Софии Пратер.</p>
      <p>Сначала команда выделяет главные <strong>объекты</strong> системы — сущности, о которых реально говорят пользователи (например, в онлайн-школе это <em>Курс</em>, <em>Урок</em>, <em>Преподаватель</em>, <em>Домашнее задание</em>). Затем по методу <strong>ORCA</strong> расписывают четыре слоя:</p>
      <ul>
        <li><strong>Objects (Объекты):</strong> из каких 4–6 ключевых сущностей состоит продукт.</li>
        <li><strong>Relationships (Связи):</strong> как они ссылаются друг на друга (у одного <em>Курса</em> много <em>Уроков</em>; у <em>Урока</em> один <em>Преподаватель</em> и ноль или больше <em>Заданий</em>).</li>
        <li><strong>Calls-to-Action (Действия):</strong> что пользователь делает прямо на объекте (пройти, сохранить, сдать, оценить), без лишних отдельных разделов.</li>
        <li><strong>Attributes (Атрибуты):</strong> какие метаданные важны в карточке (длительность, статус, дедлайн) и какие из них станут фасетами фильтрации.</li>
      </ul>

      <div class="callout callout-ai">
        <div class="callout-title">Почему чистая IA в 2026 году критична ещё и для AI-агентов</div>
        <p>Через веб-интерфейсы и документацию сегодня ходят не только люди, но и встроенные AI-ассистенты, RAG-поиск и браузерные агенты. Если у объектов предсказуемые URL (<code>/orders/4821</code>, <code>/orders?status=delayed</code>), стабильные названия и явные связи между сущностями, то и человек понимает, где находится, и AI-поиск точно находит контекст без галлюцинаций. Хаотичная навигация ломает сразу оба канала.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ia-traps-10">5 частых ошибок в информационной архитектуре</h2>
      <div class="accordion" id="iaTrapsAccordion10">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Корзина-помойка «Ещё», «Разное» или «Прочее»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Раздел «Ещё» появляется, когда команда не смогла договориться, куда положить функцию. Для пользователя слово «Прочее» не несёт информационного запаха (information scent) — туда кликают в последнюю очередь, уже отчаявшись. Если в «Ещё» лежит важный сценарий, его нужно переименовать или пересобрать соседние категории.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Пересекающиеся категории (каннибализация смысла)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если рядом стоят пункты «Настройки профиля» и «Аккаунт и безопасность», половина людей будет искать смену пароля в первом, половина — во втором. Категории одного уровня должны быть взаимно исключающими (принцип MECE): одна задача — один очевидный дом.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Брендовые и выдуманные названия вместо понятных слов</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Пункты меню «Пульс», «Компас» или «Центр синергии» красиво звучат на презентации руководству, но заставляют каждого нового пользователя угадывать, где там аналитика, а где уведомления. В навигации скучные и привычные слова («Отчёты», «Заказы», «Оплата») почти всегда побеждают креатив.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Смешение объектов и действий на одном уровне меню</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда в сайдбаре подряд идут «Заказы», «Клиенты», «Скачать акт» и «Написать менеджеру», глаз теряет логику списка. Держите основную навигацию на существительных (местах и объектах), а главные действия выносите в явную кнопку создания или внутрь соответствующих объектов.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Проверка архитектуры только внутри команды</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Коллеги по продукту заражены проклятием знания: они помнят историю каждого раздела и легко находят даже запрятанные настройки. Пять посторонних участников в карточке сортировки за 20 минут покажут слепые зоны, о которых команда спорила бы три недели.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-10">Практическое задание: пересборка структуры меню</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 10 · 40–50 минут</div>
        <h3 style="margin-top:0;">Проведите карточную сортировку и Tree Test на 25 пунктах</h3>
        <p>Возьмите реальное меню интернет-магазина, банка или B2B-кабинета (или ваш учебный проект), выпишите 25 конкретных страниц и функций на карточки и проверьте их на 5 людях вне проекта.</p>
        <ul class="checklist" data-checklist-id="l10-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выписаны 25 конкретных пунктов (без общих слов вроде «Разное» и без внутреннего жаргона компании).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Проведена открытая карточная сортировка минимум с 5 участниками (в FigJam, Miro или на бумажных стикерах).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Собрана матрица совпадений: выделены спорные карточки, которые люди клали в разные группы.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Сформировано новое дерево навигации: 4–7 категорий 1-го уровня и глубина не больше 3 уровней.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Написаны 5 заданий для Tree Test без подсказок словами из пунктов меню и замерен % успешного поиска.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Выделены 3–5 главных объектов продукта по схеме OOUX (сущности, связи, ключевые действия).</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice10">Открыть конспект для фиксации дерева</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-10">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 10</div>
            <div class="widget-subtitle">Проверьте умение проектировать и тестировать структуру продукта</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset10">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer10"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       1. Card Sorting Interactive Simulator
       ====================================================================== */
    const csCards = [
      { id: 'c1', label: 'Заморозить карту', mental: 'cards', org: 'retail', note: 'Клиент ищет рядом с картой; в банке это может быть в антифроде.' },
      { id: 'c2', label: 'Сменить ПИН-код', mental: 'cards', org: 'retail', note: 'Прямое действие над объектом «Карта».' },
      { id: 'c3', label: 'Оспорить списание', mental: 'cards', org: 'legal', note: 'В банке спорами занимается претензионный/юридический отдел, но клиент идёт в операции по карте.' },
      { id: 'c4', label: 'Подключить СБП', mental: 'payments', org: 'ops', note: 'Связано с переводами, а не с бэк-офисом расчётов.' },
      { id: 'c5', label: 'Лимит на переводы', mental: 'payments', org: 'compliance', note: 'Лимиты задаёт комплаенс, но человек ищет их рядом с переводами или картой.' },
      { id: 'c6', label: 'Автоплатёж за ЖКХ', mental: 'payments', org: 'ops', note: 'Регулярный платёжный сценарий.' },
      { id: 'c7', label: 'Справка для визы', mental: 'docs', org: 'legal', note: 'Документ о состоянии счёта.' },
      { id: 'c8', label: 'Выписка для налоговой', mental: 'docs', org: 'compliance', note: 'Клиент группирует все официальные справки в одном месте.' }
    ];

    const csMentalBuckets = [
      { id: 'cards', title: 'Карты и безопасность', sub: 'Всё, что касается пластика и спорных операций' },
      { id: 'payments', title: 'Платежи и переводы', sub: 'СБП, лимиты и регулярные оплаты' },
      { id: 'docs', title: 'Документы и справки', sub: 'Выписки для визы, налоговой и бухгалтерии' }
    ];

    const csOrgBuckets = [
      { id: 'retail', title: 'Департамент розничных карт', sub: 'Эмиссия и обслуживание пластика' },
      { id: 'ops', title: 'Операционно-расчётный блок', sub: 'Платёжные шлюзы и клиринг' },
      { id: 'compliance', title: 'Комплаенс и финмониторинг', sub: 'Лимиты, ФЗ-115 и отчётность' },
      { id: 'legal', title: 'Претензионно-правовой отдел', sub: 'Чарджбэки и заверенные справки' }
    ];

    const csState = {
      selectedCardId: null,
      assignments: {}, // cardId -> bucketId
      compareView: 'mental',
      showReport: false
    };

    const csDeckEl = rootEl.querySelector('#csDeck10');
    const csBucketsEl = rootEl.querySelector('#csBuckets10');
    const csProgressBadge = rootEl.querySelector('#csProgressBadge10');
    const csHintEl = rootEl.querySelector('#csHint10');
    const csReportEl = rootEl.querySelector('#csReport10');
    const csAutoBtn = rootEl.querySelector('#csAutoClient10');
    const csResetBtn = rootEl.querySelector('#csReset10');
    const csCheckBtn = rootEl.querySelector('#csCheckBtn10');
    const csToggleBtns = rootEl.querySelectorAll('#csCompareToggle10 [data-view]');

    function renderCardSort() {
      if (!csDeckEl || !csBucketsEl) return;
      const placedCount = Object.keys(csState.assignments).length;
      if (csProgressBadge) {
        csProgressBadge.textContent = `Разложено: ${placedCount} / ${csCards.length}`;
        csProgressBadge.className = placedCount === csCards.length ? 'badge badge-emerald' : 'badge badge-accent';
      }

      const unplaced = csCards.filter((c) => !csState.assignments[c.id]);
      if (csHintEl) {
        if (unplaced.length === 0) {
          csHintEl.textContent = '— все карточки разложены! Нажмите «Показать сравнение моделей».';
        } else if (csState.selectedCardId) {
          const sel = csCards.find((c) => c.id === csState.selectedCardId);
          csHintEl.textContent = `— выбрано «${sel.label}», теперь нажмите на категорию ниже.`;
        } else {
          csHintEl.textContent = '— кликните на карточку, затем на категорию ниже.';
        }
      }

      csDeckEl.innerHTML = unplaced.length
        ? unplaced
            .map((c) => {
              const isSel = csState.selectedCardId === c.id;
              return `
                <button type="button" data-cs-card="${c.id}" style="
                  padding:7px 12px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;
                  border:1.5px solid ${isSel ? 'var(--accent)' : 'var(--border-strong)'};
                  background:${isSel ? 'var(--accent)' : 'var(--surface)'};
                  color:${isSel ? '#fff' : 'var(--text)'};
                  box-shadow:var(--shadow-xs); transition:all 0.12s;">
                  ${c.label}
                </button>
              `;
            })
            .join('')
        : `<span style="font-size:13px; color:var(--emerald); font-weight:600;">✓ Все 8 карточек распределены по категориям</span>`;

      csBucketsEl.innerHTML = csMentalBuckets
        .map((b) => {
          const cardsInBucket = csCards.filter((c) => csState.assignments[c.id] === b.id);
          const readyTarget = Boolean(csState.selectedCardId);
          return `
            <div data-cs-bucket="${b.id}" style="
              background:var(--surface);
              border:1.5px ${readyTarget ? 'dashed var(--accent)' : 'solid var(--border)'};
              border-radius:10px; padding:12px; cursor:${readyTarget ? 'pointer' : 'default'};
              transition:border-color 0.14s, background 0.14s;">
              <div style="font-weight:750; font-size:13.5px; color:var(--text); margin-bottom:2px;">${b.title}</div>
              <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:10px;">${b.sub}</div>
              <div style="display:flex; flex-direction:column; gap:6px; min-height:54px;">
                ${
                  cardsInBucket.length
                    ? cardsInBucket
                        .map(
                          (c) => `
                          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; padding:6px 9px; border-radius:7px; background:var(--accent-soft); border:1px solid var(--accent-border); font-size:12.5px; font-weight:600; color:var(--text);">
                            <span>${c.label}</span>
                            <button type="button" data-cs-remove="${c.id}" title="Вернуть обратно" style="border:none; background:transparent; color:var(--text-muted); cursor:pointer; font-size:14px; line-height:1; padding:0 2px;">×</button>
                          </div>`
                        )
                        .join('')
                    : `<div style="font-size:12px; color:var(--text-muted); padding:8px 0;">${readyTarget ? '+ Положить сюда' : 'Пока пусто'}</div>`
                }
              </div>
            </div>
          `;
        })
        .join('');

      csDeckEl.querySelectorAll('[data-cs-card]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.csCard;
          csState.selectedCardId = csState.selectedCardId === cid ? null : cid;
          renderCardSort();
        });
      });

      csBucketsEl.querySelectorAll('[data-cs-bucket]').forEach((box) => {
        box.addEventListener('click', (e) => {
          if (e.target.closest('[data-cs-remove]')) return;
          if (!csState.selectedCardId) return;
          csState.assignments[csState.selectedCardId] = box.dataset.csBucket;
          csState.selectedCardId = null;
          const nextUnplaced = csCards.find((c) => !csState.assignments[c.id]);
          if (nextUnplaced) csState.selectedCardId = nextUnplaced.id;
          renderCardSort();
        });
      });

      csBucketsEl.querySelectorAll('[data-cs-remove]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          delete csState.assignments[btn.dataset.csRemove];
          csState.selectedCardId = btn.dataset.csRemove;
          renderCardSort();
        });
      });

      renderCardSortReport();
    }

    function renderCardSortReport() {
      if (!csReportEl) return;
      if (!csState.showReport) {
        csReportEl.innerHTML = '';
        return;
      }

      const placed = Object.keys(csState.assignments).length;
      const matches = csCards.filter((c) => csState.assignments[c.id] === c.mental).length;
      const matchPct = placed ? Math.round((matches / csCards.length) * 100) : 0;

      if (csState.compareView === 'mental') {
        csReportEl.innerHTML = `
          <div class="metrics-strip" style="margin-top:0; margin-bottom:12px;">
            <div class="metric-card">
              <div class="metric-card-label">Ваше совпадение с моделью клиента</div>
              <div class="metric-card-val" style="color:${matchPct >= 75 ? 'var(--emerald)' : 'var(--amber)'};">${matchPct}%</div>
              <div class="metric-card-sub">${matches} из ${csCards.length} карточек</div>
            </div>
            <div class="metric-card">
              <div class="metric-card-label">Ожидаемый Tree Test</div>
              <div class="metric-card-val" style="color:var(--emerald);">88–94%</div>
              <div class="metric-card-sub">Задачи собраны по контексту жизни</div>
            </div>
            <div class="metric-card">
              <div class="metric-card-label">Главная спорная карточка</div>
              <div class="metric-card-val" style="font-size:15px;">Лимит на переводы</div>
              <div class="metric-card-sub">Часть ищет в Картах, часть — в Переводах</div>
            </div>
          </div>
          <div class="level-verdict">
            <strong>Разбор ментальной модели:</strong> обратите внимание на «Оспорить списание» и «Лимит на переводы». В карточках с пограничным смыслом (например, 55% кладут в «Переводы», 45% — в «Карты») допустимо дать <strong>контекстную ссылку из второго объекта</strong>, не дублируя сам пункт в главном меню.
          </div>
        `;
      } else {
        const orgCols = csOrgBuckets
          .map((ob) => {
            const list = csCards.filter((c) => c.org === ob.id);
            return `
              <div style="background:var(--bg); border:1px solid var(--rose-border); border-radius:9px; padding:10px 12px;">
                <div style="font-weight:750; font-size:12.5px; color:var(--rose);">${ob.title}</div>
                <div style="font-size:11px; color:var(--text-muted); margin-bottom:7px;">${ob.sub}</div>
                <ul style="margin:0; padding-left:16px; font-size:12.5px; color:var(--text-secondary);">
                  ${list.map((i) => `<li style="margin-bottom:3px;">${i.label}</li>`).join('')}
                </ul>
              </div>
            `;
          })
          .join('');
        csReportEl.innerHTML = `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; margin-bottom:12px;">
            ${orgCols}
          </div>
          <div class="level-verdict" style="border-left-color:var(--rose); background:var(--rose-soft);">
            <strong>Почему структура отделов (закон Конвея) проваливается:</strong> клиент хочет «Оспорить списание» и «Взять справку для визы» — они оба внезапно уехали в «Претензионно-правовой отдел», а «Лимит на переводы» спрятан в «Комплаенсе». В реальных юзабилити-тестах такая структура даёт меньше 40% успешного поиска и удваивает звонки в колл-центр.
          </div>
        `;
      }
    }

    if (csAutoBtn) {
      csAutoBtn.addEventListener('click', () => {
        csCards.forEach((c) => {
          csState.assignments[c.id] = c.mental;
        });
        csState.selectedCardId = null;
        csState.showReport = true;
        renderCardSort();
      });
    }

    if (csResetBtn) {
      csResetBtn.addEventListener('click', () => {
        csState.assignments = {};
        csState.selectedCardId = csCards[0].id;
        csState.showReport = false;
        renderCardSort();
      });
    }

    if (csCheckBtn) {
      csCheckBtn.addEventListener('click', () => {
        csState.showReport = true;
        renderCardSortReport();
      });
    }

    csToggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        csState.compareView = btn.dataset.view;
        csState.showReport = true;
        csToggleBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCardSortReport();
      });
    });

    csState.selectedCardId = csCards[0].id;
    renderCardSort();

    /* ======================================================================
       2. Breadth vs Depth + Interactive Mini Tree Test
       ====================================================================== */
    const treeModeTabs = rootEl.querySelectorAll('#treeModeTabs10 [data-tmode]');
    const treeBalancePanel = rootEl.querySelector('#treeBalancePanel10');
    const treeTestPanel = rootEl.querySelector('#treeTestPanel10');
    const breadthRange = rootEl.querySelector('#iaBreadthRange10');
    const depthRange = rootEl.querySelector('#iaDepthRange10');
    const breadthValEl = rootEl.querySelector('#iaBreadthVal10');
    const depthValEl = rootEl.querySelector('#iaDepthVal10');
    const treeCanvas = rootEl.querySelector('#iaTreeCanvas10');
    const treeMetrics = rootEl.querySelector('#iaTreeMetrics10');
    const treeVerdict = rootEl.querySelector('#iaTreeVerdict10');

    function renderTreeBalance() {
      if (!breadthRange || !depthRange || !treeCanvas) return;
      const b = Number(breadthRange.value);
      const d = Number(depthRange.value);
      if (breadthValEl) breadthValEl.textContent = String(b);
      if (depthValEl) depthValEl.textContent = String(d);

      const totalPages = 120;
      const itemsPerLeaf = Math.max(2, Math.round(totalPages / Math.pow(b, Math.min(d - 1, 2.1))));
      const scanPerLevelSec = (0.45 + 0.32 * Math.log2(b + 1)).toFixed(2);
      const wrongBranchRisk = Math.min(82, Math.round((d - 1) * 14 + (b > 9 ? (b - 8) * 7 : 0) + (b < 4 ? 14 : 0)));
      const avgTimeSec = (Number(scanPerLevelSec) * d + (wrongBranchRisk / 100) * d * 1.4).toFixed(1);

      // Draw visual tree preview
      const topNodes = Array.from({ length: b }, (_, i) => i + 1);
      const levelsHTML = [];
      levelsHTML.push(`
        <div style="text-align:center; margin-bottom:10px;">
          <span style="display:inline-block; padding:5px 14px; border-radius:999px; background:var(--accent); color:#fff; font-size:12px; font-weight:700;">Главная (120 страниц)</span>
        </div>
      `);
      levelsHTML.push(`
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin-bottom:12px;">
          ${topNodes
            .map(
              (n) =>
                `<span style="padding:4px 9px; border-radius:7px; border:1px solid ${
                  n === 1 ? 'var(--accent)' : 'var(--border-strong)'
                }; background:${n === 1 ? 'var(--accent-soft)' : 'var(--surface)'}; font-size:11.5px; font-weight:650; color:${
                  n === 1 ? 'var(--accent)' : 'var(--text-secondary)'
                };">Раздел ${n}</span>`
            )
            .join('')}
        </div>
      `);

      let indent = 0;
      for (let lvl = 2; lvl <= d; lvl++) {
        indent += 18;
        const isLast = lvl === d;
        const colorVar = isLast ? 'var(--emerald)' : 'var(--text-secondary)';
        const bgVar = isLast ? 'var(--emerald-soft)' : 'var(--surface)';
        const borderVar = isLast ? 'var(--emerald-border)' : 'var(--border)';
        levelsHTML.push(`
          <div style="margin-left:${Math.min(indent, 84)}px; margin-bottom:8px; display:flex; align-items:center; gap:8px;">
            <span class="mono" style="font-size:11px; color:var(--text-muted);">↳ Ур. ${lvl}</span>
            <span style="padding:4px 10px; border-radius:7px; background:${bgVar}; border:1px solid ${borderVar}; font-size:12px; font-weight:650; color:${colorVar};">
              ${isLast ? `Целевая страница (~${itemsPerLeaf} похожих в группе)` : `Подкатегория 1.${lvl - 1}`}
            </span>
          </div>
        `);
      }

      treeCanvas.innerHTML = `<div style="max-width:600px; margin:0 auto;">${levelsHTML.join('')}</div>`;

      const statusColor =
        d <= 3 && b >= 5 && b <= 8 ? 'var(--emerald)' : d >= 5 || b >= 11 || b <= 3 ? 'var(--rose)' : 'var(--amber)';

      if (treeMetrics) {
        treeMetrics.innerHTML = `
          <div class="metric-card">
            <div class="metric-card-label">Кликов до цели</div>
            <div class="metric-card-val" style="color:${d <= 3 ? 'var(--emerald)' : 'var(--rose)'};">${d}</div>
            <div class="metric-card-sub">Без учёта ошибочных веток</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Риск «pogo-sticking»</div>
            <div class="metric-card-val" style="color:${statusColor};">${wrongBranchRisk}%</div>
            <div class="metric-card-sub">Вероятность свернуть не туда</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Среднее время поиска</div>
            <div class="metric-card-val" style="color:${statusColor};">${avgTimeSec} сек</div>
            <div class="metric-card-sub">Сканирование + глубина</div>
          </div>
        `;
      }

      if (treeVerdict) {
        let verdictText = '';
        if (d <= 3 && b >= 5 && b <= 8) {
          verdictText =
            '<strong>Золотая середина:</strong> 5–8 опорных разделов и 2–3 уровня вложенности. Пользователь сразу видит карту продукта и редко откатывается назад.';
        } else if (d >= 4) {
          verdictText =
            '<strong>Слишком глубокое дерево:</strong> 4–5 уровней заставляют человека угадывать на каждом шаге. Сделайте верхний уровень чуть шире и вынесите частые атрибуты в фасетные фильтры.';
        } else if (b > 8) {
          verdictText =
            '<strong>Перегруженный верхний уровень:</strong> больше 9 пунктов в одном ряду теряют визуальные границы. Объедините родственные темы или разведите главную и служебную навигацию.';
        } else {
          verdictText =
            '<strong>Слишком узкий верхний уровень:</strong> 3–4 супер-раздела вынуждают прятать разнородные функции под абстрактными ярлыками вроде «Сервисы» и «Прочее».';
        }
        treeVerdict.innerHTML = verdictText;
        treeVerdict.style.borderLeftColor = statusColor;
      }
    }

    if (breadthRange) breadthRange.addEventListener('input', renderTreeBalance);
    if (depthRange) depthRange.addEventListener('input', renderTreeBalance);
    renderTreeBalance();

    /* Mini Tree Test */
    const treeData = [
      {
        id: 't-orders',
        label: 'Заказы и доставка',
        children: [
          { id: 't-orders-track', label: 'Отследить посылку' },
          { id: 't-orders-return', label: 'Оформить возврат товара' },
          { id: 't-orders-history', label: 'История покупок и чеки' }
        ]
      },
      {
        id: 't-money',
        label: 'Оплата и возвраты средств',
        children: [
          { id: 't-money-cards', label: 'Привязанные карты' },
          { id: 't-money-refund', label: 'Статус возврата денег' },
          { id: 't-money-promo', label: 'Промокоды и бонусы' }
        ]
      },
      {
        id: 't-profile',
        label: 'Профиль и безопасность',
        children: [
          { id: 't-profile-addr', label: 'Сохранённые адреса' },
          { id: 't-profile-2fa', label: 'Вход и двухфакторная защита' },
          { id: 't-profile-notif', label: 'Уведомления и рассылки' }
        ]
      }
    ];

    const ttTasks = [
      {
        prompt: 'Задача 1 из 3: Вам прислали не тот размер куртки. Где вы начнёте отправку товара обратно?',
        target: 't-orders-return',
        hint: 'Ищите в разделе, связанном с конкретной покупкой.'
      },
      {
        prompt: 'Задача 2 из 3: Вы уже сдали куртку неделю назад, но деньги на карту ещё не пришли. Где проверить перевод?',
        target: 't-money-refund',
        hint: 'Обратите внимание на разницу между возвратом товара и возвратом денег.'
      },
      {
        prompt: 'Задача 3 из 3: Надоел спам на почту о скидках, но СМС о курьере хочется оставить. Куда пойдёте?',
        target: 't-profile-notif',
        hint: 'Настройки каналов связи обычно живут в профиле.'
      }
    ];

    const ttState = {
      idx: 0,
      openBranch: null,
      backtracks: 0,
      results: [] // { ok: bool, direct: bool }
    };

    const ttCanvas = rootEl.querySelector('#treeTestCanvas10');
    const ttMetrics = rootEl.querySelector('#treeTestMetrics10');

    function renderTreeTest() {
      if (!ttCanvas || !ttMetrics) return;
      const finished = ttState.idx >= ttTasks.length;

      if (finished) {
        const okCount = ttState.results.filter((r) => r.ok).length;
        const directCount = ttState.results.filter((r) => r.direct).length;
        ttCanvas.innerHTML = `
          <div style="text-align:center; padding:10px 6px;">
            <span class="badge badge-emerald" style="margin-bottom:8px;">Tree Test завершён</span>
            <div style="font-size:17px; font-weight:750; margin-bottom:6px;">Успешно: ${okCount} из ${ttTasks.length} · Прямой проход: ${directCount} из ${ttTasks.length}</div>
            <p style="font-size:13.5px; color:var(--text-secondary); max-width:520px; margin:0 auto 14px;">
              Обратите внимание на задачу 2: если многие участники сначала открывают «Заказы», а потом прыгают в «Оплату», это прямой сигнал — границу между «возвратом товара» и «возвратом денег» нужно упростить, объединив их внутри карточки заказа.
            </p>
            <button type="button" class="btn btn-sm btn-primary" id="ttRestartBtn10">Пройти Tree Test заново</button>
          </div>
        `;
        const restartBtn = ttCanvas.querySelector('#ttRestartBtn10');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => {
            ttState.idx = 0;
            ttState.openBranch = null;
            ttState.backtracks = 0;
            ttState.results = [];
            renderTreeTest();
          });
        }
      } else {
        const curTask = ttTasks[ttState.idx];
        const branchesHTML = treeData
          .map((branch) => {
            const isOpen = ttState.openBranch === branch.id;
            return `
              <div style="border:1px solid ${isOpen ? 'var(--accent)' : 'var(--border)'}; border-radius:9px; background:var(--surface); overflow:hidden;">
                <button type="button" data-tt-branch="${branch.id}" style="width:100%; display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border:none; background:${isOpen ? 'var(--accent-soft)' : 'transparent'}; font-size:13.5px; font-weight:700; cursor:pointer; text-align:left;">
                  <span>${branch.label}</span>
                  <span class="mono" style="font-size:12px; color:var(--text-muted);">${isOpen ? '▾' : '▸'}</span>
                </button>
                ${
                  isOpen
                    ? `<div style="padding:6px 10px 10px; display:flex; flex-direction:column; gap:6px; border-top:1px solid var(--border);">
                        ${branch.children
                          .map(
                            (leaf) => `
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:7px 10px; border-radius:7px; background:var(--bg); border:1px solid var(--border);">
                              <span style="font-size:13px;">${leaf.label}</span>
                              <button type="button" class="btn btn-sm btn-secondary" data-tt-pick="${leaf.id}" style="padding:4px 10px; font-size:12px;">Я бы искал здесь</button>
                            </div>`
                          )
                          .join('')}
                      </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('');

        ttCanvas.innerHTML = `
          <div style="max-width:560px; margin:0 auto;">
            <div style="padding:11px 14px; border-radius:9px; background:var(--surface); border:1px solid var(--accent-border); margin-bottom:12px; font-size:13.5px;">
              <strong>${curTask.prompt}</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">${branchesHTML}</div>
          </div>
        `;

        ttCanvas.querySelectorAll('[data-tt-branch]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const bid = btn.dataset.ttBranch;
            if (ttState.openBranch && ttState.openBranch !== bid) {
              ttState.backtracks += 1;
            }
            ttState.openBranch = ttState.openBranch === bid ? null : bid;
            renderTreeTest();
          });
        });

        ttCanvas.querySelectorAll('[data-tt-pick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const picked = btn.dataset.ttPick;
            const ok = picked === curTask.target;
            const direct = ok && ttState.backtracks === 0;
            ttState.results.push({ ok, direct });
            helpers.showToast(ok ? (direct ? 'Точно в цель с первой ветки!' : 'Найдено (с возвратом назад)') : 'Выбрана другая ветка — записано в статистику');
            ttState.idx += 1;
            ttState.openBranch = null;
            ttState.backtracks = 0;
            renderTreeTest();
          });
        });
      }

      const done = ttState.results.length;
      const okPct = done ? Math.round((ttState.results.filter((r) => r.ok).length / done) * 100) : 0;
      const dirPct = done ? Math.round((ttState.results.filter((r) => r.direct).length / done) * 100) : 0;
      ttMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Пройдено задач</div><div class="metric-card-val">${done} / ${ttTasks.length}</div><div class="metric-card-sub">Без визуальных подсказок</div></div>
        <div class="metric-card"><div class="metric-card-label">Success Rate</div><div class="metric-card-val" style="color:${okPct >= 80 ? 'var(--emerald)' : 'var(--amber)'};">${done ? okPct + '%' : '—'}</div><div class="metric-card-sub">Целевой порог ≥ 80%</div></div>
        <div class="metric-card"><div class="metric-card-label">Directness</div><div class="metric-card-val" style="color:${dirPct >= 70 ? 'var(--emerald)' : 'var(--amber)'};">${done ? dirPct + '%' : '—'}</div><div class="metric-card-sub">Нашли без переключения веток</div></div>
      `;
    }

    treeModeTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.tmode;
        treeModeTabs.forEach((b) => b.classList.toggle('active', b === btn));
        if (treeBalancePanel) treeBalancePanel.style.display = mode === 'balance' ? 'block' : 'none';
        if (treeTestPanel) treeTestPanel.style.display = mode === 'test' ? 'block' : 'none';
        if (mode === 'test') renderTreeTest();
      });
    });

    /* ======================================================================
       3. Shared Helpers, Notes & Quiz
       ====================================================================== */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    const openNotesBtn = rootEl.querySelector('#openNotesFromPractice10');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer10'),
      rootEl.querySelector('#quizReset10'),
      [
        {
          q: '1. В крупном банке меню приложения состоит из разделов «Департамент карт», «Блок комплаенса» и «Операционный центр». Пользователи не могут найти лимиты на переводы. Что здесь произошло?',
          options: [
            'Слишком маленький шрифт в пунктах меню',
            'Сработал закон Конвея: структура интерфейса скопировала оргструктуру компании вместо ментальной модели клиента',
            'Нужно добавить больше анимаций при открытии меню',
            'В мобильном приложении нельзя делать больше двух разделов'
          ],
          answer: 1,
          explanation: 'Клиенты мыслят своими задачами («Перевести деньги», «Поставить лимит»), а не внутренними подразделениями компании.'
        },
        {
          q: '2. Вы проектируете B2B-платформу с нуля и хотите узнать, как сами клиенты называют и группируют 30 будущих разделов. Какой метод выбрать первым?',
          options: [
            'Закрытая карточная сортировка',
            'A/B-тест цвета кнопки',
            'Открытая карточная сортировка (Open Card Sorting)',
            'Замер контраста по WCAG'
          ],
          answer: 2,
          explanation: 'В открытой сортировке участники сами формулируют названия групп — так вы получаете живой словарь пользователей, а не проверяете свои догадки.'
        },
        {
          q: '3. После открытой сортировки вы собрали новое дерево навигации. Как быстрее всего проверить, действительно ли люди находят нужные разделы, до отрисовки макетов?',
          options: [
            'Провести Tree Test на текстовой иерархии без визуального дизайна и поиска',
            'Спросить на планерке у команды разработки, всё ли им понятно',
            'Показать готовый UI-кит и спросить «Нравится ли вам меню?»',
            'Запустить рекламу и посмотреть отказы на главной'
          ],
          answer: 0,
          explanation: 'Tree Test изолирует саму структуру и формулировки разделов, показывая Success Rate и Directness до затрат на UI и разработку.'
        },
        {
          q: '4. В каталоге одежды сейчас 5 уровней вложенности: «Женщинам → Одежда → Верхняя → Демисезон → Бежевые тренчи». Покупатели часто возвращаются назад. Как лучше перестроить архитектуру?',
          options: [
            'Добавить шестой уровень по размерам',
            'Сделать иерархию более плоской (2–3 уровня), а цвет, сезон и размер вынести в фасетные фильтры',
            'Убрать категории и оставить только текстовый поиск',
            'Перенести всё в раздел «Ещё»'
          ],
          answer: 1,
          explanation: 'Сезон, цвет и размер — независимые атрибуты (фасеты). Вынесение их в фильтры режет глубину дерева и снимает эффект pogo-sticking.'
        },
        {
          q: '5. В Tree Test задача показала Success Rate 85%, но Directness всего 35%. О чём говорят эти две цифры вместе?',
          options: [
            'Структура идеальна, ничего менять не нужно',
            'Люди в итоге находят ответ, но сначала ошибаются веткой и вынуждены откатываться назад — названия категорий двусмысленны',
            'Тест провели с ошибкой и его нужно удалить',
            'Участники просто медленно читают'
          ],
          answer: 1,
          explanation: 'Высокий Success при низком Directness означает слабый «информационный запах» на верхнем уровне: названия категорий пересекаются по смыслу.'
        },
        {
          q: '6. В подходе OOUX (Object-Oriented UX) с чего начинается проектирование сложного продукта?',
          options: [
            'С выбора шрифтовой пары и радиуса скругления карточек',
            'С выделения ключевых объектов системы, их связей, действий и атрибутов (ORCA)',
            'С рисования экрана авторизации и лендинга',
            'С написания списка всех микроанимаций'
          ],
          answer: 1,
          explanation: 'Опора на объекты и их связи не даёт интерфейсу разрастись в десятки дублирующих экранов и делает навигацию предсказуемой.'
        }
      ]
    );
  }
};
