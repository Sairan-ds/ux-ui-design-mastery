window.UX_LESSONS['18-microinteractions-motion-physics'] = {
  lead: 'Сильная анимация незаметна сама по себе — она объясняет, откуда появился элемент, подтверждает действие и делает продукт живым. Разбираем тайминги 100–300 мс, физику пружин, прерываемость жестов и уважение к prefers-reduced-motion.',
  html: `
    <section class="lesson-section">
      <h2 id="motion-purpose-18">Зачем интерфейсу движение и почему 500 мс — это долго</h2>
      <p>Если анимацию можно выкинуть и пользователю станет только быстрее — она была декоративным шумом. В продуктовом дизайне движение решает ровно четыре задачи:</p>
      <ol>
        <li><strong>Пространственная ориентация:</strong> карточка разворачивается из места клика, меню выезжает из кнопки — мозг без усилий строит карту экрана и понимает, куда всё свернётся обратно.</li>
        <li><strong>Мгновенная обратная связь:</strong> лёгкое сжатие кнопки (<code>scale(0.97)</code>), мягкое покачивание поля при ошибке пароля, галочка сохранения.</li>
        <li><strong>Фокус внимания:</strong> тост с подтверждением или новый элемент в списке плавно заявляет о себе, не заставляя искать изменения по всему экрану.</li>
        <li><strong>Характер продукта:</strong> у банковского терминала движение собранное и короткое (без лишних отскоков), у обучающего приложения — чуть более упругое и тёплое.</li>
      </ol>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип взаимодействия</th>
              <th>Длительность</th>
              <th>Кривая / Пружина</th>
              <th>Примеры</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Микроотклик</strong></td>
              <td class="mono">80–150 мс</td>
              <td><code>ease-out</code> или жёсткая пружина</td>
              <td>Hover, нажатие кнопки, чекбокс, тумблер Switch, тултип.</td>
            </tr>
            <tr>
              <td><strong>Локальный переход</strong></td>
              <td class="mono">180–260 мс</td>
              <td><code>cubic-bezier(0.22, 1, 0.36, 1)</code></td>
              <td>Дропдаун, поповер, тост, раскрытие аккордеона, таб-индикатор.</td>
            </tr>
            <tr>
              <td><strong>Крупный переход</strong></td>
              <td class="mono">260–360 мс</td>
              <td>Spring (<code>stiffness: 320, damping: 30</code>)</td>
              <td>Модальное окно, боковая шторка (Drawer), смена экрана на мобилке.</td>
            </tr>
            <tr>
              <td><strong>Уход / закрытие</strong></td>
              <td class="mono">на 20–30% быстрее входа</td>
              <td><code>ease-in</code> или короткий fade</td>
              <td>Закрытие модалки или тоста — пользователь уже решил уйти, не держите его.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Правило повторяемых действий</div>
        <p>Чем чаще человек совершает операцию в день, тем короче (или вообще нулевой) должна быть её анимация. Открытие контекстного меню правой кнопкой, переключение вкладок в B2B-таблице или ховер на строке списка за <code>400 мс</code> превращают рабочий день в пытку. Порог Доэрти (400 мс) — верхний потолок даже для тяжёлых экранов, а для микро-действий ориентируйтесь на <code>120–200 мс</code>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="easing-vs-springs-18">Кривые Безье против физики пружин (Spring Physics)</h2>
      <p>В реальном мире ни один предмет не стартует мгновенно с постоянной скоростью и не замирает как вкопанный. Поэтому линейная кривая (<code>linear</code>) ощущается роботизированной — её оставляют только для непрерывного вращения спиннера и синхронизации со скроллом.</p>
      <ul>
        <li><strong><code>ease-out</code> (быстрый старт → мягкое торможение):</strong> базовый выбор для появления любых элементов. Интерфейс реагирует в первые 30 миллисекунд, поэтому кажется отзывчивым, а затем спокойно встаёт на место.</li>
        <li><strong><code>ease-in</code> (медленный старт → ускорение):</strong> подходит для ухода объекта за край экрана, но почти никогда — для появления (из-за вялого старта экран кажется «подтормаживающим»).</li>
        <li><strong>Spring Physics (физика пружин):</strong> вместо жёстких миллисекунд вы задаёте физические параметры — жёсткость (<code>stiffness</code>), демпфирование (<code>damping</code>) и массу (<code>mass</code>). Пружина умеет подхватывать начальную скорость пальца или курсора и органично гасить колебания. В 2026 году пружины доступны и в JS-движках (Motion / Framer Motion, SwiftUI, Jetpack Compose), и прямо в CSS через функцию <code>linear()</code>.</li>
      </ul>

      <div class="widget-card" id="motionLabWidget18">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живая лаборатория: <code>linear</code> vs <code>ease-out</code> vs <code>spring</code> + <code>prefers-reduced-motion</code></div>
            <div class="widget-subtitle">Запустите 3 карточки одновременно и сравните характер движения и траекторию</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="btn btn-sm btn-primary" id="runMotionBtn18">▶ Запустить (старт / назад)</button>
            <button type="button" class="pill-toggle" id="reducedMotionBtn18">prefers-reduced-motion: выкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Длительность (для linear и ease-out)</span>
                <span class="control-value" id="durVal18">320 мс</span>
              </div>
              <input type="range" id="durRange18" min="80" max="700" step="20" value="320" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Пружина: жёсткость (stiffness)</span>
                <span class="control-value" id="stiffVal18">260</span>
              </div>
              <input type="range" id="stiffRange18" min="100" max="500" step="20" value="260" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Пружина: демпфирование (damping)</span>
                <span class="control-value" id="dampVal18">20</span>
              </div>
              <input type="range" id="dampRange18" min="8" max="42" step="2" value="20" />
            </div>
          </div>

          <div class="studio-canvas" id="motionStage18"></div>
          <div class="metrics-strip" id="motionMetrics18"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="interruptible-motion-18">Прерываемость (Interruptible Motion) и 60/120 fps</h2>
      <p>Главный секрет «маслянистости» iOS и современных веб-приложений — <strong>анимацию можно прервать в любую миллисекунду</strong>. Если вы нажали на карточку, она начала разворачиваться, а вы тут же передумали и нажали Esc, прерываемая пружина не ждёт конца 350 мс и не прыгает рывком назад. Она берёт текущую позицию и текущую скорость и плавно разворачивает вектор движения в обратную сторону.</p>
      <p>Второй закон плавности — бюджет кадра (<code>16.6 мс</code> для 60 Гц и <code>8.3 мс</code> для экранов ProMotion 120 Гц). Анимируйте только свойства, которые обрабатывает композитор GPU без пересчёта геометрии всей страницы:</p>
      <ul>
        <li><strong>Быстро (GPU):</strong> <code>transform</code> (<code>translate</code>, <code>scale</code>, <code>rotate</code>), <code>opacity</code>, <code>clip-path</code>.</li>
        <li><strong>Дорого (вызывают Layout / Reflow):</strong> <code>width</code>, <code>height</code>, <code>top</code>, <code>left</code>, <code>margin</code>, <code>padding</code>.</li>
      </ul>

      <div class="widget-card" id="interruptLabWidget18">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тест прерываемости: быстро кликайте во время движения</div>
            <div class="widget-subtitle">Почувствуйте разницу между заблокированным переходом и живой прерываемой пружиной</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="interruptToggleBtn18">Открыть / Закрыть шторку</button>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="interruptCanvas18"></div>
          <div class="metrics-strip" id="interruptMetrics18"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="reduced-motion-spec-18">Доступность движения (<code>prefers-reduced-motion</code>) и handoff в код</h2>
      <p>По оценкам исследователей доступности, у 10–15% пользователей крупное скольжение, параллакс и масштабирование экрана вызывают головокружение, потерю фокуса и тошноту (вестибулярные расстройства). В macOS, iOS, Windows и Android есть системная настройка «Уменьшение движения», которую браузер передаёт через медиа-запрос <code>@media (prefers-reduced-motion: reduce)</code>.</p>
      <p>Типичная ошибка — просто поставить <code>transition: none</code> на весь сайт. Правильнее <strong>заменять перемещение в пространстве на мягкое изменение прозрачности</strong> (<code>opacity</code> за <code>100–140 мс</code>) или мгновенную смену состояния, сохраняя при этом понятную обратную связь (индикаторы загрузки, подсветку фокуса).</p>

      <div class="widget-card" id="motionSpecWidget18">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный справочник motion-спецификаций для разработчика</div>
            <div class="widget-subtitle">Выберите компонент, проверьте его поведение и заберите готовые токены</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-mspec18="modal">Модальное окно</button>
            <button type="button" class="pill-toggle" data-mspec18="toast">Тост-уведомление</button>
            <button type="button" class="pill-toggle" data-mspec18="switch">Тумблер Switch</button>
          </div>
        </div>
        <div class="widget-body" id="motionSpecBody18"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-18">Практическое задание: motion-спецификация для 3 компонентов</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 18 · 35 минут</div>
        <h3 style="margin-top:0;">Опишите физику и fallback для модалки, тоста и аккордеона</h3>
        <p>Составьте компактную таблицу спецификации для фронтенд-разработчика и соберите прототип (в Figma Smart Animate или в живом коде) для трёх компонентов вашего продукта.</p>
        <ul class="checklist" data-checklist-id="l18-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Для каждого компонента указаны отдельные параметры появления (Enter) и ухода (Exit — быстрее на 20–30%).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Все длительности укладываются в рабочие пределы (≤ 150 мс для микроотклика, ≤ 320 мс для модалки).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Анимируются только GPU-свойства (<code>transform</code>, <code>opacity</code>), без <code>top/left/margin</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Для шторки или дропдауна задано поведение при прерывании жеста/клика посередине.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Отдельной строкой прописан режим <code>prefers-reduced-motion: reduce</code> (замена сдвига/масштаба на мягкий fade).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Токены движения вынесены в единый набор (<code>--motion-fast</code>, <code>--motion-base</code>, <code>--ease-out-expo</code>).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-18">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 18</div>
            <div class="widget-subtitle">Тайминги, кривые, пружины, прерываемость и доступность</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset18">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer18"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Motion Curves & Spring Physics Lab */
    const stage = rootEl.querySelector('#motionStage18');
    const metrics = rootEl.querySelector('#motionMetrics18');
    const runBtn = rootEl.querySelector('#runMotionBtn18');
    const reducedBtn = rootEl.querySelector('#reducedMotionBtn18');
    const durRange = rootEl.querySelector('#durRange18');
    const durVal = rootEl.querySelector('#durVal18');
    const stiffRange = rootEl.querySelector('#stiffRange18');
    const stiffVal = rootEl.querySelector('#stiffVal18');
    const dampRange = rootEl.querySelector('#dampRange18');
    const dampVal = rootEl.querySelector('#dampVal18');

    let reducedMotion = false;
    let direction = 0; // 0 = left, 1 = right
    let rafId = null;

    const tracks = [
      { key: 'linear', name: 'linear', desc: 'Постоянная скорость — чувствуется механически и резко бьётся в стоп.', color: 'var(--text-muted)', badge: 'Робот' },
      { key: 'easeout', name: 'ease-out (cubic-bezier)', desc: 'Быстрый отклик на старте и плавное торможение — базовый стандарт для UI.', color: 'var(--accent)', badge: 'Веб-стандарт' },
      { key: 'spring', name: 'Spring Physics', desc: 'Реальная физика жёсткости и демпфирования — живая инерция и лёгкий перелёт.', color: 'var(--emerald)', badge: 'Нативная физика' }
    ];

    function buildMotionDOM() {
      if (!stage) return;
      stage.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${tracks
            .map(
              (t) => `
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:12px 14px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                <div>
                  <span style="font-weight:750; font-size:13.5px; color:var(--text);">${t.name}</span>
                  <span style="font-size:12px; color:var(--text-muted); margin-left:8px;">${t.desc}</span>
                </div>
                <span class="badge" style="color:${t.color};">${t.badge}</span>
              </div>
              <div class="motion-track-18" data-track18="${t.key}" style="position:relative; height:44px; background:var(--bg-subtle); border-radius:10px; border:1px dashed var(--border-strong); overflow:hidden;">
                <div data-card18="${t.key}" style="position:absolute; top:5px; left:6px; width:112px; height:32px; border-radius:8px; background:${t.color}; color:#FFFFFF; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; will-change:transform, opacity;">
                  Карточка
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    function updateMotionMetrics() {
      if (!metrics || !durRange || !stiffRange || !dampRange) return;
      const dur = Number(durRange.value);
      const stiff = Number(stiffRange.value);
      const damp = Number(dampRange.value);
      durVal.textContent = `${dur} мс`;
      stiffVal.textContent = String(stiff);
      dampVal.textContent = String(damp);

      const zeta = damp / (2 * Math.sqrt(stiff));
      const springType = zeta < 0.72 ? 'Упругий отскок (underdamped)' : zeta <= 1.05 ? 'Собранный (critically damped)' : 'Вязкий (overdamped)';
      const durVerdict = dur <= 160 ? 'Микроотклик (очень быстро)' : dur <= 360 ? 'Оптимум для UI' : 'Слишком медленно (> 360 мс)';
      const durCol = dur <= 360 ? 'var(--emerald)' : 'var(--rose)';

      metrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Оценка длительности</div>
          <div class="metric-card-val" style="color:${durCol};">${dur} мс</div>
          <div class="metric-card-sub">${durVerdict}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Характер пружины</div>
          <div class="metric-card-val" style="font-size:14px;">${springType}</div>
          <div class="metric-card-sub">Коэфф. демпфирования ζ = ${zeta.toFixed(2)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Режим доступности</div>
          <div class="metric-card-val" style="color:${reducedMotion ? 'var(--violet)' : 'var(--text)'};">${reducedMotion ? 'Reduced Motion' : 'Стандартный'}</div>
          <div class="metric-card-sub">${reducedMotion ? 'Перемещение заменено на мягкий fade (120 мс)' : 'Полная физика перемещения'}</div>
        </div>
      `;
    }

    function runMotionDemo() {
      if (!stage) return;
      if (rafId) cancelAnimationFrame(rafId);

      const dur = Number(durRange.value);
      const stiffness = Number(stiffRange.value);
      const damping = Number(dampRange.value);

      const targetDir = direction === 0 ? 1 : 0;
      direction = targetDir;

      const linCard = stage.querySelector('[data-card18="linear"]');
      const easeCard = stage.querySelector('[data-card18="easeout"]');
      const sprCard = stage.querySelector('[data-card18="spring"]');
      const trackEl = stage.querySelector('[data-track18="linear"]');
      if (!linCard || !easeCard || !sprCard || !trackEl) return;

      const maxTravel = Math.max(80, trackEl.clientWidth - 126);
      const startX = targetDir === 1 ? 0 : maxTravel;
      const endX = targetDir === 1 ? maxTravel : 0;

      if (reducedMotion) {
        [linCard, easeCard, sprCard].forEach((el) => {
          el.style.transition = 'opacity 120ms ease';
          el.style.opacity = '0.2';
          setTimeout(() => {
            el.style.transform = `translate3d(${endX}px, 0, 0)`;
            el.style.opacity = '1';
          }, 90);
        });
        return;
      }

      [linCard, easeCard, sprCard].forEach((el) => {
        el.style.transition = 'none';
        el.style.opacity = '1';
      });

      const startTime = performance.now();
      let prevTime = startTime;
      let springPos = startX;
      let springVel = 0;

      function easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      }

      function step(now) {
        const elapsed = now - startTime;
        const dt = Math.min(0.032, (now - prevTime) / 1000);
        prevTime = now;

        const t = Math.min(1, elapsed / dur);
        const linX = startX + (endX - startX) * t;
        const easeX = startX + (endX - startX) * easeOutExpo(t);

        const force = -stiffness * (springPos - endX) - damping * springVel;
        springVel += force * dt;
        springPos += springVel * dt;

        linCard.style.transform = `translate3d(${linX.toFixed(2)}px, 0, 0)`;
        easeCard.style.transform = `translate3d(${easeX.toFixed(2)}px, 0, 0)`;
        sprCard.style.transform = `translate3d(${springPos.toFixed(2)}px, 0, 0)`;

        const springDone = Math.abs(springPos - endX) < 0.35 && Math.abs(springVel) < 0.5;
        if (t < 1 || !springDone) {
          rafId = requestAnimationFrame(step);
        } else {
          linCard.style.transform = `translate3d(${endX}px, 0, 0)`;
          easeCard.style.transform = `translate3d(${endX}px, 0, 0)`;
          sprCard.style.transform = `translate3d(${endX}px, 0, 0)`;
          rafId = null;
        }
      }

      rafId = requestAnimationFrame(step);
    }

    buildMotionDOM();
    updateMotionMetrics();

    if (runBtn) runBtn.addEventListener('click', runMotionDemo);
    if (durRange) durRange.addEventListener('input', updateMotionMetrics);
    if (stiffRange) stiffRange.addEventListener('input', updateMotionMetrics);
    if (dampRange) dampRange.addEventListener('input', updateMotionMetrics);
    if (reducedBtn) {
      reducedBtn.addEventListener('click', () => {
        reducedMotion = !reducedMotion;
        reducedBtn.classList.toggle('active', reducedMotion);
        reducedBtn.textContent = reducedMotion ? 'prefers-reduced-motion: вкл' : 'prefers-reduced-motion: выкл';
        updateMotionMetrics();
      });
    }

    /* 2. Interruptible Motion Lab */
    const intCanvas = rootEl.querySelector('#interruptCanvas18');
    const intMetrics = rootEl.querySelector('#interruptMetrics18');
    const intBtn = rootEl.querySelector('#interruptToggleBtn18');

    let intTargetOpen = false;
    let intClicks = 0;
    let intBlockedClicks = 0;
    let lockedBusy = false;
    let lockedOpen = false;
    let sprOpenPos = 0; // 0..1
    let sprOpenVel = 0;
    let intRaf = null;

    if (intCanvas) {
      intCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:16px;">
          <div style="background:var(--surface); border:1px solid var(--rose-border); border-radius:12px; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="font-size:13.5px;">Непрерываемая (блокирует клики)</strong>
              <span class="badge badge-rose" id="lockStatus18">Ждёт</span>
            </div>
            <div style="height:110px; background:var(--bg-subtle); border-radius:10px; position:relative; overflow:hidden; border:1px solid var(--border);">
              <div id="lockedDrawer18" style="position:absolute; inset:0; background:linear-gradient(135deg, var(--rose), #9F1239); color:#fff; padding:14px; font-size:13px; font-weight:650; transform:translateY(100%);">
                Шторка фильтров (ждёт 650 мс до конца)
              </div>
            </div>
          </div>

          <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:12px; padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="font-size:13.5px;">Прерываемая пружина</strong>
              <span class="badge badge-emerald" id="sprStatus18">Готова</span>
            </div>
            <div style="height:110px; background:var(--bg-subtle); border-radius:10px; position:relative; overflow:hidden; border:1px solid var(--border);">
              <div id="springDrawer18" style="position:absolute; inset:0; background:linear-gradient(135deg, var(--emerald), #065F46); color:#fff; padding:14px; font-size:13px; font-weight:650; transform:translateY(100%);">
                Шторка фильтров (разворачивается мгновенно)
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function updateIntMetrics() {
      if (!intMetrics) return;
      intMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Всего кликов</div>
          <div class="metric-card-val">${intClicks}</div>
          <div class="metric-card-sub">Кликайте 3–4 раза подряд</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Проигнорировано слева</div>
          <div class="metric-card-val" style="color:${intBlockedClicks > 0 ? 'var(--rose)' : 'var(--text)'};">${intBlockedClicks}</div>
          <div class="metric-card-sub">Пользователь ждёт конца цикла</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Потеряно на пружине</div>
          <div class="metric-card-val" style="color:var(--emerald);">0</div>
          <div class="metric-card-sub">100% команд подхвачены на лету</div>
        </div>
      `;
    }
    updateIntMetrics();

    function animateInterruptSpring() {
      const sprEl = rootEl.querySelector('#springDrawer18');
      const sprBadge = rootEl.querySelector('#sprStatus18');
      if (!sprEl) return;
      let prev = performance.now();

      function tick(now) {
        const dt = Math.min(0.032, (now - prev) / 1000);
        prev = now;
        const target = intTargetOpen ? 1 : 0;
        const force = -280 * (sprOpenPos - target) - 24 * sprOpenVel;
        sprOpenVel += force * dt;
        sprOpenPos += sprOpenVel * dt;

        const pct = Math.max(0, Math.min(108, (1 - sprOpenPos) * 100));
        sprEl.style.transform = `translateY(${pct.toFixed(2)}%)`;

        if (Math.abs(sprOpenPos - target) > 0.004 || Math.abs(sprOpenVel) > 0.01) {
          if (sprBadge) sprBadge.textContent = 'Разворот на лету';
          intRaf = requestAnimationFrame(tick);
        } else {
          sprOpenPos = target;
          sprOpenVel = 0;
          sprEl.style.transform = `translateY(${target ? 0 : 100}%)`;
          if (sprBadge) sprBadge.textContent = target ? 'Открыта' : 'Закрыта';
          intRaf = null;
        }
      }
      if (!intRaf) intRaf = requestAnimationFrame(tick);
    }

    if (intBtn) {
      intBtn.addEventListener('click', () => {
        intClicks += 1;
        intTargetOpen = !intTargetOpen;
        animateInterruptSpring();

        const lockedEl = rootEl.querySelector('#lockedDrawer18');
        const lockBadge = rootEl.querySelector('#lockStatus18');
        if (lockedBusy) {
          intBlockedClicks += 1;
        } else if (lockedEl) {
          lockedBusy = true;
          lockedOpen = !lockedOpen;
          if (lockBadge) lockBadge.textContent = 'Заблокирована…';
          lockedEl.style.transition = 'transform 650ms linear';
          lockedEl.style.transform = `translateY(${lockedOpen ? 0 : 100}%)`;
          setTimeout(() => {
            lockedBusy = false;
            if (lockBadge) lockBadge.textContent = lockedOpen ? 'Открыта' : 'Закрыта';
          }, 650);
        }
        updateIntMetrics();
      });
    }

    /* 3. Motion Spec Handoff Guide */
    const mspecBody = rootEl.querySelector('#motionSpecBody18');
    const mspecBtns = rootEl.querySelectorAll('[data-mspec18]');

    const mspecData = {
      modal: {
        title: 'Модальное окно (Dialog)',
        enter: '220 мс · opacity 0→1 + scale 0.96→1 + translateY 8px→0 · ease-out',
        exit: '150 мс · opacity 1→0 + scale 1→0.97 · ease-in',
        reduced: '120 мс · только opacity 0↔1 (без scale и translateY)',
        code: `.modal-enter {\n  animation: modalIn 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n@media (prefers-reduced-motion: reduce) {\n  .modal-enter { animation: fadeOnly 120ms ease forwards; }\n}`
      },
      toast: {
        title: 'Тост-уведомление (Toast)',
        enter: '240 мс · Spring (stiffness 380, damping 28) · translateY 16px→0 + opacity',
        exit: '160 мс · opacity 1→0 + translateY 0→8px · ease-in',
        reduced: '100 мс · только opacity 0↔1 на фиксированном месте',
        code: `// Framer Motion / Motion\nconst toastTransition = prefersReduced\n  ? { duration: 0.1 }\n  : { type: "spring", stiffness: 380, damping: 28 };`
      },
      switch: {
        title: 'Тумблер (Switch / Toggle)',
        enter: '140 мс · Spring (stiffness 500, damping 32) · translateX бегунка + цвет трека',
        exit: 'Симметричный возврат 140 мс · прерываемый при быстром двойном клике',
        reduced: 'Мгновенная смена позиции бегунка + 80 мс смена цвета трека',
        code: `.switch-thumb {\n  transition: transform 140ms cubic-bezier(0.2, 0.9, 0.3, 1.1);\n}\n@media (prefers-reduced-motion: reduce) {\n  .switch-thumb { transition: none; }\n}`
      }
    };

    function renderMspec(key) {
      const d = mspecData[key];
      if (!mspecBody || !d) return;
      mspecBody.innerHTML = `
        <div style="font-weight:750; font-size:15px; margin-bottom:10px;">${d.title}</div>
        <div class="metrics-strip" style="margin-top:0; margin-bottom:12px;">
          <div class="metric-card"><div class="metric-card-label">Появление (Enter)</div><div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">${d.enter}</div></div>
          <div class="metric-card"><div class="metric-card-label">Уход (Exit)</div><div style="font-size:12.5px; color:var(--text-secondary); margin-top:4px;">${d.exit}</div></div>
          <div class="metric-card"><div class="metric-card-label">prefers-reduced-motion</div><div style="font-size:12.5px; color:var(--violet); margin-top:4px;">${d.reduced}</div></div>
        </div>
        <pre style="margin:0;"><code>${d.code}</code></pre>
      `;
    }

    mspecBtns.forEach((b) => {
      b.addEventListener('click', () => {
        mspecBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderMspec(b.dataset.mspec18);
      });
    });
    renderMspec('modal');

    /* 4. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer18'),
      rootEl.querySelector('#quizReset18'),
      [
        {
          q: '1. Вы настраиваете появление выпадающего меню (Dropdown) по клику. Какая комбинация длительности и кривой даст ощущение мгновенного отклика?',
          options: [
            '600 мс с кривой linear',
            '180–220 мс с кривой ease-out (быстрый старт и плавная остановка)',
            '450 мс с кривой ease-in (медленный разгон)',
            '900 мс с тройным подпрыгиванием'
          ],
          answer: 1,
          explanation: 'ease-out реагирует в первые десятки миллисекунд, поэтому меню ощущается быстрым, а 180–220 мс не тормозит частые клики.'
        },
        {
          q: '2. В чём главное преимущество Spring Physics перед фиксированной кривой cubic-bezier в интерактивных мобильных и веб-интерфейсах?',
          options: [
            'Пружина работает только на iOS и экономит заряд батареи',
            'Пружина сохраняет начальную скорость жеста и естественно разворачивается при прерывании анимации на полпути',
            'Пружина всегда длится ровно 200 мс',
            'Пружина позволяет анимировать свойства width и margin без лагов'
          ],
          answer: 1,
          explanation: 'Физическая модель пружины оперирует скоростью и импульсом, поэтому перехват движения на середине выглядит бесперебойно и живо.'
        },
        {
          q: '3. Пользователь включил в ОС настройку «Уменьшение движения» (prefers-reduced-motion: reduce). Как должен отреагировать ваш интерфейс?',
          options: [
            'Отключить весь JavaScript и CSS на странице',
            'Заменить крупное перемещение, параллакс и зум на короткое изменение прозрачности (opacity fade) или мгновенный переход',
            'Ускорить все полёты и вращения в 3 раза',
            'Ничего не менять — это касается только игр'
          ],
          answer: 1,
          explanation: 'Вестибулярный дискомфорт провоцирует именно движение в пространстве (translate/scale/parallax). Замена его на мягкий opacity-fade сохраняет ясную обратную связь без тошноты.'
        },
        {
          q: '4. Почему анимацию закрытия модального окна или ухода тоста обычно делают на 20–30% быстрее, чем анимацию его открытия?',
          options: [
            'Чтобы скрыть баги вёрстки при закрытии',
            'Когда пользователь нажал «Закрыть», он уже закончил задачу и хочет немедленно вернуться к экрану — долгий уход раздражает',
            'Потому что браузер быстрее скрывает элементы, чем рисует их',
            'Чтобы сэкономить трафик'
          ],
          answer: 1,
          explanation: 'На входе движение помогает глазу заметить новый слой, а на выходе задача уже решена — быстрое сворачивание повышает субъективную скорость продукта.'
        },
        {
          q: '5. Какую пару CSS-свойств безопасно анимировать для стабильных 60/120 fps без пересчёта раскладки страницы (Reflow)?',
          options: [
            'top и left',
            'width и height',
            'transform и opacity',
            'margin-top и padding-bottom'
          ],
          answer: 2,
          explanation: 'transform и opacity обрабатываются на слое композитора GPU и не заставляют браузер пересчитывать геометрию соседних элементов на каждом кадре.'
        },
        {
          q: '6. Что такое прерываемая анимация (interruptible motion)?',
          options: [
            'Анимация, которая ставится на паузу при сворачивании вкладки',
            'Возможность изменить направление движения в любую миллисекунду без ожидания конца цикла и без рывка в исходную точку',
            'Анимация, которая автоматически отключается при низком заряде батареи',
            'Анимация с задержкой animation-delay: 500ms'
          ],
          answer: 1,
          explanation: 'Интерфейс всегда подчиняется руке пользователя: если человек передумал посреди перехода, элемент плавно разворачивается из текущей точки.'
        }
      ]
    );
  }
};
