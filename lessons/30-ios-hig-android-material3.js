window.UX_LESSONS['30-ios-hig-android-material3'] = {
  lead: 'Пользователи iPhone и Android годами тренируют мышечную память на своих ОС. Когда дизайнер слепо копирует iOS-макет в Android (или наоборот), человек начинает ошибаться в простейших действиях — разберём, где строго держать нативность, а где безопасно делиться кодом.',
  html: `
    <section class="lesson-section">
      <h2 id="hig-vs-m3-philosophy">Две философии: Apple HIG против Material Design 3</h2>
      <p>Нативный интерфейс работает как родной язык. Пользователь не читает документацию к вашему приложению — он переносит привычки из 30 других программ на телефоне. Если кнопка «Назад», шторка выбора и системный диалог ведут себя так, как в «Настройках» или «Картах», доверие к продукту растёт с первых секунд.</p>
      <p>Обе платформы сильно сблизились за последние пять лет (жестовая навигация, тёмная тема, крупные скругления), но их визуальная и поведенческая логика по-прежнему разная:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий</th>
              <th>iOS Human Interface Guidelines (2025–2026)</th>
              <th>Android Material Design 3 (M3 / Expressive)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Основа эстетики</strong></td>
              <td>Глубина через полупрозрачные материалы (Liquid Glass / vibrancy), размытие фона, тонкие разделители и уступчивость интерфейсу контенту.</td>
              <td>Тональные поверхности (Surface Containers) вместо резких рамок, Dynamic Color из обоев пользователя (цветовое пространство HCT), выразительная геометрия.</td>
            </tr>
            <tr>
              <td><strong>Базовая единица</strong></td>
              <td><code class="mono">pt</code> (points). Масштабирование <code class="mono">@2x / @3x</code>. Минимальная тач-цель <code class="mono">44 × 44 pt</code>.</td>
              <td><code class="mono">dp</code> для геометрии, <code class="mono">sp</code> для шрифтов. Минимальная тач-цель <code class="mono">48 × 48 dp</code>.</td>
            </tr>
            <tr>
              <td><strong>Шрифт и масштаб</strong></td>
              <td>SF Pro (Text &lt; 20 pt, Display ≥ 20 pt). Система <strong>Dynamic Type</strong> — 12 шагов размера текста в настройках ОС.</td>
              <td>Roboto (или Roboto Flex). Масштаб текста задаётся отдельно через <code class="mono">sp</code> и поддержку нелинейного шрифтового зума (Android 14+).</td>
            </tr>
            <tr>
              <td><strong>Главное действие</strong></td>
              <td>Кнопка в правом верхнем углу Top Bar или закреплённая кнопка в нижней панели (bottom bar). FAB почти не используется.</td>
              <td><strong>FAB</strong> (Floating Action Button) в правом нижнем углу — скруглённый квадрат (16 dp) или Extended FAB с подписью.</td>
            </tr>
            <tr>
              <td><strong>Возврат назад</strong></td>
              <td>Кнопка <code class="mono">&lt; Назад</code> слева сверху + свайп от левого края экрана. Нет глобальной кнопки «Назад».</td>
              <td>Системный жест с любого бокового края (с <strong>Predictive Back</strong> — превью предыдущего экрана) или нижняя 3-кнопочная панель + стрелка <code class="mono">←</code> сверху для перехода вверх по иерархии.</td>
            </tr>
            <tr>
              <td><strong>Отклик на нажатие</strong></td>
              <td>Мягкое затемнение / уменьшение непрозрачности, масштаб (spring) и лёгкий Taptic Engine.</td>
              <td>Волна <strong>Ripple</strong> от точки касания, смена состояния тона поверхности (State Layer 8–12%).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Почему «просто перекрасить iOS в Android» — дорогой антипаттерн</div>
        <p>Когда команда рисует один iOS-макет и отдаёт его Android-инженерам, на Android появляются чужеродные шевроны справа в каждой строке, центрированные заголовки с тесной кнопкой «Отмена» сверху, а системный жест «Назад» начинает закрывать приложение вместо возврата на шаг. По данным юзабилити-тестов, такие мелкие нестыковки повышают число ошибочных нажатий на 18–25%.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="native-order-lab">Лаборатория: один экран заказа в iOS HIG и Material 3</h2>
      <p>Посмотрите на один и тот же продуктовый сценарий — карточку активного заказа доставки — в трёх исполнениях: нативный <strong>iOS HIG</strong>, нативный <strong>Android Material 3</strong> и частая ошибка команд — <strong>«ленивый порт iOS на Android»</strong>. Нажимайте кнопки внутри телефона: «Опции доставки» и «Отменить заказ» покажут нативные шторки и диалоги каждой ОС.</p>

      <div class="widget-card" id="nativeLabWidget30">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой переключатель: iOS HIG vs Material 3</div>
            <div class="widget-subtitle">Сравните навигацию, типографику, шторки, диалоги и нижнюю панель на одном сценарии</div>
          </div>
          <div class="pill-toggle-group" id="osModeGroup30">
            <button type="button" class="pill-toggle active" data-os30="ios">iOS HIG</button>
            <button type="button" class="pill-toggle" data-os30="m3">Android Material 3</button>
            <button type="button" class="pill-toggle" data-os30="bad">Ошибка: порт iOS→Android</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:16px;">
            <div class="control-group">
              <div class="control-label">
                <span>Интерактивный оверлей внутри экрана</span>
                <span class="control-value" id="overlayStateLabel30">Экран заказа</span>
              </div>
              <div class="pill-toggle-group" id="overlayTriggerGroup30">
                <button type="button" class="pill-toggle active" data-ov30="none">Основной экран</button>
                <button type="button" class="pill-toggle" data-ov30="sheet">Опции (Sheet)</button>
                <button type="button" class="pill-toggle" data-ov30="dialog">Отмена (Dialog)</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Подсветка платформенных отличий</span>
                <span class="control-value" id="xrayLabel30">Выкл</span>
              </div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle" id="xrayToggle30">Показать разбор зон</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="nativePhoneStage30" style="padding:20px;"></div>
          <div class="metrics-strip" id="nativeDiffStrip30"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="navigation-typography-controls">Навигация, типографика и системные контролы в деталях</h2>
      <p>Самые болезненные расхождения между iOS и Android скрываются не в цвете кнопок, а в четырёх системных слоях: навигации, шторках, диалогах и системных пикерах.</p>

      <h3>1. Верхняя и нижняя навигация</h3>
      <ul>
        <li><strong>Заголовок и кнопка «Назад»:</strong> в iOS заголовок верхнего уровня стартует как <em>Large Title</em> (34 pt Bold) и при скролле сворачивается в центрированный 17 pt Semibold. Слева стоит шеврон с названием предыдущего экрана (<code class="mono">&lt; Заказы</code>). В Material 3 заголовок Top App Bar выровнен влево (22 sp), а стрелка <code class="mono">←</code> не дублирует название предыдущего экрана.</li>
        <li><strong>Нижняя панель:</strong> в iOS Tab Bar вмещает 3–5 пунктов; при нажатии на активный таб список обязан прокрутиться наверх или сбросить стек до корня вкладки. В Material 3 Navigation Bar активный пункт выделяется горизонтальной «пилюлей» (Active Indicator 64 × 32 dp) вокруг иконки и сменой начертания иконки с контурной на залитую.</li>
        <li><strong>Конфликт свайпов от края:</strong> на iOS свайп от левого края возвращает назад; на Android 14–16 свайп от <em>обоих</em> боковых краёв запускает Predictive Back. Не ставьте горизонтальные ползунки или важные карточки, требующие свайпа от самой кромки экрана — оставляйте 16–24 pt буфера.</li>
      </ul>

      <h3>2. Action Sheet против Modal Bottom Sheet и диалоги</h3>
      <ul>
        <li><strong>iOS Action Sheet:</strong> список действий, выплывающий снизу с отдельной кнопкой «Отмена» внизу (разделённой зазором). Опасное действие выделяют красным сверху или отдельно. На iPad этот же контрол превращается в Popover рядом с кнопкой вызова.</li>
        <li><strong>Material 3 Bottom Sheet:</strong> единая поверхность с ручкой перетаскивания (Drag Handle 32 × 4 dp) и скруглением верхних углов 28 dp. Отдельную кнопку «Отмена» не ставят — шторка закрывается тапом по затемнённому фону, свайпом вниз или системным «Назад».</li>
        <li><strong>Порядок кнопок в Alert / Dialog:</strong> на iOS при двух коротких кнопках в ряд отмена стоит <strong>слева</strong>, основное действие — <strong>справа</strong>. В Material 3 обе текстовые кнопки прижаты к правому краю: нейтральная/отмена левее, подтверждение правее — и редко заливаются ярким цветом, чтобы не провоцировать случайный тап в критическом окне.</li>
      </ul>

      <h3>3. Системные контролы, которые почти никогда не стоит перерисовывать</h3>
      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Date / Time Picker и выбор системных прав (Permissions)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>На iOS пользователь привык к компактному календарю и барабану (Wheel Picker) для времени; на Android — к календарю M3 и циферблату часов с переключением на ручной ввод с клавиатуры. Кастомный выбор даты рождения через 12 свайпов в самописном модальном окне — верный способ потерять конверсию на регистрации. Системные запросы разрешений (геолокация, пуши, камера) вообще нельзя перерисовать, но перед системным алертом стоит показать короткий экран-объяснение (Pre-permission screen), чтобы человек не нажал «Запретить» машинально.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Системный Share Sheet и автозаполнение (Autofill / Passkeys)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Используйте нативный <code class="mono">UIActivityViewController</code> (iOS) и Android Sharesheet: они знают контакты, которым человек писал 5 минут назад, и поддерживают AirDrop / Quick Share. То же касается SMS-кодов и Passkeys: стандартные поля ввода с правильными атрибутами (<code class="mono">oneTimeCode</code>) автоматически подставляют код из сообщения над клавиатурой без переключения приложений.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Dynamic Type и нелинейное масштабирование шрифта</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Около 25–30% пользователей iOS меняют размер системного шрифта в настройках. Если дизайнер фиксирует высоту строки таблицы в 48 pt и запрещает перенос текста, при увеличенном шрифте кнопка обрезается до «Оплат…». Проектируйте вертикальные списки так, чтобы при крупном Dynamic Type горизонтальная пара «Подпись — Значение» перестраивалась в вертикальную стопку.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="cross-platform-80-20">Кросс-платформенная стратегия: правило «80% общего vs 20% нативного»</h2>
      <p>Реальные продуктовые команды редко могут позволить себе две полностью независимые дизайн-системы и двойную разработку каждого экрана. Если продукт написан на Flutter, React Native или имеет общую дизайн-систему для SwiftUI + Jetpack Compose, работает прагматичное правило <strong>80 / 20</strong>:</p>
      <ul>
        <li><strong>80% — общий бренд и продуктовая логика:</strong> цвета бренда, карточки, иллюстрации, иконографика, структура экранов, бизнес-сценарии, пустые состояния, UX-тексты.</li>
        <li><strong>20% — нативный скелет и системные точки входа:</strong> навигация «Назад» и переходы между экранами, нижние шторки и алерты, системные пикеры, шрифт (или корректный фолбэк), физика скролла (bounce на iOS vs stretch overscroll на Android), тактильный отклик, оплата (Apple Pay / Google Pay / СБП) и шеринг.</li>
      </ul>

      <div class="widget-card" id="matrixWidget30">
        <div class="widget-header">
          <div>
            <div class="widget-title">Матрица решений: 80% общего vs 20% нативного</div>
            <div class="widget-subtitle">Выберите тип продукта и настройте, какие слои UI делать общими, а какие — нативными под ОС</div>
          </div>
          <div class="pill-toggle-group" id="productTypeGroup30">
            <button type="button" class="pill-toggle active" data-ptype30="fintech">Финтех / Банк</button>
            <button type="button" class="pill-toggle" data-ptype30="ecom">E-commerce</button>
            <button type="button" class="pill-toggle" data-ptype30="b2b">B2B / Утилита</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="matrixCanvas30" style="padding:16px;"></div>
          <div class="metrics-strip" id="matrixMetrics30"></div>
          <div class="level-verdict" id="matrixVerdict30" style="margin-top:14px;"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Совет уровня Staff: один токен — два платформенных адаптера</div>
        <p>В 2026 году сильные команды не рисуют в Figma по 200 дублей экранов на iOS и Android. Они собирают общие продуктовые экраны на единых Figma Variables, а платформенные компоненты-оболочки (Navigation Bar, Tab Bar, Sheet, Alert, Switch) переключают через <strong>Variable Mode (iOS / Android)</strong> или платформенный вариант в библиотеке. В спецификации фиксируются только отличия поведения: физика скролла, кнопка «Назад» и системные диалоги.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-30">Практическое задание: адаптация сценария под две ОС</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 30 · 40 минут</div>
        <h3 style="margin-top:0;">Спроектируйте экран выбора адреса доставки и фильтров для iOS HIG и Material 3</h3>
        <p>Возьмите один сценарий: пользователь открывает список сохранённых адресов, может удалить ненужный, добавить новый и выбрать время доставки. Соберите два фрейма рядом: <strong>iOS (393 × 852 pt)</strong> и <strong>Android (412 × 915 dp)</strong>, зафиксировав платформенные отличия в короткой таблице для разработки.</p>
        <ul class="checklist" data-checklist-id="l30-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Верхняя панель соответствует платформе: на iOS — шеврон Back + заголовок по центру (или Large Title), на Android — стрелка ← и заголовок слева.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Главное действие «Добавить адрес» размещено по логике ОС (кнопка в навигации или закреплённая снизу на iOS; FAB / Extended FAB на Android).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Выбор времени и подтверждение удаления показаны нативными контролами (Action Sheet / Alert на iOS vs Modal Bottom Sheet / Basic Dialog на Android).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Все тач-цели не меньше 44 × 44 pt на iOS и 48 × 48 dp на Android, шрифты не падают ниже 11–12 pt/sp.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описано поведение системного жеста «Назад» на Android (в том числе при открытой шторке и на корневом экране).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Выделено, какие 80% компонентов остаются общими между платформами в единой дизайн-системе.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-30">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по iOS HIG и Material Design 3</div>
            <div class="widget-subtitle">Проверьте умение принимать прагматичные платформенные решения</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset30">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer30"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       Widget 1: Live iOS HIG vs Material 3 vs Bad Port Simulator
       ====================================================================== */
    const osBtns = rootEl.querySelectorAll('[data-os30]');
    const ovBtns = rootEl.querySelectorAll('[data-ov30]');
    const xrayToggle = rootEl.querySelector('#xrayToggle30');
    const xrayLabel = rootEl.querySelector('#xrayLabel30');
    const ovLabel = rootEl.querySelector('#overlayStateLabel30');
    const phoneStage = rootEl.querySelector('#nativePhoneStage30');
    const diffStrip = rootEl.querySelector('#nativeDiffStrip30');

    const simState = {
      os: 'ios',
      overlay: 'none',
      xray: false
    };

    const ovNames = {
      none: 'Экран заказа',
      sheet: 'Шторка опций (Sheet)',
      dialog: 'Подтверждение отмены'
    };

    function renderNativePhone() {
      if (!phoneStage || !diffStrip) return;
      const isIOS = simState.os === 'ios';
      const isM3 = simState.os === 'm3';
      const isBad = simState.os === 'bad';

      if (ovLabel) ovLabel.textContent = ovNames[simState.overlay];
      if (xrayLabel) xrayLabel.textContent = simState.xray ? 'Вкл' : 'Выкл';

      const xrayRing = (color, label) =>
        simState.xray
          ? `outline:2px dashed ${color}; outline-offset:2px; position:relative;`
          : '';

      const xrayTag = (color, text) =>
        simState.xray
          ? `<span style="position:absolute; top:-10px; right:6px; background:${color}; color:#fff; font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:99px; z-index:5; letter-spacing:0.02em; white-space:nowrap;">${text}</span>`
          : '';

      const phoneBg = isM3 ? 'var(--bg)' : 'var(--bg-subtle)';
      const cardRadius = isM3 ? '18px' : '12px';
      const fontStack = isIOS
        ? "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif"
        : "'Roboto', 'Inter', system-ui, sans-serif";

      /* Status Bar */
      const statusBar = isIOS
        ? `<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 18px 6px; font-size:11px; font-weight:700; color:var(--text);">
             <span>9:41</span>
             <span style="width:74px; height:18px; border-radius:99px; background:#0f172a; display:inline-block;"></span>
             <span>5G 100%</span>
           </div>`
        : `<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 16px 6px; font-size:11px; font-weight:600; color:var(--text-secondary);">
             <span>12:30</span>
             <span style="width:12px; height:12px; border-radius:99px; background:#0f172a; display:inline-block;"></span>
             <span>LTE · 94%</span>
           </div>`;

      /* Top App Bar / Navigation Bar */
      let topBar = '';
      if (isIOS) {
        topBar = `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px 10px; border-bottom:1px solid var(--border); background:var(--surface); ${xrayRing('#3b82f6', 'iOS Nav Bar')}">
            ${xrayTag('#3b82f6', 'Back с текстом + центр')}
            <span style="color:var(--accent); font-size:13.5px; font-weight:500;">‹ Заказы</span>
            <span style="font-size:15px; font-weight:700; color:var(--text);">Заказ #4821</span>
            <button type="button" data-phone-action="sheet" style="border:none; background:transparent; color:var(--accent); font-size:13.5px; font-weight:600; cursor:pointer; padding:2px 4px;">Опции</button>
          </div>`;
      } else if (isM3) {
        topBar = `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:var(--surface); ${xrayRing('#10b981', 'M3 Top Bar')}">
            ${xrayTag('#10b981', 'Стрелка ← + заголовок слева')}
            <div style="display:flex; align-items:center; gap:12px;">
              <span style="font-size:18px; color:var(--text); line-height:1;">←</span>
              <span style="font-size:17px; font-weight:600; color:var(--text);">Заказ #4821</span>
            </div>
            <button type="button" data-phone-action="sheet" style="border:none; background:transparent; color:var(--text-secondary); font-size:18px; cursor:pointer; padding:2px 6px; border-radius:99px;">⋮</button>
          </div>`;
      } else {
        topBar = `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px 10px; border-bottom:1px solid var(--border); background:var(--surface); ${xrayRing('#e11d48', 'Антипаттерн')}">
            ${xrayTag('#e11d48', 'Чужой ‹ Back на Android')}
            <span style="color:var(--accent); font-size:13px;">‹ Назад</span>
            <span style="font-size:14.5px; font-weight:700; color:var(--text);">Заказ #4821</span>
            <button type="button" data-phone-action="sheet" style="border:none; background:transparent; color:var(--accent); font-size:13px; cursor:pointer;">Ещё</button>
          </div>`;
      }

      /* Card Content */
      const itemRows = isIOS
        ? `
          <div style="background:var(--surface); border-radius:12px; overflow:hidden; border:1px solid var(--border); ${xrayRing('#8b5cf6', 'Inset Grouped')}">
            ${xrayTag('#8b5cf6', 'Inset Grouped List + шевроны')}
            <div style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; border-bottom:1px solid var(--border); font-size:13px;">
              <div>
                <div style="font-weight:600; color:var(--text);">Курьер в пути · 12 мин</div>
                <div style="font-size:11.5px; color:var(--text-muted);">ул. Покровка, 24, кв. 18</div>
              </div>
              <span style="color:var(--text-muted); font-size:16px;">›</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; font-size:13px;">
              <span style="color:var(--text);">Оплата · Apple Pay</span>
              <span style="font-weight:650; color:var(--text);">1 490 ₽</span>
            </div>
          </div>`
        : isM3
        ? `
          <div style="background:var(--surface); border-radius:20px; padding:14px; border:1px solid var(--border); box-shadow:0 1px 2px rgba(0,0,0,0.04); ${xrayRing('#10b981', 'M3 Tonal Card')}">
            ${xrayTag('#10b981', 'Tonal Surface 20dp, без шевронов')}
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <span style="width:34px; height:34px; border-radius:12px; background:var(--accent-soft); color:var(--accent); display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size:14px;">🚚</span>
              <div>
                <div style="font-size:14px; font-weight:600; color:var(--text);">Курьер будет через 12 мин</div>
                <div style="font-size:12px; color:var(--text-muted);">ул. Покровка, 24, кв. 18</div>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border); font-size:13px;">
              <span style="color:var(--text-secondary);">Google Pay · **** 4820</span>
              <span style="font-weight:700; color:var(--text);">1 490 ₽</span>
            </div>
          </div>`
        : `
          <div style="background:var(--surface); border-radius:10px; overflow:hidden; border:1px solid var(--border); ${xrayRing('#e11d48', 'iOS-список в Android')}">
            ${xrayTag('#e11d48', 'Лишние шевроны › на Android')}
            <div style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; border-bottom:1px solid var(--border); font-size:13px;">
              <div>
                <div style="font-weight:600; color:var(--text);">Курьер в пути · 12 мин</div>
                <div style="font-size:11.5px; color:var(--text-muted);">ул. Покровка, 24, кв. 18</div>
              </div>
              <span style="color:var(--text-muted); font-size:16px;">›</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; padding:11px 14px; font-size:13px;">
              <span style="color:var(--text);">Оплата · Карта</span>
              <span style="font-weight:650; color:var(--text);">1 490 ₽ ›</span>
            </div>
          </div>`;

      /* Action buttons inside body */
      const bodyActions = isM3
        ? `
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button type="button" data-phone-action="sheet" style="flex:1; padding:10px 12px; border-radius:99px; border:1px solid var(--border-strong); background:var(--surface); color:var(--accent); font-size:12.5px; font-weight:650; cursor:pointer;">Опции доставки</button>
            <button type="button" data-phone-action="dialog" style="padding:10px 14px; border-radius:99px; border:none; background:var(--rose-soft); color:var(--rose); font-size:12.5px; font-weight:650; cursor:pointer;">Отменить</button>
          </div>
          <div style="display:flex; justify-content:flex-end; margin-top:14px; ${xrayRing('#10b981', 'M3 FAB')}">
            ${xrayTag('#10b981', 'Extended FAB 16dp')}
            <button type="button" data-phone-action="sheet" style="display:inline-flex; align-items:center; gap:8px; padding:11px 16px; border-radius:16px; border:none; background:var(--accent); color:#fff; font-size:13px; font-weight:650; box-shadow:0 4px 12px rgba(37,99,235,0.3); cursor:pointer;">💬 Чат с курьером</button>
          </div>`
        : `
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px; ${xrayRing(isBad ? '#e11d48' : '#3b82f6', 'CTA')}">
            ${xrayTag(isBad ? '#e11d48' : '#3b82f6', isBad ? 'Нет FAB, чужая кнопка' : 'Полная iOS-кнопка 12pt')}
            <button type="button" data-phone-action="sheet" style="width:100%; padding:11px 14px; border-radius:12px; border:none; background:var(--accent); color:#fff; font-size:13.5px; font-weight:650; cursor:pointer;">Опции доставки</button>
            <button type="button" data-phone-action="dialog" style="width:100%; padding:10px 14px; border-radius:12px; border:none; background:var(--rose-soft); color:var(--rose); font-size:13px; font-weight:600; cursor:pointer;">Отменить заказ</button>
          </div>`;

      /* Bottom Navigation */
      const bottomNav = isM3
        ? `
          <div style="display:grid; grid-template-columns:repeat(4,1fr); padding:8px 8px 10px; background:var(--surface); border-top:1px solid var(--border); ${xrayRing('#10b981', 'M3 Nav Bar')}">
            ${xrayTag('#10b981', 'Active Indicator Pill 64×32dp')}
            ${[
              ['🏠', 'Главная', false],
              ['📦', 'Заказы', true],
              ['🔎', 'Поиск', false],
              ['👤', 'Профиль', false]
            ]
              .map(
                ([ic, lbl, act]) => `
              <div style="display:flex; flex-direction:column; align-items:center; gap:3px;">
                <span style="padding:3px 16px; border-radius:99px; font-size:13px; background:${act ? 'var(--accent-soft)' : 'transparent'};">${ic}</span>
                <span style="font-size:10.5px; font-weight:${act ? '700' : '500'}; color:${act ? 'var(--text)' : 'var(--text-muted)'};">${lbl}</span>
              </div>`
              )
              .join('')}
          </div>`
        : `
          <div style="display:grid; grid-template-columns:repeat(4,1fr); padding:8px 6px 12px; background:var(--surface); border-top:1px solid var(--border); ${xrayRing(isBad ? '#e11d48' : '#3b82f6', 'Tab Bar')}">
            ${xrayTag(isBad ? '#e11d48' : '#3b82f6', isBad ? 'iOS Tab Bar + 3 системные кнопки снизу' : 'iOS Tab Bar + Home Indicator')}
            ${[
              ['🏠', 'Главная', false],
              ['📦', 'Заказы', true],
              ['🔎', 'Поиск', false],
              ['👤', 'Профиль', false]
            ]
              .map(
                ([ic, lbl, act]) => `
              <div style="display:flex; flex-direction:column; align-items:center; gap:2px;">
                <span style="font-size:14px; opacity:${act ? '1' : '0.55'};">${ic}</span>
                <span style="font-size:10px; font-weight:${act ? '650' : '500'}; color:${act ? 'var(--accent)' : 'var(--text-muted)'};">${lbl}</span>
              </div>`
              )
              .join('')}
          </div>`;

      /* System Bottom Handle */
      const sysBar = isIOS
        ? `<div style="display:flex; justify-content:center; padding:4px 0 8px; background:var(--surface);"><span style="width:110px; height:4px; border-radius:99px; background:var(--text); opacity:0.28;"></span></div>`
        : isM3
        ? `<div style="display:flex; justify-content:center; padding:4px 0 7px; background:var(--surface);"><span style="width:84px; height:3px; border-radius:99px; background:var(--text); opacity:0.25;"></span></div>`
        : `<div style="display:flex; justify-content:space-around; align-items:center; padding:6px 24px 8px; background:var(--bg-subtle); border-top:1px solid var(--border); color:var(--text-muted); font-size:12px;"><span>◁</span><span>○</span><span>▢</span></div>`;

      /* Interactive Overlay (Sheet or Dialog) */
      let overlayHTML = '';
      if (simState.overlay === 'sheet') {
        if (isM3) {
          overlayHTML = `
            <div style="position:absolute; inset:0; background:rgba(15,23,42,0.46); display:flex; flex-direction:column; justify-content:flex-end; z-index:10;">
              <div style="background:var(--surface); border-radius:28px 28px 0 0; padding:10px 16px 18px;">
                <div style="width:34px; height:4px; border-radius:99px; background:var(--border-strong); margin:0 auto 12px;"></div>
                <div style="font-size:15px; font-weight:650; color:var(--text); margin-bottom:10px;">Опции доставки (M3 Bottom Sheet)</div>
                <div style="display:flex; flex-direction:column; gap:6px; font-size:13px;">
                  <div style="padding:10px 12px; border-radius:12px; background:var(--bg-subtle); color:var(--text);">🚪 Оставить у двери</div>
                  <div style="padding:10px 12px; border-radius:12px; background:var(--bg-subtle); color:var(--text);">📞 Позвонить за 10 минут</div>
                  <div style="padding:10px 12px; border-radius:12px; background:var(--bg-subtle); color:var(--text);">🗺 Сменить адрес</div>
                </div>
                <div style="font-size:11px; color:var(--text-muted); margin-top:10px; text-align:center;">Закрытие: свайп вниз, тап по фону или системный Back</div>
                <button type="button" data-phone-action="none" style="margin-top:8px; width:100%; padding:8px; border-radius:99px; border:1px solid var(--border-strong); background:transparent; color:var(--text-secondary); font-size:12px; cursor:pointer;">Свернуть превью</button>
              </div>
            </div>`;
        } else {
          overlayHTML = `
            <div style="position:absolute; inset:0; background:rgba(15,23,42,0.46); display:flex; flex-direction:column; justify-content:flex-end; padding:10px; z-index:10;">
              <div style="background:var(--surface); border-radius:14px; overflow:hidden; margin-bottom:8px; text-align:center;">
                <div style="padding:9px 12px; font-size:11.5px; color:var(--text-muted); border-bottom:1px solid var(--border);">${isBad ? 'Чужой iOS Action Sheet на Android!' : 'iOS Action Sheet · Опции доставки'}</div>
                <div style="padding:12px; font-size:14px; color:var(--accent); border-bottom:1px solid var(--border);">Оставить у двери</div>
                <div style="padding:12px; font-size:14px; color:var(--accent); border-bottom:1px solid var(--border);">Позвонить за 10 минут</div>
                <div style="padding:12px; font-size:14px; color:var(--rose); font-weight:600;">Отменить заказ</div>
              </div>
              <button type="button" data-phone-action="none" style="width:100%; padding:12px; border-radius:14px; border:none; background:var(--surface); color:var(--accent); font-size:14px; font-weight:700; cursor:pointer;">Отмена</button>
            </div>`;
        }
      } else if (simState.overlay === 'dialog') {
        if (isM3) {
          overlayHTML = `
            <div style="position:absolute; inset:0; background:rgba(15,23,42,0.48); display:flex; align-items:center; justify-content:center; padding:18px; z-index:10;">
              <div style="background:var(--surface); border-radius:28px; padding:20px; width:100%; box-shadow:var(--shadow-sm);">
                <div style="font-size:17px; font-weight:600; color:var(--text); margin-bottom:8px;">Отменить заказ #4821?</div>
                <div style="font-size:13px; line-height:1.45; color:var(--text-secondary); margin-bottom:18px;">Курьер уже забрал пакет. Деньги вернутся на карту в течение 1–3 дней.</div>
                <div style="display:flex; justify-content:flex-end; gap:8px;">
                  <button type="button" data-phone-action="none" style="border:none; background:transparent; color:var(--text-secondary); font-size:13px; font-weight:650; padding:8px 12px; border-radius:99px; cursor:pointer;">Оставить</button>
                  <button type="button" data-phone-action="none" style="border:none; background:transparent; color:var(--rose); font-size:13px; font-weight:700; padding:8px 12px; border-radius:99px; cursor:pointer;">Отменить заказ</button>
                </div>
              </div>
            </div>`;
        } else {
          overlayHTML = `
            <div style="position:absolute; inset:0; background:rgba(15,23,42,0.48); display:flex; align-items:center; justify-content:center; padding:24px; z-index:10;">
              <div style="background:var(--surface); border-radius:14px; width:100%; overflow:hidden; text-align:center; box-shadow:var(--shadow-sm);">
                <div style="padding:16px 16px 14px;">
                  <div style="font-size:15px; font-weight:700; color:var(--text); margin-bottom:5px;">Отменить заказ?</div>
                  <div style="font-size:12.5px; line-height:1.4; color:var(--text-secondary);">${isBad ? 'iOS Alert на Android: текст по центру и разделители между кнопками.' : 'Курьер уже забрал пакет. Возврат займёт 1–3 дня.'}</div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; border-top:1px solid var(--border);">
                  <button type="button" data-phone-action="none" style="border:none; border-right:1px solid var(--border); background:transparent; color:var(--accent); font-size:14px; font-weight:600; padding:11px 6px; cursor:pointer;">Оставить</button>
                  <button type="button" data-phone-action="none" style="border:none; background:transparent; color:var(--rose); font-size:14px; font-weight:700; padding:11px 6px; cursor:pointer;">Отменить</button>
                </div>
              </div>
            </div>`;
        }
      }

      const sideNotes = isIOS
        ? [
            ['Навигация', 'Центрированный заголовок, кнопка ‹ Заказы слева и свайп от левого края.'],
            ['Иерархия', 'Сгруппированные inset-карточки, тонкие разделители и шевроны › как индикатор перехода.'],
            ['Оверлеи', 'Action Sheet с выделенной кнопкой «Отмена» внизу; Alert с центрированным текстом и кнопками в ряд.'],
            ['Тач-цели', 'Минимум 44 × 44 pt, системный Dynamic Type и Home Indicator снизу (34 pt safe area).']
          ]
        : isM3
        ? [
            ['Навигация', 'Стрелка ← + заголовок слева; системный жест Predictive Back от обоих краёв экрана.'],
            ['Иерархия', 'Тональные контейнеры (20 dp), без шевронов в списках; Extended FAB для главного действия.'],
            ['Оверлеи', 'Modal Bottom Sheet с Drag Handle (28 dp сверху) без кнопки «Отмена»; Basic Dialog с кнопками справа.'],
            ['Тач-цели', 'Минимум 48 × 48 dp, Navigation Bar с Active Indicator Pill 64 × 32 dp.']
          ]
        : [
            ['Конфликт «Назад»', 'Верхний ‹ Назад дублирует нижнюю системную кнопку ◁ — пользователь путается, куда его вернёт тап.'],
            ['Чужая эстетика', 'Шевроны › и iOS Action Sheet на Android считываются как дешёвый кросс-платформенный порт.'],
            ['Опасная зона снизу', 'iOS Tab Bar вплотную прилип к системной 3-кнопочной панели Android — частые случайные выходы на рабочий стол.'],
            ['Вывод', 'Экономия 2 дней на макетах превращается в десятки негативных отзывов в Google Play.']
          ];

      phoneStage.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(270px,312px) 1fr; gap:22px; align-items:start;">
          <div style="position:relative; border:6px solid #1e293b; border-radius:${isIOS ? '36px' : '28px'}; background:${phoneBg}; overflow:hidden; font-family:${fontStack}; box-shadow:0 12px 30px rgba(15,23,42,0.14);">
            ${statusBar}
            ${topBar}
            <div style="padding:14px; min-height:248px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); font-weight:700; margin-bottom:8px;">
                  ${isIOS ? 'Статус заказа' : isM3 ? 'Доставка сегодня' : 'Статус заказа'}
                </div>
                ${itemRows}
              </div>
              ${bodyActions}
            </div>
            ${bottomNav}
            ${sysBar}
            ${overlayHTML}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="badge ${isIOS ? 'badge-accent' : isM3 ? 'badge-emerald' : 'badge-rose'}">
                ${isIOS ? 'Apple HIG · iOS' : isM3 ? 'Google Material Design 3' : 'Антипаттерн: слепой порт'}
              </span>
              <span style="font-size:12.5px; color:var(--text-muted);">Кликайте кнопки внутри макета телефона</span>
            </div>
            ${sideNotes
              .map(
                ([title, desc]) => `
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:12px 14px;">
                <div style="font-size:13px; font-weight:700; color:var(--text); margin-bottom:3px;">${title}</div>
                <div style="font-size:13px; line-height:1.48; color:var(--text-secondary);">${desc}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;

      phoneStage.querySelectorAll('[data-phone-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          simState.overlay = btn.dataset.phoneAction;
          ovBtns.forEach((b) => b.classList.toggle('active', b.dataset.ov30 === simState.overlay));
          renderNativePhone();
        });
      });

      const metrics = isIOS
        ? [
            ['Мин. тач-цель', '44 × 44 pt', 'Apple HIG'],
            ['Нативный шрифт', 'SF Pro', 'Dynamic Type'],
            ['Шторка', 'Action Sheet', 'С кнопкой «Отмена»'],
            ['Диалог', 'iOS Alert', 'Центр + 2 колонки']
          ]
        : isM3
        ? [
            ['Мин. тач-цель', '48 × 48 dp', 'Material 3'],
            ['Нативный шрифт', 'Roboto (sp)', 'Нелинейный зум'],
            ['Шторка', 'Bottom Sheet', 'Drag Handle 32×4dp'],
            ['Диалог', 'Basic Dialog', 'Кнопки справа']
          ]
        : [
            ['Риск промаха', '+24%', 'Таббар у системных кнопок'],
            ['Нативность', 'Низкая', 'Чужой Back и шевроны'],
            ['Оценка в Play', '−0.4 ★', 'Типичные жалобы на «кривой порт»'],
            ['Экономия', 'Мнимая', 'Переделка после релиза дороже']
          ];

      diffStrip.innerHTML = metrics
        .map(
          ([lbl, val, sub]) => `
          <div class="metric-card">
            <div class="metric-card-label">${lbl}</div>
            <div class="metric-card-val">${val}</div>
            <div class="metric-card-sub">${sub}</div>
          </div>`
        )
        .join('');
    }

    osBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        simState.os = btn.dataset.os30;
        osBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderNativePhone();
      });
    });

    ovBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        simState.overlay = btn.dataset.ov30;
        ovBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderNativePhone();
      });
    });

    if (xrayToggle) {
      xrayToggle.addEventListener('click', () => {
        simState.xray = !simState.xray;
        xrayToggle.classList.toggle('active', simState.xray);
        renderNativePhone();
      });
    }

    renderNativePhone();

    /* ======================================================================
       Widget 2: Cross-Platform Matrix "80% Shared vs 20% Native"
       ====================================================================== */
    const ptypeBtns = rootEl.querySelectorAll('[data-ptype30]');
    const matrixCanvas = rootEl.querySelector('#matrixCanvas30');
    const matrixMetrics = rootEl.querySelector('#matrixMetrics30');
    const matrixVerdict = rootEl.querySelector('#matrixVerdict30');

    const layerDefs = [
      { id: 'back', name: 'Навигация «Назад» и переходы', rec: 'native', costNative: 1.5, frictionIfShared: 28, note: 'Свайп от края и Predictive Back ломаются при кастомной навигации.' },
      { id: 'sheets', name: 'Алерты, шторки и Date Picker', rec: 'native', costNative: 1.5, frictionIfShared: 24, note: 'Нативные пикеры даты и диалоги экономят время и не раздражают.' },
      { id: 'pay', name: 'Оплата, Share Sheet и биометрия', rec: 'native', costNative: 1.0, frictionIfShared: 30, note: 'Apple Pay / Google Pay / Face ID обязаны быть системными.' },
      { id: 'cards', name: 'Карточки каталога и контент', rec: 'shared', costNative: 3.0, frictionIfShared: 2, note: 'Общая продуктовая вёрстка сохраняет узнаваемость бренда.' },
      { id: 'tokens', name: 'Цветовая палитра, иконки, отступы', rec: 'shared', costNative: 2.5, frictionIfShared: 3, note: 'Единые Figma Variables и токены ускоряют разработку вдвое.' },
      { id: 'forms', name: 'Поля ввода, фильтры и поиск', rec: 'shared', costNative: 2.5, frictionIfShared: 6, note: 'Единая логика валидации и общие компоненты форм с нативной клавиатурой.' },
      { id: 'tabbar', name: 'Нижняя навигация (Tab / Nav Bar)', rec: 'native', costNative: 1.0, frictionIfShared: 14, note: 'Адаптация индикатора и Safe Area предотвращает конфликты с ОС.' },
      { id: 'empty', name: 'Пустые состояния и иллюстрации', rec: 'shared', costNative: 2.0, frictionIfShared: 0, note: 'Полностью общие ассеты и UX-тексты на обеих платформах.' }
    ];

    const presetsByProduct = {
      fintech: { back: 'native', sheets: 'native', pay: 'native', cards: 'shared', tokens: 'shared', forms: 'shared', tabbar: 'native', empty: 'shared' },
      ecom: { back: 'native', sheets: 'native', pay: 'native', cards: 'shared', tokens: 'shared', forms: 'shared', tabbar: 'shared', empty: 'shared' },
      b2b: { back: 'native', sheets: 'native', pay: 'native', cards: 'shared', tokens: 'shared', forms: 'shared', tabbar: 'native', empty: 'shared' }
    };

    let currentPType = 'fintech';
    let choices = { ...presetsByProduct.fintech };

    function renderMatrix() {
      if (!matrixCanvas || !matrixMetrics || !matrixVerdict) return;

      const sharedCount = Object.values(choices).filter((v) => v === 'shared').length;
      const nativeCount = layerDefs.length - sharedCount;
      const sharedPct = Math.round((sharedCount / layerDefs.length) * 100);
      const nativePct = 100 - sharedPct;

      let extraSprints = 0;
      let uxFriction = 0;
      layerDefs.forEach((item) => {
        const mode = choices[item.id];
        if (mode === 'native') extraSprints += item.costNative;
        if (mode === 'shared') uxFriction += item.frictionIfShared;
      });

      const productBonus = currentPType === 'fintech' ? 1.15 : currentPType === 'b2b' ? 1.05 : 0.9;
      uxFriction = Math.min(100, Math.round(uxFriction * productBonus));

      matrixCanvas.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${layerDefs
            .map((item) => {
              const mode = choices[item.id];
              const mismatch = mode !== item.rec;
              return `
                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:10px; background:var(--surface); border:1px solid ${mismatch ? 'var(--amber)' : 'var(--border)'};">
                  <div style="min-width:210px; flex:1;">
                    <div style="font-size:13.5px; font-weight:650; color:var(--text);">
                      ${item.name}
                      ${mismatch ? '<span class="badge badge-amber" style="margin-left:6px; font-size:10.5px;">Компромисс</span>' : ''}
                    </div>
                    <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">${item.note}</div>
                  </div>
                  <div class="pill-toggle-group">
                    <button type="button" class="pill-toggle ${mode === 'shared' ? 'active' : ''}" data-layer30="${item.id}" data-val30="shared">Общий (Shared)</button>
                    <button type="button" class="pill-toggle ${mode === 'native' ? 'active' : ''}" data-layer30="${item.id}" data-val30="native">Нативный (OS)</button>
                  </div>
                </div>`;
            })
            .join('')}
        </div>
      `;

      matrixCanvas.querySelectorAll('[data-layer30]').forEach((btn) => {
        btn.addEventListener('click', () => {
          choices[btn.dataset.layer30] = btn.dataset.val30;
          renderMatrix();
        });
      });

      matrixMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Пропорция</div>
          <div class="metric-card-val">${sharedPct}% / ${nativePct}%</div>
          <div class="metric-card-sub">Общего / Нативного</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Доп. трудозатраты</div>
          <div class="metric-card-val">+${extraSprints.toFixed(1)} спр.</div>
          <div class="metric-card-sub">На поддержку 2 платформ</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">UX-трение на ОС</div>
          <div class="metric-card-val" style="color:${uxFriction > 35 ? 'var(--rose)' : uxFriction > 15 ? 'var(--amber)' : 'var(--emerald)'};">${uxFriction} / 100</div>
          <div class="metric-card-sub">${uxFriction <= 15 ? 'Ощущается родным' : uxFriction <= 35 ? 'Заметные компромиссы' : 'Высокий риск жалоб'}</div>
        </div>
      `;

      let verdict = '';
      if (uxFriction <= 18 && extraSprints <= 6.5) {
        verdict = '<strong>Оптимальный баланс (зона 80/20):</strong> команда переиспользует бренд-систему, карточки и бизнес-логику, но оставляет нативными системную навигацию, шторки и платёжные модули. Минимальное трение без двойной стоимости разработки.';
      } else if (uxFriction > 35) {
        verdict = '<strong>Перекос в слепую унификацию:</strong> вы сэкономили время на старте, но сделали общими системные паттерны (навигация, пикеры или оплата). Пользователи одной из ОС будут регулярно спотыкаться о непривычное поведение.';
      } else if (extraSprints > 9) {
        verdict = '<strong>Перекос в дублирование:</strong> вы разделяете по ОС даже продуктовые карточки, токены и пустые состояния. Дизайн-система и релизы замедлятся почти вдвое без ощутимого выигрыша для пользователя.';
      } else {
        verdict = '<strong>Рабочий компромисс:</strong> проверьте подсвеченные жёлтым строки — возможно, перенос одного-двух слоёв даст лучшую экономику или более чистое нативное ощущение.';
      }
      matrixVerdict.innerHTML = verdict;
    }

    ptypeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPType = btn.dataset.ptype30;
        choices = { ...presetsByProduct[currentPType] };
        ptypeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderMatrix();
      });
    });

    renderMatrix();

    /* ======================================================================
       Accordions, Checklists & Quiz
       ====================================================================== */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer30'),
      rootEl.querySelector('#quizReset30'),
      [
        {
          q: '1. Вы делаете приложение на Flutter для iOS и Android. Разработчики предлагают нарисовать одну общую кнопку «‹ Назад» сверху и отключить системный жест свайпа с правого края на Android. Как поступить?',
          options: [
            'Согласиться — так экраны будут на 100% идентичными на обоих телефонах',
            'Оставить нативную навигацию и системный жест Predictive Back на Android, даже если верхняя панель немного отличается по платформе',
            'Убрать кнопку «Назад» вообще на обеих платформах',
            'Сделать свайп назад снизу вверх'
          ],
          answer: 1,
          explanation: 'Возврат назад — базовый рефлекс ОС. Поломка системного жеста Android мгновенно вызывает раздражение и ощущение «чужого» приложения.'
        },
        {
          q: '2. Чем отличается закрытие Material 3 Modal Bottom Sheet от iOS Action Sheet?',
          options: [
            'Ничем — в обоих случаях обязательна красная кнопка «Закрыть» сверху',
            'В iOS Action Sheet традиционно есть отдельная кнопка «Отмена» внизу, а в Material 3 Bottom Sheet её не ставят: шторка закрывается свайпом, тапом по фону или системным «Назад»',
            'В Material 3 шторку нельзя закрыть свайпом',
            'В iOS Action Sheet нельзя размещать деструктивные действия'
          ],
          answer: 1,
          explanation: 'На Android кнопка «Отмена» внутри шторки дублирует системный жест Back и занимает полезную высоту. На iOS она служит явной безопасной точкой выхода.'
        },
        {
          q: '3. Какие минимальные размеры тач-цели заданы в Apple HIG и Material Design 3?',
          options: [
            '24 × 24 pt на iOS и 32 × 32 dp на Android',
            '44 × 44 pt на iOS и 48 × 48 dp на Android',
            '60 × 60 pt на iOS и 40 × 40 dp на Android',
            'Оба гайдлайна требуют ровно 36 × 36 px'
          ],
          answer: 1,
          explanation: '44 × 44 pt (Apple) и 48 × 48 dp (Google) соответствуют примерно 7–9 мм физического экрана — средней подушечке пальца без промахов.'
        },
        {
          q: '4. Пользователь включил увеличенный системный шрифт (Dynamic Type / Font Scale 150%). Что должно произойти в строке настроек «Доставка — Бесплатно от 1 500 ₽»?',
          options: [
            'Шрифт нужно принудительно заблокировать на 14 pt, чтобы макет не поехал',
            'Обрезать оба текста многоточием «Доста… — Беспл…»',
            'Увеличить кегль и при нехватке ширины перестроить строку в вертикальную стопку (заголовок сверху, значение снизу)',
            'Скрыть значение и показать тултип'
          ],
          answer: 2,
          explanation: 'Поддержка Dynamic Type и масштабирования sp — требование доступности и качества. Адаптивный перенос в колонку сохраняет читаемость без обрезки смысла.'
        },
        {
          q: '5. В диалоге подтверждения удаления заказа на Android Material 3 вы размещаете две кнопки: «Оставить» и «Удалить». Как их оформить по гайдлайну M3?',
          options: [
            'Растянуть на всю ширину через вертикальный разделитель, как в iOS Alert',
            'Выровнять обе текстовые кнопки по правому краю диалога: нейтральную («Оставить») левее, подтверждение («Удалить») правее',
            'Поставить кнопку «Удалить» в левый верхний угол диалога',
            'Залить обе кнопки ярким зелёным цветом'
          ],
          answer: 1,
          explanation: 'В Material 3 Basic Dialog кнопки выравниваются по правому краю; подтверждающее действие стоит крайним справа, а отмена — слева от него.'
        },
        {
          q: '6. Что относится к «80% общего», а что к «20% нативного» в кросс-платформенной дизайн-системе?',
          options: [
            'Общие — системные алерты и Apple Pay; нативные — цвета бренда и логотип',
            'Общие — продуктовые карточки, бренд-токены, иллюстрации и бизнес-логика; нативные — навигация Back, пикеры дат, шторки, шеринг и оплата',
            'Всё должно быть на 100% общим, иначе теряется смысл кросс-платформы',
            'Всё должно рисоваться с нуля отдельно под каждую ОС'
          ],
          answer: 1,
          explanation: 'Разделение 80/20 экономит ресурс команды на бизнес-экранах и одновременно сохраняет родные системные рефлексы пользователя.'
        }
      ]
    );
  }
};
