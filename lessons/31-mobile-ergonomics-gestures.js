window.UX_LESSONS['31-mobile-ergonomics-gestures'] = {
  lead: 'За десять лет диагональ массового смартфона выросла с 4.7 до 6.7 дюйма, а длина большого пальца не изменилась. Разбираем физику хвата одной рукой, реальные тач-цели, Safe Areas, ловушку открытой клавиатуры и надёжный офлайн.',
  html: `
    <section class="lesson-section">
      <h2 id="thumb-zone-ergonomics">Физика ладони: зоны большого пальца на 6.7-дюймовом экране</h2>
      <p>Наблюдения Стивена Хубера за реальными людьми в транспорте, очередях и на ходу показали: примерно <strong>49%</strong> времени человек управляет телефоном одной рукой, <strong>36%</strong> придерживает корпус одной ладонью и касается пальцем другой, и лишь <strong>15%</strong> держит устройство двумя руками (обычно при наборе длинного текста).</p>
      <p>Пока экраны были 4–5 дюймов, до верхнего левого угла ещё можно было дотянуться без акробатики. На современном смартфоне 6.7" верхняя треть экрана превратилась в труднодоступную зону: чтобы нажать кнопку поиска или фильтра в шапке, человеку приходится перехватывать скользкий корпус, рискуя уронить устройство.</p>
      <p>Отсюда — главный сдвиг мобильной архитектуры последних лет: адресная строка Safari и Chrome, фильтры в маркетплейсах, кнопки действий и навигация переехали в нижнюю треть экрана, а верхняя зона осталась под чтение, заголовки и редкие настройки.</p>

      <div class="widget-card" id="thumbLabWidget31">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивная карта зон большого пальца (Thumb Zone)</div>
            <div class="widget-subtitle">Меняйте хват, диагональ экрана и расположение контролов — следите за попаданием кнопок в комфортную зону</div>
          </div>
          <div class="pill-toggle-group" id="handModeGroup31">
            <button type="button" class="pill-toggle active" data-hand31="right">Правая рука</button>
            <button type="button" class="pill-toggle" data-hand31="left">Левая рука</button>
            <button type="button" class="pill-toggle" data-hand31="both">Две руки</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:16px;">
            <div class="control-group">
              <div class="control-label">
                <span>Диагональ смартфона</span>
                <span class="control-value" id="screenSizeLabel31">6.7" (Pro Max / Ultra)</span>
              </div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle" data-size31="compact">5.8" Компакт</button>
                <button type="button" class="pill-toggle active" data-size31="large">6.7" Крупный</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Компоновка действий на экране</span>
                <span class="control-value" id="layoutModeLabel31">Всё в шапке (устарело)</span>
              </div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-layout31="top">Действия сверху</button>
                <button type="button" class="pill-toggle" data-layout31="bottom">Эргономика снизу</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="thumbCanvas31" style="padding:20px;"></div>
          <div class="metrics-strip" id="thumbMetrics31"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Левши и правши: почему нельзя прибивать кнопку только к правому углу</div>
        <p>Около 10–12% людей — левши, а правши регулярно держат телефон в левой руке, когда правая занята кофе, сумкой или поручнем в метро. Переключите хват выше с «Правой» на «Левую» и посмотрите на правый нижний угол: кнопка в самом краю сразу попадает в зону растяжения. Самая универсальная область — <strong>широкая нижняя полоса по центру (full-width CTA или Bottom Bar)</strong>, до которой легко достать с обеих сторон.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="touch-targets-gestures">Тач-цели, жесты и архитектура Bottom Sheets</h2>
      <p>Палец — не курсор мыши шириной 1 пиксель. Средняя подушечка указательного или большого пальца закрывает на стекле пятно диаметром 10–14 мм и физически перекрывает элемент в момент нажатия (проблема <em>fat finger</em>).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Параметр</th>
              <th>Рабочий стандарт</th>
              <th>Типичная ошибка и последствия</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Размер тач-цели</strong></td>
              <td><code class="mono">≥ 44 × 44 pt</code> (iOS) / <code class="mono">≥ 48 × 48 dp</code> (Android).</td>
              <td>Иконка «крестик» 16 × 16 px без невидимого расширения хитбокса — пользователь закрывает баннер с 3-й попытки.</td>
            </tr>
            <tr>
              <td><strong>Зазор между целями</strong></td>
              <td><code class="mono">≥ 8 pt/dp</code> между активными зонами (12–16 для опасных действий).</td>
              <td>Кнопки «Оплатить» и «Очистить корзину» стоят впритык — высокий процент случайных тапов в транспорте.</td>
            </tr>
            <tr>
              <td><strong>Визуальный vs кликабельный размер</strong></td>
              <td>Иконка может быть <code class="mono">20–24 px</code>, но кликабельный фрейм вокруг неё — минимум <code class="mono">44–48 px</code>.</td>
              <td>Дизайнер в Figma сдал иконку 20 × 20 без паддингов — разработчик сверстал ровно 20 × 20.</td>
            </tr>
            <tr>
              <td><strong>Видимость жестов</strong></td>
              <td>Скрытый свайп (например, «свайп влево → удалить») обязан дублироваться явной кнопкой в меню.</td>
              <td>Жест без визуального аффорданса (подсказки) находят меньше 20% новых пользователей.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Bottom Sheets: три высоты и защита от конфликтов скролла</h3>
      <p>Выдвижная шторка снизу (Bottom Sheet) стала главным мобильным контейнером: она открывается прямо под большим пальцем и сохраняет контекст основного экрана (например, карту или товар на фоне). Чтобы шторка не раздражала, закладывайте три правила:</p>
      <ol>
        <li><strong>Явные уровни фиксации (Detents):</strong> <em>Peek / Compact</em> (25–35% высоты — быстрая сводка), <em>Half</em> (50–60% — выбор адреса, фильтры, оплата) и <em>Expanded</em> (90% — длинный список). Не открывайте короткий выбор из 3 пунктов на весь экран.</li>
        <li><strong>Визуальный маркер захвата (Drag Handle):</strong> полоска 32–36 × 4 px по центру сверху плюс верхнее скругление 20–28 px мгновенно сообщают, что панель можно потянуть вниз.</li>
        <li><strong>Безопасный скролл внутри шторки:</strong> если внутри длинный список, тянуть шторку вниз для закрытия нужно только когда список уже прокручен до самого верха (scrollTop = 0), иначе человек случайно закроет фильтры, пытаясь вернуться к первому пункту.</li>
      </ol>
    </section>

    <section class="lesson-section">
      <h2 id="safe-area-keyboard-offline">Safe Area, открытая клавиатура и офлайн в метро</h2>
      <p>Статичный макет в Figma почти всегда врёт о трёх вещах: он рисует идеальный прямоугольник без вырезов, показывает форму с закрытой клавиатурой и предполагает бесконечный гигабитный интернет. В продакшене именно эти три фактора ломают мобильные сценарии чаще всего.</p>
      <ul>
        <li><strong>Safe Areas (безопасные отступы):</strong> сверху — Status Bar и Dynamic Island / камера (44–59 pt на iOS), снизу — Home Indicator (34 pt на iOS, 16–24 dp на Android) и скругления стекла. Фон может заходить «под» эти зоны (edge-to-edge), но ни одна кнопка, текст или важная иконка не имеет права туда попадать.</li>
        <li><strong>Перекрытие системной клавиатурой:</strong> экранная клавиатура с панелью подсказок забирает <strong>38–45%</strong> высоты экрана. Если главная кнопка «Подтвердить» прибита к низу контейнера без реакции на высоту клавиатуры (или остаётся за пределами скролла), пользователь после ввода поля видит тупик. Решение — закреплять CTA в <em>Input Accessory Bar</em> прямо над клавиатурой или гарантировать свободный скролл формы с видимой кнопкой.</li>
        <li><strong>Офлайн-режим и очередь действий (Offline-first / Outbox):</strong> курьер в лифте, пассажир в метро или покупатель на подземной парковке постоянно теряют сеть на 10–90 секунд. Полноэкранная заглушка «Нет интернета» с красным крестом уничтожает введённые данные. Правильный паттерн: показывать кэшированные данные, мягкий неблокирующий баннер статуса сети и локальную <strong>очередь отправки (Outbox)</strong> с автоматической синхронизацией при возврате связи.</li>
      </ul>

      <div class="widget-card" id="realitySimWidget31">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор реальности: Safe Area, клавиатура и офлайн-очередь</div>
            <div class="widget-subtitle">Включайте реальные ограничения устройства и пробуйте отправить заметку курьеру при потере сети</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" id="toggleSafe31">Safe Area: вкл</button>
            <button type="button" class="pill-toggle" id="toggleKb31">Клавиатура: выкл</button>
            <button type="button" class="pill-toggle" id="toggleNet31">Сеть: Онлайн 5G</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" style="margin-bottom:16px;">
            <div class="control-group">
              <div class="control-label">
                <span>Поведение кнопки «Отправить» при клавиатуре</span>
                <span class="control-value" id="kbFixLabel31">Прилипает над клавиатурой</span>
              </div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle" data-kbfix31="broken">Баг: перекрыта клавиатурой</button>
                <button type="button" class="pill-toggle active" data-kbfix31="sticky">Норма: над клавиатурой</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Быстрый тест офлайн-очереди</span>
                <span class="control-value" id="queueCountLabel31">В очереди: 0</span>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-sm btn-primary" id="sendActionBtn31">+ Отправить действие</button>
                <button type="button" class="btn btn-sm btn-secondary" id="clearQueueBtn31">Очистить ленту</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="realityCanvas31" style="padding:20px;"></div>
          <div class="metrics-strip" id="realityMetrics31"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="haptics-performance">Тактильный отклик (Haptics), батарея и трафик</h2>
      <p>Хороший мобильный интерфейс разговаривает с человеком не только через экран, но и через вибромотор (Taptic Engine на iOS, HapticFeedbackConstants на Android). При этом правило строгое: <strong>тактильный отклик должен быть редким и смысловым</strong>, иначе телефон начинает дрожать на каждый чих и пользователь отключает вибрацию целиком.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип Haptic</th>
              <th>Ощущение</th>
              <th>Где уместно применять</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Selection</strong></td>
              <td>Едва заметный щелчок (тик)</td>
              <td>Прокрутка барабана выбора даты, переключение шагов слайдера, перестановка карточек.</td>
            </tr>
            <tr>
              <td><strong>Impact (Light / Medium)</strong></td>
              <td>Короткий физический удар</td>
              <td>Достижение порога Pull-to-Refresh, фиксация Bottom Sheet, нажатие тумблера Switch.</td>
            </tr>
            <tr>
              <td><strong>Notification Success</strong></td>
              <td>Двойной мягкий импульс</td>
              <td>Оплата прошла, заказ оформлен, Face ID подтверждён.</td>
            </tr>
            <tr>
              <td><strong>Notification Error</strong></td>
              <td>Три резких коротких удара</td>
              <td>Неверный PIN-код, ошибка валидации формы, попытка удалить заблокированный объект.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Бережливость к батарее и мобильному трафику</h3>
      <ul>
        <li><strong>Не грузите тяжёлое видео по умолчанию:</strong> автозапуск фонового видео на 15 МБ при 3G съедает трафик и греет корпус. Включайте обложки WebP/AVIF и уважьте системный режим «Экономия данных / Низкий заряд» (Low Power Mode).</li>
        <li><strong>Кэшируйте последние просмотренные экраны:</strong> посадочный талон, QR-код на кассе, адрес доставки и чек обязаны открываться мгновенно даже в авиарежиме.</li>
        <li><strong>Показывайте размер загружаемых файлов:</strong> если в чате или каталоге лежит PDF-инструкция на 18 МБ, подпишите вес рядом с кнопкой скачивания.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="practice-31">Практическое задание: чекаут для одной руки на ходу</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 31 · 40 минут</div>
        <h3 style="margin-top:0;">Спроектируйте экран оформления заказа под одну руку с клавиатурой и потерей сети</h3>
        <p>Выберите реальный мобильный сценарий (доставка еды, вызов такси или перевод денег) и соберите в Figma три состояния одного экрана (ширина 393 pt): <strong>1) Базовый экран</strong>, <strong>2) Ввод комментария с открытой клавиатурой</strong>, <strong>3) Потеря интернета с очередью отправки</strong>.</p>
        <ul class="checklist" data-checklist-id="l31-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Главное действие и частые контролы (выбор оплаты, смена адреса, кнопка «Заказать») расположены в нижней половине экрана (комфортная зона большого пальца).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>У всех интерактивных элементов задан кликабельный хитбокс минимум 44 × 44 pt (или 48 × 48 dp) с зазором не менее 8 pt между соседями.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проверены Safe Areas: сверху оставлен отступ под Dynamic Island / Status Bar, снизу — под Home Indicator (34 pt).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>На макете с открытой клавиатурой (≈336 pt высоты) кнопка подтверждения остаётся видимой над клавиатурой и не перекрывает активное поле ввода.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>В офлайн-состоянии не стираются введённые данные: показан ненавязчивый статус сети, сохранённый черновик и действие повторной синхронизации.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>В комментариях для разработки указаны 2–3 точки тактильного отклика (Haptics) — например, при фиксации шторки и успешной оплате.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-31">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по мобильной эргономике и офлайну</div>
            <div class="widget-subtitle">Проверьте знание зон пальца, тач-целей, клавиатуры и устойчивости к потере сети</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset31">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer31"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       Widget 1: Interactive Thumb Zone Map
       ====================================================================== */
    const handBtns = rootEl.querySelectorAll('[data-hand31]');
    const sizeBtns = rootEl.querySelectorAll('[data-size31]');
    const layoutBtns = rootEl.querySelectorAll('[data-layout31]');
    const sizeLabel = rootEl.querySelector('#screenSizeLabel31');
    const layoutLabel = rootEl.querySelector('#layoutModeLabel31');
    const thumbCanvas = rootEl.querySelector('#thumbCanvas31');
    const thumbMetrics = rootEl.querySelector('#thumbMetrics31');

    const tState = {
      hand: 'right',
      size: 'large',
      layout: 'top'
    };

    function getThumbZone(xNorm, yNorm, hand, size) {
      // xNorm: 0 (left) .. 1 (right), yNorm: 0 (top) .. 1 (bottom)
      const reachBoost = size === 'compact' ? 0.14 : 0;
      if (hand === 'both') {
        // Two thumbs from bottom-left and bottom-right corners
        const dLeft = Math.hypot(xNorm - 0.12, (yNorm - 0.88) * 1.35);
        const dRight = Math.hypot(xNorm - 0.88, (yNorm - 0.88) * 1.35);
        const d = Math.min(dLeft, dRight);
        if (d <= 0.48 + reachBoost) return 'natural';
        if (d <= 0.78 + reachBoost) return 'stretch';
        return 'ow';
      }
      const anchorX = hand === 'right' ? 0.94 : 0.06;
      const anchorY = 0.84;
      const dist = Math.hypot((xNorm - anchorX) * 0.95, (yNorm - anchorY) * 1.28);
      if (dist <= 0.50 + reachBoost) return 'natural';
      if (dist <= 0.82 + reachBoost) return 'stretch';
      return 'ow';
    }

    function zoneBadge(zone) {
      if (zone === 'natural') return { text: 'Комфорт', color: '#10b981', bg: 'rgba(16,185,129,0.16)' };
      if (zone === 'stretch') return { text: 'Напряжение', color: '#d97706', bg: 'rgba(245,158,11,0.18)' };
      return { text: 'Перехват!', color: '#e11d48', bg: 'rgba(225,29,72,0.16)' };
    }

    function renderThumbMap() {
      if (!thumbCanvas || !thumbMetrics) return;
      if (sizeLabel) sizeLabel.textContent = tState.size === 'large' ? '6.7" (Pro Max / Ultra)' : '5.8" (Компакт)';
      if (layoutLabel) layoutLabel.textContent = tState.layout === 'top' ? 'Действия в шапке (устарело)' : 'Ключевые действия снизу';

      const w = tState.size === 'large' ? 276 : 238;
      const h = tState.size === 'large' ? 500 : 416;

      // SVG radial heatmap arcs
      const rNatural = tState.size === 'large' ? 168 : 178;
      const rStretch = tState.size === 'large' ? 275 : 282;
      let heatSVG = '';
      if (tState.hand === 'right') {
        const cx = w * 0.96;
        const cy = h * 0.82;
        heatSVG = `
          <rect width="${w}" height="${h}" fill="rgba(225,29,72,0.15)" />
          <circle cx="${cx}" cy="${cy}" r="${rStretch}" fill="rgba(245,158,11,0.20)" />
          <circle cx="${cx}" cy="${cy}" r="${rNatural}" fill="rgba(16,185,129,0.28)" />
        `;
      } else if (tState.hand === 'left') {
        const cx = w * 0.04;
        const cy = h * 0.82;
        heatSVG = `
          <rect width="${w}" height="${h}" fill="rgba(225,29,72,0.15)" />
          <circle cx="${cx}" cy="${cy}" r="${rStretch}" fill="rgba(245,158,11,0.20)" />
          <circle cx="${cx}" cy="${cy}" r="${rNatural}" fill="rgba(16,185,129,0.28)" />
        `;
      } else {
        const cy = h * 0.86;
        heatSVG = `
          <rect width="${w}" height="${h}" fill="rgba(225,29,72,0.14)" />
          <circle cx="${w * 0.1}" cy="${cy}" r="${rStretch * 0.85}" fill="rgba(245,158,11,0.18)" />
          <circle cx="${w * 0.9}" cy="${cy}" r="${rStretch * 0.85}" fill="rgba(245,158,11,0.18)" />
          <circle cx="${w * 0.1}" cy="${cy}" r="${rNatural * 0.82}" fill="rgba(16,185,129,0.26)" />
          <circle cx="${w * 0.9}" cy="${cy}" r="${rNatural * 0.82}" fill="rgba(16,185,129,0.26)" />
        `;
      }

      const controls =
        tState.layout === 'top'
          ? [
              { id: 'back', label: '← Назад', x: 0.16, y: 0.12 },
              { id: 'search', label: '🔎 Поиск', x: 0.56, y: 0.12 },
              { id: 'filter', label: '⚙ Фильтры', x: 0.84, y: 0.12 },
              { id: 'cta', label: 'Оплатить 2 490 ₽', x: 0.5, y: 0.30 }
            ]
          : [
              { id: 'back', label: '← Свайп от края', x: 0.20, y: 0.72 },
              { id: 'search', label: '🔎 Поиск снизу', x: 0.32, y: 0.83 },
              { id: 'filter', label: '⚙ Фильтры', x: 0.76, y: 0.83 },
              { id: 'cta', label: 'Оплатить 2 490 ₽', x: 0.5, y: 0.92 }
            ];

      const evaluated = controls.map((c) => {
        const zone = getThumbZone(c.x, c.y, tState.hand, tState.size);
        return { ...c, zone, meta: zoneBadge(zone) };
      });

      const naturalCount = evaluated.filter((c) => c.zone === 'natural').length;
      const owCount = evaluated.filter((c) => c.zone === 'ow').length;
      const comfortPct = Math.round((naturalCount / evaluated.length) * 100);

      const pinsHTML = evaluated
        .map((c) => {
          const isWide = c.id === 'cta';
          return `
            <div style="position:absolute; left:${c.x * 100}%; top:${c.y * 100}%; transform:translate(-50%,-50%); width:${isWide ? '84%' : 'auto'}; z-index:4;">
              <div style="background:var(--surface); border:2px solid ${c.meta.color}; border-radius:10px; padding:${isWide ? '9px 12px' : '6px 9px'}; text-align:center; font-size:11.5px; font-weight:700; color:var(--text); box-shadow:0 4px 10px rgba(0,0,0,0.08); white-space:nowrap;">
                ${c.label}
              </div>
            </div>`;
        })
        .join('');

      thumbCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:auto 1fr; gap:24px; align-items:center; justify-items:center;">
          <div style="position:relative; width:${w}px; height:${h}px; border:6px solid #1e293b; border-radius:34px; background:var(--surface); overflow:hidden; box-shadow:0 12px 28px rgba(15,23,42,0.14); transition:width 0.2s, height 0.2s;">
            <svg viewBox="0 0 ${w} ${h}" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:2;">
              ${heatSVG}
            </svg>
            <div style="position:absolute; top:8px; left:50%; transform:translateX(-50%); width:68px; height:16px; border-radius:99px; background:#0f172a; z-index:5;"></div>
            <div style="position:absolute; top:48%; left:14px; right:14px; z-index:1; opacity:0.6;">
              <div style="height:10px; width:45%; background:var(--border-strong); border-radius:4px; margin-bottom:10px;"></div>
              <div style="height:56px; background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; margin-bottom:8px;"></div>
              <div style="height:56px; background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px;"></div>
            </div>
            ${pinsHTML}
            <div style="position:absolute; bottom:7px; left:50%; transform:translateX(-50%); width:92px; height:4px; border-radius:99px; background:#0f172a; opacity:0.35; z-index:5;"></div>
          </div>

          <div style="width:100%; display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:4px;">
              <span style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:600; color:var(--text-secondary);">
                <span style="width:12px; height:12px; border-radius:99px; background:#10b981; display:inline-block;"></span> Комфортная дуга
              </span>
              <span style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:600; color:var(--text-secondary);">
                <span style="width:12px; height:12px; border-radius:99px; background:#f59e0b; display:inline-block;"></span> Напряжение
              </span>
              <span style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:600; color:var(--text-secondary);">
                <span style="width:12px; height:12px; border-radius:99px; background:#e11d48; display:inline-block;"></span> Нужен перехват
              </span>
            </div>

            ${evaluated
              .map(
                (c) => `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:10px; background:var(--surface); border:1px solid var(--border);">
                <span style="font-size:13.5px; font-weight:650; color:var(--text);">${c.label}</span>
                <span style="font-size:11.5px; font-weight:700; padding:3px 9px; border-radius:99px; background:${c.meta.bg}; color:${c.meta.color};">${c.meta.text}</span>
              </div>`
              )
              .join('')}

            <div class="level-verdict" style="margin-top:4px;">
              ${
                owCount === 0
                  ? '<strong>Отличная эргономика:</strong> ни одно частое действие не требует перехвата корпуса. Пользователь справляется одной рукой на ходу.'
                  : `<strong>Проблема досягаемости:</strong> ${owCount} из ${evaluated.length} ключевых контролов попали в красную зону. На диагонали 6.7" это заставляет менять хват или тянуться второй рукой.`
              }
            </div>
          </div>
        </div>
      `;

      thumbMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">В комфортной зоне</div>
          <div class="metric-card-val" style="color:${comfortPct >= 75 ? 'var(--emerald)' : comfortPct >= 50 ? 'var(--amber)' : 'var(--rose)'};">${comfortPct}%</div>
          <div class="metric-card-sub">${naturalCount} из ${evaluated.length} контролов</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Красная зона</div>
          <div class="metric-card-val">${owCount}</div>
          <div class="metric-card-sub">Требуют перехвата</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Диагональ</div>
          <div class="metric-card-val">${tState.size === 'large' ? '6.7"' : '5.8"'}</div>
          <div class="metric-card-sub">${tState.size === 'large' ? '430 × 932 pt' : '375 × 812 pt'}</div>
        </div>
      `;
    }

    handBtns.forEach((b) =>
      b.addEventListener('click', () => {
        tState.hand = b.dataset.hand31;
        handBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderThumbMap();
      })
    );
    sizeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        tState.size = b.dataset.size31;
        sizeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderThumbMap();
      })
    );
    layoutBtns.forEach((b) =>
      b.addEventListener('click', () => {
        tState.layout = b.dataset.layout31;
        layoutBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderThumbMap();
      })
    );
    renderThumbMap();

    /* ======================================================================
       Widget 2: Safe Area + Keyboard + Offline Sync Queue Simulator
       ====================================================================== */
    const toggleSafe = rootEl.querySelector('#toggleSafe31');
    const toggleKb = rootEl.querySelector('#toggleKb31');
    const toggleNet = rootEl.querySelector('#toggleNet31');
    const kbFixBtns = rootEl.querySelectorAll('[data-kbfix31]');
    const kbFixLabel = rootEl.querySelector('#kbFixLabel31');
    const queueCountLabel = rootEl.querySelector('#queueCountLabel31');
    const sendActionBtn = rootEl.querySelector('#sendActionBtn31');
    const clearQueueBtn = rootEl.querySelector('#clearQueueBtn31');
    const realityCanvas = rootEl.querySelector('#realityCanvas31');
    const realityMetrics = rootEl.querySelector('#realityMetrics31');

    const rState = {
      safeArea: true,
      keyboard: false,
      offline: false,
      kbFix: 'sticky',
      seq: 2,
      events: [
        { id: 1, text: 'Подъезд 2, домофон 48', status: 'synced' }
      ]
    };

    const sampleMessages = [
      'Оставить пакет у двери, звонить не нужно',
      'Код от шлагбаума: 7490#',
      'Позвоните за 5 минут до прибытия',
      'Вход со двора, серая металлическая дверь'
    ];

    function pushAction() {
      const msg = sampleMessages[(rState.seq - 1) % sampleMessages.length];
      rState.events.push({
        id: rState.seq++,
        text: msg,
        status: rState.offline ? 'queued' : 'synced'
      });
      if (rState.events.length > 5) rState.events.shift();
      renderReality();
      if (rState.offline) {
        helpers.showToast('Сохранено в локальную очередь (Outbox)');
      } else {
        helpers.showToast('Отправлено на сервер ✓');
      }
    }

    function syncPending() {
      let count = 0;
      rState.events.forEach((ev) => {
        if (ev.status === 'queued') {
          ev.status = 'synced';
          count++;
        }
      });
      if (count > 0) {
        helpers.showToast(`Сеть вернулась: синхронизировано действий (${count})`);
      }
    }

    function renderReality() {
      if (!realityCanvas || !realityMetrics) return;
      const pending = rState.events.filter((e) => e.status === 'queued').length;
      if (queueCountLabel) queueCountLabel.textContent = `В очереди: ${pending}`;
      if (kbFixLabel) kbFixLabel.textContent = rState.kbFix === 'sticky' ? 'Прилипает над клавиатурой' : 'Перекрыта клавиатурой (баг)';

      if (toggleSafe) {
        toggleSafe.textContent = `Safe Area: ${rState.safeArea ? 'вкл' : 'выкл'}`;
        toggleSafe.classList.toggle('active', rState.safeArea);
      }
      if (toggleKb) {
        toggleKb.textContent = `Клавиатура: ${rState.keyboard ? 'открыта' : 'выкл'}`;
        toggleKb.classList.toggle('active', rState.keyboard);
      }
      if (toggleNet) {
        toggleNet.textContent = rState.offline ? 'Сеть: Метро (Офлайн)' : 'Сеть: Онлайн 5G';
        toggleNet.classList.toggle('active', rState.offline);
      }

      const safeTopOverlay = rState.safeArea
        ? `<div style="position:absolute; top:0; left:0; right:0; height:44px; background:rgba(225,29,72,0.16); border-bottom:1.5px dashed #e11d48; z-index:8; pointer-events:none; display:flex; align-items:flex-end; justify-content:flex-end; padding:2px 10px; font-size:9.5px; font-weight:700; color:#e11d48;">Top Safe Area (59 pt)</div>`
        : '';

      const safeBottomOverlay = rState.safeArea
        ? `<div style="position:absolute; bottom:0; left:0; right:0; height:26px; background:rgba(225,29,72,0.16); border-top:1.5px dashed #e11d48; z-index:8; pointer-events:none; display:flex; align-items:center; justify-content:flex-end; padding:0 10px; font-size:9.5px; font-weight:700; color:#e11d48;">Home Indicator (34 pt)</div>`
        : '';

      const offlineBanner = rState.offline
        ? `<div style="background:var(--amber-soft); color:var(--amber); padding:7px 12px; font-size:11.5px; font-weight:650; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border);">
             <span>✈ Нет сети · режим офлайн</span>
             <span>Очередь: ${pending}</span>
           </div>`
        : `<div style="background:var(--emerald-soft); color:var(--emerald); padding:6px 12px; font-size:11px; font-weight:650; border-bottom:1px solid var(--border);">
             ● Онлайн 5G · все изменения синхронизированы
           </div>`;

      const kbHeight = 162;
      const keyboardHTML = rState.keyboard
        ? `<div style="position:absolute; bottom:0; left:0; right:0; height:${kbHeight}px; background:#cbd5e1; border-top:1px solid #94a3b8; z-index:7; padding:8px 8px 24px; display:flex; flex-direction:column; justify-content:space-between;">
             <div style="display:flex; justify-content:space-around; gap:4px;">
               ${['Й','Ц','У','К','Е','Н','Г','Ш','Щ','З'].map((k) => `<span style="flex:1; text-align:center; background:#fff; color:#0f172a; border-radius:5px; padding:6px 0; font-size:11px; font-weight:600; box-shadow:0 1px 0 rgba(0,0,0,0.2);">${k}</span>`).join('')}
             </div>
             <div style="display:flex; justify-content:space-around; gap:4px; padding:0 10px;">
               ${['Ф','Ы','В','А','П','Р','О','Л','Д'].map((k) => `<span style="flex:1; text-align:center; background:#fff; color:#0f172a; border-radius:5px; padding:6px 0; font-size:11px; font-weight:600; box-shadow:0 1px 0 rgba(0,0,0,0.2);">${k}</span>`).join('')}
             </div>
             <div style="display:flex; gap:6px;">
               <span style="padding:6px 12px; background:#94a3b8; color:#fff; border-radius:5px; font-size:10.5px; font-weight:600;">123</span>
               <span style="flex:1; text-align:center; background:#fff; color:#475569; border-radius:5px; padding:6px 0; font-size:11px;">пробел</span>
               <span style="padding:6px 12px; background:#2563eb; color:#fff; border-radius:5px; font-size:10.5px; font-weight:600;">Готово</span>
             </div>
           </div>`
        : '';

      const ctaBottomOffset = rState.keyboard && rState.kbFix === 'sticky' ? kbHeight + 8 : 30;
      const ctaHiddenBug = rState.keyboard && rState.kbFix === 'broken';

      const eventsHTML = rState.events
        .map(
          (ev) => `
          <div style="padding:8px 10px; border-radius:10px; background:var(--surface); border:1px solid ${ev.status === 'queued' ? 'var(--amber)' : 'var(--border)'}; display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span style="font-size:12px; color:var(--text); line-height:1.35;">${ev.text}</span>
            <span style="font-size:10.5px; font-weight:700; white-space:nowrap; color:${ev.status === 'queued' ? 'var(--amber)' : 'var(--emerald)'};">
              ${ev.status === 'queued' ? '⏳ Ждёт сети' : '✓ Отправлено'}
            </span>
          </div>`
        )
        .join('');

      realityCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(270px,304px) 1fr; gap:22px; align-items:start;">
          <div style="position:relative; height:490px; border:6px solid #1e293b; border-radius:34px; background:var(--bg-subtle); overflow:hidden; box-shadow:0 12px 28px rgba(15,23,42,0.14);">
            ${safeTopOverlay}
            ${safeBottomOverlay}
            <div style="height:44px; padding:10px 18px 0; display:flex; justify-content:space-between; align-items:center; background:var(--surface); font-size:11px; font-weight:700;">
              <span>9:41</span>
              <span style="width:74px; height:18px; border-radius:99px; background:#0f172a;"></span>
              <span>${rState.offline ? 'Нет сети' : '5G'}</span>
            </div>
            ${offlineBanner}
            <div style="padding:12px; display:flex; flex-direction:column; gap:8px;">
              <div style="font-size:13.5px; font-weight:700; color:var(--text);">Комментарии для курьера</div>
              ${eventsHTML}
              <div style="background:var(--surface); border:1.5px solid var(--accent); border-radius:10px; padding:9px 11px; font-size:12px; color:var(--text-secondary);">
                ${rState.keyboard ? 'Ввод: «Позвоните у шлагбаума…»|' : 'Нажмите «Клавиатура» или «+ Отправить действие»'}
              </div>
            </div>

            <div style="position:absolute; left:12px; right:12px; bottom:${ctaBottomOffset}px; z-index:${ctaHiddenBug ? '4' : '9'}; transition:bottom 0.2s;">
              <button type="button" id="innerSendBtn31" style="width:100%; padding:11px 14px; border-radius:12px; border:none; background:var(--accent); color:#fff; font-size:13px; font-weight:700; cursor:pointer; box-shadow:0 4px 12px rgba(37,99,235,0.28);">
                ${rState.offline ? 'Сохранить в очередь (офлайн)' : 'Отправить курьеру'}
              </button>
            </div>
            ${keyboardHTML}
            <div style="position:absolute; bottom:7px; left:50%; transform:translateX(-50%); width:96px; height:4px; border-radius:99px; background:#0f172a; opacity:0.32; z-index:9;"></div>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:13px 14px;">
              <div style="font-size:13px; font-weight:700; color:var(--text); margin-bottom:4px;">1. Safe Area Insets</div>
              <div style="font-size:13px; line-height:1.48; color:var(--text-secondary);">
                ${rState.safeArea ? 'Красные пунктирные полосы показывают запретные зоны ОС (Dynamic Island 59 pt сверху и Home Indicator 34 pt снизу). Все кнопки отступают от них автоматически.' : 'Подсветка Safe Area выключена — в реальном проекте включайте её на каждом ревью макета.'}
              </div>
            </div>
            <div style="background:var(--surface); border:1px solid ${ctaHiddenBug ? 'var(--rose)' : 'var(--border)'}; border-radius:12px; padding:13px 14px;">
              <div style="font-size:13px; font-weight:700; color:${ctaHiddenBug ? 'var(--rose)' : 'var(--text)'}; margin-bottom:4px;">2. Состояние клавиатуры</div>
              <div style="font-size:13px; line-height:1.48; color:var(--text-secondary);">
                ${
                  !rState.keyboard
                    ? 'Клавиатура закрыта. Откройте её, чтобы проверить, остаётся ли кнопка «Отправить» доступной.'
                    : ctaHiddenBug
                    ? 'Критическая ошибка! Клавиатура накрыла кнопку отправки. Пользователю придётся искать способ свернуть клавиатуру, чтобы завершить форму.'
                    : 'Корректно: кнопка «Отправить» приподнята над клавиатурой (Keyboard Avoidance / Input Accessory Bar) и видна сразу во время набора.'
                }
              </div>
            </div>
            <div style="background:var(--surface); border:1px solid ${rState.offline ? 'var(--amber)' : 'var(--border)'}; border-radius:12px; padding:13px 14px;">
              <div style="font-size:13px; font-weight:700; color:var(--text); margin-bottom:4px;">3. Офлайн-очередь (Outbox)</div>
              <div style="font-size:13px; line-height:1.48; color:var(--text-secondary);">
                ${
                  rState.offline
                    ? `Сеть потеряна, но интерфейс не падает в заглушку. Добавляйте действия — они накапливаются локально (${pending} в очереди) и сами уйдут на сервер, как только вы переключите сеть обратно на «Онлайн 5G».`
                    : 'Соединение стабильно. Попробуйте переключить сеть на «Метро (Офлайн)», отправить пару действий, а потом вернуть связь.'
                }
              </div>
            </div>
          </div>
        </div>
      `;

      const innerSend = realityCanvas.querySelector('#innerSendBtn31');
      if (innerSend) innerSend.addEventListener('click', pushAction);

      const visibleViewportPct = rState.keyboard ? 57 : 100;
      realityMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Видимый экран</div>
          <div class="metric-card-val">${visibleViewportPct}%</div>
          <div class="metric-card-sub">${rState.keyboard ? 'Клавиатура съела 43%' : 'Полная высота'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Статус CTA</div>
          <div class="metric-card-val" style="color:${ctaHiddenBug ? 'var(--rose)' : 'var(--emerald)'};">${ctaHiddenBug ? 'Перекрыта!' : 'Видна'}</div>
          <div class="metric-card-sub">${ctaHiddenBug ? 'Пользователь в тупике' : 'Доступна в 1 тап'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Очередь Outbox</div>
          <div class="metric-card-val">${pending}</div>
          <div class="metric-card-sub">${rState.offline ? 'Ждёт возврата сети' : 'Синхронизировано'}</div>
        </div>
      `;
    }

    if (toggleSafe) {
      toggleSafe.addEventListener('click', () => {
        rState.safeArea = !rState.safeArea;
        renderReality();
      });
    }
    if (toggleKb) {
      toggleKb.addEventListener('click', () => {
        rState.keyboard = !rState.keyboard;
        renderReality();
      });
    }
    if (toggleNet) {
      toggleNet.addEventListener('click', () => {
        rState.offline = !rState.offline;
        if (!rState.offline) syncPending();
        renderReality();
      });
    }
    kbFixBtns.forEach((b) =>
      b.addEventListener('click', () => {
        rState.kbFix = b.dataset.kbfix31;
        kbFixBtns.forEach((x) => x.classList.toggle('active', x === b));
        if (!rState.keyboard) rState.keyboard = true;
        renderReality();
      })
    );
    if (sendActionBtn) sendActionBtn.addEventListener('click', pushAction);
    if (clearQueueBtn) {
      clearQueueBtn.addEventListener('click', () => {
        rState.events = [{ id: 1, text: 'Подъезд 2, домофон 48', status: 'synced' }];
        rState.seq = 2;
        renderReality();
      });
    }
    renderReality();

    /* ======================================================================
       Checklists & Quiz
       ====================================================================== */
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer31'),
      rootEl.querySelector('#quizReset31'),
      [
        {
          q: '1. Почему на смартфонах 6.5–6.7" главные кнопки и фильтры всё чаще переносят в нижнюю треть экрана?',
          options: [
            'Потому что верхняя часть экрана хуже отображает цвета',
            'Потому что почти половину времени телефон держат одной рукой, и верхняя треть требует перехвата корпуса',
            'Потому что на iOS запрещено размещать кнопки выше середины экрана',
            'Потому что это экономит заряд батареи OLED'
          ],
          answer: 1,
          explanation: 'Естественная дуга большого пальца покрывает нижнюю часть экрана. Перенос частых действий вниз ускоряет сценарии одной рукой и снижает риск выронить телефон.'
        },
        {
          q: '2. В карточке товара нужна компактная иконка «В избранное» размером 20 × 20 px. Как правильно задать её кликабельную область?',
          options: [
            'Оставить хитбокс ровно 20 × 20 px, чтобы не мешать соседям',
            'Увеличить саму иконку до 48 × 48 px, даже если она выглядит громоздко',
            'Визуально оставить иконку 20 × 20 px, но задать невидимую область нажатия (padding/hit area) минимум 44 × 44 pt или 48 × 48 dp',
            'Заменить иконку на двойной тап по карточке'
          ],
          answer: 2,
          explanation: 'Визуальный размер и зона касания независимы. Прозрачный контейнер 44–48 px вокруг 20-пиксельной иконки сохраняет лёгкость макета и убирает промахи.'
        },
        {
          q: '3. Команда сделала удаление задачи в списке только по свайпу влево, без других кнопок — «чтобы экран был чистым». В чём риск?',
          options: [
            'Никакого риска, все пользователи проверяют свайп на каждой строке',
            'Низкая обнаруживаемость (discoverability): часть пользователей никогда не догадается о скрытом жесте, а скринридеры могут его пропустить',
            'Свайп работает только на iOS и запрещён на Android',
            'Свайп замедляет рендеринг списка'
          ],
          answer: 1,
          explanation: 'Скрытые жесты отлично работают как ускоритель для опытных пользователей, но критические действия всегда должны дублироваться видимым способом (например, через меню «⋯» или внутри карточки).'
        },
        {
          q: '4. Пользователь вводит номер карты на экране 6.1", открывается клавиатура — и кнопка «Оплатить» оказывается скрыта под ней. Какое решение правильное?',
          options: [
            'Написать подсказку «Сверните клавиатуру, чтобы увидеть кнопку»',
            'Поднять кнопку в липкую панель прямо над клавиатурой (Keyboard Avoidance / Input Accessory) и обеспечить прокрутку контента выше неё',
            'Уменьшить высоту системной клавиатуры вдвое',
            'Перенести кнопку «Оплатить» в самый верхний левый угол'
          ],
          answer: 1,
          explanation: 'Клавиатура съедает до 45% высоты экрана. Главная кнопка продолжения должна оставаться в поле зрения прямо над клавишами.'
        },
        {
          q: '5. Курьер отмечает доставку в подвале без интернета. Как должен вести себя надёжный мобильный интерфейс?',
          options: [
            'Показать полноэкранную ошибку «Нет сети» и сбросить форму',
            'Заблокировать все кнопки до появления LTE',
            'Сохранить действие локально в очередь отправки (Outbox), сразу показать статус «Ждёт сети» и автоматически синхронизировать при восстановлении связи',
            'Бесконечно крутить спиннер без возможности закрыть экран'
          ],
          answer: 2,
          explanation: 'Паттерн Offline-first + Outbox не отнимает контроль у человека в метро или лифте и предотвращает потерю рабочего прогресса.'
        },
        {
          q: '6. Когда стоит включать тактильный отклик (Haptic Feedback)?',
          options: [
            'На каждый скролл списка и каждое нажатие обычной ссылки',
            'Точечно в значимых моментах: успешная оплата, ошибка PIN-кода, фиксация шторки или щелчок на шаге пикера',
            'Только при входящих звонках',
            'Никогда — вибрация всегда раздражает пользователей'
          ],
          answer: 1,
          explanation: 'Умеренный и смысловой Haptic подтверждает физическое состояние интерфейса; избыточная вибрация превращается в шум.'
        }
      ]
    );
  }
};
