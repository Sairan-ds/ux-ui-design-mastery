window.UX_LESSONS['15-visual-craft-elevation-lighting'] = {
  lead: 'Разница между «аккуратным макетом» и интерфейсом уровня Linear, Stripe или Apple кроется в микрорешениях: оптической компенсации, концентрических радиусах, направленном свете и отказе от лишних линий.',
  html: `
    <section class="lesson-section">
      <h2 id="optical-balance-15">Оптическая компенсация: почему математика обманывает глаз</h2>
      <p>Инструменты вроде Figma выравнивают объекты по их прямоугольному контейнеру (bounding box). Для двух одинаковых прямоугольников математический центр совпадает с визуальным. Но стоит поставить рядом круг и квадрат или вписать треугольник Play в круглую кнопку — и математическая точность начинает выглядеть как ошибка вёрстки.</p>
      <p>Причина проста: глаз оценивает <strong>распределение визуальной массы (площади)</strong>, а не координаты границ фрейма.</p>
      <ul>
        <li><strong>Треугольник Play в круге:</strong> центр масс равностороннего треугольника лежит ближе к его вертикальному основанию (на трети ширины слева), а не посередине контейнера. Чтобы иконка Play ощущалась по центру, её сдвигают вправо на <code>6–10%</code> её ширины (обычно <code>1.5–2.5 px</code> для кнопки 40–48 px).</li>
        <li><strong>Круг и треугольник рядом с квадратом:</strong> у квадрата <code>32×32 px</code> площадь составляет <code>1024 px²</code>, а у круга диаметром <code>32 px</code> — всего <code>804 px²</code> (на 21% меньше). Поэтому круги и скруглённые символы делают на <code>4–8%</code> крупнее (оптический вылет, <em>overshoot</em>), чтобы они весили одинаково.</li>
        <li><strong>Текст с иконкой в кнопке:</strong> визуальная граница круглой иконки слева мягче, чем плотная вертикальная ножка заглавной буквы. В high-craft интерфейсах левый padding кнопки с иконкой делают на <code>2–4 px</code> меньше правого.</li>
      </ul>

      <div class="widget-card" id="opticalLabWidget15">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория оптического центрирования: кнопка Play и вес фигур</div>
            <div class="widget-subtitle">Сравните математический центр с оптическим и подберите сдвиг вручную</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-opt15="math">Математика (0 px)</button>
            <button type="button" class="pill-toggle active" data-opt15="optical">Оптический (+3 px)</button>
            <button type="button" class="pill-toggle active" id="optGuidesBtn15">Оси: вкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Сдвиг треугольника Play по оси X</span>
                <span class="control-value" id="playShiftVal15">+3.0 px</span>
              </div>
              <input type="range" id="playShiftRange15" min="-4" max="8" step="0.5" value="3" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Компенсация диаметра круга рядом с квадратом</span>
                <span class="control-value" id="circleCompVal15">+4 px (оптически ровно)</span>
              </div>
              <input type="range" id="circleCompRange15" min="0" max="8" step="1" value="4" />
            </div>
          </div>

          <div class="studio-canvas" id="opticalCanvas15"></div>
          <div class="metrics-strip" id="opticalMetrics15"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="concentric-radii-15">Концентрические скругления (Nested Border-Radius) и Squircle</h2>
      <p>Один из самых быстрых маркеров уровня дизайнера — проверка вложенных углов. Если у внешней карточки стоит <code>border-radius: 16px</code>, внутренний отступ равен <code>12px</code>, а вложенной картинке или кнопке тоже поставили <code>16px</code>, в углах появляется некрасивое утолщение. Кривые расходятся из разных центров, и глаз сразу ловит дисгармонию.</p>
      <p>Геометрически правильное соотношение описывается формулой концентрических окружностей:</p>
      <pre><code>R_outer = R_inner + padding
/* или, если известен внешний радиус: */
R_inner = max(0, R_outer - padding)</code></pre>
      <p>Когда <code>padding</code> равен или больше <code>R_outer</code> (например, внешний радиус <code>12 px</code>, а отступ карточки <code>24 px</code>), формула даёт <code>0</code> — на большом расстоянии от угла глаз перестаёт сравнивать дуги напрямую, поэтому вложенным элементам хватает спокойного <code>6–8 px</code>. Правило критично именно там, где расстояние до угла сопоставимо с радиусом (до <code>16–20 px</code>): баннеры внутри карточек, кнопки в панелях, вкладки в segmented control, модальные окна с медиа.</p>

      <div class="widget-card" id="radiusCalcWidget15">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой калькулятор концентрических скруглений</div>
            <div class="widget-subtitle">Крутите внутренний радиус и отступ — сравните одинаковые радиусы с концентрической формулой</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-rad15="broken">Криво: одинаковые радиусы</button>
            <button type="button" class="pill-toggle active" data-rad15="concentric">Оптически верно (R + pad)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Внутренний радиус (R_inner)</span>
                <span class="control-value" id="rInnerVal15">10 px</span>
              </div>
              <input type="range" id="rInnerRange15" min="2" max="24" step="1" value="10" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Внутренний отступ (padding)</span>
                <span class="control-value" id="rPadVal15">12 px</span>
              </div>
              <input type="range" id="rPadRange15" min="4" max="28" step="2" value="12" />
            </div>
          </div>

          <div class="studio-canvas" id="radiusCanvas15"></div>
          <div class="metrics-strip" id="radiusMetrics15"></div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Squircle (сглаживание углов) и CSS в 2026 году</div>
        <p>Классический <code>border-radius</code> рисует дугу окружности, которая резко переходит в прямую линию — человеческий глаз замечает точку стыка. В продуктах Apple используют суперэллипс (<em>squircle</em>), а в Figma для этого есть параметр <strong>Corner Smoothing (60% — iOS)</strong>. В вебе 2026 года для крупных карточек и иконок приложений применяют CSS <code>corner-shape: squircle</code> (с прогрессивным откатом на обычный <code>border-radius</code>) либо SVG-маски, а сами радиусы хранят в Figma Variables и токенах (<code>--radius-inner</code>, <code>--space-card</code>, <code>calc(var(--radius-inner) + var(--space-card))</code>).</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="elevation-lighting-15">Свет сверху, многослойные тени и hairline-границы</h2>
      <p>Реалистичная глубина в UI имитирует физику света в комнате: основной источник светит сверху, поэтому верхняя грань приподнятого элемента чуть светлее, а под ним ложатся сразу два типа тени:</p>
      <ol>
        <li><strong>Контактная (ambient / tight) тень:</strong> короткая, слегка более тёмная (<code>0 1px 2px</code>), прижимает карточку к поверхности и не даёт ей «повиснуть в тумане».</li>
        <li><strong>Направленная рассеянная (key) тень:</strong> смещена вниз по оси Y и сильнее размыта (<code>0 8px 24px</code>), задаёт ощущение реальной высоты элемента над фоном.</li>
        <li><strong>Полупрозрачная граница (hairline border):</strong> тонкий контур <code>1px solid rgba(20, 21, 26, 0.08)</code> на светлом фоне или <code>rgba(255, 255, 255, 0.08)</code> на тёмном. В отличие от глухого серого hex-цвета, полупрозрачная обводка подстраивается под любой подложенный оттенок и не «грязнит» стыки.</li>
      </ol>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Способ разделения</th>
              <th>Светлая тема</th>
              <th>Тёмная тема</th>
              <th>Когда выбирать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Разница тона поверхности</strong></td>
              <td>Белая карточка на <code>#F4F2EE</code></td>
              <td><code>#171B24</code> на <code>#0D0F14</code></td>
              <td>Базовая сетка блоков, сайдбары, аналитические панели без лишнего шума.</td>
            </tr>
            <tr>
              <td><strong>Hairline-граница</strong></td>
              <td><code>rgba(0,0,0,0.08)</code></td>
              <td><code>rgba(255,255,255,0.09)</code></td>
              <td>Таблицы, инпуты, вложенные карточки, high-density B2B.</td>
            </tr>
            <tr>
              <td><strong>Многослойная тень + 1px свет сверху</strong></td>
              <td>2–3 слоя тени + <code>0.06</code> бордер</td>
              <td><code>inset 0 1px 0 rgba(255,255,255,0.12)</code> + глубокая тень</td>
              <td>Дропдауны, поповеры, модалки, тосты и плавающие тулбары.</td>
            </tr>
            <tr>
              <td><strong>Одиночная жирная тень</strong></td>
              <td>Грязный ореол вокруг блока</td>
              <td>Почти не видна на тёмном фоне</td>
              <td>Антипаттерн — заменяйте на многослойную схему.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="shadowLabWidget15">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория многослойных теней, света сверху и hairline-границ</div>
            <div class="widget-subtitle">Сравните техники возвышения на светлом и тёмном холсте</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-sh15="dirty">1 грубая тень</button>
            <button type="button" class="pill-toggle active" data-sh15="layered">3-слойная + hairline</button>
            <button type="button" class="pill-toggle" data-sh15="toplit">Свет сверху (Linear-style)</button>
            <button type="button" class="pill-toggle" id="shThemeBtn15">Холст: светлый</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Уровень возвышения (Elevation)</span>
                <span class="control-value" id="shElevVal15">Уровень 2 · Карточка / Поповер</span>
              </div>
              <input type="range" id="shElevRange15" min="1" max="4" step="1" value="2" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Интенсивность hairline-границы</span>
                <span class="control-value" id="shBorderVal15">8% alpha</span>
              </div>
              <input type="range" id="shBorderRange15" min="0" max="20" step="2" value="8" />
            </div>
          </div>

          <div class="studio-canvas" id="shadowCanvas15" style="padding:36px 20px;"></div>
          <pre id="shadowCode15" style="margin:14px 0 0;"></pre>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Почему в тёмной теме тени почти не работают без подсветки верхней грани</div>
        <p>Чёрная тень на фоне <code>#0D0F14</code> сливается с самим фоном. Чтобы карточка или модалка не выглядели плоскими наклейками, в тёмной теме используют два приёма одновременно: чем выше объект, тем <strong>чуть светлее его заливка</strong> (принцип близости к источнику света), а по верхнему краю пускают тонкий блик <code>box-shadow: inset 0 1px 0 rgba(255,255,255,0.12)</code>. Этот 1 пиксель мгновенно создаёт ощущение стеклянной или металлической кромки, освещённой сверху.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="visual-noise-15">Контроль визуального шума: правило минимально достаточного элемента</h2>
      <p>Высокое ремесло — не количество эффектов на квадратный сантиметр, а умение остановиться на первом приёме, который уже решил задачу разделения. Если карточка отличается от фона цветом поверхности, ей не нужна одновременно жирная рамка, крупная тень и цветная полоса слева.</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Антипаттерн 1. «Тройное бронирование» карточки</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Белая карточка на сером фоне + контрастная рамка <code>#CBD5E1</code> + заметная тень. Три сигнала делают одну и ту же работу и загромождают экран. Оставьте либо поверхность + тень, либо поверхность + hairline-границу <code>6–8%</code> прозрачности.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Антипаттерн 2. Тени на вложенных элементах внутри карточки с тенью</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Когда каждая строка или мини-виджет внутри карточки отбрасывает собственную тень, система высот рассыпается. Внутри приподнятой карточки используйте плоские поверхности на полтона ниже/выше и воздух, а тень берегите для действительно всплывающих слоёв (дропдаунов, тултипов, кнопок верхнего уровня).</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Антипаттерн 3. Разнобой радиусов по всему интерфейсу</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Кнопка <code>4 px</code>, инпут <code>10 px</code>, карточка <code>22 px</code>, бейдж <code>14 px</code>. Зафиксируйте в токенах 3–4 ступени скруглений (например, <code>6 / 10 / 16 / 9999</code>) и привяжите вложенные элементы через концентрическую формулу.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Антипаттерн 4. Сплошные линии-разделители между каждой строкой</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Тёмные линии <code>1px solid #D1D5DB</code> разрезают список на «тюремную решётку». Сначала попробуйте разделить строки только отступом. Если строк много и глазам нужна опора — делайте разделитель еле заметным (<code>4–6%</code> прозрачности) и с отступом слева под иконкой или аватаром.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-15">Практическое задание: две эстетики одной SaaS-карточки</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 15 · 40 минут</div>
        <h3 style="margin-top:0;">Соберите одну карточку тарифа или видеопревью в двух подачах</h3>
        <p>Возьмите карточку с превью-изображением (или кнопкой Play поверх него), заголовком, 3 характеристиками и вложенной кнопкой действия. Сделайте два варианта в Figma: спокойный минимализм (светлая тема) и high-craft с направленным светом сверху (тёмная тема).</p>
        <ul class="checklist" data-checklist-id="l15-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проверена формула концентрических радиусов: <code>R_outer = R_inner + padding</code> для превью и вложенной кнопки.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>У круглой кнопки Play (или стрелки) выставлено оптическое смещение, а не слепой центр bounding box.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Тень на светлой карточке собрана минимум из 2 слоёв (контактная + рассеянная) с прозрачностью ≤ 10% на слой.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>В тёмной версии вместо чёрных теней использованы ступени светлоты поверхности и верхний блик <code>inset 0 1px 0 rgba(255,255,255,0.1)</code>.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Все границы заданы полупрозрачным цветом (hairline), а не глухим серым hex.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Удалён минимум один лишний декоративный элемент (рамка, разделитель или подложка), без которого карточка стала чище.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-15">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 15</div>
            <div class="widget-subtitle">Оптическая компенсация, радиусы, свет и глубина</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset15">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer15"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Optical Balance Lab */
    const optCanvas = rootEl.querySelector('#opticalCanvas15');
    const optMetrics = rootEl.querySelector('#opticalMetrics15');
    const playShiftRange = rootEl.querySelector('#playShiftRange15');
    const playShiftVal = rootEl.querySelector('#playShiftVal15');
    const circleCompRange = rootEl.querySelector('#circleCompRange15');
    const circleCompVal = rootEl.querySelector('#circleCompVal15');
    const optModeBtns = rootEl.querySelectorAll('[data-opt15]');
    const optGuidesBtn = rootEl.querySelector('#optGuidesBtn15');

    let optGuides = true;

    function renderOptical() {
      if (!optCanvas || !playShiftRange || !circleCompRange) return;
      const shift = Number(playShiftRange.value);
      const comp = Number(circleCompRange.value);

      playShiftVal.textContent = `${shift > 0 ? '+' : ''}${shift.toFixed(1)} px`;
      circleCompVal.textContent = comp === 0 ? '0 px (круг кажется меньше)' : `+${comp} px (${comp >= 3 && comp <= 5 ? 'оптически ровно' : 'проверьте на глаз'})`;

      optModeBtns.forEach((b) => {
        const isMath = b.dataset.opt15 === 'math' && shift === 0;
        const isOpt = b.dataset.opt15 === 'optical' && shift >= 2.5 && shift <= 3.5;
        b.classList.toggle('active', isMath || isOpt);
      });

      const sqSize = 44;
      const circleSize = sqSize + comp;
      const sqArea = sqSize * sqSize;
      const cArea = Math.round(Math.PI * Math.pow(circleSize / 2, 2));
      const areaDiffPct = Math.round(((cArea - sqArea) / sqArea) * 100);

      const guideSvg = optGuides
        ? `<line x1="56" y1="6" x2="56" y2="106" stroke="var(--coral)" stroke-width="1" stroke-dasharray="3 3" opacity="0.85" />
           <line x1="6" y1="56" x2="106" y2="56" stroke="var(--coral)" stroke-width="1" stroke-dasharray="3 3" opacity="0.85" />
           <rect x="${38 + shift}" y="35" width="36" height="42" fill="none" stroke="var(--emerald)" stroke-width="1" stroke-dasharray="2 2" opacity="0.8" />`
        : '';

      optCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:20px; align-items:center;">
          <div style="display:flex; flex-direction:column; align-items:center; gap:10px; padding:16px; background:var(--surface); border:1px solid var(--border); border-radius:12px;">
            <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em;">Кнопка Play (Ø 112 px)</div>
            <svg viewBox="0 0 112 112" width="112" height="112" style="display:block;">
              <circle cx="56" cy="56" r="46" fill="var(--accent)" />
              <polygon points="${38 + shift},35 ${38 + shift},77 ${74 + shift},56" fill="#FFFFFF" />
              ${guideSvg}
            </svg>
            <div style="font-size:12.5px; color:var(--text-secondary); text-align:center;">
              ${
                shift === 0
                  ? 'Контейнер строго по центру, но треугольник «проваливается» влево.'
                  : shift >= 2 && shift <= 4
                  ? 'Центр масс треугольника совпал с центром круга — кнопка выглядит устойчиво.'
                  : shift < 0
                  ? 'Сдвиг влево только усилил перекос.'
                  : 'Слишком сильный сдвиг — вершина упирается в правый край.'
              }
            </div>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:12px; padding:16px; background:var(--surface); border:1px solid var(--border); border-radius:12px;">
            <div style="font-size:12px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em;">Визуальный вес фигур</div>
            <div style="display:flex; align-items:center; justify-content:center; gap:26px; height:86px; position:relative;">
              ${
                optGuides
                  ? `<div style="position:absolute; left:0; right:0; top:21px; border-top:1px dashed var(--coral); opacity:0.55;"></div>
                     <div style="position:absolute; left:0; right:0; bottom:21px; border-bottom:1px dashed var(--coral); opacity:0.55;"></div>`
                  : ''
              }
              <div style="width:${sqSize}px; height:${sqSize}px; border-radius:6px; background:var(--text); display:grid; place-items:center; color:var(--bg); font-family:var(--font-mono); font-size:10px;">${sqSize}</div>
              <div style="width:${circleSize}px; height:${circleSize}px; border-radius:50%; background:var(--text); display:grid; place-items:center; color:var(--bg); font-family:var(--font-mono); font-size:10px; transition:width 0.12s, height 0.12s;">${circleSize}</div>
            </div>
            <div style="font-size:12.5px; color:var(--text-secondary); text-align:center;">
              ${
                comp === 0
                  ? 'Одинаковая высота 44 px, но у круга на 21% меньше площади — он кажется мелким.'
                  : comp >= 3 && comp <= 5
                  ? `Вылет +${comp} px компенсирует скруглённые углы — фигуры весят одинаково.`
                  : 'Проверьте баланс: при большом вылете круг начинает доминировать.'
              }
            </div>
          </div>
        </div>
      `;

      const shiftStatus = shift >= 2 && shift <= 4 ? 'Оптический баланс' : 'Есть перекос';
      const shiftCol = shift >= 2 && shift <= 4 ? 'var(--emerald)' : 'var(--rose)';
      optMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Play сдвиг</div>
          <div class="metric-card-val" style="color:${shiftCol};">${shiftStatus}</div>
          <div class="metric-card-sub">Оптимум: +2.5…+3.5 px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Площадь квадрата</div>
          <div class="metric-card-val">${sqArea} px²</div>
          <div class="metric-card-sub">${sqSize}×${sqSize} px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Площадь круга</div>
          <div class="metric-card-val">${cArea} px²</div>
          <div class="metric-card-sub">Разница с квадратом: ${areaDiffPct > 0 ? '+' : ''}${areaDiffPct}%</div>
        </div>
      `;
    }

    if (playShiftRange) playShiftRange.addEventListener('input', renderOptical);
    if (circleCompRange) circleCompRange.addEventListener('input', renderOptical);
    optModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        if (b.dataset.opt15 === 'math') {
          playShiftRange.value = 0;
          circleCompRange.value = 0;
        } else {
          playShiftRange.value = 3;
          circleCompRange.value = 4;
        }
        renderOptical();
      });
    });
    if (optGuidesBtn) {
      optGuidesBtn.addEventListener('click', () => {
        optGuides = !optGuides;
        optGuidesBtn.classList.toggle('active', optGuides);
        optGuidesBtn.textContent = optGuides ? 'Оси: вкл' : 'Оси: выкл';
        renderOptical();
      });
    }
    renderOptical();

    /* 2. Concentric Border-Radius Calculator */
    const rInnerRange = rootEl.querySelector('#rInnerRange15');
    const rPadRange = rootEl.querySelector('#rPadRange15');
    const rInnerVal = rootEl.querySelector('#rInnerVal15');
    const rPadVal = rootEl.querySelector('#rPadVal15');
    const rCanvas = rootEl.querySelector('#radiusCanvas15');
    const rMetrics = rootEl.querySelector('#radiusMetrics15');
    const rModeBtns = rootEl.querySelectorAll('[data-rad15]');

    let radMode = 'concentric';

    function renderRadius() {
      if (!rCanvas || !rInnerRange || !rPadRange) return;
      const rInner = Number(rInnerRange.value);
      const pad = Number(rPadRange.value);
      const rOuter = radMode === 'concentric' ? rInner + pad : rInner;
      const isOk = radMode === 'concentric';

      rInnerVal.textContent = `${rInner} px`;
      rPadVal.textContent = `${pad} px`;

      const diagThickness = isOk
        ? `${pad.toFixed(1)} px (ровно по всей дуге)`
        : `${(pad * Math.SQRT2 - rInner * (Math.SQRT2 - 1)).toFixed(1)} px (утолщение в углу!)`;

      rCanvas.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(220px, 1fr) minmax(170px, 210px); gap:20px; align-items:center;">
          <div style="background:var(--surface); border:1px solid var(--border-strong); border-radius:${rOuter}px; padding:${pad}px; box-shadow:var(--shadow-sm); transition:border-radius 0.15s, padding 0.15s;">
            <div style="background:linear-gradient(135deg, var(--accent-soft), var(--violet-soft)); border:1px solid var(--accent-border); border-radius:${rInner}px; padding:18px; margin-bottom:${Math.max(10, Math.round(pad * 0.85))}px; transition:border-radius 0.15s;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="badge badge-accent">Pro Plan</span>
                <span class="mono" style="font-size:11px; color:var(--text-muted);">R_inner: ${rInner}px</span>
              </div>
              <div style="font-size:17px; font-weight:800; margin-top:10px; color:var(--text);">Командное рабочее пространство</div>
              <div style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Неограниченные переменные, ветки и синхронизация токенов с Git.</div>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-primary" style="flex:1; border-radius:${rInner}px; cursor:default;">Подключить за 29 $/мес</button>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Увеличение угла 2.5×</div>
            <div style="width:152px; height:152px; overflow:hidden; border-radius:10px; border:1px dashed var(--border-strong); background:var(--bg-subtle); position:relative;">
              <div style="position:absolute; top:16px; left:16px; width:240px; height:240px; background:var(--surface); border:2px solid ${isOk ? 'var(--emerald)' : 'var(--rose)'}; border-radius:${rOuter * 2}px; padding:${pad * 2}px; box-sizing:border-box;">
                <div style="width:100%; height:100%; background:var(--accent-soft); border:2px solid var(--accent); border-radius:${rInner * 2}px;"></div>
              </div>
              <span class="badge ${isOk ? 'badge-emerald' : 'badge-rose'}" style="position:absolute; bottom:8px; right:8px;">${isOk ? 'Концентрично' : 'Залом дуги'}</span>
            </div>
          </div>
        </div>
      `;

      rMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Формула внешнего угла</div>
          <div class="metric-card-val mono" style="color:${isOk ? 'var(--emerald)' : 'var(--rose)'};">R_outer = ${rOuter} px</div>
          <div class="metric-card-sub">${isOk ? `${rInner} + ${pad} = ${rOuter} px` : `Равен R_inner (${rInner} px) — ошибка`}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Толщина поля в углу</div>
          <div class="metric-card-val" style="font-size:15px;">${diagThickness}</div>
          <div class="metric-card-sub">По прямым сторонам: ${pad} px</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">CSS-токен</div>
          <div class="metric-card-val mono" style="font-size:13px;">calc(${rInner}px + ${pad}px)</div>
          <div class="metric-card-sub">Масштабируется без ручного пересчёта</div>
        </div>
      `;
    }

    if (rInnerRange) rInnerRange.addEventListener('input', renderRadius);
    if (rPadRange) rPadRange.addEventListener('input', renderRadius);
    rModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        radMode = b.dataset.rad15;
        rModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderRadius();
      });
    });
    renderRadius();

    /* 3. Layered Shadows & Hairline Lab */
    const shCanvas = rootEl.querySelector('#shadowCanvas15');
    const shCode = rootEl.querySelector('#shadowCode15');
    const shElevRange = rootEl.querySelector('#shElevRange15');
    const shElevVal = rootEl.querySelector('#shElevVal15');
    const shBorderRange = rootEl.querySelector('#shBorderRange15');
    const shBorderVal = rootEl.querySelector('#shBorderVal15');
    const shModeBtns = rootEl.querySelectorAll('[data-sh15]');
    const shThemeBtn = rootEl.querySelector('#shThemeBtn15');

    let shMode = 'layered';
    let shDark = false;

    const elevNames = {
      1: 'Уровень 1 · Кнопка / Инпут',
      2: 'Уровень 2 · Карточка / Поповер',
      3: 'Уровень 3 · Дропдаун / Тост',
      4: 'Уровень 4 · Модальное окно'
    };

    function renderShadowLab() {
      if (!shCanvas || !shElevRange || !shBorderRange) return;
      const lvl = Number(shElevRange.value);
      const borderPct = Number(shBorderRange.value);
      const borderAlpha = (borderPct / 100).toFixed(2);

      shElevVal.textContent = elevNames[lvl];
      shBorderVal.textContent = `${borderPct}% alpha`;

      const stageBg = shDark ? '#0D0F14' : '#F2F0EC';
      const cardBg = shDark ? (lvl >= 3 ? '#1D2230' : '#171B24') : '#FFFFFF';
      const titleCol = shDark ? '#ECEFF6' : '#14151A';
      const subCol = shDark ? '#9BA6BC' : '#4E5566';

      const borderCss = shDark
        ? `1px solid rgba(255, 255, 255, ${borderAlpha})`
        : `1px solid rgba(20, 21, 26, ${borderAlpha})`;

      let shadowCss = '';
      if (shMode === 'dirty') {
        const blur = lvl * 12;
        const y = lvl * 4;
        shadowCss = `0 ${y}px ${blur}px rgba(0, 0, 0, ${shDark ? 0.65 : 0.24})`;
      } else if (shMode === 'layered') {
        const y1 = lvl;
        const b1 = lvl * 2;
        const y2 = lvl * 4;
        const b2 = lvl * 9;
        const y3 = lvl * 10;
        const b3 = lvl * 22;
        const k = shDark ? 2.4 : 1;
        shadowCss = [
          `0 ${y1}px ${b1}px rgba(15, 23, 42, ${(0.05 * k).toFixed(2)})`,
          `0 ${y2}px ${b2}px -2px rgba(15, 23, 42, ${(0.06 * k).toFixed(2)})`,
          `0 ${y3}px ${b3}px -4px rgba(15, 23, 42, ${(0.07 * k).toFixed(2)})`
        ].join(', ');
      } else {
        const topGlow = shDark
          ? `inset 0 1px 0 rgba(255, 255, 255, ${(0.08 + lvl * 0.03).toFixed(2)})`
          : `inset 0 1px 0 rgba(255, 255, 255, 0.9)`;
        const k = shDark ? 2.6 : 1;
        shadowCss = [
          topGlow,
          `0 1px 2px rgba(15, 23, 42, ${(0.06 * k).toFixed(2)})`,
          `0 ${lvl * 5}px ${lvl * 14}px -3px rgba(15, 23, 42, ${(0.08 * k).toFixed(2)})`
        ].join(', ');
      }

      shCanvas.style.background = stageBg;
      shCanvas.innerHTML = `
        <div style="max-width:420px; margin:0 auto; background:${cardBg}; border:${borderCss}; border-radius:16px; padding:20px; box-shadow:${shadowCss}; transition:all 0.2s ease;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:34px; height:34px; border-radius:10px; background:linear-gradient(135deg, #3B49DF, #6D28D9); display:grid; place-items:center; color:#fff; font-weight:800; font-size:14px;">L</div>
              <div>
                <div style="font-size:14.5px; font-weight:750; color:${titleCol};">Релиз дизайн-токенов v4.2</div>
                <div style="font-size:12px; color:${subCol};">Синхронизировано с Git · 2 минуты назад</div>
              </div>
            </div>
            <span class="badge badge-emerald">Готово</span>
          </div>
          <div style="font-size:13px; line-height:1.5; color:${subCol};">
            ${
              shMode === 'dirty'
                ? 'Одна тяжёлая тень создаёт «грязный» тёмный ореол по периметру и лишает поверхность чёткой кромки.'
                : shMode === 'layered'
                ? 'Контактная тень прижимает карточку, а рассеянные слои дают мягкую глубину без грязи.'
                : 'Верхний 1px-блик имитирует падающий сверху свет — особенно выразительно работает на тёмных поверхностях.'
            }
          </div>
        </div>
      `;

      shCode.innerHTML = `<code>.card-elev-${lvl} {\n  background: ${cardBg};\n  border: ${borderCss};\n  box-shadow: ${shadowCss};\n}</code>`;
    }

    if (shElevRange) shElevRange.addEventListener('input', renderShadowLab);
    if (shBorderRange) shBorderRange.addEventListener('input', renderShadowLab);
    shModeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        shMode = b.dataset.sh15;
        shModeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderShadowLab();
      });
    });
    if (shThemeBtn) {
      shThemeBtn.addEventListener('click', () => {
        shDark = !shDark;
        shThemeBtn.classList.toggle('active', shDark);
        shThemeBtn.textContent = shDark ? 'Холст: тёмный' : 'Холст: светлый';
        renderShadowLab();
      });
    }
    renderShadowLab();

    /* 4. Accordions, Checklists & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer15'),
      rootEl.querySelector('#quizReset15'),
      [
        {
          q: '1. У внешней карточки border-radius равен 20 px, а её внутренний padding — 12 px. Какой радиус нужно задать вложенному баннеру, чтобы углы были концентрическими?',
          options: [
            '20 px — такой же, как у карточки',
            '8 px (по формуле R_inner = R_outer - padding)',
            '32 px — сумма внешнего радиуса и отступа',
            '12 px — равен значению padding'
          ],
          answer: 1,
          explanation: 'Чтобы дуги внешнего и внутреннего углов имели общий центр и сохраняли одинаковую толщину поля, вычитаем отступ: 20 - 12 = 8 px.'
        },
        {
          q: '2. Почему треугольную иконку Play внутри круглой кнопки сдвигают на 1.5–3 px вправо относительно математического центра?',
          options: [
            'Из-за бага рендеринга SVG в Safari',
            'Потому что визуальный центр масс треугольника смещён влево к его вертикальному основанию',
            'Чтобы оставить место под подсказку справа',
            'Чтобы треугольник касался правой границы круга'
          ],
          answer: 1,
          explanation: 'Глаз воспринимает центр фигуры по распределению её площади. У треугольника основная масса слева, поэтому лёгкий сдвиг вправо восстанавливает равновесие.'
        },
        {
          q: '3. В тёмной теме (#0D0F14) всплывающий поповер потерялся на фоне страницы, хотя на него повесили тень. Что лучше всего вернёт ощущение глубины?',
          options: [
            'Сделать тень ещё чернее и увеличить blur до 60 px',
            'Поставить яркую белую рамку 2 px по всему периметру',
            'Сделать заливку поповера чуть светлее фона, добавить полупрозрачную границу (8–10% белого) и тонкий верхний блик inset 0 1px 0',
            'Заменить фон страницы на чисто чёрный #000000'
          ],
          answer: 2,
          explanation: 'На тёмном холсте чёрная тень почти не читается. Глубину задают более светлая поверхность (ближе к источнику света), деликатный hairline-бордер и верхний блик.'
        },
        {
          q: '4. Зачем в современных дизайн-системах тени собирают из 2–3 слоёв вместо одного box-shadow?',
          options: [
            'Чтобы браузер быстрее рендерил страницу',
            'Один слой создаёт либо резкую «наклейку», либо грязный туман; комбинация короткой контактной и мягкой рассеянной тени имитирует реальный свет',
            'Потому что CSS запрещает blur больше 12 px в одном слое',
            'Чтобы обойти ограничения WCAG по контрасту'
          ],
          answer: 1,
          explanation: 'Контактная тень держит чёткий край в месте касания, а более широкие и прозрачные слои передают высоту объекта без тёмного грязного ореола.'
        },
        {
          q: '5. Круглая иконка-аватар и квадратная кнопка-иконка стоят рядом в одной панели с одинаковой высотой 32 px, но круг кажется меньше. Как это исправить?',
          options: [
            'Уменьшить шрифт рядом с квадратом',
            'Дать кругу оптический вылет (overshoot) примерно на 2–4 px, чтобы выровнять их видимую площадь',
            'Покрасить круг в более яркий цвет',
            'Обвести квадрат пунктирной линией'
          ],
          answer: 1,
          explanation: 'Площадь круга на ~21% меньше площади описанного квадрата, поэтому в типографике и иконографии круги всегда делают чуть выше и шире квадратов.'
        },
        {
          q: '6. Вы проектируете плотную B2B-карточку на светло-сером фоне #F4F2EE. Какой набор границ создаст наименьший визуальный шум?',
          options: [
            'Белый фон карточки + тёмная рамка 1px #94A3B8 + тень 0 12px 24px rgba(0,0,0,0.2)',
            'Белый фон карточки + едва заметная полупрозрачная граница rgba(20,21,26,0.07) и лёгкая контактная тень',
            'Серый фон карточки + пунктирная рамка + цветная полоса со всех сторон',
            'Полностью прозрачный фон без отступов между карточками'
          ],
          answer: 1,
          explanation: 'Принцип минимально достаточного разделения: белая поверхность на тёпло-сером фоне и мягкий hairline-контур уже чётко отделяют блок без визуального мусора.'
        }
      ]
    );
  }
};
