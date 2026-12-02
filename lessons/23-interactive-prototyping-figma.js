window.UX_LESSONS['23-interactive-prototyping-figma'] = {
  lead: 'Делать 24 копии одного экрана ради счётчика корзины или переключения фильтров — вчерашний день. Разбираем прототипирование на переменных и условиях if/else, живые переходы Smart Animate и границу, за которой быстрее собрать прототип в коде.',
  html: `
    <section class="lesson-section">
      <h2 id="interactive-components-23">Интерактивные компоненты: минус 80% «лапши» из связей</h2>
      <p>Классическая проблема прототипов в Figma — «паутина» из десятков синих стрелок между почти одинаковыми фреймами. Один чекбокс, три вкладки и кнопка наведения на одном экране порождают десятки комбинаций. Если рисовать каждую отдельным фреймом, правка одного заголовка превращается в ад.</p>
      <p>Первый уровень оптимизации — <strong>Interactive Components</strong>. Вы настраиваете переходы прямо внутри набора вариантов компонента (например, <code>Switch: Off ↔ On</code> по клику, <code>Button: Default → Hover</code> по <code>While hovering</code>, <code>Checkbox: Unchecked ↔ Checked</code>). После этого любой экземпляр на любом экране работает сам, не создавая ни одной лишней стрелки на карте экранов.</p>
      <ul>
        <li><strong>Внутрь компонента выносите:</strong> hover, pressed, focus, чекбоксы, свитчи, радиокнопки, раскрытие аккордеона и локальные дропдауны.</li>
        <li><strong>На уровне экрана оставляйте:</strong> навигацию между страницами, открытие оверлеев и бизнес-логику, влияющую на несколько блоков сразу (корзина, фильтры, шаги чекаута).</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="variables-conditions-cart-23">Прототипирование с Variables, выражениями и условиями if/else</h2>
      <p>Интерактивный компонент меняет только самого себя. Но когда нажатие «+» на карточке товара должно обновить <strong>счётчик в шапке</strong>, <strong>пересчитать итоговую сумму</strong>, <strong>применить промокод</strong> и <strong>разблокировать бесплатную доставку от 5 000 ₽</strong>, на сцену выходят <strong>Prototype Variables + Expressions + Conditionals</strong>.</p>
      <p>Один клик в Figma может запускать цепочку действий сверху вниз:</p>
      <ol>
        <li><code>Set variable</code>: <code>qtyCoffee = qtyCoffee + 1</code></li>
        <li><code>Set variable</code>: <code>subtotal = qtyCoffee * 1800 + qtyMug * 2400</code></li>
        <li><code>Conditional (if / else)</code>: если <code>subtotal &gt;= 5000</code> → <code>deliveryFee = 0</code> и <code>isFreeDelivery = true</code>, иначе <code>deliveryFee = 490</code>.</li>
      </ol>

      <div class="widget-card" id="protoCartWidget23">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой прототип корзины на Figma Variables (2 экрана вместо 24 дублей)</div>
            <div class="widget-subtitle">Жмите + / − и промокод слева — справа обновляется таблица Variables и срабатывающие ветки if/else</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="cartReset23">Сбросить корзину</button>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <div style="display:grid; grid-template-columns:minmax(260px, 340px) minmax(0, 1fr); gap:18px; align-items:start;">
              <div id="cartPhone23" style="background:var(--surface); border:1px solid var(--border-strong); border-radius:18px; padding:16px; box-shadow:var(--shadow-sm);"></div>
              <div id="cartVarsPanel23" style="display:flex; flex-direction:column; gap:12px;"></div>
            </div>
          </div>
          <div class="metrics-strip" id="cartMetrics23"></div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Порядок действий в Figma решает всё</div>
        <p>В панели Interaction действия выполняются строго последовательно сверху вниз. Если поставить <code>Conditional (if total == 0)</code> <em>до</em> пересчёта <code>Set variable total</code>, условие сработает по старому значению с опозданием на один клик. Всегда сначала обновляйте числа, и только ниже проверяйте <code>if/else</code>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="smart-animate-scroll-23">Smart Animate, оверлеи и почему переходы «рассыпаются»</h2>
      <p><strong>Smart Animate</strong> ищет на двух соседних экранах слои с <em>одинаковыми именами и уровнем вложенности</em> и плавно интерполирует их позицию, размер, поворот, скругление и прозрачность. Если имена не совпали — Figma тихо откатывается в обычный <code>Dissolve</code> (выцветание).</p>
      <p>Три практических правила для живой физики в прототипах:</p>
      <ul>
        <li><strong>Тайминг 200–320 мс и Spring Physics:</strong> пресет <code>Gentle</code> или <code>Quick</code> (пружина с лёгким затуханием) ощущается в разы живее, чем линейный или затянутый <code>Ease 600 ms</code>.</li>
        <li><strong>Оверлеи (Open Overlay) вместо дублей экрана:</strong> для модалок, тостов, меню и нижних шторок (Bottom Sheet) используйте Overlay с подложкой затемнения и <code>Close when clicking outside</code> — один оверлей работает поверх всех экранов сразу.</li>
        <li><strong>Фиксация и скролл-контейнеры:</strong> ставьте <code>Sticky (stop at top edge)</code> для шапок разделов и <code>Horizontal scrolling</code> для каруселей карточек (не забыв включить <code>Clip content</code> на внешнем фрейме карусели).</li>
      </ul>

      <div class="widget-card" id="smartAnimateLab23">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория Smart Animate: почему переход выглядит нативно или «ломается»</div>
            <div class="widget-subtitle">Выберите режим сборки слоёв и нажмите «Проиграть переход»</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="saPlayBtn23">Проиграть переход</button>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Сборка слоёв и кривая анимации</span></div>
              <div class="pill-toggle-group">
                <button type="button" class="pill-toggle active" data-sa-mode23="spring">Совпадают имена + Spring (260ms)</button>
                <button type="button" class="pill-toggle" data-sa-mode23="broken">Разные имена (Frame 12 → Frame 88)</button>
                <button type="button" class="pill-toggle" data-sa-mode23="slow">Медленный Linear (750ms)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="saStage23"></div>
          <div class="level-verdict" id="saExplain23"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="figma-vs-code-proto-23">Когда пора остановиться в Figma и собрать прототип в коде</h2>
      <p>Переменные в Figma — мощная штука, но у них есть жёсткий потолок. В 2026 году сильный продуктовый дизайнер не тратит 3 дня на имитацию живого поиска или таблицы с сортировкой внутри Figma — он собирает рабочий прототип на HTML/React за 40 минут через Cursor, v0 или Claude Code и тестирует на реальных данных.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий</th>
              <th>Остаёмся в Figma Prototype</th>
              <th>Переходим в код-прототип (React / HTML)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ввод данных пользователем</td>
              <td>Фиктивные клики (заранее вбитый текст)</td>
              <td>Реальный набор с клавиатуры, живой поиск, валидация форм</td>
            </tr>
            <tr>
              <td>Сложность состояния</td>
              <td>Линейный сценарий, 1–5 переменных (корзина, табы, шаги)</td>
              <td>Связанные фильтры, сортировка таблиц, drag-and-drop, AI-чат</td>
            </tr>
            <tr>
              <td>Адаптивность и реальный скролл</td>
              <td>1–2 фиксированных вьюпорта (390 px / 1440 px)</td>
              <td>Любая ширина окна, клавиатурная навигация, экранные дикторы</td>
            </tr>
            <tr>
              <td>Точность ощущений (craft)</td>
              <td>Быстрая проверка логики и маршрута за 1–2 часа</td>
              <td>Проверка реальной физики пружин, задержек API и сложных микроанимаций</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="protoChooser23">
        <div class="widget-header">
          <div>
            <div class="widget-title">Матрица выбора: Figma Prototype или живой код?</div>
            <div class="widget-subtitle">Отметьте требования вашего теста — получите честную рекомендацию без лишней траты времени</div>
          </div>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="protoFactors23" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle" data-pf23="typing">Нужен реальный ввод текста / поиск</button>
            <button type="button" class="pill-toggle" data-pf23="data">Работа с реальным API / JSON-таблицей</button>
            <button type="button" class="pill-toggle" data-pf23="responsive">Тест на разных экранах (Mobile + Desktop)</button>
            <button type="button" class="pill-toggle" data-pf23="ai">Тестируем стриминг ответов AI / чат</button>
            <button type="button" class="pill-toggle active" data-pf23="fast">Нужно показать стейкхолдерам через 2 часа</button>
          </div>
          <div class="level-verdict" id="protoDecision23" style="margin-top:0;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-23">Практическое задание: корзина на 2 экранах с Variables</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 23 · 40 минут</div>
        <h3 style="margin-top:0;">Соберите интерактивную корзину с подсчётом суммы, доставкой и пустым состоянием</h3>
        <p>В Figma создайте 2 экрана (<code>Cart</code> и <code>Order Success</code>) и коллекцию переменных <code>ProtoState</code> с переменными <code>qtyA</code>, <code>qtyB</code>, <code>subtotal</code>, <code>deliveryFee</code>, <code>total</code>, <code>isFreeDelivery</code> и <code>isEmpty</code>.</p>
        <ul class="checklist" data-checklist-id="l23-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Кнопки «+» и «−» обновляют счётчик и пересчитывают итоговую сумму без создания экранов-дублей.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Условие <code>if / else</code> автоматически обнуляет стоимость доставки при достижении порога (например, 5 000 ₽).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>При обнулении обоих товаров через Boolean-переменную скрывается список и показывается блок пустой корзины.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Применение промокода вынесено в оверлей или локальный переключатель без копирования экрана.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Переход на <code>Order Success</code> использует Smart Animate (Spring ~260 мс) с совпадающими именами слоёв.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Добавлена кнопка «Сбросить тест» (обнуляет переменные), чтобы прогонять прототип на 5 респондентах подряд.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-23">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 23</div>
            <div class="widget-subtitle">Проверьте логику Variables, условных веток, Smart Animate и выбора инструмента</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset23">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer23"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Interactive Cart Prototype with Figma Variables & if/else */
    const phoneEl = rootEl.querySelector('#cartPhone23');
    const varsPanelEl = rootEl.querySelector('#cartVarsPanel23');
    const metricsEl = rootEl.querySelector('#cartMetrics23');
    const resetBtn = rootEl.querySelector('#cartReset23');

    const cart = {
      qtyA: 1,
      qtyB: 1,
      promo: false,
      checkedOut: false,
      lastLog: [
        'Init: qtyA = 1, qtyB = 1',
        'Set subtotal = 1 * 1800 + 1 * 2400 (4 200 ₽)',
        'if (subtotal >= 5000) → false → deliveryFee = 490'
      ]
    };

    const PRICE_A = 1800;
    const PRICE_B = 2400;
    const FREE_THRESHOLD = 5000;

    function computeCart() {
      const count = cart.qtyA + cart.qtyB;
      const isEmpty = count === 0;
      const subtotal = cart.qtyA * PRICE_A + cart.qtyB * PRICE_B;
      const discount = cart.promo ? Math.round(subtotal * 0.15) : 0;
      const afterDiscount = subtotal - discount;
      const isFreeDelivery = !isEmpty && afterDiscount >= FREE_THRESHOLD;
      const deliveryFee = isEmpty ? 0 : isFreeDelivery ? 0 : 490;
      const total = afterDiscount + deliveryFee;
      const toFree = Math.max(0, FREE_THRESHOLD - afterDiscount);
      return { count, isEmpty, subtotal, discount, afterDiscount, isFreeDelivery, deliveryFee, total, toFree };
    }

    function fmt(n) {
      return `${n.toLocaleString('ru-RU')} ₽`;
    }

    function renderCartProto() {
      if (!phoneEl || !varsPanelEl || !metricsEl) return;
      const c = computeCart();

      if (cart.checkedOut) {
        phoneEl.innerHTML = `
          <div style="text-align:center; padding:26px 10px;">
            <div style="width:48px; height:48px; border-radius:999px; background:var(--emerald-soft); color:var(--emerald); display:grid; place-items:center; font-size:22px; font-weight:800; margin:0 auto 12px;">✓</div>
            <div style="font-size:17px; font-weight:800; color:var(--text);">Заказ оформлен</div>
            <div style="font-size:13px; color:var(--text-secondary); margin:6px 0 16px;">Товаров: ${c.count} · Сумма: <strong class="mono">${fmt(c.total)}</strong></div>
            <button type="button" class="btn btn-secondary btn-sm" id="cartBackBtn23">Вернуться в корзину</button>
          </div>
        `;
        const backBtn = phoneEl.querySelector('#cartBackBtn23');
        if (backBtn) {
          backBtn.addEventListener('click', () => {
            cart.checkedOut = false;
            cart.lastLog = ['Navigate to: Screen / Cart (сохраняя текущие Variables)'];
            renderCartProto();
          });
        }
      } else if (c.isEmpty) {
        phoneEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <strong style="font-size:15px;">Корзина</strong>
            <span class="badge badge-amber">0 товаров</span>
          </div>
          <div style="text-align:center; padding:24px 10px; border:1px dashed var(--border-strong); border-radius:12px; background:var(--bg);">
            <div style="font-size:14.5px; font-weight:750; color:var(--text);">Корзина пуста</div>
            <div style="font-size:12.5px; color:var(--text-muted); margin:6px 0 14px;">Слой показан через Boolean: <code>isEmpty == true</code></div>
            <button type="button" class="btn btn-primary btn-sm" id="cartRestoreBtn23">Вернуть товары</button>
          </div>
        `;
        const restoreBtn = phoneEl.querySelector('#cartRestoreBtn23');
        if (restoreBtn) {
          restoreBtn.addEventListener('click', () => {
            cart.qtyA = 1;
            cart.qtyB = 1;
            cart.lastLog = [
              'Set qtyA = 1, qtyB = 1',
              'Set isEmpty = false',
              'if (afterDiscount >= 5000) → false → deliveryFee = 490'
            ];
            renderCartProto();
          });
        }
      } else {
        const progressPct = Math.min(100, Math.round((c.afterDiscount / FREE_THRESHOLD) * 100));
        phoneEl.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="font-size:15px;">Корзина</strong>
            <span class="badge badge-accent">${c.count} шт.</span>
          </div>

          <div style="padding:10px 12px; border-radius:10px; background:${c.isFreeDelivery ? 'var(--emerald-soft)' : 'var(--bg-subtle)'}; border:1px solid ${c.isFreeDelivery ? 'var(--emerald-border)' : 'var(--border)'}; margin-bottom:12px;">
            <div style="font-size:12px; font-weight:650; color:${c.isFreeDelivery ? 'var(--emerald)' : 'var(--text-secondary)'};">
              ${c.isFreeDelivery ? 'Бесплатная доставка открыта!' : `До бесплатной доставки ещё ${fmt(c.toFree)}`}
            </div>
            <div style="height:5px; border-radius:999px; background:var(--border); margin-top:6px; overflow:hidden;">
              <div style="height:100%; width:${progressPct}%; background:${c.isFreeDelivery ? 'var(--emerald)' : 'var(--accent)'}; transition:width 0.2s;"></div>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:10px; border:1px solid var(--border); border-radius:10px; background:var(--bg);">
              <div>
                <div style="font-size:13px; font-weight:700;">Кофе в зёрнах 1 кг</div>
                <div class="mono" style="font-size:12px; color:var(--text-muted);">${fmt(PRICE_A)}</div>
              </div>
              <div style="display:inline-flex; align-items:center; gap:6px;">
                <button type="button" class="btn btn-sm btn-secondary" data-cart-act23="decA" style="padding:3px 9px;">−</button>
                <span class="mono" style="min-width:18px; text-align:center; font-weight:750;">${cart.qtyA}</span>
                <button type="button" class="btn btn-sm btn-secondary" data-cart-act23="incA" style="padding:3px 9px;">+</button>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:10px; border:1px solid var(--border); border-radius:10px; background:var(--bg);">
              <div>
                <div style="font-size:13px; font-weight:700;">Термокружка Fellow</div>
                <div class="mono" style="font-size:12px; color:var(--text-muted);">${fmt(PRICE_B)}</div>
              </div>
              <div style="display:inline-flex; align-items:center; gap:6px;">
                <button type="button" class="btn btn-sm btn-secondary" data-cart-act23="decB" style="padding:3px 9px;">−</button>
                <span class="mono" style="min-width:18px; text-align:center; font-weight:750;">${cart.qtyB}</span>
                <button type="button" class="btn btn-sm btn-secondary" data-cart-act23="incB" style="padding:3px 9px;">+</button>
              </div>
            </div>
          </div>

          <button type="button" class="pill-toggle ${cart.promo ? 'active' : ''}" data-cart-act23="promo" style="width:100%; justify-content:center; margin-bottom:12px;">
            ${cart.promo ? 'Промокод SAVE15 применён (−15%)' : 'Применить промокод SAVE15 (−15%)'}
          </button>

          <div style="border-top:1px solid var(--border); padding-top:10px; font-size:12.5px; display:flex; flex-direction:column; gap:4px; margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; color:var(--text-secondary);">
              <span>Товары</span><span class="mono">${fmt(c.subtotal)}</span>
            </div>
            ${
              cart.promo
                ? `<div style="display:flex; justify-content:space-between; color:var(--emerald);"><span>Скидка 15%</span><span class="mono">−${fmt(c.discount)}</span></div>`
                : ''
            }
            <div style="display:flex; justify-content:space-between; color:var(--text-secondary);">
              <span>Доставка</span><span class="mono">${c.deliveryFee === 0 ? '0 ₽' : fmt(c.deliveryFee)}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:14.5px; font-weight:800; color:var(--text); margin-top:4px;">
              <span>Итого</span><span class="mono">${fmt(c.total)}</span>
            </div>
          </div>

          <button type="button" class="btn btn-primary" data-cart-act23="checkout" style="width:100%; justify-content:center;">
            Оплатить ${fmt(c.total)}
          </button>
        `;

        phoneEl.querySelectorAll('[data-cart-act23]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const act = btn.dataset.cartAct23;
            const log = [];
            if (act === 'incA') {
              cart.qtyA = Math.min(5, cart.qtyA + 1);
              log.push(`Set qtyA = qtyA + 1 → ${cart.qtyA}`);
            } else if (act === 'decA') {
              cart.qtyA = Math.max(0, cart.qtyA - 1);
              log.push(`Set qtyA = max(0, qtyA - 1) → ${cart.qtyA}`);
            } else if (act === 'incB') {
              cart.qtyB = Math.min(5, cart.qtyB + 1);
              log.push(`Set qtyB = qtyB + 1 → ${cart.qtyB}`);
            } else if (act === 'decB') {
              cart.qtyB = Math.max(0, cart.qtyB - 1);
              log.push(`Set qtyB = max(0, qtyB - 1) → ${cart.qtyB}`);
            } else if (act === 'promo') {
              cart.promo = !cart.promo;
              log.push(`Set hasPromo = ${cart.promo} (${cart.promo ? 'discount = 15%' : 'discount = 0%'})`);
            } else if (act === 'checkout') {
              cart.checkedOut = true;
              log.push('if (cartCount > 0) → Navigate to: Screen / OrderSuccess (Smart Animate)');
            }

            const next = computeCart();
            if (act !== 'checkout') {
              log.push(`Set subtotal = ${fmt(next.subtotal)}, afterDiscount = ${fmt(next.afterDiscount)}`);
              if (next.isEmpty) {
                log.push('if (cartCount == 0) → true → Set isEmpty = true (показать Empty State)');
              } else {
                log.push(
                  `if (afterDiscount >= 5000) → ${next.isFreeDelivery} → deliveryFee = ${fmt(next.deliveryFee)}`
                );
              }
            }
            cart.lastLog = log;
            renderCartProto();
          });
        });
      }

      varsPanelEl.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px;">
          <div style="font-size:12px; font-weight:750; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:8px;">
            Живые Figma Variables (ProtoState)
          </div>
          <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px; font-family:var(--font-mono); font-size:12px;">
            <div>cartCount: <strong style="color:var(--accent);">${c.count}</strong></div>
            <div>isEmpty: <strong style="color:${c.isEmpty ? 'var(--amber)' : 'var(--emerald)'};">${c.isEmpty}</strong></div>
            <div>subtotal: <strong>${c.subtotal}</strong></div>
            <div>hasPromo: <strong style="color:var(--accent);">${cart.promo}</strong></div>
            <div>isFreeDelivery: <strong style="color:${c.isFreeDelivery ? 'var(--emerald)' : 'var(--text-muted)'};">${c.isFreeDelivery}</strong></div>
            <div>deliveryFee: <strong>${c.deliveryFee}</strong></div>
            <div style="grid-column:span 2; padding-top:4px; border-top:1px solid var(--border);">
              total: <strong style="color:var(--accent); font-size:13px;">${c.total}</strong>
            </div>
          </div>
        </div>

        <div style="background:var(--code-bg); color:var(--code-text); border-radius:12px; padding:14px; font-family:var(--font-mono); font-size:12px; line-height:1.6;">
          <div style="color:#94A3B8; margin-bottom:4px;">// Последняя цепочка действий в прототипе</div>
          ${cart.lastLog.map((line, i) => `<div>${i + 1}. ${line}</div>`).join('')}
        </div>
      `;

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Экранов в Figma</div>
          <div class="metric-card-val" style="color:var(--emerald);">2</div>
          <div class="metric-card-sub">Cart + Order Success</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Без Variables нужно</div>
          <div class="metric-card-val" style="color:var(--rose);">36+</div>
          <div class="metric-card-sub">Комбинаций qty × promo × empty</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Переменных в логике</div>
          <div class="metric-card-val">7</div>
          <div class="metric-card-sub">5 Number + 2 Boolean</div>
        </div>
      `;
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        cart.qtyA = 1;
        cart.qtyB = 1;
        cart.promo = false;
        cart.checkedOut = false;
        cart.lastLog = ['Reset: qtyA = 1, qtyB = 1, hasPromo = false, deliveryFee = 490'];
        renderCartProto();
      });
    }
    renderCartProto();

    /* 2. Smart Animate Lab */
    const saStage = rootEl.querySelector('#saStage23');
    const saExplain = rootEl.querySelector('#saExplain23');
    const saPlayBtn = rootEl.querySelector('#saPlayBtn23');
    const saModeBtns = rootEl.querySelectorAll('[data-sa-mode23]');

    let saMode = 'spring';
    let saExpanded = false;

    function renderSmartAnimate() {
      if (!saStage || !saExplain) return;
      const transition =
        saMode === 'spring'
          ? 'all 0.28s cubic-bezier(0.22, 1.18, 0.36, 1)'
          : saMode === 'slow'
          ? 'all 0.78s linear'
          : 'opacity 0.22s ease';

      const brokenFade = saMode === 'broken';

      saStage.innerHTML = `
        <div style="display:flex; justify-content:center; align-items:center; min-height:200px;">
          <div style="width:${saExpanded ? '380px' : '240px'}; background:var(--surface); border:1px solid var(--border-strong); border-radius:${saExpanded ? '16px' : '12px'}; padding:${saExpanded ? '20px' : '14px'}; box-shadow:var(--shadow-sm); transition:${transition}; ${brokenFade ? `opacity:${saExpanded ? '0.99' : '1'};` : ''}">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:${saExpanded ? '56px' : '38px'}; height:${saExpanded ? '56px' : '38px'}; border-radius:${saExpanded ? '14px' : '9px'}; background:linear-gradient(135deg, var(--accent), var(--violet)); flex-shrink:0; transition:${transition};"></div>
              <div style="min-width:0;">
                <div style="font-size:${saExpanded ? '16px' : '14px'}; font-weight:750; color:var(--text); transition:${transition};">Аналитика релиза</div>
                <div style="font-size:12px; color:var(--text-muted);">${saExpanded ? 'Экран деталей (State B)' : 'Карточка в списке (State A)'}</div>
              </div>
            </div>
            ${
              saExpanded
                ? `<div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border); font-size:13px; color:var(--text-secondary); line-height:1.5;">
                    Конверсия чекаута выросла на +4.2% после сокращения шагов. Слой <code>CardHeader</code> плавно расширился без скачка.
                  </div>`
                : ''
            }
          </div>
        </div>
      `;

      if (saMode === 'spring') {
        saExplain.innerHTML =
          '<strong style="color:var(--emerald);">Совпадающие имена слоёв + Spring (260–280 мс):</strong> иконка, заголовок и контейнер морфятся в пространстве как единый физический объект. Глаз понимает, откуда открылся экран деталей.';
      } else if (saMode === 'broken') {
        saExplain.innerHTML =
          '<strong style="color:var(--rose);">Разные имена слоёв (Frame 12 → Frame 88):</strong> Smart Animate не находит пару и сбрасывается в плоский Dissolve. Карточка просто «прыгает» в новый размер — потеря пространственной связи.';
      } else {
        saExplain.innerHTML =
          '<strong style="color:var(--amber);">Медленный Linear (750 мс):</strong> равномерная скорость без ускорения ощущается как «тормозной» интерфейс. Повторяющиеся переходы должны укладываться в 200–320 мс.';
      }
    }

    saModeBtns.forEach((b) =>
      b.addEventListener('click', () => {
        saMode = b.dataset.saMode23;
        saModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSmartAnimate();
      })
    );
    if (saPlayBtn) {
      saPlayBtn.addEventListener('click', () => {
        saExpanded = !saExpanded;
        saPlayBtn.textContent = saExpanded ? 'Свернуть обратно' : 'Проиграть переход';
        renderSmartAnimate();
      });
    }
    renderSmartAnimate();

    /* 3. Figma vs Code Prototype Decision Matrix */
    const pfBtns = rootEl.querySelectorAll('[data-pf23]');
    const pfDecision = rootEl.querySelector('#protoDecision23');
    const selectedFactors = new Set(['fast']);

    function renderProtoDecision() {
      if (!pfDecision) return;
      let codeScore = 0;
      if (selectedFactors.has('typing')) codeScore += 2;
      if (selectedFactors.has('data')) codeScore += 2;
      if (selectedFactors.has('responsive')) codeScore += 1;
      if (selectedFactors.has('ai')) codeScore += 2;
      if (selectedFactors.has('fast')) codeScore -= 1;

      if (codeScore >= 3) {
        pfDecision.innerHTML =
          '<strong style="color:var(--violet);">Вердикт: собирайте прототип в коде (React/HTML + Cursor/v0).</strong> Попытка симулировать живой ввод, API или AI-стриминг в Figma займёт в 3 раза больше времени и всё равно даст искажённые результаты на юзабилити-тесте.';
      } else if (codeScore >= 1) {
        pfDecision.innerHTML =
          '<strong style="color:var(--amber);">Вердикт: гибрид (Figma для визуального флоу, код для критического узла).</strong> Основную навигацию покажите в Figma, а сложный экран с реальным вводом или адаптивной таблицей соберите в браузере.';
      } else {
        pfDecision.innerHTML =
          '<strong style="color:var(--emerald);">Вердикт: Figma Prototype + Variables — оптимальный выбор.</strong> Сценарий легко покрывается 2–5 экранами, интерактивными компонентами и переменными за 1–2 часа.';
      }
    }

    pfBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.pf23;
        if (selectedFactors.has(key)) selectedFactors.delete(key);
        else selectedFactors.add(key);
        btn.classList.toggle('active', selectedFactors.has(key));
        renderProtoDecision();
      });
    });
    renderProtoDecision();

    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(rootEl.querySelector('#quizContainer23'), rootEl.querySelector('#quizReset23'), [
      {
        q: '1. Вы настроили на кнопке «+» два действия: сначала Conditional (if count >= 5), а ниже Set variable (count = count + 1). На тесте порог срабатывает только на шестом клике. Почему?',
        options: [
          'Figma не поддерживает оператор >= в условиях.',
          'Действия выполняются сверху вниз: условие проверило старое значение count до его увеличения.',
          'Нужно использовать Smart Animate вместо Instant.',
          'Переменные работают только в режиме Dev Mode.'
        ],
        answer: 1,
        explanation:
          'В Figma действия внутри одного триггера идут последовательно. Сначала меняйте переменную (Set variable), а затем проверяйте новое значение в Conditional.'
      },
      {
        q: '2. В прототипе при переходе между списком и детальной карточкой вместо плавного расширения сработал обычный Dissolve. Что проверить в первую очередь?',
        options: [
          'Совпадают ли имена слоёв и их уровень вложенности на обоих экранах.',
          'Включён ли режим Dark Mode.',
          'Привязаны ли цвета к Figma Variables.',
          'Сколько весят PNG-иконки.'
        ],
        answer: 0,
        explanation:
          'Smart Animate связывает слои строго по совпадающему имени и структуре. Переименуйте ключевые контейнеры одинаково на обоих экранах.'
      },
      {
        q: '3. На экране настроек 6 переключателей (Switch) и 4 чекбокса. Как лучше сделать их кликабельными в прототипе?',
        options: [
          'Создать 64 копии экрана со всеми комбинациями.',
          'Настроить переходы Off ↔ On внутри самих Interactive Components, не плодя экраны.',
          'Заменить все переключатели на оверлеи.',
          'Сделать их некликабельными и объяснять словами на тесте.'
        ],
        answer: 1,
        explanation:
          'Интерактивные компоненты инкапсулируют локальные состояния и позволяют свободно кликать по всем переключателям на одном экране.'
      },
      {
        q: '4. Как правильно показать модальное окно подтверждения, которое открывается с 5 разных экранов продукта?',
        options: [
          'Скопировать каждый из 5 экранов с наложенной поверх модалкой.',
          'Настроить один фрейм модалки и открывать его через Open Overlay с затемнением подложки и закрытием по клику вне окна.',
          'Использовать Horizontal scrolling.',
          'Привязать модалку через String-переменную.'
        ],
        answer: 1,
        explanation:
          'Один Overlay переиспользуется поверх любого числа экранов, а правка текста в модалке сразу обновляет все 5 точек входа.'
      },
      {
        q: '5. Команда планирует юзабилити-тест нового фасетного поиска по каталогу из 500 товаров, где пользователи должны сами вводить запросы с клавиатуры и сортировать таблицу. Что выбрать?',
        options: [
          'Собрать 120 экранов в Figma под возможные поисковые запросы.',
          'Собрать живой веб-прототип в коде (HTML/React с реальным массивом данных и полем ввода).',
          'Протестировать статичный PDF.',
          'Использовать только Smart Animate.'
        ],
        answer: 1,
        explanation:
          'Реальный ввод текста, живая фильтрация и сортировка данных — главная граница, где прототип в коде быстрее и точнее любой имитации в Figma.'
      },
      {
        q: '6. Зачем в прототипе на Variables для юзабилити-тестов добавляют скрытую кнопку сброса (или перезапускают прототип клавишей R)?',
        options: [
          'Чтобы ускорить загрузку шрифтов.',
          'Переменные сохраняют состояние между экранами — без сброса второй респондент начнёт тест с уже наполненной корзиной первого участника.',
          'Без кнопки сброса Figma не разрешает публиковать ссылку.',
          'Чтобы переключить Light Mode на Dark Mode.'
        ],
        answer: 1,
        explanation:
          'Состояние Variables сохраняется внутри сессии прототипа, поэтому перед каждым новым участником теста переменные нужно сбрасывать в исходные значения.'
      }
    ]);
  }
};
