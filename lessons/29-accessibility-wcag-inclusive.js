window.UX_LESSONS['29-accessibility-wcag-inclusive'] = {
  lead: 'Доступность — это не галочка для юристов, а инженерное качество интерфейса для 15–20% аудитории с нарушениями зрения, слуха или моторики — и для каждого человека со сломанной мышкой, на ярком солнце или с ребёнком на руках. Разбираем WCAG 2.2 на практике: клавиатура, Focus Trap, скринридеры, честная ARIA и разметка макетов.',
  html: `
    <section class="lesson-section">
      <h2 id="a11y-pour-wcag22-29">Четыре принципа POUR и что нового в WCAG 2.2</h2>
      <p>Стандарт <strong>WCAG 2.2</strong> (и европейский закон EAA, который действует с середины 2025 года для коммерческих цифровых сервисов) стоит на четырёх опорах — <strong>POUR</strong>:</p>
      <ul>
        <li><strong>Perceivable (Воспринимаемость):</strong> текст контрастен, у фото есть <code>alt</code>, у видео — субтитры, смысл не передаётся одним лишь цветом.</li>
        <li><strong>Operable (Управляемость):</strong> весь интерфейс проходится с клавиатуры, фокус виден, цели нажатия достаточно крупные, нет ловушек фокуса.</li>
        <li><strong>Understandable (Понятность):</strong> предсказуемая навигация, ясные подписи полей, понятные сообщения об ошибках с подсказкой исправления.</li>
        <li><strong>Robust (Надёжность):</strong> валидный семантический HTML и корректные ARIA-роли, которые стабильно читают VoiceOver, NVDA, JAWS и будущие агенты.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий WCAG 2.2 (уровень AA)</th>
              <th>Конкретное требование</th>
              <th>Что делает дизайнер и инженер</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2.5.8 Target Size (Minimum)</strong></td>
              <td>Минимум <code>24 × 24 CSS px</code> для любой кликабельной цели (либо достаточный зазор до соседней цели)</td>
              <td>Иконки 16px в таблицах и крестики закрытия оборачиваются в кликабельную область ≥ 24×24 (лучше 36–44px)</td>
            </tr>
            <tr>
              <td><strong>2.4.11 Focus Not Obscured</strong></td>
              <td>Элемент в фокусе не должен полностью скрываться под липкой шапкой, футером или баннером cookies</td>
              <td>Задавайте <code>scroll-padding-top</code>, равный высоте sticky-шапки</td>
            </tr>
            <tr>
              <td><strong>2.4.7 / 2.4.13 Focus Visible &amp; Appearance</strong></td>
              <td>Чёткий видимый индикатор фокуса (контраст кольца ≥ 3:1 с фоном, толщина ≥ 2px)</td>
              <td>Никакого <code>outline: none</code> без равноценной замены; используйте <code>:focus-visible</code></td>
            </tr>
            <tr>
              <td><strong>3.3.7 Redundant Entry</strong></td>
              <td>Не заставлять вводить повторно данные, которые пользователь уже указал в том же процессе</td>
              <td>Автоподстановка адреса, email и данных доставки между шагами визарда</td>
            </tr>
            <tr>
              <td><strong>3.3.8 Accessible Authentication</strong></td>
              <td>Вход без когнитивных головоломок и запрета на вставку пароля</td>
              <td>Не блокируйте <code>paste</code> в полях пароля/OTP; поддерживайте Passkeys и менеджеры паролей</td>
            </tr>
            <tr>
              <td><strong>2.5.7 Dragging Movements</strong></td>
              <td>Любое действие перетаскиванием (Drag-and-Drop, слайдер) должно дублироваться одиночным кликом</td>
              <td>Кнопки «Вверх / Вниз» или ввод числа рядом со слайдером</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="keyboard-focus-lab-29">Тренажёр клавиатурной доступности: Focus Ring, Focus Trap и Escape</h2>
      <p>Самый быстрый тест качества интерфейса — уберите руку с мыши на две минуты и попробуйте пройти модальное окно клавишами <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd>, <kbd>Enter</kbd> и <kbd>Esc</kbd>.</p>
      <p>В плохой реализации дизайнер просит «убрать эту синюю рамку» (<code>outline: none</code>), разработчик вешает клик на <code>&lt;div&gt;</code> вместо <code>&lt;button&gt;</code>, а фокус при открытой модалке улетает на ссылки за затемнённым фоном. Попробуйте оба режима прямо сейчас — прокликайте мини-диалог с клавиатуры.</p>

      <div class="widget-card" id="kbdTrainerWidget29">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой тренажёр клавиатуры: «Сломанный UI» vs «Доступный UI»</div>
            <div class="widget-subtitle">Откройте диалог, походите по нему клавишами Tab / Shift+Tab / Enter / Escape и сравните поведение</div>
          </div>
          <div class="pill-toggle-group" id="kbdModeSwitch29">
            <button type="button" class="pill-toggle active" data-mode="bad">Сломанный UI (div + no outline)</button>
            <button type="button" class="pill-toggle" data-mode="good">Доступный UI (Focus Trap + Esc)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="kbdStageWrap29" style="position:relative; min-height:260px;">
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 18px; margin-bottom:14px;">
              <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
                <div>
                  <div style="font-weight:750; font-size:15px;">Проект «Logistics Web 2026»</div>
                  <div style="font-size:13px; color:var(--text-secondary);">Опасная зона: удаление проекта сотрёт историю релизов</div>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <button type="button" class="btn btn-sm btn-secondary" id="kbdBgLink29">Настройки (фон)</button>
                  <button type="button" class="btn btn-sm btn-primary" id="kbdOpenModal29">Открыть диалог удаления</button>
                </div>
              </div>
            </div>

            <div id="kbdModalBackdrop29" style="display:none; background:rgba(15,18,28,0.55); border-radius:12px; padding:18px; align-items:center; justify-content:center;">
              <div id="kbdModalBox29" style="width:100%; max-width:420px; background:var(--surface); border:1px solid var(--border-strong); border-radius:12px; padding:18px 20px; box-shadow:var(--shadow-md);"></div>
            </div>

            <div id="kbdLiveRegion29" aria-live="polite" style="margin-top:12px; padding:10px 13px; border-radius:8px; background:var(--surface); border:1px solid var(--border); font-size:12.5px; color:var(--text-secondary);">
              <strong>Телеметрия фокуса:</strong> нажмите «Открыть диалог удаления», затем пробуйте <kbd>Tab</kbd>, <kbd>Shift+Tab</kbd> и <kbd>Esc</kbd>.
            </div>
          </div>

          <div class="metrics-strip" id="kbdChecklistMetrics29"></div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Почему <code>:focus-visible</code> мирит дизайнеров и доступность</div>
        <p>Дизайнеры часто не любят рамку фокуса, потому что старый <code>:focus</code> показывал её даже при обычном клике мышью. Псевдокласс <code>:focus-visible</code> решает эту проблему во всех современных браузерах: при клике мышью рамка не появляется, а при навигации с клавиатуры (<kbd>Tab</kbd>) загорается чёткий двойной контрастный контур.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="aria-screenreaders-29">Скринридеры, семантика HTML и пять правил честной ARIA</h2>
      <p>Первое правило W3C ARIA звучит неожиданно просто: <strong>«Если можно использовать нативный HTML-элемент, не используйте ARIA»</strong>. Нативная кнопка <code>&lt;button&gt;</code> бесплатно даёт роль, попадание в Tab-порядок, активацию по <kbd>Enter</kbd> и <kbd>Space</kbd>, а также состояние <code>disabled</code>. Элемент <code>&lt;div role="button"&gt;</code> не даёт ничего из этого — всё придётся писать вручную на JavaScript.</p>

      <div class="widget-card" id="srSimWidget29">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор озвучки скринридера (VoiceOver / NVDA)</div>
            <div class="widget-subtitle">Кликните по элементу интерфейса, чтобы сравнить, что услышит незрячий пользователь при плохой и правильной вёрстке</div>
          </div>
          <span class="badge badge-violet">Accessibility Tree</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="srElemGroup29" style="margin-bottom:14px;">
            <button type="button" class="pill-toggle active" data-sr="iconbtn">Кнопка-иконка «Закрыть»</button>
            <button type="button" class="pill-toggle" data-sr="toast">Тост «Сохранено»</button>
            <button type="button" class="pill-toggle" data-sr="input">Поле пароля с ошибкой</button>
            <button type="button" class="pill-toggle" data-sr="avatar">Декоративная иллюстрация</button>
          </div>
          <div id="srCompareOut29" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;"></div>
        </div>
      </div>

      <h3>Ключевые ориентиры, без которых скринридер «слепнет»</h3>
      <ul>
        <li><strong>Landmarks:</strong> <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code> + ссылка <strong>Skip to content</strong> в самом начале страницы, чтобы клавиатурный пользователь не прокликивал 25 пунктов меню на каждой странице.</li>
        <li><strong>Строгая иерархия заголовков:</strong> один <code>&lt;h1&gt;</code> на экран, далее <code>&lt;h2&gt;</code> → <code>&lt;h3&gt;</code> без перескоков ради «размера шрифта». Незрячие пользователи сканируют страницу именно по списку заголовков.</li>
        <li><strong><code>aria-live="polite"</code> vs <code>"assertive"</code>:</strong> для спокойных тостов («Черновик сохранён», «Найдено 14 результатов») используйте <code>polite</code> (дождётся конца фразы); для критической ошибки оплаты или потери сессии — <code>role="alert"</code> (<code>assertive</code>).</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="a11y-form-audit-29">Интерактивный аудит: найдите 5 a11y-ошибок в форме</h2>
      <p>Перед вами форма быстрого заказа, которая «выглядит аккуратно» на статичном скриншоте, но нарушает 5 критических критериев WCAG 2.2. Кликайте прямо по проблемным зонам на макете, чтобы вскрыть дефекты и получить точный фикс для Figma и кода.</p>

      <div class="widget-card" id="a11yAuditWidget29">
        <div class="widget-header">
          <div>
            <div class="widget-title">Аудит формы: найдите 5 барьеров доступности</div>
            <div class="widget-subtitle">Нажмите на 5 проблемных элементов внутри формы — каждый откроет разбор критерия WCAG 2.2</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-rose" id="auditCountBadge29">Найдено: 0 / 5</span>
            <button type="button" class="btn btn-sm btn-secondary" id="auditRevealAll29">Показать все</button>
            <button type="button" class="btn btn-sm btn-secondary" id="auditReset29">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <div class="audit-stage" id="auditFormStage29">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
                <div style="font-size:16px; font-weight:800;">Оформление подписки Pro</div>
                <div class="audit-target" data-bug="3" style="display:inline-flex; align-items:center; justify-content:center; width:16px; height:16px; border-radius:999px; background:var(--bg-subtle); border:1px solid var(--border-strong); font-size:10px; font-weight:800; color:var(--text-muted);" title="Справка">
                  ?
                  <span class="audit-badge-pin">3</span>
                </div>
              </div>

              <div class="audit-target" data-bug="1" style="margin-bottom:12px; padding:4px;">
                <div style="height:38px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg); display:flex; align-items:center; padding:0 12px; color:var(--text-muted); font-size:13.5px;">
                  Номер карты (16 цифр)
                </div>
                <span class="audit-badge-pin">1</span>
              </div>

              <div class="audit-target" data-bug="2" style="margin-bottom:12px; padding:4px;">
                <div style="font-size:12px; font-weight:700; margin-bottom:4px;">Корпоративный email</div>
                <div style="height:38px; border-radius:8px; border:2px solid #DC2626; background:var(--bg); display:flex; align-items:center; padding:0 12px; font-size:13.5px;">
                  ivan@mail
                </div>
                <span class="audit-badge-pin">2</span>
              </div>

              <div class="audit-target" data-bug="4" style="margin-bottom:14px; padding:6px; display:flex; align-items:center; gap:8px;">
                <span style="width:15px; height:15px; border-radius:3px; border:1.5px solid #94A3B8; display:inline-block; flex-shrink:0;"></span>
                <span style="font-size:12px; color:#A8B0BE;">Согласен с офертой и автосписанием (контраст ~2.1:1, &lt;span&gt; без Tab)</span>
                <span class="audit-badge-pin">4</span>
              </div>

              <div class="audit-target" data-bug="5" style="margin-bottom:14px; padding:8px 10px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px; color:var(--text);">
                Промокод <strong>DESIGN26</strong> не найден (вставлен в DOM без <code>aria-live</code>)
                <span class="audit-badge-pin">5</span>
              </div>

              <div style="background:var(--accent); color:#fff; text-align:center; padding:10px 14px; border-radius:9px; font-weight:700; font-size:14px;">
                Оплатить 2 900 ₽
              </div>
            </div>
          </div>

          <div class="audit-findings-list" id="auditFindings29"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="a11y-handoff-29">Accessibility Annotations в Figma перед передачей в разработку</h2>
      <p>Разработчик не обязан угадывать порядок фокуса и уровни заголовков по красивой картинке. Профессиональный дизайнер добавляет отдельный слой <strong>A11y Annotations</strong> (можно использовать встроенный A11y Focus Order / плагин Stark или Figma Annotation Kit) на ключевые экраны:</p>
      <ul>
        <li><strong>Уровни заголовков (H1–H4):</strong> визуально крупная цифра KPI на дашборде — обычный текст, а роль заголовка играет название виджета.</li>
        <li><strong>Порядок Tab (Focus Order):</strong> пронумерованный маршрут фокуса в сложных карточках, таблицах и модалках + точка возврата фокуса после закрытия оверлея.</li>
        <li><strong>Доступные имена для иконок:</strong> рядом с кнопкой «корзина» в карточке товара подписываете <code>aria-label="Удалить кроссовки из корзины"</code> вместо безадресного «Удалить».</li>
        <li><strong>Декоративные элементы:</strong> помечаете фоновые иллюстрации и дублирующие иконки как <code>aria-hidden="true"</code> (<code>alt=""</code>), чтобы не замусоривать озвучку.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="practice-29">Практическое задание: аудит живого сценария без мыши и со скринридером</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 29 · 45 минут</div>
        <h3 style="margin-top:0;">Пройдите 1 реальный сценарий только с клавиатуры и с VoiceOver / NVDA</h3>
        <p>Откройте рабочий проект или популярный сайт (банк, авиабилеты, интернет-магазин). Отложите мышь, пройдите ключевой сценарий (поиск → выбор → модалка → форма) клавишами <kbd>Tab</kbd> / <kbd>Enter</kbd> / <kbd>Esc</kbd>, затем включите VoiceOver (macOS: <kbd>Cmd</kbd>+<kbd>F5</kbd>) или NVDA (Windows) и соберите отчёт из 5 барьеров.</p>
        <ul class="checklist" data-checklist-id="l29-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проверено наличие видимого Focus Ring на каждом интерактивном элементе (кнопки, ссылки, табы, чекбоксы).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Проверена работа модальных окон и выпадающих меню: Focus Trap внутри, закрытие по Escape, возврат фокуса на кнопку-триггер.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проверены минимальные размеры кликабельных целей (≥ 24×24 CSS px по WCAG 2.2) и отсутствие перекрытия фокуса липкой шапкой.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Протестирована форма со скринридером: все поля имеют связанные <code>&lt;label&gt;</code>, а ошибки объявляются голосом.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Оформлен короткий отчёт из 5 находок: скриншот, нарушенный критерий WCAG 2.2, влияние на пользователя и точный фикс для Figma + кода.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-29">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 29</div>
            <div class="widget-subtitle">WCAG 2.2, клавиатурный фокус, Focus Trap, ARIA и скринридеры</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset29">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer29"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Keyboard & Focus Ring / Focus Trap Live Trainer */
    let kbdMode = 'bad';
    let modalOpen = false;
    let lastFocusTrigger = null;

    const openBtn = rootEl.querySelector('#kbdOpenModal29');
    const bgLink = rootEl.querySelector('#kbdBgLink29');
    const backdrop = rootEl.querySelector('#kbdModalBackdrop29');
    const modalBox = rootEl.querySelector('#kbdModalBox29');
    const liveRegion = rootEl.querySelector('#kbdLiveRegion29');
    const kbdMetrics = rootEl.querySelector('#kbdChecklistMetrics29');

    function updateTelemetry(msg) {
      if (liveRegion) liveRegion.innerHTML = `<strong>Телеметрия фокуса (aria-live):</strong> ${msg}`;
    }

    function renderKbdMetrics() {
      if (!kbdMetrics) return;
      const isGood = kbdMode === 'good';
      kbdMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Focus Ring</div>
          <div class="metric-card-val" style="font-size:15px; color:${isGood ? 'var(--emerald)' : 'var(--rose)'};">${isGood ? ':focus-visible 2px' : 'outline: none'}</div>
          <div class="metric-card-sub">${isGood ? 'Видно с клавиатуры' : 'Пользователь слеп'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Семантика кнопок</div>
          <div class="metric-card-val" style="font-size:15px; color:${isGood ? 'var(--emerald)' : 'var(--rose)'};">${isGood ? '<button>' : '<div onclick>'}</div>
          <div class="metric-card-sub">${isGood ? 'В Tab-порядке + Enter/Space' : 'Пропускается клавишей Tab'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Focus Trap &amp; Escape</div>
          <div class="metric-card-val" style="font-size:15px; color:${isGood ? 'var(--emerald)' : 'var(--rose)'};">${isGood ? 'Активен' : 'Отсутствует'}</div>
          <div class="metric-card-sub">${isGood ? 'Tab ходит по кругу внутри, Esc закрывает' : 'Tab улетает на фон, Esc не работает'}</div>
        </div>
      `;
    }

    function closeModal(reason) {
      modalOpen = false;
      backdrop.style.display = 'none';
      if (kbdMode === 'good' && lastFocusTrigger) {
        lastFocusTrigger.focus();
        updateTelemetry(`Диалог закрыт (${reason}). Фокус возвращён на кнопку «Открыть диалог удаления».`);
      } else {
        updateTelemetry(`Диалог закрыт (${reason}). В плохом UI фокус потерян и сброшен в начало страницы.`);
      }
    }

    function openModal() {
      modalOpen = true;
      lastFocusTrigger = openBtn;
      backdrop.style.display = 'flex';

      if (kbdMode === 'bad') {
        modalBox.removeAttribute('role');
        modalBox.removeAttribute('aria-modal');
        modalBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="font-size:16px; font-weight:750;">Удалить проект?</div>
            <div id="kbdBadClose29" style="cursor:pointer; font-size:14px; padding:2px 6px; color:var(--text-muted);">✕</div>
          </div>
          <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 12px;">Все 42 экрана и токены будут удалены. Попробуйте нажать <kbd>Tab</kbd> и <kbd>Esc</kbd> сейчас.</p>
          <input id="kbdBadInput29" type="text" placeholder="Введите DELETE" style="width:100%; height:36px; padding:0 10px; border:1px solid var(--border-strong); border-radius:8px; background:var(--bg); color:var(--text); margin-bottom:14px; outline:none;" />
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <div id="kbdBadCancel29" style="padding:8px 14px; border-radius:8px; border:1px solid var(--border-strong); cursor:pointer; font-size:13px; font-weight:600;">Отмена (div)</div>
            <div id="kbdBadConfirm29" style="padding:8px 14px; border-radius:8px; background:var(--rose); color:#fff; cursor:pointer; font-size:13px; font-weight:700;">Удалить (div)</div>
          </div>
        `;
        modalBox.querySelector('#kbdBadClose29').addEventListener('click', () => closeModal('клик мышью'));
        modalBox.querySelector('#kbdBadCancel29').addEventListener('click', () => closeModal('клик мышью'));
        modalBox.querySelector('#kbdBadConfirm29').addEventListener('click', () => closeModal('удалено мышью'));
        const badInput = modalBox.querySelector('#kbdBadInput29');
        badInput.addEventListener('focus', () => {
          updateTelemetry('Поле в фокусе, но <code>outline: none</code> скрыл рамку! Нажмите Tab — кнопки «Отмена» и «Удалить» сделаны через <code>&lt;div&gt;</code>, поэтому Tab их пропустит и улетит за пределы диалога.');
        });
        updateTelemetry('Открыт СЛОМАННЫЙ диалог: фокус НЕ перенесён внутрь, Escape не работает, кнопки — это <code>&lt;div&gt;</code> без клавиатурного доступа.');
      } else {
        modalBox.setAttribute('role', 'dialog');
        modalBox.setAttribute('aria-modal', 'true');
        modalBox.setAttribute('aria-labelledby', 'kbdGoodTitle29');
        modalBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div id="kbdGoodTitle29" style="font-size:16px; font-weight:750;">Удалить проект «Logistics Web»?</div>
            <button type="button" id="kbdGoodClose29" aria-label="Закрыть диалог" style="min-width:32px; min-height:32px; border-radius:8px; border:1px solid var(--border); background:var(--bg); cursor:pointer; font-weight:700;">✕</button>
          </div>
          <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 12px;">Походите клавишами <kbd>Tab</kbd> и <kbd>Shift+Tab</kbd> — фокус заперт внутри диалога, рамка чётко видна, а <kbd>Esc</kbd> закрывает окно и возвращает фокус назад.</p>
          <label for="kbdGoodInput29" style="display:block; font-size:12.5px; font-weight:700; margin-bottom:5px;">Подтвердите словом DELETE</label>
          <input id="kbdGoodInput29" type="text" placeholder="DELETE" style="width:100%; height:38px; padding:0 10px; border:1.5px solid var(--border-strong); border-radius:8px; background:var(--bg); color:var(--text); margin-bottom:14px;" />
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button type="button" id="kbdGoodCancel29" class="btn btn-sm btn-secondary">Отмена</button>
            <button type="button" id="kbdGoodConfirm29" class="btn btn-sm" style="background:var(--rose); color:#fff; border-color:var(--rose);">Удалить проект</button>
          </div>
        `;
        const focusables = [
          modalBox.querySelector('#kbdGoodClose29'),
          modalBox.querySelector('#kbdGoodInput29'),
          modalBox.querySelector('#kbdGoodCancel29'),
          modalBox.querySelector('#kbdGoodConfirm29')
        ];
        const names = ['Кнопка «Закрыть диалог» (32×32)', 'Поле «Подтвердите словом DELETE»', 'Кнопка «Отмена»', 'Кнопка «Удалить проект»'];

        focusables.forEach((el, idx) => {
          el.addEventListener('focus', () => {
            updateTelemetry(`Фокус внутри Focus Trap → <strong>${names[idx]}</strong> (${idx + 1} из ${focusables.length}). Нажмите Tab / Shift+Tab или Esc.`);
          });
        });

        focusables[0].addEventListener('click', () => closeModal('кнопка Закрыть'));
        focusables[2].addEventListener('click', () => closeModal('Отмена'));
        focusables[3].addEventListener('click', () => closeModal('подтверждено'));

        modalBox.onkeydown = (e) => {
          if (kbdMode !== 'good' || !modalOpen) return;
          if (e.key === 'Escape') {
            e.preventDefault();
            closeModal('клавиша Escape');
            return;
          }
          if (e.key === 'Tab') {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        };

        focusables[1].focus();
      }
    }

    if (openBtn) openBtn.addEventListener('click', openModal);
    if (bgLink) {
      bgLink.addEventListener('focus', () => {
        if (modalOpen && kbdMode === 'bad') {
          updateTelemetry('ОШИБКА: фокус улетел на фоновую кнопку «Настройки» за открытой модалкой — Focus Trap не работает!');
        }
      });
      bgLink.addEventListener('click', () => {
        helpers.showToast('Фоновая кнопка нажата');
      });
    }

    rootEl.querySelectorAll('#kbdModeSwitch29 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#kbdModeSwitch29 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        kbdMode = btn.dataset.mode;
        if (modalOpen) openModal();
        renderKbdMetrics();
      });
    });
    renderKbdMetrics();

    /* 2. Screen Reader Accessibility Tree Simulator */
    const srData = {
      iconbtn: {
        badCode: `<div class="close" onclick="close()">\n  <svg>...</svg>\n</div>`,
        badVoice: '«...» (тишина — элемент вообще не попадает в фокус, либо читается как безымянная «кнопка»)',
        goodCode: `<button type="button" aria-label="Закрыть окно фильтров">\n  <svg aria-hidden="true">...</svg>\n</button>`,
        goodVoice: '«Закрыть окно фильтров, кнопка»'
      },
      toast: {
        badCode: `<div class="toast">Изменения сохранены</div>`,
        badVoice: '«...» (тишина — скринридер не знает, что внизу экрана появился новый блок)',
        goodCode: `<div role="status" aria-live="polite">\n  Изменения сохранены\n</div>`,
        goodVoice: '«Изменения сохранены» (спокойно объявляется после текущей фразы)'
      },
      input: {
        badCode: `<input type="password" class="red-border" />\n<span class="red">Минимум 8 символов</span>`,
        badVoice: '«Защищённое текстовое поле» (пользователь не знает ни подписи, ни что в поле ошибка)',
        goodCode: `<label for="pwd">Пароль</label>\n<input id="pwd" type="password" aria-invalid="true" aria-describedby="pwd-err" />\n<p id="pwd-err">Ошибка: минимум 8 символов</p>`,
        goodVoice: '«Пароль, недействительные данные, защищённое текстовое поле. Ошибка: минимум 8 символов»'
      },
      avatar: {
        badCode: `<img src="/img/hero-bg-8392.png" />`,
        badVoice: '«hero-bg-8392 точка png, изображение» (засоряет озвучку техническим именем файла)',
        goodCode: `<img src="/img/hero-bg-8392.png" alt="" />`,
        goodVoice: '(пропускается без лишнего шума, потому что картинка чисто декоративная)'
      }
    };

    const srOut = rootEl.querySelector('#srCompareOut29');
    function renderSr(key) {
      const d = srData[key];
      if (!d || !srOut) return;
      srOut.innerHTML = `
        <div style="background:var(--rose-soft); border:1px solid var(--rose-border); border-radius:12px; padding:14px 16px;">
          <div style="font-size:12px; font-weight:750; color:var(--rose); text-transform:uppercase; margin-bottom:8px;">Плохо (типичная вёрстка)</div>
          <pre style="margin:0 0 10px; padding:10px 12px; font-size:12px;">${d.badCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          <div style="font-size:13px;"><strong>VoiceOver / NVDA:</strong> ${d.badVoice}</div>
        </div>
        <div style="background:var(--emerald-soft); border:1px solid var(--emerald-border); border-radius:12px; padding:14px 16px;">
          <div style="font-size:12px; font-weight:750; color:var(--emerald); text-transform:uppercase; margin-bottom:8px;">Доступно (семантика + ARIA)</div>
          <pre style="margin:0 0 10px; padding:10px 12px; font-size:12px;">${d.goodCode.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          <div style="font-size:13px;"><strong>VoiceOver / NVDA:</strong> ${d.goodVoice}</div>
        </div>
      `;
    }

    rootEl.querySelectorAll('#srElemGroup29 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#srElemGroup29 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSr(btn.dataset.sr);
      });
    });
    renderSr('iconbtn');

    /* 3. Interactive 5-Bug Form Accessibility Audit */
    const bugs29 = [
      {
        id: '1',
        title: '1. Плейсхолдер вместо видимой подписи <label>',
        wcag: 'WCAG 3.3.2 Labels or Instructions',
        desc: 'Как только пользователь начнёт ввод, текст «Номер карты» исчезнет, и человек с когнитивной нагрузкой забудет, что вводил. Скринридеры тоже нестабильно читают один placeholder.',
        fix: 'Вынесите постоянный `<label for="card">` над полем и оставьте в placeholder только пример формата.'
      },
      {
        id: '2',
        title: '2. Ошибка поля передана только красной рамкой',
        wcag: 'WCAG 1.4.1 Use of Color + 3.3.1 Error Identification',
        desc: 'Человек с протанопией/дейтеранопией и пользователь скринридера не увидят и не поймут, что именно не так с адресом `ivan@mail`.',
        fix: 'Добавьте текстовую ошибку с иконкой («Укажите домен, например .ru»), `aria-invalid="true"` и свяжите через `aria-describedby`.'
      },
      {
        id: '3',
        title: '3. Кнопка справки «?» размером 16×16 без доступного имени',
        wcag: 'WCAG 2.5.8 Target Size (24×24) + 4.1.2 Name, Role, Value',
        desc: 'Попасть по кружку 16×16 тяжело людям с тремором или на смартфоне, а в скринридере символ «?» не объясняет, о чём справка.',
        fix: 'Увеличьте кликабельную область минимум до 24×24 (оптимально 32–44px) и задайте `aria-label="Подробнее об условиях подписки"`.'
      },
      {
        id: '4',
        title: '4. Чекбокс сделан через <span> с провальным контрастом 2.1:1',
        wcag: 'WCAG 2.1.1 Keyboard + 1.4.3 Contrast (Minimum 4.5:1)',
        desc: 'Клавиша Tab перепрыгнет через фейковый чекбокс — форму невозможно отправить без мыши, а бледный текст нечитаем на солнце и при слабом зрении.',
        fix: 'Используйте нативный `<input type="checkbox">` внутри `<label>` и поднимите контраст текста минимум до 4.5:1.'
      },
      {
        id: '5',
        title: '5. Динамическое сообщение о промокоде без `aria-live`',
        wcag: 'WCAG 4.1.3 Status Messages',
        desc: 'Когда ошибка промокода появляется после клика без перезагрузки страницы, незрячий пользователь вообще не узнает, что скидка не применилась.',
        fix: 'Оберните контейнер статуса в `role="status" aria-live="polite"` (или `role="alert"` для критической ошибки оплаты).'
      }
    ];

    const foundBugs = new Set();
    const auditBadge = rootEl.querySelector('#auditCountBadge29');
    const auditList = rootEl.querySelector('#auditFindings29');

    function renderAudit() {
      if (!auditList) return;
      auditBadge.textContent = `Найдено: ${foundBugs.size} / ${bugs29.length}`;
      auditBadge.className = foundBugs.size === bugs29.length ? 'badge badge-emerald' : 'badge badge-rose';

      rootEl.querySelectorAll('#auditFormStage29 .audit-target').forEach((el) => {
        el.classList.toggle('found', foundBugs.has(el.dataset.bug));
      });

      auditList.innerHTML = bugs29
        .map((b) => {
          const open = foundBugs.has(b.id);
          return `
            <div class="audit-finding-item ${open ? 'revealed' : ''}">
              ${
                open
                  ? `<div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; margin-bottom:4px;">
                      <strong>${b.title}</strong>
                      <span class="badge badge-rose">${b.wcag}</span>
                    </div>
                    <div style="color:var(--text-secondary); margin-bottom:5px;">${b.desc}</div>
                    <div style="color:var(--emerald); font-weight:600;">Фикс: ${b.fix}</div>`
                  : `<span style="color:var(--text-muted);">Барьер #${b.id} — найдите и кликните проблемный элемент в форме выше</span>`
              }
            </div>
          `;
        })
        .join('');
    }

    rootEl.querySelectorAll('#auditFormStage29 .audit-target').forEach((el) => {
      el.addEventListener('click', () => {
        foundBugs.add(el.dataset.bug);
        renderAudit();
      });
    });

    const revealBtn = rootEl.querySelector('#auditRevealAll29');
    const resetAuditBtn = rootEl.querySelector('#auditReset29');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        bugs29.forEach((b) => foundBugs.add(b.id));
        renderAudit();
      });
    }
    if (resetAuditBtn) {
      resetAuditBtn.addEventListener('click', () => {
        foundBugs.clear();
        renderAudit();
      });
    }
    renderAudit();

    /* 4. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer29'),
      rootEl.querySelector('#quizReset29'),
      [
        {
          q: '1. Какой минимальный размер кликабельной цели (Target Size) требует новый критерий WCAG 2.2 (уровень AA)?',
          options: [
            '12 × 12 CSS px',
            '24 × 24 CSS px (или эквивалентный свободный интервал до соседних целей)',
            '64 × 64 CSS px для любых ссылок в тексте',
            'WCAG 2.2 не регулирует размер целей'
          ],
          answer: 1,
          explanation: 'Критерий 2.5.8 Target Size (Minimum) в WCAG 2.2 установил порог 24×24 CSS px, чтобы снизить число случайных промахов на тач-экранах и при нарушениях моторики.'
        },
        {
          q: '2. Дизайнер просит убрать рамку фокуса у кнопок, потому что «она некрасиво вспыхивает при клике мышью». Какое решение правильное?',
          options: [
            'Прописать глобально `*:focus { outline: none; }`',
            'Использовать `:focus-visible`: при клике мышью рамка не показывается, а при навигации с клавиатуры отображается контрастный Focus Ring',
            'Заменить все кнопки на `<div>`',
            'Сделать цвет рамки почти невидимым (прозрачность 5%)'
          ],
          answer: 1,
          explanation: '`:focus-visible` снимает визуальный шум для пользователей мыши и полностью сохраняет видимость фокуса для клавиатурной навигации.'
        },
        {
          q: '3. Что должно происходить с клавиатурным фокусом при открытии и закрытии модального окна?',
          options: [
            'Фокус остаётся на странице под модалкой, чтобы не мешать пользователю',
            'При открытии фокус переносится внутрь диалога и удерживается там (Focus Trap), Escape закрывает окно, а после закрытия фокус возвращается на кнопку, которая его открыла',
            'Фокус всегда сбрасывается в адресную строку браузера',
            'Модальные окна недоступны с клавиатуры по стандарту'
          ],
          answer: 1,
          explanation: 'Без Focus Trap и возврата фокуса клавиатурный пользователь теряется на странице после каждого диалога.'
        },
        {
          q: '4. Как правильно сверстать декоративную абстрактную иллюстрацию в карточке, которая не несёт новой информации помимо текста рядом?',
          options: [
            'Не писать атрибут `alt` вообще',
            'Указать пустой `alt=""` (или `aria-hidden="true"` для SVG), чтобы скринридер пропустил её без лишнего шума',
            'Подробно описать в `alt` все цвета и формы иллюстрации на 40 слов',
            'Написать в `alt` имя файла `bg_card_final_2.png`'
          ],
          answer: 1,
          explanation: 'Отсутствие `alt` заставляет скринридер читать имя файла. Пустой `alt=""` — официальный сигнал «это декор, пропусти».'
        },
        {
          q: '5. После нажатия «Сохранить» в углу экрана на 4 секунды появляется тост «Настройки обновлены». Как сделать его доступным для скринридера?',
          options: [
            'Принудительно перевести фокус на текст тоста',
            'Поместить его в контейнер с `role="status"` и `aria-live="polite"`, чтобы скринридер спокойно озвучил обновление без перехвата фокуса',
            'Покрасить тост в ярко-зелёный цвет',
            'Добавить атрибут `tabindex="0"` на страницу'
          ],
          answer: 1,
          explanation: '`aria-live="polite"` озвучивает некритичные обновления статуса сразу после текущей фразы скринридера и не ломает фокус пользователя.'
        },
        {
          q: '6. Какое первое правило использования ARIA рекомендует W3C?',
          options: [
            'Добавлять ARIA-атрибуты к каждому тегу на странице для надёжности',
            'Если задачу решает нативный HTML-элемент (`<button>`, `<label>`, `<dialog>`, `<nav>`), использовать его вместо `<div>` с ARIA-ролями',
            'Использовать ARIA только на мобильных устройствах',
            'Запрещать нативные чекбоксы в пользу кастомных `<span>`'
          ],
          answer: 1,
          explanation: 'Нативный HTML даёт клавиатурную обработку, роли и состояния браузера из коробки. Плохая ARIA хуже, чем её отсутствие.'
        }
      ]
    );
  }
};
