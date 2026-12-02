window.UX_LESSONS['01-ux-ui-mindset-2026'] = {
  lead: 'Интерфейс оценивают не по красоте скриншота на Dribbble, а по тому, насколько быстро человек решает свою задачу и зарабатывает ли на этом продукт. Разбираем границы профессии, сдвиг эпохи AI и учимся видеть ошибки в живых экранах.',
  html: `
    <section class="lesson-section">
      <h2 id="ux-vs-ui">UX, UI, Product Design и Design Engineering — без путаницы</h2>
      <p>Новички часто воспринимают UX/UI как один навык: «открыть Figma и нарисовать красивый экран». В реальной команде за этим сокращением стоят разные уровни ответственности. Если смешать их в кучу, дизайнер тратит неделю на градиенты для кнопки, которую пользователь вообще не замечает или не хочет нажимать.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Слой</th>
              <th>Главный вопрос</th>
              <th>Типичный артефакт</th>
              <th>Что ломается без этого слоя</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>UX (User Experience)</strong></td>
              <td>Понятно ли человеку, что происходит, и зачем ему вообще проходить этот путь?</td>
              <td>Сценарий (User Flow), структура разделов, результаты интервью, прототип для теста.</td>
              <td>Красивая обёртка вокруг неудобного процесса: люди бросают форму на третьем шаге.</td>
            </tr>
            <tr>
              <td><strong>UI (User Interface)</strong></td>
              <td>Читается ли иерархия за две секунды, хватает ли контраста, аккуратны ли состояния?</td>
              <td>Типографика, цвета, сетка, компоненты в Figma, микроанимации, светлая и тёмная темы.</td>
              <td>Логичный сценарий выглядит неряшливо, вызывает недоверие и утомляет глаза.</td>
            </tr>
            <tr>
              <td><strong>Product Design</strong></td>
              <td>Решает ли это реальную боль аудитории и двигает ли метрики бизнеса в заданных ограничениях?</td>
              <td>Гипотеза, карта компромиссов, приоритеты релизов, трекинг-план, итог A/B-теста.</td>
              <td>Команда полгода полирует второстепенный экран, а главная воронка продолжает падать.</td>
            </tr>
            <tr>
              <td><strong>Design Engineering</strong></td>
              <td>Как это будет вести себя в реальном браузере или приложении с живыми данными и задержками?</td>
              <td>Живой прототип в коде (React/HTML/CSS), токены, физика анимаций, правки в PR.</td>
              <td>Макет в Figma выглядит идеально, а в продакшене разъезжается на первом длинном слове.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Как AI поменял работу дизайнера к 2026 году</div>
        <p>Нейросети и инструменты вроде Figma AI, v0, Lovable и Claude Code обесценили «механическое перерисовывание стандартных экранов». Собрать черновик лендинга или типовой формы сегодня можно за пять минут. Зато резко выросла цена четырёх навыков, которые модель сама не вытянет: <strong>постановка правильной задачи через общение с живыми людьми</strong>, <strong>системная архитектура состояний и крайних случаев</strong>, <strong>визуальный вкус и точность деталей</strong>, а также <strong>способность быстро собрать рабочий прототип в браузере и проверить гипотезу на пользователях</strong>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="grades-case">Один кейс глазами Junior, Middle, Senior и Staff</h2>
      <p>Сильнее всего разница в опыте видна на реакции на входящую задачу. Представьте, что продакт-менеджер пишет вам в чат: <strong>«У нас упала оплата годовой подписки на 18% после релиза нового тарифа. Перерисуй, пожалуйста, экран выбора плана, чтобы выглядел современнее»</strong>. Переключайте уровни ниже.</p>

      <div class="widget-card" id="uxGradesWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Как меняется ход мысли от Junior к Staff</div>
            <div class="widget-subtitle">Кейс: падение оплат на экране тарифов после релиза</div>
          </div>
          <span class="badge badge-violet">Продуктовое мышление</span>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" role="tablist">
            <button type="button" class="tab-btn active" data-tab="jr">Junior</button>
            <button type="button" class="tab-btn" data-tab="mid">Middle</button>
            <button type="button" class="tab-btn" data-tab="sr">Senior</button>
            <button type="button" class="tab-btn" data-tab="staff">Staff+</button>
          </div>

          <div class="tab-panel active" data-panel="jr">
            <p><strong>Действия:</strong> открывает Dribbble и Mobbin, находит трендовые стеклянные карточки с неоновыми обводками, ставит яркий бейдж «Хит продаж» и через два дня приносит три красивых варианта экрана тарифов.</p>
            <p><strong>Что упущено:</strong> никто не проверил, почему конверсия вообще упала. Возможно, сломалась оплата на мобильных, скрыли итоговую сумму за год или новый тариф запутал текущих клиентов.</p>
            <div class="level-verdict"><strong>Итог:</strong> дизайнер сработал как «руки для перерисовки». Шанс починить падение на 18% — почти случайный.</div>
          </div>

          <div class="tab-panel" data-panel="mid">
            <p><strong>Действия:</strong> просит открыть воронку и записи сессий. Видит, что 70% трафика идёт с телефона, а переключатель «Месяц / Год» уехал за сгиб экрана. Перестраивает мобильную вёрстку, упрощает таблицу сравнения, добавляет расчёт экономии и проверяет контраст кнопок.</p>
            <p><strong>Сильные стороны:</strong> опирается на данные, думает о мобильном сценарии, чинит конкретные проблемы иерархии и ясности.</p>
            <div class="level-verdict"><strong>Итог:</strong> крепкая продуктовая работа. Большая часть падения, скорее всего, отыграется назад.</div>
          </div>

          <div class="tab-panel" data-panel="sr">
            <p><strong>Действия:</strong> смотрит когорты и сегменты (новые против продлевающих, iOS против Web), читает последние 30 тикетов поддержки. Обнаруживает две причины: в новом тарифе убрали привычную функцию, а при переключении на год сумма списывается сразу целиком без предупреждения, вызывая страх ошибки. Предлагает два шага: быстрый фикс текстов и прозрачности цены за 1 день (проверка A/B) и пересмотр структуры тарифов вместе с PM и аналитиком.</p>
            <p><strong>Сильные стороны:</strong> разделяет быстрый эксперимент и корневую проблему, приносит аргументы из поддержки, оценивает стоимость разработки.</p>
            <div class="level-verdict"><strong>Итог:</strong> зрелый Senior — управляет риском и временем команды, а не только пикселями.</div>
          </div>

          <div class="tab-panel" data-panel="staff">
            <p><strong>Действия:</strong> видит системную причину — прайсинг и биллинг живут отдельно от онбординга, поэтому человек попадает на экран оплаты до того, как почувствовал ценность продукта (слишком короткий Time-to-Value). Параллельно с починкой экрана тарифов предлагает перенести триггер апгрейда в контекстный момент (когда пользователь упёрся в реальный лимит), собирает интерактивный прототип в коде за вечер и выравнивает вокруг эксперимента дизайн, продукт и маркетинг.</p>
            <div class="level-verdict"><strong>Итог:</strong> уровень Staff — меняет не отдельную карточку, а сам механизм монетизации и проверяет его до дорогой разработки.</div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="xray-makeover">Рентген интерфейса: почему «После» работает лучше «До»</h2>
      <p>Чтобы натренировать глаз, бесполезно просто смотреть на чужие макеты. Нужно разбирать, <em>какое именно</em> решение сняло трение. Ниже — одна и та же карточка подписки в двух версиях. Переключайте режим «До / После» и включите «Рентген UX/UI», чтобы увидеть структуру изменений.</p>

      <div class="widget-card" id="xrayWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой разбор «До / После» + Рентген</div>
            <div class="widget-subtitle">Сравните два состояния и изучите, что именно изменилось</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-mode="before">До (сырой UI)</button>
            <button type="button" class="pill-toggle" data-mode="after">После (продуктовый UI)</button>
            <button type="button" class="pill-toggle" id="xrayToggleBtn">Рентген: выкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="xrayCanvas"></div>
          <div class="metrics-strip" id="xrayNotes"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="modern-process">Как выглядит живой процесс дизайна в 2026 году</h2>
      <p>В старых учебниках рисуют линейную цепочку: «Исследование → Персона → Вайрфреймы → UI → Передача разработчикам». В живых продуктовых командах этот конвейер почти не работает: слишком долго и дорого узнавать об ошибке через два месяца. Современный цикл короче и плотнее связан с разработкой и AI-ускорителями. Нажмите на любой этап схемы.</p>

      <div class="widget-card" id="processWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">5 шагов современного продуктового цикла</div>
            <div class="widget-subtitle">Выберите этап: цель, артефакт, роль AI и частая ошибка</div>
          </div>
          <span class="badge badge-emerald">Continuous Discovery + Delivery</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="processTrack"></div>
          <div class="timeline-detail" id="processDetail"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="audit-challenge">Интерактивное задание: найдите 5 UX-ошибок в форме оплаты</h2>
      <p>Перед вами реальная заготовка мобильного окна оплаты. В ней спрятаны <strong>5 классических ошибок</strong>, из-за которых пользователи бросают покупку или пишут в поддержку. Кликайте прямо по подозрительным элементам внутри карточки.</p>

      <div class="widget-card" id="checkoutAuditWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр UX-аудита: найдите все 5 проблем</div>
            <div class="widget-subtitle">Нажимайте на элементы внутри макета ниже</div>
          </div>
          <span class="badge badge-rose" id="auditCounterBadge">Найдено: 0 / 5</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <div class="audit-stage">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                <strong style="font-size:15px;">Оформление заказа #4821</strong>
                <span style="font-size:12px; color:var(--text-muted);">Шаг 2</span>
              </div>

              <!-- Issue 1: Placeholder instead of label -->
              <div class="audit-target" data-issue="1" style="margin-bottom:10px; padding:4px;">
                <span class="audit-badge-pin">1</span>
                <input type="text" readonly value="" placeholder="Введите 16 цифр карты, имя и индекс..." style="width:100%; padding:10px 12px; border:1px solid var(--border-strong); border-radius:8px; background:var(--bg); color:var(--text); font-size:13px; pointer-events:none;" />
              </div>

              <!-- Issue 2: Low contrast / hidden recurring charge -->
              <div class="audit-target" data-issue="2" style="margin-bottom:12px; padding:6px;">
                <span class="audit-badge-pin">2</span>
                <label style="display:flex; align-items:flex-start; gap:8px; font-size:11px; color:var(--border-strong); pointer-events:none;">
                  <input type="checkbox" checked readonly style="margin-top:2px;" />
                  <span>Автоматически подключить платную страховку и ежемесячное списание 490 ₽ после первой покупки</span>
                </label>
              </div>

              <!-- Issue 3: Cryptic error message -->
              <div class="audit-target" data-issue="3" style="margin-bottom:14px; padding:8px 10px; border-radius:8px; background:var(--rose-soft); border:1px solid var(--rose-border); color:var(--rose); font-size:12.5px;">
                <span class="audit-badge-pin">3</span>
                Ошибка валидации ERR_422_INVALID_PAYLOAD. Попробуйте позже.
              </div>

              <!-- Issue 4 & 5: Competing identical buttons & vague CTA -->
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <div class="audit-target" data-issue="4" style="padding:2px;">
                  <span class="audit-badge-pin">4</span>
                  <div style="text-align:center; padding:10px; border-radius:8px; background:var(--accent); color:#fff; font-size:13px; font-weight:700;">Очистить всё</div>
                </div>
                <div class="audit-target" data-issue="5" style="padding:2px;">
                  <span class="audit-badge-pin">5</span>
                  <div style="text-align:center; padding:10px; border-radius:8px; background:var(--accent); color:#fff; font-size:13px; font-weight:700;">Отправить</div>
                </div>
              </div>
            </div>
          </div>

          <div class="audit-findings-list" id="auditFindingsList"></div>
          <div style="margin-top:12px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn btn-sm btn-secondary" id="auditRevealAllBtn">Показать разбор всех ошибок</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="beginner-traps">6 ловушек, в которые попадают в первый год</h2>
      <p>Почти все новички наступают на одни и те же грабли — не из-за нехватки таланта, а потому что учатся по красивым картинкам в соцсетях.</p>

      <div class="accordion" id="trapsAccordion01">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Рисовать на выдуманном «идеальном» контенте (Lorem Ipsum)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            В макете имя пользователя — «Анна Ким», заголовок — два коротких слова, у каждого товара студийное фото. В продакшене прилетает «Константинопольская Екатерина Александровна», название товара на три строки и отсутствие фотографии. Всегда проверяйте макет реальными грязными данными и крайними длинами.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Проектировать только «счастливый путь» (Happy Path)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Красивый экран с данными — это примерно 30% реальной задачи. Оставшиеся 70% — пустое состояние при первом входе, загрузка на медленной сети, ошибка оплаты, отсутствие прав доступа и отмена действия. Именно там формируется впечатление о качестве продукта.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Считать, что «я и есть пользователь» (эффект ложного консенсуса)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Дизайнер смотрит на макет на 27-дюймовом откалиброванном мониторе в тихой комнате и знает, куда нажимать. Реальный человек открывает экран на бюджетном смартфоне под солнцем в трясущемся автобусе, параллельно отвлекаясь на сообщение. Пятнадцатиминутный тест на трёх посторонних людях лечит это за один вечер.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Прятать всё в иконки и «минимализм» в ущерб ясности</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Простота — это отсутствие лишних решений, а не отсутствие подписей. Ряд из шести неподписанных абстрактных иконок выглядит «чисто», но заставляет пользователя гадать и наводить курсор на каждую. Подпись рядом с иконкой часто ускоряет навигацию на 30–50%.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Воспринимать разработчиков как «исполнителей макета»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если приносить разработчикам готовый финальный файл без предварительного обсуждения, половина решений окажется слишком дорогой или технически неудобной. Показывайте черновик фронтенду на второй день работы — часто инженер подскажет более быстрый и изящный способ решить ту же задачу.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>6. Слепо доверять первому варианту от AI</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Генеративные инструменты отлично собирают средний «шаблонный» интерфейс, но не знают контекст ваших пользователей, не чувствуют иерархию смыслов и часто плодят лишние карточки, бейджи и градиенты. Используйте AI для разгона и проверки вариантов, а редактирование и отсечение лишнего оставляйте за собой.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-01">Практическое задание: ваш первый продуктовый разбор</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 01 · 30–40 минут</div>
        <h3 style="margin-top:0;">Сделайте «Рентген» одного экрана реального приложения</h3>
        <p>Выберите один экран приложения, которым пользовались на этой неделе (банковский перевод, доставка еды, покупка билета или бронирование). Сделайте скриншот, откройте заметки курса (клавиша <kbd>N</kbd>) или пустой фрейм в Figma и пройдитесь по чек-листу ниже. Отметки сохраняются автоматически.</p>

        <ul class="checklist" data-checklist-id="l01-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сформулирована 1 главная цель пользователя на экране (в одном предложении без терминов).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Сформулирована 1 главная цель бизнеса (и отмечено, есть ли конфликт с целью пользователя).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Выделена главная точка входа взгляда (куда глаз падает в первую секунду) и проверено, совпадает ли она с главным действием.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Найдены минимум 3 точки трения (непонятный текст, лишний шаг, слабый контраст, неудобная кнопка или скрытое условие).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описаны 2 крайних состояния, которые не видны на скриншоте (например: нет интернета, длинное название, ошибка сервера).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Предложена 1 конкретная гипотеза улучшения и метрика, по которой можно проверить, стало ли лучше.</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice01">Открыть конспект для разбора</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-01">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 01</div>
            <div class="widget-subtitle">Отвечайте как продуктовый дизайнер в реальной команде</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset01">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer01"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Grades Tabs */
    const tabsWidget = rootEl.querySelector('#uxGradesWidget');
    if (tabsWidget) {
      const btns = tabsWidget.querySelectorAll('.tab-btn');
      const panels = tabsWidget.querySelectorAll('.tab-panel');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          btns.forEach((b) => b.classList.toggle('active', b === btn));
          panels.forEach((p) => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
        });
      });
    }

    /* 2. X-Ray Before/After Widget */
    let xrayMode = 'before';
    let xrayOn = false;
    const xrayCanvas = rootEl.querySelector('#xrayCanvas');
    const xrayNotes = rootEl.querySelector('#xrayNotes');
    const xrayToggleBtn = rootEl.querySelector('#xrayToggleBtn');
    const modeBtns = rootEl.querySelectorAll('#xrayWidget [data-mode]');

    function renderXray() {
      if (!xrayCanvas || !xrayNotes) return;
      const boxOutline = xrayOn ? 'outline: 2px dashed var(--accent); outline-offset: 3px;' : '';
      const badOutline = xrayOn ? 'outline: 2px dashed var(--rose); outline-offset: 3px;' : '';
      const tag = (txt, col) =>
        xrayOn
          ? `<span style="position:absolute; top:-11px; right:8px; font-family:var(--font-mono); font-size:10px; font-weight:700; padding:1px 6px; border-radius:4px; background:${col}; color:#fff; z-index:2;">${txt}</span>`
          : '';

      if (xrayMode === 'before') {
        xrayCanvas.innerHTML = `
          <div style="max-width:420px; margin:0 auto; background:var(--surface); border:2px solid var(--border-strong); border-radius:6px; padding:14px; font-size:13px;">
            <div style="position:relative; ${badOutline} margin-bottom:6px;">
              ${tag('Нет иерархии', 'var(--rose)')}
              <div style="display:flex; justify-content:space-between; color:var(--text-secondary);">
                <span>Тариф Профессиональный + AI</span>
                <span>2 490 ₽ / мес</span>
              </div>
            </div>
            <div style="position:relative; ${badOutline} margin-bottom:8px; color:var(--text-muted); font-size:12px;">
              ${tag('Стена текста', 'var(--rose)')}
              Включает неограниченное количество проектов, совместную работу команды, экспорт в PDF/PNG/SVG, приоритетную поддержку по почте и доступ к истории версий за 365 дней. При оплате за год действует скидка.
            </div>
            <div style="position:relative; ${badOutline} display:flex; gap:6px;">
              ${tag('2 равнозначные CTA', 'var(--rose)')}
              <button type="button" style="flex:1; padding:8px; border-radius:6px; border:none; background:#6366F1; color:#fff; font-size:12px; font-weight:600; cursor:default;">Подробнее о тарифе</button>
              <button type="button" style="flex:1; padding:8px; border-radius:6px; border:none; background:#6366F1; color:#fff; font-size:12px; font-weight:600; cursor:default;">Выбрать</button>
            </div>
          </div>
        `;
        xrayNotes.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Точка фокуса</div><div class="metric-card-val" style="color:var(--rose);">Размыта</div><div class="metric-card-sub">Название и цена одного веса</div></div>
          <div class="metric-card"><div class="metric-card-label">Сканирование</div><div class="metric-card-val" style="color:var(--rose);">~7 сек</div><div class="metric-card-sub">Сплошной абзац вместо списка</div></div>
          <div class="metric-card"><div class="metric-card-label">Кнопки</div><div class="metric-card-val" style="color:var(--rose);">Конфликт</div><div class="metric-card-sub">Обе кнопки спорят за клик</div></div>
        `;
      } else {
        xrayCanvas.innerHTML = `
          <div style="max-width:420px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:24px; box-shadow:var(--shadow-sm);">
            <div style="position:relative; ${boxOutline} display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
              ${tag('Якорный заголовок', 'var(--accent)')}
              <div>
                <div style="font-size:12px; font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:0.06em;">Для команд</div>
                <div style="font-size:20px; font-weight:800; letter-spacing:-0.02em;">Pro</div>
              </div>
              <span class="badge badge-emerald">−20% за год</span>
            </div>

            <div style="position:relative; ${boxOutline} margin-bottom:18px; padding-bottom:16px; border-bottom:1px solid var(--border);">
              ${tag('Цена + условия', 'var(--accent)')}
              <div style="display:flex; align-items:baseline; gap:6px;">
                <span style="font-size:30px; font-weight:800; letter-spacing:-0.03em;">1 990 ₽</span>
                <span style="font-size:13px; color:var(--text-muted);">/ мес при оплате за год</span>
              </div>
              <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">Спишется 23 880 ₽ · отмена в любой момент</div>
            </div>

            <ul style="position:relative; ${boxOutline} list-style:none; padding:0; margin:0 0 20px; display:flex; flex-direction:column; gap:8px; font-size:13.5px; color:var(--text-secondary);">
              ${tag('Сканируемый список', 'var(--emerald)')}
              <li>✓ Неограниченные проекты и совместная работа</li>
              <li>✓ История версий за 365 дней и экспорт в PDF/SVG</li>
              <li>✓ Приоритетная поддержка с ответом до 2 часов</li>
            </ul>

            <div style="position:relative; ${boxOutline} display:flex; flex-direction:column; gap:8px;">
              ${tag('1 главный CTA', 'var(--emerald)')}
              <button type="button" class="btn btn-primary" style="width:100%; cursor:default;">Начать 14 дней бесплатно</button>
              <div style="text-align:center; font-size:12px; color:var(--text-muted);">Карта не требуется · <span style="color:var(--accent); text-decoration:underline;">Сравнить все функции</span></div>
            </div>
          </div>
        `;
        xrayNotes.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Точка фокуса</div><div class="metric-card-val" style="color:var(--emerald);">1.2 сек</div><div class="metric-card-sub">Цена → выгода → действие</div></div>
          <div class="metric-card"><div class="metric-card-label">Снятие тревоги</div><div class="metric-card-val" style="color:var(--emerald);">Прозрачно</div><div class="metric-card-sub">Указана полная сумма и отмена</div></div>
          <div class="metric-card"><div class="metric-card-label">Иерархия CTA</div><div class="metric-card-val" style="color:var(--emerald);">Чистая</div><div class="metric-card-sub">Главная кнопка + вторичная ссылка</div></div>
        `;
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        xrayMode = btn.dataset.mode;
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderXray();
      });
    });

    if (xrayToggleBtn) {
      xrayToggleBtn.addEventListener('click', () => {
        xrayOn = !xrayOn;
        xrayToggleBtn.classList.toggle('active', xrayOn);
        xrayToggleBtn.textContent = xrayOn ? 'Рентген: вкл' : 'Рентген: выкл';
        renderXray();
      });
    }
    renderXray();

    /* 3. Process Timeline */
    const processSteps = [
      {
        num: '01',
        name: 'Discovery',
        goal: 'Понять реальную боль, контекст и бизнес-ограничения до открытия Figma.',
        artifact: 'Заметки 5 интервью, воронка, формулировка задачи на 1 абзац и список рисков.',
        ai: 'Расшифровка созвонов, группировка тикетов поддержки, поиск слепых зон в вопросах.',
        pitfall: 'Сразу прыгнуть в макеты по запросу «сделай как у конкурента», не проверив проблему.'
      },
      {
        num: '02',
        name: 'Structure & Flows',
        goal: 'Продумать скелет сценария, информационную архитектуру и все крайние состояния.',
        artifact: 'User Flow, карта состояний (Empty / Loading / Error), черновые наброски вариантов.',
        ai: 'Генерация списка неочевидных крайних случаев (нет прав, 0 результатов, обрыв сети).',
        pitfall: 'Полировать тени и радиусы, когда ещё не согласована сама логика шагов.'
      },
      {
        num: '03',
        name: 'Prototype (Figma / Code)',
        goal: 'Быстро проверить 2–3 гипотезы в реальном масштабе с живыми текстами.',
        artifact: 'Интерактивный прототип в Figma или живой прототип в браузере (v0 / Cursor / Claude Code).',
        ai: 'Сборка кликабельного HTML/React-прототипа с реальным вводом и анимацией за 20 минут.',
        pitfall: 'Влюбиться в первую версию и не сравнить минимум два разных решения.'
      },
      {
        num: '04',
        name: 'Validate',
        goal: 'Увидеть, где живые люди спотыкаются, до того как команда потратит недели на разработку.',
        artifact: '5 коротких юзабилити-сессий, таблица критичных проблем, дизайн-критика с инженерами.',
        ai: 'Суммаризация наблюдений и проверка контраста/формулировок; но живых людей AI не заменяет.',
        pitfall: 'Подсказывать участнику теста или защищать свой макет вместо молчаливого наблюдения.'
      },
      {
        num: '05',
        name: 'Ship & Measure',
        goal: 'Довести решение до продакшена без искажений и оценить реальный эффект в цифрах.',
        artifact: 'Dev Mode + токены, Design QA на тестовом стенде, события аналитики и разбор результатов.',
        ai: 'Быстрый аудит расхождений, подготовка релиз-ноутов, точечные UI-правки в коде через PR.',
        pitfall: 'Считать задачу закрытой в момент, когда ссылка на Figma ушла в Jira.'
      }
    ];

    const processTrack = rootEl.querySelector('#processTrack');
    const processDetail = rootEl.querySelector('#processDetail');
    let activeStepIdx = 0;

    function renderProcess() {
      if (!processTrack || !processDetail) return;
      processTrack.innerHTML = processSteps
        .map(
          (s, idx) => `
          <button type="button" class="timeline-step ${idx === activeStepIdx ? 'active' : ''}" data-idx="${idx}">
            <div class="timeline-step-num">Шаг ${s.num}</div>
            <div class="timeline-step-name">${s.name}</div>
          </button>`
        )
        .join('');

      const cur = processSteps[activeStepIdx];
      processDetail.innerHTML = `
        <div style="font-weight:750; font-size:16px; margin-bottom:10px;">${cur.num}. ${cur.name}</div>
        <p style="margin:0 0 8px;"><strong>Цель:</strong> ${cur.goal}</p>
        <p style="margin:0 0 8px;"><strong>Артефакты:</strong> ${cur.artifact}</p>
        <p style="margin:0 0 8px;"><strong>Где ускоряет AI (2026):</strong> ${cur.ai}</p>
        <p style="margin:0; color:var(--rose);"><strong>Главная ошибка:</strong> ${cur.pitfall}</p>
      `;

      processTrack.querySelectorAll('.timeline-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeStepIdx = Number(btn.dataset.idx);
          renderProcess();
        });
      });
    }
    renderProcess();

    /* 4. Interactive Checkout UX Audit */
    const auditIssues = {
      1: {
        title: '1. Плейсхолдер вместо постоянной подписи + три сущности в одном поле',
        desc: 'Как только человек начнёт печатать, подсказка исчезнет — он забудет порядок ввода. К тому же номер карты, имя и индекс требуют разных клавиатур, масок и браузерного автозаполнения.'
      },
      2: {
        title: '2. Тёмный паттерн (Sneak into Basket) + провальный контраст',
        desc: 'Заранее включённая галочка платной страховки и бледный текст бьют по доверию, увеличивают возвраты и нарушают требования прозрачности и контраста WCAG.'
      },
      3: {
        title: '3. Системный код ошибки вместо понятной помощи',
        desc: 'Пользователь не понимает, что означает ERR_422_INVALID_PAYLOAD и как это исправить. Хорошая ошибка называет конкретное поле и шаг к решению.'
      },
      4: {
        title: '4. Деструктивная кнопка «Очистить всё» выглядит как главное действие',
        desc: 'Опасное действие поставили рядом с оплатой в том же ярком акцентном цвете. Одно случайное нажатие стирает всю форму и гарантированно роняет конверсию.'
      },
      5: {
        title: '5. Размытая подпись «Отправить» без суммы списания',
        desc: 'В момент оплаты человеку важно точно знать, что произойдёт по клику. «Оплатить 3 490 ₽» снимает страх непредвиденного списания и работает сильнее абстрактного «Отправить».'
      }
    };

    const foundSet = new Set();
    const auditCounterBadge = rootEl.querySelector('#auditCounterBadge');
    const auditFindingsList = rootEl.querySelector('#auditFindingsList');
    const auditRevealAllBtn = rootEl.querySelector('#auditRevealAllBtn');

    function renderAuditState() {
      if (!auditCounterBadge || !auditFindingsList) return;
      auditCounterBadge.textContent = `Найдено: ${foundSet.size} / 5`;
      auditCounterBadge.className = `badge ${foundSet.size === 5 ? 'badge-emerald' : 'badge-rose'}`;

      rootEl.querySelectorAll('#checkoutAuditWidget .audit-target').forEach((el) => {
        el.classList.toggle('found', foundSet.has(Number(el.dataset.issue)));
      });

      if (foundSet.size === 0) {
        auditFindingsList.innerHTML = `<div class="audit-finding-item" style="color:var(--text-muted);">Нажмите на любой подозрительный блок внутри формы выше — здесь появится разбор найденной ошибки.</div>`;
        return;
      }

      auditFindingsList.innerHTML = Array.from(foundSet)
        .sort((a, b) => a - b)
        .map(
          (id) => `
          <div class="audit-finding-item revealed">
            <strong>${auditIssues[id].title}</strong>
            <div style="margin-top:4px; color:var(--text-secondary);">${auditIssues[id].desc}</div>
          </div>`
        )
        .join('');
    }

    rootEl.querySelectorAll('#checkoutAuditWidget .audit-target').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.issue);
        if (!foundSet.has(id)) {
          foundSet.add(id);
          renderAuditState();
          if (foundSet.size === 5 && helpers && helpers.showToast) {
            helpers.showToast('Отлично! Все 5 UX-ошибок найдены');
          }
        }
      });
    });

    if (auditRevealAllBtn) {
      auditRevealAllBtn.addEventListener('click', () => {
        [1, 2, 3, 4, 5].forEach((id) => foundSet.add(id));
        renderAuditState();
      });
    }
    renderAuditState();

    /* 5. Accordion */
    helpers.bindAccordions(rootEl);

    /* 6. Persistent Checklist & Notes button */
    helpers.bindChecklists(rootEl);
    const notesBtn = rootEl.querySelector('#openNotesFromPractice01');
    if (notesBtn) {
      notesBtn.addEventListener('click', () => helpers.openNotes());
    }

    /* 7. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer01'),
      rootEl.querySelector('#quizReset01'),
      [
        {
          q: '1. К вам пришёл PM: «Надо срочно добавить 5 фильтров в шапку каталога, потому что так сделано у конкурента». Какой первый шаг наиболее сильный?',
          options: [
            'Сразу отрисовать 5 фильтров в стиле дизайн-системы, чтобы не задерживать спринт',
            'Уточнить цель задачи, посмотреть, чем реально пользуются люди в текущем поиске/фильтрах, и проверить, какую проблему мы решаем',
            'Предложить заменить все фильтры на AI-чат',
            'Сделать красивый концепт на Dribbble и показать стейкхолдерам'
          ],
          answer: 1,
          explanation: 'Копирование конкурента переносит его чужие ограничения и ошибки. Сначала фиксируют проблему и реальное поведение пользователей, и только потом выбирают форму решения.'
        },
        {
          q: '2. Что в 2026 году сильнее всего отличает сильного продуктового дизайнера от того, кого легко заменить генеративным AI?',
          options: [
            'Скорость рисования иконок и градиентов вручную',
            'Умение формулировать задачу через общение с пользователями, проектировать крайние состояния, держать системную целостность и проверять гипотезы на живых людях',
            'Знание максимального числа плагинов Figma',
            'Полный отказ от использования AI-инструментов'
          ],
          answer: 1,
          explanation: 'AI быстро генерирует средние экраны, но не способен сам провести живой Product Discovery, взвесить компромиссы команды и нести ответственность за метрики и системную архитектуру.'
        },
        {
          q: '3. Почему текст «Оплатить 3 490 ₽» на финальной кнопке чекаута работает лучше, чем «Отправить»?',
          options: [
            'Потому что длинная кнопка занимает больше места',
            'Потому что конкретный глагол и точная сумма снимают тревогу о скрытых списаниях и прямо сообщают результат нажатия',
            'Потому что слово «Отправить» запрещено стандартом WCAG',
            'Разницы нет, главное сделать кнопку зелёной'
          ],
          answer: 1,
          explanation: 'Ясное действие с указанием результата (что случится и сколько спишется) снижает когнитивную тревогу в самый критичный момент воронки.'
        },
        {
          q: '4. Чем плоха заранее проставленная галочка подключения платной услуги (Sneak into Basket)?',
          options: [
            'Она не работает в браузере Safari',
            'Она может дать краткосрочный рост чека, но подрывает доверие, увеличивает возвраты и обращения в поддержку, а в ряде юрисдикций прямо нарушает закон',
            'Её сложно сверстать в Figma Auto Layout',
            'Она ухудшает скорость загрузки страницы'
          ],
          answer: 1,
          explanation: 'Тёмные паттерны бьют по долгосрочному удержанию (LTV) и репутации, а современные регуляторы (DSA, FTC) прямо штрафуют за скрытые подписки.'
        },
        {
          q: '5. Когда лучше всего впервые показать решение фронтенд-разработчику?',
          options: [
            'После того как все 40 экранов отполированы и утверждены директором',
            'На раннем этапе черновых сценариев и прототипа, пока изменения стоят дёшево',
            'Только после проведения A/B-теста',
            'Разработчику достаточно увидеть финальную ссылку в Jira'
          ],
          answer: 1,
          explanation: 'Раннее вовлечение инженеров помогает сразу учесть технические ограничения, API и крайние состояния, не переделывая финальный макет дважды.'
        },
        {
          q: '6. Что обязательно проверять на этапе стресс-теста макета, кроме «идеального» экрана с красивыми данными?',
          options: [
            'Только тёмную тему',
            'Пустое состояние, загрузку, ошибку сети, очень длинные тексты, отсутствие аватара и работу на узком мобильном экране',
            'Только наличие анимации при наведении курсора',
            'Соответствие трендам Behance этого месяца'
          ],
          answer: 1,
          explanation: 'В продакшене пользователи постоянно сталкиваются с пустыми списками, длинными названиями и обрывами сети. Качество продукта проверяется именно на крайних состояниях.'
        }
      ]
    );
  }
};
