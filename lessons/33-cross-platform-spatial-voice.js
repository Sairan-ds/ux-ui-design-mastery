window.UX_LESSONS['33-cross-platform-spatial-voice'] = {
  lead: 'У сильного дизайнера интерфейс не приклеен к экрану смартфона. Когда меняется способ ввода — клавиатура, взгляд на 2 секунды, голос на кухне или щипок пальцами в пространстве — старые паттерны ломаются, а на первый план выходит чистое намерение человека.',
  html: `
    <section class="lesson-section">
      <h2 id="beyond-flat-rectangle">Проектируем намерение и контекст, а не прямоугольник экрана</h2>
      <p>Самая частая ошибка при выходе продукта на новую платформу — уменьшить или растянуть мобильный макет. Мобильное приложение, растянутое на 27-дюймовый монитор, выглядит пустым и медленным. Смартфонный экран настроек, сжатый до циферблата часов, превращается в пытку для пальцев. А голосовой ассистент, зачитывающий вслух 8 пунктов меню из веб-сайта, вызывает желание выдернуть колонку из розетки.</p>
      <p>Перед тем как рисовать пиксели под новый форм-фактор, разложите его по четырём физическим координатам:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Форм-фактор</th>
              <th>Время сессии</th>
              <th>Способ ввода</th>
              <th>Главное ограничение</th>
              <th>Золотое правило UX</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Desktop (macOS / Win)</strong></td>
              <td>10 мин – 6 часов</td>
              <td>Мышь, трекпад, горячие клавиши, drag-and-drop</td>
              <td>Параллельная работа в нескольких окнах, усталость от лишних кликов</td>
              <td>Высокая плотность, мультипанельность, полный контроль с клавиатуры.</td>
            </tr>
            <tr>
              <td><strong>Watch (watchOS / Wear OS)</strong></td>
              <td>2–5 секунд</td>
              <td>1 палец, поворот коронки (Crown), короткий жест</td>
              <td>Экран 40–49 мм, рука поднята на весу, человек часто в движении</td>
              <td>1 экран = 1 фокус. Информация считывается за один взгляд (glanceable).</td>
            </tr>
            <tr>
              <td><strong>Voice + Screen</strong></td>
              <td>5–20 секунд</td>
              <td>Голос + редкий тап на экране хаба / телефона</td>
              <td>Линейность звука (нельзя «пробежать глазами»), шум и ошибки распознавания</td>
              <td>Короткие реплики (≤ 12–15 слов), опора на экран для списков и быстрая правка ошибок.</td>
            </tr>
            <tr>
              <td><strong>Spatial UI (visionOS / XR)</strong></td>
              <td>15–60 минут</td>
              <td>Взгляд (eye tracking) + щипок (pinch), голос, виртуальная клавиатура</td>
              <td>Усталость шеи и глаз, точность взгляда ниже точности мыши, риск укачивания</td>
              <td>Стеклянные окна в центре поля зрения, крупные цели ≥ 60 pt, спокойная глубина.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="multimodal-formfactor-lab">Лаборатория: один сценарий «Умный таймер и свет» на 4 платформах</h2>
      <p>Возьмём простую задачу: человек готовит ужин или работает в фокусе — ему нужно запустить таймер и приглушить свет в комнате. Переключайте форм-факторы ниже и взаимодействуйте с каждым интерфейсом: запускайте таймер, крутите цифровую коронку на часах, ломайте голосовое распознавание и наводите «взгляд» в spatial-окне.</p>

      <div class="widget-card" id="formFactorLab33">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный переключатель: Desktop · Watch · Voice · Spatial UI</div>
            <div class="widget-subtitle">Один сценарий — четыре совершенно разных архитектуры взаимодействия</div>
          </div>
          <div class="pill-toggle-group" id="ffModeGroup33">
            <button type="button" class="pill-toggle active" data-ff33="desktop">Desktop</button>
            <button type="button" class="pill-toggle" data-ff33="watch">Watch</button>
            <button type="button" class="pill-toggle" data-ff33="voice">Voice + Screen</button>
            <button type="button" class="pill-toggle" data-ff33="spatial">Spatial (visionOS)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="ffCanvas33" style="padding:20px;"></div>
          <div class="metrics-strip" id="ffMetrics33"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="desktop-watch-patterns">Desktop-first и носимые устройства (Watch): крайние полюса плотности</h2>

      <h3>1. Desktop: уважение к профессиональным привычкам</h3>
      <p>Настоящее десктопное приложение отличается от веб-страницы в узком окне четырьмя вещами:</p>
      <ul>
        <li><strong>Мультиоконность и Split View:</strong> пользователь открывает два документа рядом, перетягивает файл из Finder/Проводника прямо в окно (drag-and-drop) и держит ваше приложение на половине экрана.</li>
        <li><strong>Системная интеграция:</strong> верхнее меню macOS, контекстное меню правой кнопки мыши, системные уведомления, работа <code class="mono">⌘Z / Ctrl+Z</code> и <code class="mono">⌘K</code> (Command Palette) без мыши.</li>
        <li><strong>Не перегружайте модалками:</strong> на большом мониторе модальный диалог по центру часто заменяется боковым инспектором (Inspector Panel) — вы меняете свойства и сразу видите результат на холсте.</li>
      </ul>

      <h3>2. Watch: дисциплина двух секунд</h3>
      <p>На часах человек держит запястье на весу — через 5 секунд рука устаёт, а экран гаснет. Поэтому проектирование под watchOS и Wear OS — лучшая тренировка расстановки приоритетов:</p>
      <ul>
        <li><strong>Один экран — одна задача:</strong> текущий пульс, остаток таймера, код оплаты или один шаг маршрута. Никаких вложенных вкладок и длинных форм.</li>
        <li><strong>Чистый чёрный фон (<code class="mono">#000000</code>):</strong> на OLED-экране чёрный не тратит заряд и визуально растворяет границу между стеклом и рамкой корпуса.</li>
        <li><strong>Цифровая коронка (Digital Crown):</strong> точная регулировка громкости, времени или прокрутка списка без закрывания маленького дисплея пальцем.</li>
        <li><strong>Осложнения и виджеты (Complications / Smart Stack):</strong> лучший опыт на часах — когда пользователь вообще не открывает приложение, а видит статус прямо на циферблате.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="voice-spatial-patterns">Голосовые (Voice) и пространственные (Spatial / visionOS) интерфейсы</h2>

      <h3>3. Voice &amp; Multimodal UX: разговор без раздражения</h3>
      <p>Чистый голос без экрана отлично справляется с командами из одной фразы («поставь таймер на 10 минут», «включи свет в гостиной»), но проваливается на сравнении вариантов («выбери из 12 рейсов на вторник»). В 2026 году побеждают <strong>мультимодальные интерфейсы</strong>: пользователь говорит голосом (быстрый ввод намерения), а система показывает структурированный ответ и кнопки правки на экране (быстрое сканирование глазами).</p>
      <ul>
        <li><strong>Принцип краткости:</strong> устный ответ не должен превышать 1–2 коротких предложения. Если команда однозначна («Выключи свет на кухне»), вместо «Хорошо, я выключаю свет на кухне прямо сейчас» достаточно мягкого звукового сигнала и визуального отклика.</li>
        <li><strong>Восстановление после ошибки распознавания (Error Recovery):</strong> микрофон неизбежно ослышится из-за шума воды или дороги. Всегда показывайте на экране, <em>что именно</em> система поняла, и давайте поправить конкретный параметр в один тап («Не 15, а 50 минут») вместо «Я вас не поняла, повторите команду целиком».</li>
        <li><strong>Прогрессивное подтверждение:</strong> для необратимых действий (перевод денег, отправка сообщения начальнику) обязательна короткая сверка параметров перед выполнением.</li>
      </ul>

      <h3>4. Spatial UI (visionOS и XR-гарнитуры): эргономика глаз и шеи</h3>
      <p>В пространственных вычислениях экран исчезает — окна парят прямо в комнате пользователя. Это меняет базовые правила визуального дизайна:</p>
      <ul>
        <li><strong>Взгляд как наведение, щипок как клик:</strong> в visionOS система непрерывно отслеживает зрачок. Когда вы смотрите на кнопку, она мгновенно получает тонкую подсветку (Hover Effect) — это критично для уверенности перед щипком пальцами. Из-за микро-дрожания глаз минимальный размер интерактивной цели вырос до <strong>60 × 60 pt</strong> (с расстоянием между центрами не менее 60 pt).</li>
        <li><strong>Стеклянные материалы (Glass) вместо сплошного белого:</strong> непрозрачные белые окна в пространстве кажутся тяжёлыми бетонными плитами и слепят глаза. Адаптивное матовое стекло пропускает свет реальной комнаты, сохраняя контраст текста при любом освещении.</li>
        <li><strong>Комфорт шеи и зрения:</strong> держите главный контент по центру естественной линии взгляда на дистанции 1.5–2 метра и в пределах ±30° по горизонтали. Никогда не «прибивайте» окно жёстко к движению головы (head-locked UI) — это вызывает дискомфорт и тошноту за считаные минуты.</li>
        <li><strong>Орнаменты (Ornaments):</strong> панели навигации и плеер выносятся чуть ближе к зрителю по оси Z (на 15–20 pt перед основным окном), чтобы не съедать полезную площадь контента.</li>
      </ul>

      <div class="widget-card" id="diagLabWidget33">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр: разбор 4 ошибок переноса между платформами</div>
            <div class="widget-subtitle">Выберите правильное архитектурное решение для каждого форм-фактора</div>
          </div>
          <span class="badge badge-accent" id="diagProgress33">Разобрано: 0 / 4</span>
        </div>
        <div class="widget-body" id="diagBody33"></div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Мышление Staff: единая модель намерений (Intent Architecture)</div>
        <p>Когда продукт живёт одновременно в вебе, на телефоне, часах и в голосовом ассистенте, не начинайте проектирование новой фичи с макета экрана. Сначала сформулируйте <strong>сущность, намерение и минимальный набор параметров</strong> (например: «Продлить парковку → на сколько минут → подтверждение»). После этого интерфейс для каждого устройства собирается почти автоматически: таблица на десктопе, одна кнопка «+30 мин» на часах и фраза «Продли парковку на полчаса» в машине.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-33">Практическое задание: один сценарий — три форм-фактора</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 33 · 40 минут</div>
        <h3 style="margin-top:0;">Адаптируйте сценарий управления умным домом или таймером под Smartphone, Watch и Voice + Screen</h3>
        <p>Выберите один сценарий (например: «Установить таймер варки», «Перевести квартиру в ночной режим» или «Продлить парковку»). Проектируйте от намерения пользователя и соберите три компактных спецификации/экрана рядом.</p>
        <ul class="checklist" data-checklist-id="l33-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сформулировано единое намерение (Intent) и его обязательные параметры до рисования экранов.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Для <strong>Watch</strong> (184 × 224 pt) оставлен ровно 1 главный фокус на чёрном OLED-фоне, считываемый за 2 секунды, без мелких списков и вложенных вкладок.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Для <strong>Watch</strong> продумано взаимодействие с цифровой коронкой (Crown) или одной крупной кнопкой на ширину экрана.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Для <strong>Voice + Screen</strong> написан реальный диалог (реплика пользователя + короткий ответ системы ≤ 15 слов) и экранное отображение статуса.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Прописан сценарий восстановления после ошибки распознавания речи (как поправить один параметр без повтора всей фразы).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Если добавляете <strong>Spatial UI</strong> — заданы стеклянный материал, цели ≥ 60 pt и вынесенный орнамент управления.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-33">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Desktop, Watch, Voice и Spatial UI</div>
            <div class="widget-subtitle">Проверьте умение перестраивать UX под физику устройства</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset33">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer33"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       Widget 1: 4 Form-Factors Simulator ("Smart Timer & Room Light")
       ====================================================================== */
    const ffBtns = rootEl.querySelectorAll('[data-ff33]');
    const ffCanvas = rootEl.querySelector('#ffCanvas33');
    const ffMetrics = rootEl.querySelector('#ffMetrics33');

    const ffState = {
      mode: 'desktop',
      preset: 'Ужин',
      minutes: 15,
      running: true,
      lightPct: 45,
      voiceError: false,
      spatialFocus: 'timer'
    };

    function renderFormFactor() {
      if (!ffCanvas || !ffMetrics) return;
      const m = ffState.mode;
      const timeStr = `${String(ffState.minutes).padStart(2, '0')}:00`;

      if (m === 'desktop') {
        ffCanvas.innerHTML = `
          <div style="border:1px solid var(--border-strong); border-radius:14px; overflow:hidden; background:var(--surface); box-shadow:0 10px 26px rgba(15,23,42,0.10);">
            <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; background:var(--bg-subtle); border-bottom:1px solid var(--border); font-size:12px;">
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="width:10px; height:10px; border-radius:99px; background:#ef4444; display:inline-block;"></span>
                <span style="width:10px; height:10px; border-radius:99px; background:#f59e0b; display:inline-block;"></span>
                <span style="width:10px; height:10px; border-radius:99px; background:#10b981; display:inline-block;"></span>
                <span style="margin-left:8px; font-weight:700; color:var(--text);">HomeControl Studio · Desktop</span>
              </div>
              <span class="mono" style="font-size:11px; color:var(--text-muted); background:var(--surface); border:1px solid var(--border); padding:2px 7px; border-radius:6px;">⌘K Быстрая команда</span>
            </div>

            <div style="display:grid; grid-template-columns:170px 1fr 200px; min-height:240px;">
              <div style="border-right:1px solid var(--border); padding:12px; background:var(--bg-subtle); display:flex; flex-direction:column; gap:6px;">
                <div style="font-size:10.5px; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); font-weight:700; margin-bottom:2px;">Сценарии</div>
                ${[
                  ['Ужин', 15],
                  ['Фокус', 25],
                  ['Чай', 4]
                ]
                  .map(
                    ([name, mins]) => `
                  <button type="button" data-desk-preset="${name}" data-desk-min="${mins}" style="text-align:left; padding:8px 10px; border-radius:8px; border:1px solid ${ffState.preset === name ? 'var(--accent-border)' : 'transparent'}; background:${ffState.preset === name ? 'var(--accent-soft)' : 'transparent'}; color:${ffState.preset === name ? 'var(--accent)' : 'var(--text-secondary)'}; font-size:12.5px; font-weight:650; cursor:pointer; display:flex; justify-content:space-between;">
                    <span>${name}</span><span class="mono">${mins}м</span>
                  </button>`
                  )
                  .join('')}
              </div>

              <div style="padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Кухня · Активный таймер (${ffState.preset})</span>
                    <span class="badge ${ffState.running ? 'badge-emerald' : 'badge-amber'}">${ffState.running ? 'Идёт' : 'Пауза'}</span>
                  </div>
                  <div class="mono" style="font-size:44px; font-weight:800; letter-spacing:-0.03em; color:var(--text); margin:10px 0;">${timeStr}</div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                  <button type="button" id="ffToggleRun33" class="btn btn-sm btn-primary">${ffState.running ? 'Пауза (Space)' : 'Запустить (Space)'}</button>
                  <button type="button" id="ffMinus33" class="btn btn-sm btn-secondary">−5 мин</button>
                  <button type="button" id="ffPlus33" class="btn btn-sm btn-secondary">+5 мин</button>
                </div>
              </div>

              <div style="border-left:1px solid var(--border); padding:14px; display:flex; flex-direction:column; gap:10px;">
                <div style="font-size:11px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Инспектор · Свет</div>
                <div style="font-size:22px; font-weight:800; color:var(--text);">${ffState.lightPct}%</div>
                <input type="range" id="ffLightRange33" min="0" max="100" step="5" value="${ffState.lightPct}" />
                <div style="font-size:11.5px; color:var(--text-secondary); line-height:1.4;">Тёплый 2700K · меняется мгновенно без модального окна.</div>
              </div>
            </div>
          </div>
        `;

        ffMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Архитектура</div><div class="metric-card-val">3 панели</div><div class="metric-card-sub">Список + Холст + Инспектор</div></div>
          <div class="metric-card"><div class="metric-card-label">Ускорители</div><div class="metric-card-val">Space / ⌘K</div><div class="metric-card-sub">Keyboard-first контроль</div></div>
          <div class="metric-card"><div class="metric-card-label">Окно внимания</div><div class="metric-card-val">Высокая плотность</div><div class="metric-card-sub">Всё видно без переходов</div></div>
        `;
      } else if (m === 'watch') {
        const pct = Math.min(100, Math.round((ffState.minutes / 60) * 100));
        ffCanvas.innerHTML = `
          <div style="display:grid; grid-template-columns:auto 1fr; gap:24px; align-items:center; justify-items:center;">
            <div style="position:relative; display:flex; align-items:center;">
              <div style="width:198px; height:236px; border-radius:46px; background:#000000; border:7px solid #334155; padding:16px 14px; display:flex; flex-direction:column; justify-content:space-between; align-items:center; color:#ffffff; box-shadow:0 14px 32px rgba(0,0,0,0.35);">
                <div style="width:100%; display:flex; justify-content:space-between; align-items:center; font-size:11px; color:#94a3b8; font-weight:700;">
                  <span style="color:#f59e0b;">${ffState.preset}</span>
                  <span>19:42</span>
                </div>
                <div style="position:relative; width:108px; height:108px; border-radius:99px; background:conic-gradient(#10b981 ${pct * 3.6}deg, #1e293b 0deg); display:flex; align-items:center; justify-content:center;">
                  <div style="width:90px; height:90px; border-radius:99px; background:#000; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                    <span class="mono" style="font-size:24px; font-weight:800; color:#fff;">${timeStr}</span>
                    <span style="font-size:10px; color:${ffState.running ? '#10b981' : '#f59e0b'}; font-weight:700;">${ffState.running ? 'Идёт' : 'Пауза'}</span>
                  </div>
                </div>
                <button type="button" id="ffToggleRun33" style="width:100%; padding:10px 0; border-radius:99px; border:none; background:${ffState.running ? '#f59e0b' : '#10b981'}; color:#000; font-size:13px; font-weight:800; cursor:pointer;">
                  ${ffState.running ? 'Пауза' : 'Старт'}
                </button>
              </div>
              <div style="width:11px; height:42px; border-radius:0 6px 6px 0; background:#475569; margin-left:-2px; box-shadow:inset -2px 0 3px rgba(0,0,0,0.4);" title="Digital Crown"></div>
            </div>

            <div style="width:100%; display:flex; flex-direction:column; gap:12px;">
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px;">
                <div class="control-label" style="margin-bottom:8px;">
                  <span>Покрутить цифровую коронку (Digital Crown)</span>
                  <span class="control-value">${ffState.minutes} мин</span>
                </div>
                <input type="range" id="ffCrownRange33" min="1" max="60" step="1" value="${ffState.minutes}" />
                <div style="font-size:12px; color:var(--text-muted); margin-top:6px;">Коронка регулирует минуты с мелким тактильным щелчком — палец не закрывает циферблат.</div>
              </div>
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px; font-size:13px; line-height:1.5; color:var(--text-secondary);">
                <strong>Что убрали по сравнению с Desktop:</strong> список комнат, ползунок света, историю и настройки. Оставили только таймер + 1 кнопку во всю ширину. Чёрный OLED-фон сливается с рамкой корпуса и бережёт батарею.
              </div>
            </div>
          </div>
        `;

        ffMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Время считывания</div><div class="metric-card-val">≤ 2 сек</div><div class="metric-card-sub">Glanceable фокус</div></div>
          <div class="metric-card"><div class="metric-card-label">Фон OLED</div><div class="metric-card-val">#000000</div><div class="metric-card-sub">Скрывает рамки, бережёт заряд</div></div>
          <div class="metric-card"><div class="metric-card-label">Число действий</div><div class="metric-card-val">1 + Crown</div><div class="metric-card-sub">Без мелких кнопок</div></div>
        `;
      } else if (m === 'voice') {
        const heardMin = ffState.voiceError ? 50 : ffState.minutes;
        ffCanvas.innerHTML = `
          <div style="max-width:560px; margin:0 auto; border-radius:18px; background:#0f172a; color:#f8fafc; padding:18px 20px; border:1px solid #334155; box-shadow:0 14px 30px rgba(15,23,42,0.28);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <span style="font-size:11.5px; font-weight:700; color:#38bdf8; letter-spacing:0.04em; text-transform:uppercase;">🎙 Умный дисплей · Кухня</span>
              <button type="button" id="ffVoiceErrBtn33" style="padding:5px 10px; border-radius:99px; border:1px solid ${ffState.voiceError ? '#f43f5e' : '#475569'}; background:${ffState.voiceError ? 'rgba(244,63,94,0.2)' : 'rgba(255,255,255,0.06)'}; color:#f8fafc; font-size:11.5px; font-weight:650; cursor:pointer;">
                ${ffState.voiceError ? 'Сбросить ошибку ASR' : 'Смоделировать ошибку распознавания'}
              </button>
            </div>

            <div style="background:rgba(255,255,255,0.07); border-radius:12px; padding:11px 14px; margin-bottom:10px; font-size:13px; color:#cbd5e1;">
              <strong style="color:#fff;">Вы:</strong> «Поставь таймер ужина на ${ffState.minutes} минут и приглуши свет»
            </div>

            <div style="background:${ffState.voiceError ? 'rgba(244,63,94,0.16)' : 'rgba(16,185,129,0.15)'}; border:1px solid ${ffState.voiceError ? 'rgba(244,63,94,0.45)' : 'rgba(16,185,129,0.4)'}; border-radius:12px; padding:12px 14px; margin-bottom:14px;">
              <div style="font-size:11px; font-weight:700; color:${ffState.voiceError ? '#fda4af' : '#6ee7b7'}; margin-bottom:4px;">
                ${ffState.voiceError ? '⚠ Ошибка распознавания (шум вытяжки): услышано «50» вместо «' + ffState.minutes + '»' : '🔊 Короткий ответ (7 слов):'}
              </div>
              <div style="font-size:14.5px; font-weight:650; color:#ffffff;">
                «Таймер на ${heardMin} минут запущен, свет — ${ffState.lightPct}%.»
              </div>
            </div>

            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; padding-top:8px; border-top:1px solid rgba(255,255,255,0.12);">
              <div style="font-size:12px; color:#94a3b8;">Быстрая поправка без повтора фразы:</div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" data-voice-fix="15" style="padding:6px 12px; border-radius:99px; border:1px solid #38bdf8; background:rgba(56,189,248,0.16); color:#e0f2fe; font-size:12px; font-weight:700; cursor:pointer;">Исправить на 15 мин</button>
                <button type="button" data-voice-fix="20" style="padding:6px 12px; border-radius:99px; border:1px solid #475569; background:rgba(255,255,255,0.06); color:#e2e8f0; font-size:12px; font-weight:650; cursor:pointer;">На 20 мин</button>
                <button type="button" id="ffToggleRun33" style="padding:6px 12px; border-radius:99px; border:none; background:#f43f5e; color:#fff; font-size:12px; font-weight:700; cursor:pointer;">Отменить</button>
              </div>
            </div>
          </div>
        `;

        ffMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Длина реплики</div><div class="metric-card-val">7 слов</div><div class="metric-card-sub">Лимит ≤ 15 слов</div></div>
          <div class="metric-card"><div class="metric-card-label">Правка ошибки</div><div class="metric-card-val">1 тап / «Не 50, а 15»</div><div class="metric-card-sub">Без повтора всей команды</div></div>
          <div class="metric-card"><div class="metric-card-label">Модальность</div><div class="metric-card-val">Голос + Экран</div><div class="metric-card-sub">Сверка статуса глазами</div></div>
        `;
      } else {
        // Spatial UI (visionOS)
        const isFoc = (k) => ffState.spatialFocus === k;
        ffCanvas.innerHTML = `
          <div style="position:relative; border-radius:18px; padding:26px 20px 22px; background:radial-gradient(circle at 20% 20%, #334155 0%, #1e293b 48%, #0f172a 100%); overflow:hidden; color:#fff;">
            <div style="position:absolute; top:10px; right:14px; font-size:11px; font-family:var(--font-mono); color:rgba(255,255,255,0.68);">
              Дистанция: 1.8 м · Поле зрения: ≤ 30° · Цели ≥ 60 pt
            </div>

            <div style="max-width:460px; margin:16px auto 0; border-radius:26px; background:rgba(255,255,255,0.13); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border:1px solid rgba(255,255,255,0.28); padding:20px; box-shadow:0 22px 46px rgba(0,0,0,0.35);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <span style="font-size:13px; font-weight:650; color:rgba(255,255,255,0.85);">Кухня · Пространственное окно</span>
                <span style="font-size:11px; padding:3px 9px; border-radius:99px; background:rgba(255,255,255,0.16); color:#fff;">Glass Material</span>
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
                <button type="button" data-sp-focus="timer" style="text-align:left; padding:16px; border-radius:20px; border:1px solid ${isFoc('timer') ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.16)'}; background:${isFoc('timer') ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'}; color:#fff; cursor:pointer; transform:${isFoc('timer') ? 'translateY(-3px) scale(1.02)' : 'none'}; transition:all 0.18s; box-shadow:${isFoc('timer') ? '0 10px 24px rgba(0,0,0,0.28)' : 'none'};">
                  <div style="font-size:11px; color:rgba(255,255,255,0.75); margin-bottom:4px;">${isFoc('timer') ? '👁 Взгляд здесь (Hover)' : 'Таймер · ' + ffState.preset}</div>
                  <div class="mono" style="font-size:30px; font-weight:800;">${timeStr}</div>
                  <div style="font-size:11.5px; color:#6ee7b7; margin-top:4px;">${ffState.running ? 'Идёт · щипок = пауза' : 'На паузе'}</div>
                </button>

                <button type="button" data-sp-focus="light" style="text-align:left; padding:16px; border-radius:20px; border:1px solid ${isFoc('light') ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.16)'}; background:${isFoc('light') ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'}; color:#fff; cursor:pointer; transform:${isFoc('light') ? 'translateY(-3px) scale(1.02)' : 'none'}; transition:all 0.18s; box-shadow:${isFoc('light') ? '0 10px 24px rgba(0,0,0,0.28)' : 'none'};">
                  <div style="font-size:11px; color:rgba(255,255,255,0.75); margin-bottom:4px;">${isFoc('light') ? '👁 Взгляд здесь (Hover)' : 'Свет в комнате'}</div>
                  <div class="mono" style="font-size:30px; font-weight:800;">${ffState.lightPct}%</div>
                  <div style="font-size:11.5px; color:#fde68a; margin-top:4px;">Щипок + сдвиг = яркость</div>
                </button>
              </div>
            </div>

            <div style="max-width:340px; margin:12px auto 0; border-radius:99px; background:rgba(255,255,255,0.18); backdrop-filter:blur(16px); border:1px solid rgba(255,255,255,0.3); padding:8px 12px; display:flex; justify-content:space-around; align-items:center; gap:8px; box-shadow:0 12px 26px rgba(0,0,0,0.34);">
              <button type="button" id="ffToggleRun33" style="padding:8px 14px; border-radius:99px; border:none; background:rgba(255,255,255,0.92); color:#0f172a; font-size:12px; font-weight:750; cursor:pointer;">${ffState.running ? 'Пауза' : 'Старт'}</button>
              <button type="button" id="ffPlus33" style="padding:8px 12px; border-radius:99px; border:none; background:rgba(255,255,255,0.16); color:#fff; font-size:12px; font-weight:650; cursor:pointer;">+5 мин</button>
              <button type="button" id="ffLightStep33" style="padding:8px 12px; border-radius:99px; border:none; background:rgba(255,255,255,0.16); color:#fff; font-size:12px; font-weight:650; cursor:pointer;">Свет ±25%</button>
            </div>
            <div style="text-align:center; font-size:11px; color:rgba(255,255,255,0.65); margin-top:8px;">
              Нижняя капсула — Ornament (вынесен на +20 pt по оси Z ближе к пользователю)
            </div>
          </div>
        `;

        ffMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Ввод</div><div class="metric-card-val">Взгляд + Щипок</div><div class="metric-card-sub">Обязательный Hover Effect</div></div>
          <div class="metric-card"><div class="metric-card-label">Мин. цель</div><div class="metric-card-val">60 × 60 pt</div><div class="metric-card-sub">Точность айтрекинга</div></div>
          <div class="metric-card"><div class="metric-card-label">Материал</div><div class="metric-card-val">Glass + Z-depth</div><div class="metric-card-sub">Адаптация к свету комнаты</div></div>
        `;
      }

      /* Bind dynamic inner controls */
      const toggleRun = ffCanvas.querySelector('#ffToggleRun33');
      if (toggleRun) {
        toggleRun.addEventListener('click', () => {
          ffState.running = !ffState.running;
          renderFormFactor();
        });
      }
      const minusBtn = ffCanvas.querySelector('#ffMinus33');
      if (minusBtn) {
        minusBtn.addEventListener('click', () => {
          ffState.minutes = Math.max(1, ffState.minutes - 5);
          renderFormFactor();
        });
      }
      const plusBtn = ffCanvas.querySelector('#ffPlus33');
      if (plusBtn) {
        plusBtn.addEventListener('click', () => {
          ffState.minutes = Math.min(60, ffState.minutes + 5);
          renderFormFactor();
        });
      }
      const lightRange = ffCanvas.querySelector('#ffLightRange33');
      if (lightRange) {
        lightRange.addEventListener('input', () => {
          ffState.lightPct = Number(lightRange.value);
          renderFormFactor();
        });
      }
      const crownRange = ffCanvas.querySelector('#ffCrownRange33');
      if (crownRange) {
        crownRange.addEventListener('input', () => {
          ffState.minutes = Number(crownRange.value);
          renderFormFactor();
        });
      }
      ffCanvas.querySelectorAll('[data-desk-preset]').forEach((b) =>
        b.addEventListener('click', () => {
          ffState.preset = b.dataset.deskPreset;
          ffState.minutes = Number(b.dataset.deskMin);
          ffState.running = true;
          renderFormFactor();
        })
      );
      const voiceErrBtn = ffCanvas.querySelector('#ffVoiceErrBtn33');
      if (voiceErrBtn) {
        voiceErrBtn.addEventListener('click', () => {
          ffState.voiceError = !ffState.voiceError;
          renderFormFactor();
        });
      }
      ffCanvas.querySelectorAll('[data-voice-fix]').forEach((b) =>
        b.addEventListener('click', () => {
          ffState.minutes = Number(b.dataset.voiceFix);
          ffState.voiceError = false;
          helpers.showToast(`Таймер исправлен на ${ffState.minutes} мин без повтора фразы`);
          renderFormFactor();
        })
      );
      ffCanvas.querySelectorAll('[data-sp-focus]').forEach((b) =>
        b.addEventListener('click', () => {
          ffState.spatialFocus = b.dataset.spFocus;
          renderFormFactor();
        })
      );
      const lightStep = ffCanvas.querySelector('#ffLightStep33');
      if (lightStep) {
        lightStep.addEventListener('click', () => {
          ffState.lightPct = ffState.lightPct >= 100 ? 25 : ffState.lightPct + 25;
          renderFormFactor();
        });
      }
    }

    ffBtns.forEach((b) =>
      b.addEventListener('click', () => {
        ffState.mode = b.dataset.ff33;
        ffBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderFormFactor();
      })
    );
    renderFormFactor();

    /* ======================================================================
       Widget 2: 4-Platform Porting Diagnostics Trainer
       ====================================================================== */
    const diagBody = rootEl.querySelector('#diagBody33');
    const diagProgress = rootEl.querySelector('#diagProgress33');

    const diagCases = [
      {
        platform: 'Watch (watchOS / Wear OS)',
        badge: 'badge-emerald',
        problem: 'Команда доставки перенесла на часы экран трекинга: карта, 4 вкладки снизу, состав заказа из 9 позиций и чат с поддержкой.',
        options: [
          'Оставить всё, но уменьшить шрифт до 8 pt',
          'Срезать до 1 фокуса на 2 секунды: «Курьер через 6 мин», прогресс-дуга и 1 кнопка «Позвонить» (остальное открывается на iPhone)',
          'Заменить экран на голосовой чат с ботом'
        ],
        answer: 1,
        note: 'На часах человек бросает взгляд на ходу. 9 позиций и 4 вкладки нечитаемы; одна метрика статуса + 1 срочное действие решают 95% сценариев.'
      },
      {
        platform: 'Voice (в автомобиле)',
        badge: 'badge-amber',
        problem: 'Водитель спрашивает: «Какая ближайшая заправка с 95-м?». Ассистент зачитывает 7 станций с полными почтовыми индексами и графиком работы.',
        options: [
          'Назвать 1 ближайшую заправку с расстоянием и спросить «Проложить маршрут?» (а на экране CarPlay/Android Auto показать 2–3 альтернативы)',
          'Ускорить голос диктора в 2 раза',
          'Попросить водителя ввести название заправки вручную'
        ],
        answer: 0,
        note: 'Человеческая слуховая память удерживает максимум 2–3 коротких факта. Выдавайте лучший вариант голосом, а сравнение переносите на экран.'
      },
      {
        platform: 'Spatial UI (visionOS)',
        badge: 'badge-violet',
        problem: 'В приложении медитации дизайнер прикрепил меню паузы жёстко к взгляду пользователя (head-locked), а кнопки сделал 32 × 32 pt на глухом белом фоне.',
        options: [
          'Всё верно: так кнопки всегда перед глазами',
          'Отвязать окно в мировых координатах (world-locked) на дистанции ~1.8 м, увеличить цели до ≥ 60 pt с Hover Effect и заменить белый фон на полупрозрачное стекло',
          'Перенести меню прямо на потолок, чтобы не мешало'
        ],
        answer: 1,
        note: 'Привязанный к голове интерфейс быстро вызывает головокружение, а мелкие цели 32 pt трудно поймать айтрекингом без ложных срабатываний.'
      },
      {
        platform: 'Desktop (macOS / Windows)',
        badge: 'badge-accent',
        problem: 'Таск-трекер на десктопе открывает каждую задачу на весь экран поверх списка (как на смартфоне), без хоткеев и без drag-and-drop.',
        options: [
          'Сделать Split View (список слева + карточка задачи справа), добавить перетаскивание задач между статусами и шорткаты J/K, Enter, ⌘K',
          'Ограничить ширину окна до 390 px, чтобы интерфейс выглядел знакомо',
          'Открывать каждую задачу в новом окне браузера'
        ],
        answer: 0,
        note: 'Десктоп даёт ширину и клавиатуру. Master-detail раскладка и шорткаты ускоряют ежедневную работу в 2–3 раза.'
      }
    ];

    const diagPicked = {};

    function renderDiag() {
      if (!diagBody) return;
      const done = Object.keys(diagPicked).length;
      if (diagProgress) diagProgress.textContent = `Разобрано: ${done} / ${diagCases.length}`;

      diagBody.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${diagCases
            .map((c, idx) => {
              const pick = diagPicked[idx];
              const answered = pick !== undefined;
              return `
                <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:14px 16px;">
                  <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                    <span class="badge ${c.badge}">${c.platform}</span>
                    ${answered ? `<span style="font-size:12px; font-weight:700; color:${pick === c.answer ? 'var(--emerald)' : 'var(--rose)'};">${pick === c.answer ? '✓ Верное решение' : '✕ Есть лучшее решение'}</span>` : ''}
                  </div>
                  <div style="font-size:13.5px; color:var(--text); margin-bottom:10px; line-height:1.5;">${c.problem}</div>
                  <div style="display:flex; flex-direction:column; gap:6px;">
                    ${c.options
                      .map((opt, oIdx) => {
                        let style = 'background:var(--bg-subtle); border:1px solid var(--border); color:var(--text);';
                        if (answered) {
                          if (oIdx === c.answer) style = 'background:var(--emerald-soft); border:1px solid var(--emerald); color:var(--text); font-weight:650;';
                          else if (oIdx === pick) style = 'background:var(--rose-soft); border:1px solid var(--rose); color:var(--text);';
                        }
                        return `<button type="button" data-diag-q="${idx}" data-diag-o="${oIdx}" style="text-align:left; padding:9px 12px; border-radius:9px; font-size:13px; line-height:1.4; cursor:pointer; ${style}">${opt}</button>`;
                      })
                      .join('')}
                  </div>
                  ${answered ? `<div style="margin-top:10px; font-size:12.5px; line-height:1.48; color:var(--text-secondary); padding-top:8px; border-top:1px solid var(--border);">${c.note}</div>` : ''}
                </div>`;
            })
            .join('')}
        </div>
      `;

      diagBody.querySelectorAll('[data-diag-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          diagPicked[Number(btn.dataset.diagQ)] = Number(btn.dataset.diagO);
          renderDiag();
        });
      });
    }

    renderDiag();

    /* ======================================================================
       Checklists & Quiz
       ====================================================================== */
    helpers.bindChecklists(rootEl);

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer33'),
      rootEl.querySelector('#quizReset33'),
      [
        {
          q: '1. Какое главное правило определяет структуру экрана для умных часов (watchOS / Wear OS)?',
          options: [
            'Разместить все функции мобильного приложения, чтобы не ущемлять пользователя',
            'Правило 2 секунд (glanceable): 1 экран — 1 главный фокус, крупные контролы и чёрный OLED-фон',
            'Обязательно использовать белый фон и 4 нижние вкладки',
            'Требовать ввод текста с экранной QWERTY-клавиатуры'
          ],
          answer: 1,
          explanation: 'На запястье сессия длится считаные секунды. Один ясный фокус и минимум действий позволяют получить пользу на ходу.'
        },
        {
          q: '2. Почему в пространственном интерфейсе (visionOS) минимальный размер интерактивной цели заметно больше, чем на iPhone (60 pt против 44 pt)?',
          options: [
            'Потому что очки не умеют рисовать маленькие шрифты',
            'Из-за естественного микро-дрожания взгляда (eye tracking) — более крупная цель с подсветкой Hover Effect предотвращает ложные нажатия при щипке',
            'Чтобы скрыть реальную комнату за окнами',
            'Только ради декоративного эффекта'
          ],
          answer: 1,
          explanation: 'Айтрекинг быстрый, но менее точный, чем курсор мыши в 1 px. Цели ≥ 60 pt и достаточный интервал между ними снимают напряжение глаз.'
        },
        {
          q: '3. Как лучше всего проектировать исправление ошибки голосового распознавания на умном экране?',
          options: [
            'Сказать «Ошибка, повторите запрос с начала» и сбросить всё',
            'Показать распознанный параметр на экране и дать исправить его в 1 тап или короткой уточняющей репликой («Не 50, а 15»)',
            'Отключить микрофон на 10 секунд',
            'Попросить продиктовать команду по буквам'
          ],
          answer: 1,
          explanation: 'Локальная поправка одного параметра (slot repair) экономит время и сохраняет естественность диалога.'
        },
        {
          q: '4. Чем опасно жёстко прикреплять UI-окно к движению головы пользователя (head-locked UI) в XR / Spatial UI?',
          options: [
            'Окно нельзя будет покрасить в синий цвет',
            'Это быстро вызывает зрительную усталость, дискомфорт и укачивание, а также мешает осмотреться в комнате',
            'Это увеличивает расход оперативной памяти в 10 раз',
            'Ничем не опасно — это стандарт для всех приложений'
          ],
          answer: 1,
          explanation: 'Окна должны оставаться закреплёнными в пространстве комнаты (world-locked), позволяя пользователю свободно поворачивать голову.'
        },
        {
          q: '5. Что отличает продуманное Desktop-first приложение от мобильного макета, просто растянутого на монитор?',
          options: [
            'Огромные пустые поля по бокам и кнопка «Назад» в верхнем углу',
            'Использование ширины под мультипанельность (Split View / Inspector), горячие клавиши, drag-and-drop и системное меню ОС',
            'Отсутствие текстовых подписей у всех кнопок',
            'Обязательный запрет на изменение размера окна'
          ],
          answer: 1,
          explanation: 'На десктопе у пользователя есть мышь, клавиатура и широкий монитор — интерфейс должен ускорять параллельную работу, а не имитировать телефон.'
        },
        {
          q: '6. С чего стоит начинать проектирование одной функции, которая выйдет на Desktop, Watch, Voice и Spatial?',
          options: [
            'С рисования иконки приложения в 3D',
            'С единой модели намерения (Intent) и минимального набора параметров, а затем подбирать оптимальную подачу под физику каждого устройства',
            'С копирования CSS-стилей десктопной версии на все устройства',
            'С добавления чат-бота в каждый форм-фактор'
          ],
          answer: 1,
          explanation: 'Общая модель намерения сохраняет целостность продукта, позволяя каждому устройству раскрывать задачу наиболее естественным способом.'
        }
      ]
    );
  }
};
