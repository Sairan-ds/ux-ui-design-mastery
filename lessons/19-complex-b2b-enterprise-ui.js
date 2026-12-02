window.UX_LESSONS['19-complex-b2b-enterprise-ui'] = {
  lead: 'Потребительские приложения оптимизируют под «понятно за 3 секунды в первый раз». B2B-системы (CRM, ERP, TMS, финтех) оптимизируют под человека, который проводит в них 8 часов в день и обрабатывает сотни задач за смену.',
  html: `
    <section class="lesson-section">
      <h2 id="b2c-vs-b2b-19">B2C против B2B/Pro: почему «воздушный минимализм» убивает рабочую смену</h2>
      <p>Самая частая ошибка дизайнера, пришедшего из B2C в логистику, банк или ERP — попытка «очистить» экран, спрятав половину колонок и раздув строки таблицы до 72 px ради красоты. Для покупателя кроссовок 4 карточки на экране — норма. Для диспетчера, который сверяет 40 рейсов в час, лишний скролл и лишние два клика на каждый заказ превращаются в <strong>полтора потерянных часа каждый день</strong>.</p>
      <p>Главный ориентир профессионального интерфейса — <strong>пропускная способность (throughput)</strong>: сколько безошибочных действий опытный специалист успевает сделать за минуту, не отрывая рук от клавиатуры и не прыгая между десятью вкладками.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Критерий</th>
              <th>B2C-продукт</th>
              <th>B2B / Enterprise / Pro-инструмент</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Частота работы</strong></td>
              <td>2–10 минут, эпизодически</td>
              <td>6–8 часов ежедневно, сотни однотипных циклов</td>
            </tr>
            <tr>
              <td><strong>Главный приоритет</strong></td>
              <td>Низкий порог входа без обучения</td>
              <td>Скорость работы (throughput), плотность, предсказуемость</td>
            </tr>
            <tr>
              <td><strong>Цена ошибки</strong></td>
              <td>Отменил заказ или закрыл экран</td>
              <td>Штраф за простой фуры, срыв отгрузки, перевод на миллионы ₽</td>
            </tr>
            <tr>
              <td><strong>Режим ввода</strong></td>
              <td>Тач и мышь</td>
              <td>Keyboard-first: шорткаты, Tab-порядок, Command Bar (<code>Cmd+K</code>)</td>
            </tr>
            <tr>
              <td><strong>Работа с объёмом</strong></td>
              <td>1 объект за раз</td>
              <td>Массовые операции (bulk actions), фильтры, сохранённые виды</td>
            </tr>
            <tr>
              <td><strong>Права и контроль</strong></td>
              <td>Один владелец аккаунта</td>
              <td>Ролевая модель (RBAC), согласования, аудит-логи изменений</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="density-views-19">Плотность данных, сохранённые представления и Master-Detail</h2>
      <p>Универсальной «идеальной» плотности не существует: новичку или руководителю на ноутбуке 13″ комфортнее просторная таблица, а опытному оператору на мониторе 27″ нужно видеть 25 строк сразу без прокрутки. Поэтому стандарт 2026 года (Linear, Jira, Notion, современные TMS) — <strong>переключаемая плотность через токены и Figma Variables (Modes)</strong>:</p>
      <ul>
        <li><strong>Spacious (52–56 px строка):</strong> обучение, просмотр карточек с двустрочными подписями и превью, тач-планшеты.</li>
        <li><strong>Comfortable (42–44 px строка):</strong> дефолтный баланс для большинства веб-админок.</li>
        <li><strong>Compact (32–36 px строка):</strong> диспетчерские пульты, биржи, складские реестры — до 24–28 строк на экране 1080p.</li>
      </ul>
      <p>Второй ускоритель B2B-экрана — <strong>сохранённые представления (Saved Views)</strong> и паттерн <strong>Master-Detail</strong>. Вместо того чтобы каждое утро выставлять 6 фильтров («Мой регион» + «Опоздание > 30 мин» + «Статус: В пути»), сотрудник кликает на закреплённую вкладку «Требуют внимания (14)». А при выборе строки детали открываются в боковой панели справа (или снизу) без перезагрузки списка — можно пролистывать 20 заявок стрелками <code>↑/↓</code> за полминуты.</p>
    </section>

    <section class="lesson-section">
      <h2 id="bulk-shortcuts-lab-19">Массовые действия (Bulk Actions) и клавиатурные шорткаты</h2>
      <p>Если пользователь каждый день вручную открывает по 15 заказов, чтобы сменить им статус или назначить ответственного, — это провал проектирования. Рабочий паттерн массовых операций строится из четырёх деталей:</p>
      <ol>
        <li><strong>Контекстная панель (Bulk Action Bar):</strong> скрыта в покое, чтобы не захламлять экран, и плавно всплывает сразу при выборе первой строки.</li>
        <li><strong>Честный счётчик и «Выбрать все по фильтру»:</strong> чекбокс в шапке выделяет текущую страницу (например, 50 строк) и предлагает ссылку «Выбрать все 1 420 заказов по фильтру».</li>
        <li><strong>Трёхсостоятельный чекбокс (<code>indeterminate</code>):</strong> когда отмечена часть строк, чекбокс в шапке показывает минус <code>−</code>, а не пустоту и не галочку.</li>
        <li><strong>Клавиатура без отрыва рук:</strong> <code>↑ / ↓</code> перемещают курсор по строкам, <code>X</code> или <code>Пробел</code> отмечают строку, <code>/</code> переносит фокус в поиск, <code>Esc</code> сбрасывает выбор, а <code>Cmd+K</code> открывает палитру команд.</li>
      </ol>

      <div class="widget-card" id="b2bTableWidget19">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой B2B-пульт заказов: плотность, Bulk Actions и шорткаты</div>
            <div class="widget-subtitle">Отмечайте строки чекбоксами, переключайте плотность и тестируйте горячие клавиши (кликните внутрь таблицы)</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle" data-dens19="spacious">Spacious</button>
            <button type="button" class="pill-toggle active" data-dens19="comfortable">Comfortable</button>
            <button type="button" class="pill-toggle" data-dens19="compact">Compact</button>
          </div>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
            <div class="pill-toggle-group" id="statusFilterGroup19">
              <button type="button" class="pill-toggle active" data-st19="all">Все (6)</button>
              <button type="button" class="pill-toggle" data-st19="attention">Требуют внимания</button>
              <button type="button" class="pill-toggle" data-st19="transit">В пути</button>
              <button type="button" class="pill-toggle" data-st19="done">Доставлены</button>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex:1; min-width:200px; max-width:280px;">
              <input type="search" id="b2bSearch19" placeholder="Поиск № заказа или клиента (/)" style="width:100%; height:34px; padding:0 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); font-size:13px;" />
            </div>
          </div>

          <div id="bulkBar19" style="display:none; margin-bottom:10px; padding:10px 14px; border-radius:10px; background:var(--accent); color:#FFFFFF; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px; font-size:13px; font-weight:700;">
              <span id="bulkCount19">Выбрано: 0</span>
              <span style="opacity:0.75; font-weight:500;">· массовое действие</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              <button type="button" class="btn btn-sm" id="bulkTransitBtn19" style="background:rgba(255,255,255,0.18); color:#fff; border:1px solid rgba(255,255,255,0.3);">→ В путь</button>
              <button type="button" class="btn btn-sm" id="bulkAssignBtn19" style="background:rgba(255,255,255,0.18); color:#fff; border:1px solid rgba(255,255,255,0.3);">Назначить себя</button>
              <button type="button" class="btn btn-sm" id="bulkExportBtn19" style="background:rgba(255,255,255,0.18); color:#fff; border:1px solid rgba(255,255,255,0.3);">Экспорт CSV</button>
              <button type="button" class="btn btn-sm" id="bulkClearBtn19" style="background:transparent; color:#fff; border:1px solid rgba(255,255,255,0.35);">Снять (Esc)</button>
            </div>
          </div>

          <div id="undoBar19" style="display:none; margin-bottom:10px; padding:9px 14px; border-radius:10px; background:var(--emerald-soft); border:1px solid var(--emerald-border); color:var(--text); align-items:center; justify-content:space-between; gap:10px; font-size:13px;">
            <span id="undoText19"></span>
            <button type="button" class="btn btn-sm btn-secondary" id="undoBtn19">Отменить (Undo)</button>
          </div>

          <div class="studio-canvas" id="b2bTableStage19" tabindex="0" style="padding:12px; outline:none;"></div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; font-size:12px; color:var(--text-muted);">
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span>Шорткаты:</span>
              <button type="button" class="btn btn-sm btn-secondary" id="kbDownBtn19"><kbd>↓</kbd> след.</button>
              <button type="button" class="btn btn-sm btn-secondary" id="kbSelectBtn19"><kbd>X</kbd> отметить</button>
              <button type="button" class="btn btn-sm btn-secondary" id="kbDensityBtn19"><kbd>D</kbd> плотность</button>
              <button type="button" class="btn btn-sm btn-secondary" id="kbEscBtn19"><kbd>Esc</kbd> сброс</button>
            </div>
            <span id="kbHint19">Кликните по таблице, чтобы управлять с клавиатуры</span>
          </div>

          <div class="metrics-strip" id="b2bMetrics19"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Массовые операции на 1 000+ записей — это асинхронный процесс</div>
        <p>В реальном enterprise-продукте изменение 500 строк не происходит за 100 мс. Проектируйте прогресс-бар в фоновом тосте («Обновлено 312 из 500») и отчёт о частичных ошибках («494 обновлены, 6 пропущены — нет прав или закрыт период»), вместо того чтобы ронять всю пачку из-за одной заблокированной строки.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="rbac-safety-19">Ролевая модель (RBAC), аудит-логи и защита от дорогих ошибок</h2>
      <p>В корпоративной системе на одном и том же экране работают люди с разными полномочиями: стажёр, диспетчер, руководитель смены, аудитор. Извечный вопрос дизайна — <strong>прятать недоступную кнопку или показывать её неактивной (disabled)?</strong></p>
      <ul>
        <li><strong>Скрывайте</strong> целые разделы и административные настройки (например, «Управление биллингом и ролями» для обычного оператора), чтобы не захламлять интерфейс тем, что человеку никогда не понадобится.</li>
        <li><strong>Оставляйте видимой в состоянии disabled с пояснением</strong> операцию, которая логически входит в рабочий сценарий, но требует повышенной роли (например, «Отменить отгрузку после погрузки»). В тултипе пишите не «Нет прав», а конкретику: <em>«Доступно роли Старший диспетчер — запросить согласование»</em>.</li>
      </ul>
      <p>А для защиты от дорогих ошибок подбирайте трение соразмерно ущербу: для обратимого статуса хватит <strong>Undo-тоста на 6 секунд</strong>, для удаления критичной сущности — <strong>диалог с явным глаголом и последствиями</strong>, а для необратимой массовой операции на миллионы рублей — <strong>ввод номера сущности или кода подтверждения</strong> и автоматическая запись в <strong>аудит-лог</strong> (кто, когда, старое значение → новое значение).</p>

      <div class="widget-card" id="rbacLabWidget19">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор ролей доступа (RBAC) и уровней защиты от ошибок</div>
            <div class="widget-subtitle">Переключайте роль сотрудника — смотрите, как адаптируются кнопки, подсказки и аудит-лог</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-role19="operator">Оператор</button>
            <button type="button" class="pill-toggle" data-role19="lead">Старший диспетчер</button>
            <button type="button" class="pill-toggle" data-role19="auditor">Аудитор (Read-only)</button>
          </div>
        </div>
        <div class="widget-body" id="rbacBody19"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-19">Практическое задание: рабочее место диспетчера заказов</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 19 · 50 минут</div>
        <h3 style="margin-top:0;">Спроектируйте экран реестра заказов с Master-Detail, Bulk Bar и шорткатами</h3>
        <p>Соберите экран 1440×900 px для B2B-системы (логистика, закупки, CRM или техподдержка): сохранённые вкладки-фильтры сверху, таблица на 7 колонок, боковая панель деталей выбранной строки, всплывающая панель массовых действий и компактный справочник горячих клавиш (<code>?</code>).</p>
        <ul class="checklist" data-checklist-id="l19-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сделаны 2 режима плотности (Comfortable 44 px и Compact 32 px) на базе переменных отступов.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Показан Bulk Action Bar с количеством выбранных строк, ссылкой «Выбрать все по фильтру» и безопасным Undo-сценарием.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Включён паттерн Master-Detail: клик по строке открывает детали справа без ухода со списка.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Прописаны клавиатурные шорткаты (<code>↑/↓</code>, <code>X</code>, <code>/</code>, <code>Cmd+K</code>, <code>Esc</code>) и виден чёткий фокус активной строки.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Оформлен сценарий RBAC: показано состояние кнопки без прав с понятной причиной, а не молчаливый серый прямоугольник.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Добавлен блок истории изменений (аудит-лог: кто, когда и какое поле поменял).</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-19">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 19</div>
            <div class="widget-subtitle">Плотность данных, массовые операции, клавиатурный UX и RBAC</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset19">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer19"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Interactive B2B Orders Table with Density, Bulk Actions & Shortcuts */
    const stage = rootEl.querySelector('#b2bTableStage19');
    const metrics = rootEl.querySelector('#b2bMetrics19');
    const bulkBar = rootEl.querySelector('#bulkBar19');
    const bulkCount = rootEl.querySelector('#bulkCount19');
    const undoBar = rootEl.querySelector('#undoBar19');
    const undoText = rootEl.querySelector('#undoText19');
    const undoBtn = rootEl.querySelector('#undoBtn19');
    const searchInput = rootEl.querySelector('#b2bSearch19');
    const densBtns = rootEl.querySelectorAll('[data-dens19]');
    const statusBtns = rootEl.querySelectorAll('[data-st19]');
    const bulkTransitBtn = rootEl.querySelector('#bulkTransitBtn19');
    const bulkAssignBtn = rootEl.querySelector('#bulkAssignBtn19');
    const bulkExportBtn = rootEl.querySelector('#bulkExportBtn19');
    const bulkClearBtn = rootEl.querySelector('#bulkClearBtn19');
    const kbDownBtn = rootEl.querySelector('#kbDownBtn19');
    const kbSelectBtn = rootEl.querySelector('#kbSelectBtn19');
    const kbDensityBtn = rootEl.querySelector('#kbDensityBtn19');
    const kbEscBtn = rootEl.querySelector('#kbEscBtn19');
    const kbHint = rootEl.querySelector('#kbHint19');

    let orders = [
      { id: 'ORD-4821', client: 'Магнит РЦ Казань', route: 'Москва → Казань', status: 'attention', owner: 'Не назначен', amount: '482 000 ₽', sla: '−25 мин' },
      { id: 'ORD-4822', client: 'Север-Транс', route: 'СПб → Тверь', status: 'transit', owner: 'И. Волкова', amount: '195 400 ₽', sla: 'В графике' },
      { id: 'ORD-4823', client: 'АгроЛогистик', route: 'Воронеж → Ростов', status: 'attention', owner: 'Не назначен', amount: '614 900 ₽', sla: '−1 ч 10 м' },
      { id: 'ORD-4824', client: 'ФармаГрупп', route: 'Казань → Самара', status: 'transit', owner: 'А. Соколов', amount: '310 000 ₽', sla: 'В графике' },
      { id: 'ORD-4825', client: 'ТехноСклад', route: 'Уфа → Пермь', status: 'done', owner: 'И. Волкова', amount: '128 500 ₽', sla: 'Вовремя' },
      { id: 'ORD-4826', client: 'Волга-Ритейл', route: 'Н. Новгород → Киров', status: 'attention', owner: 'А. Соколов', amount: '890 200 ₽', sla: '−40 мин' }
    ];

    let density = 'comfortable';
    let statusFilter = 'all';
    let searchQuery = '';
    let selectedIds = new Set();
    let cursorIdx = 0;
    let lastSnapshot = null;
    let savedClicksTotal = 0;

    const densSpecs = {
      spacious: { padY: 14, font: 14, rowH: 54, rows1080: 14, label: 'Spacious (54 px)' },
      comfortable: { padY: 10, font: 13.5, rowH: 44, rows1080: 18, label: 'Comfortable (44 px)' },
      compact: { padY: 5, font: 12.5, rowH: 32, rows1080: 26, label: 'Compact (32 px)' }
    };

    const statusBadges = {
      attention: '<span class="badge badge-rose">Требует внимания</span>',
      transit: '<span class="badge badge-accent">В пути</span>',
      done: '<span class="badge badge-emerald">Доставлен</span>'
    };

    function getVisibleOrders() {
      const q = searchQuery.trim().toLowerCase();
      return orders.filter((o) => {
        if (statusFilter !== 'all' && o.status !== statusFilter) return false;
        if (!q) return true;
        return (
          o.id.toLowerCase().includes(q) ||
          o.client.toLowerCase().includes(q) ||
          o.route.toLowerCase().includes(q) ||
          o.owner.toLowerCase().includes(q)
        );
      });
    }

    function showUndo(message, snapshot) {
      lastSnapshot = snapshot;
      if (undoBar && undoText) {
        undoText.textContent = message;
        undoBar.style.display = 'flex';
      }
    }

    function hideUndo() {
      lastSnapshot = null;
      if (undoBar) undoBar.style.display = 'none';
    }

    function renderB2BTable() {
      if (!stage) return;
      const visible = getVisibleOrders();
      if (cursorIdx >= visible.length) cursorIdx = Math.max(0, visible.length - 1);
      const spec = densSpecs[density];

      const visibleSelectedCount = visible.filter((o) => selectedIds.has(o.id)).length;
      const allSelected = visible.length > 0 && visibleSelectedCount === visible.length;
      const someSelected = visibleSelectedCount > 0 && !allSelected;

      if (bulkBar && bulkCount) {
        if (selectedIds.size > 0) {
          bulkBar.style.display = 'flex';
          bulkCount.textContent = `Выбрано: ${selectedIds.size}`;
        } else {
          bulkBar.style.display = 'none';
        }
      }

      const activeOrder = visible[cursorIdx] || null;

      stage.innerHTML = `
        <div style="overflow-x:auto; background:var(--surface); border:1px solid var(--border); border-radius:10px;">
          <table style="width:100%; border-collapse:collapse; font-size:${spec.font}px;">
            <thead>
              <tr style="background:var(--bg-subtle); color:var(--text-muted); font-size:11.5px; text-transform:uppercase; letter-spacing:0.03em;">
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; width:36px; text-align:center; border-bottom:1px solid var(--border);">
                  <input type="checkbox" id="selectAllCb19" ${allSelected ? 'checked' : ''} aria-label="Выбрать все" />
                </th>
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; text-align:left; border-bottom:1px solid var(--border);">Заказ</th>
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; text-align:left; border-bottom:1px solid var(--border);">Клиент / Маршрут</th>
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; text-align:left; border-bottom:1px solid var(--border);">Статус</th>
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; text-align:left; border-bottom:1px solid var(--border);">Диспетчер</th>
                <th style="padding:${Math.max(6, spec.padY - 2)}px 10px; text-align:right; border-bottom:1px solid var(--border);">Сумма</th>
              </tr>
            </thead>
            <tbody>
              ${
                visible.length === 0
                  ? `<tr><td colspan="6" style="padding:24px; text-align:center; color:var(--text-muted);">Нет заказов по текущему фильтру.</td></tr>`
                  : visible
                      .map((o, idx) => {
                        const isSel = selectedIds.has(o.id);
                        const isCur = idx === cursorIdx;
                        const rowBg = isSel
                          ? 'var(--accent-soft)'
                          : isCur
                          ? 'var(--surface-hover)'
                          : 'transparent';
                        const leftMarker = isCur ? 'box-shadow:inset 3px 0 0 var(--accent);' : '';
                        return `
                          <tr data-row-idx19="${idx}" data-row-id19="${o.id}" style="background:${rowBg}; ${leftMarker} cursor:pointer; transition:background 0.1s;">
                            <td style="padding:${spec.padY}px 10px; text-align:center; border-bottom:1px solid var(--border);">
                              <input type="checkbox" data-cb19="${o.id}" ${isSel ? 'checked' : ''} aria-label="Выбрать ${o.id}" />
                            </td>
                            <td class="mono" style="padding:${spec.padY}px 10px; font-weight:700; color:var(--text); border-bottom:1px solid var(--border); white-space:nowrap;">${o.id}</td>
                            <td style="padding:${spec.padY}px 10px; border-bottom:1px solid var(--border);">
                              <div style="font-weight:650; color:var(--text); line-height:1.25;">${o.client}</div>
                              ${density === 'compact' ? '' : `<div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">${o.route}</div>`}
                            </td>
                            <td style="padding:${spec.padY}px 10px; border-bottom:1px solid var(--border); white-space:nowrap;">${statusBadges[o.status]}</td>
                            <td style="padding:${spec.padY}px 10px; color:${o.owner === 'Не назначен' ? 'var(--amber)' : 'var(--text-secondary)'}; border-bottom:1px solid var(--border); white-space:nowrap;">${o.owner}</td>
                            <td style="padding:${spec.padY}px 10px; text-align:right; font-variant-numeric:tabular-nums; font-weight:650; color:var(--text); border-bottom:1px solid var(--border); white-space:nowrap;">${o.amount}</td>
                          </tr>
                        `;
                      })
                      .join('')
              }
            </tbody>
          </table>
        </div>
        ${
          activeOrder
            ? `<div style="margin-top:10px; padding:10px 12px; border-radius:9px; background:var(--surface); border:1px solid var(--border); display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; font-size:12.5px;">
                 <div><strong>Master-Detail превью:</strong> <span class="mono">${activeOrder.id}</span> · ${activeOrder.client} (${activeOrder.route})</div>
                 <div style="color:${activeOrder.sla.startsWith('−') ? 'var(--rose)' : 'var(--emerald)'}; font-weight:700;">SLA: ${activeOrder.sla}</div>
               </div>`
            : ''
        }
      `;

      const selectAllCb = stage.querySelector('#selectAllCb19');
      if (selectAllCb) {
        selectAllCb.indeterminate = someSelected;
        selectAllCb.addEventListener('change', () => {
          if (selectAllCb.checked) {
            visible.forEach((o) => selectedIds.add(o.id));
          } else {
            visible.forEach((o) => selectedIds.delete(o.id));
          }
          renderB2BTable();
        });
      }

      stage.querySelectorAll('[data-cb19]').forEach((cb) => {
        cb.addEventListener('click', (e) => e.stopPropagation());
        cb.addEventListener('change', () => {
          const id = cb.dataset.cb19;
          if (cb.checked) selectedIds.add(id);
          else selectedIds.delete(id);
          renderB2BTable();
        });
      });

      stage.querySelectorAll('[data-row-idx19]').forEach((tr) => {
        tr.addEventListener('click', () => {
          cursorIdx = Number(tr.dataset.rowIdx19);
          renderB2BTable();
        });
      });

      if (metrics) {
        metrics.innerHTML = `
          <div class="metric-card">
            <div class="metric-card-label">Режим плотности</div>
            <div class="metric-card-val" style="font-size:15px;">${spec.label}</div>
            <div class="metric-card-sub">~${spec.rows1080} строк на экране 1080p</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Выбрано заказов</div>
            <div class="metric-card-val" style="color:${selectedIds.size ? 'var(--accent)' : 'var(--text)'};">${selectedIds.size} / ${orders.length}</div>
            <div class="metric-card-sub">${selectedIds.size ? 'Bulk Action Bar активен' : 'Отметьте ≥ 1 строку'}</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Сэкономлено кликов</div>
            <div class="metric-card-val" style="color:var(--emerald);">${savedClicksTotal}</div>
            <div class="metric-card-sub">За счёт массовых операций</div>
          </div>
        `;
      }
    }

    function applyBulkUpdate(fn, desc) {
      if (selectedIds.size === 0) return;
      const count = selectedIds.size;
      const snapshot = orders.map((o) => ({ ...o }));
      orders = orders.map((o) => (selectedIds.has(o.id) ? fn({ ...o }) : o));
      savedClicksTotal += Math.max(0, count * 3 - 2);
      selectedIds.clear();
      showUndo(`${desc}: обновлено заказов — ${count}.`, snapshot);
      renderB2BTable();
    }

    densBtns.forEach((b) => {
      b.addEventListener('click', () => {
        density = b.dataset.dens19;
        densBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderB2BTable();
      });
    });

    statusBtns.forEach((b) => {
      b.addEventListener('click', () => {
        statusFilter = b.dataset.st19;
        statusBtns.forEach((x) => x.classList.toggle('active', x === b));
        cursorIdx = 0;
        renderB2BTable();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        cursorIdx = 0;
        renderB2BTable();
      });
    }

    if (bulkTransitBtn) {
      bulkTransitBtn.addEventListener('click', () => {
        applyBulkUpdate((o) => ({ ...o, status: 'transit', sla: 'В графике' }), 'Статус изменён на «В пути»');
      });
    }
    if (bulkAssignBtn) {
      bulkAssignBtn.addEventListener('click', () => {
        applyBulkUpdate((o) => ({ ...o, owner: 'Вы (Диспетчер)' }), 'Назначен ответственный');
      });
    }
    if (bulkExportBtn) {
      bulkExportBtn.addEventListener('click', () => {
        const cnt = selectedIds.size;
        savedClicksTotal += Math.max(1, cnt);
        if (helpers && helpers.showToast) {
          helpers.showToast(`Сформирован orders_export.csv (${cnt} строк)`);
        }
        renderB2BTable();
      });
    }
    if (bulkClearBtn) {
      bulkClearBtn.addEventListener('click', () => {
        selectedIds.clear();
        renderB2BTable();
      });
    }
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (lastSnapshot) {
          orders = lastSnapshot;
          hideUndo();
          renderB2BTable();
          if (helpers && helpers.showToast) helpers.showToast('Массовое изменение отменено');
        }
      });
    }

    function cycleDensity() {
      const order = ['spacious', 'comfortable', 'compact'];
      density = order[(order.indexOf(density) + 1) % order.length];
      densBtns.forEach((x) => x.classList.toggle('active', x.dataset.dens19 === density));
      renderB2BTable();
    }

    function moveCursor(delta) {
      const visible = getVisibleOrders();
      if (!visible.length) return;
      cursorIdx = (cursorIdx + delta + visible.length) % visible.length;
      renderB2BTable();
    }

    function toggleCursorSelection() {
      const visible = getVisibleOrders();
      const row = visible[cursorIdx];
      if (!row) return;
      if (selectedIds.has(row.id)) selectedIds.delete(row.id);
      else selectedIds.add(row.id);
      renderB2BTable();
    }

    if (kbDownBtn) kbDownBtn.addEventListener('click', () => moveCursor(1));
    if (kbSelectBtn) kbSelectBtn.addEventListener('click', toggleCursorSelection);
    if (kbDensityBtn) kbDensityBtn.addEventListener('click', cycleDensity);
    if (kbEscBtn) {
      kbEscBtn.addEventListener('click', () => {
        selectedIds.clear();
        renderB2BTable();
      });
    }

    if (stage) {
      stage.addEventListener('focus', () => {
        if (kbHint) kbHint.textContent = 'Клавиатура активна: ↑/↓, X, D, /, Esc';
      });
      stage.addEventListener('blur', () => {
        if (kbHint) kbHint.textContent = 'Кликните по таблице, чтобы управлять с клавиатуры';
      });
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
          e.preventDefault();
          moveCursor(1);
        } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
          e.preventDefault();
          moveCursor(-1);
        } else if (e.key === 'x' || e.key === 'X' || e.key === ' ') {
          e.preventDefault();
          toggleCursorSelection();
        } else if (e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          cycleDensity();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          selectedIds.clear();
          renderB2BTable();
        } else if (e.key === '/' && searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      });
    }

    renderB2BTable();

    /* 2. RBAC & Safety Simulator */
    const rbacBody = rootEl.querySelector('#rbacBody19');
    const roleBtns = rootEl.querySelectorAll('[data-role19]');

    const roleProfiles = {
      operator: {
        title: 'Оператор смены (базовые права)',
        canEdit: true,
        canCancel: false,
        showAdmin: false,
        cancelHint: 'Заблокировано: отмена отгрузки свыше 500 000 ₽ требует роли «Старший диспетчер».',
        safetyRule: 'Для смены статуса достаточно Undo-тоста на 6 сек; административный биллинг скрыт из меню, чтобы не шуметь.',
        audit: '14:22 · Оператор К. Петров → ORD-4821 · статус: «Новый» → «В пути»'
      },
      lead: {
        title: 'Старший диспетчер (полные операционные права)',
        canEdit: true,
        canCancel: true,
        showAdmin: true,
        cancelHint: 'Доступно: при отмене отгрузки появится диалог подтверждения с вводом номера ORD-4821 и причиной.',
        safetyRule: 'Высокорисковое действие требует явного подтверждения с указанием последствий («Штраф перевозчику 18 000 ₽») и пишется в аудит-лог.',
        audit: '14:25 · Ст. диспетчер Е. Морозова → ORD-4821 · ОТМЕНА ОТГРУЗКИ · причина: «Поломка ТС»'
      },
      auditor: {
        title: 'Аудитор / Финансовый контролёр (Read-only)',
        canEdit: false,
        canCancel: false,
        showAdmin: false,
        cancelHint: 'Режим только для чтения: все мутирующие действия отключены, доступен экспорт отчётов и полный аудит-лог.',
        safetyRule: 'В шапке экрана закрепляется спокойный бейдж «Режим просмотра», а кнопки редактирования не провоцируют ложные клики.',
        audit: '14:29 · Аудитор Д. Ким → просмотр истории изменений ORD-4821 (экспорт PDF)'
      }
    };

    function renderRBAC(roleKey) {
      const r = roleProfiles[roleKey];
      if (!rbacBody || !r) return;
      rbacBody.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div>
              <div style="font-size:15px; font-weight:750; color:var(--text);">Карточка заказа ORD-4821 · 482 000 ₽</div>
              <div style="font-size:12.5px; color:var(--text-muted);">Текущая роль: ${r.title}</div>
            </div>
            ${roleKey === 'auditor' ? '<span class="badge badge-violet">Только чтение</span>' : '<span class="badge badge-emerald">Рабочая смена</span>'}
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <button type="button" class="btn btn-sm ${r.canEdit ? 'btn-primary' : 'btn-secondary'}" ${r.canEdit ? '' : 'disabled'} style="${r.canEdit ? '' : 'opacity:0.48; cursor:not-allowed;'}">
              Сменить статус
            </button>
            <button type="button" class="btn btn-sm btn-secondary" ${r.canCancel ? '' : 'disabled'} style="${r.canCancel ? 'border-color:var(--rose-border); color:var(--rose);' : 'opacity:0.48; cursor:not-allowed;'}" title="${r.cancelHint}">
              Отменить отгрузку
            </button>
            ${
              r.showAdmin
                ? '<button type="button" class="btn btn-sm btn-secondary">Настроить лимиты ролей</button>'
                : '<span style="font-size:12px; color:var(--text-muted); align-self:center; padding-left:4px;">(Раздел «Лимиты ролей» скрыт для этой роли)</span>'
            }
          </div>

          <div class="level-verdict" style="margin-top:0; margin-bottom:12px;">
            <strong>Поведение прав и защиты:</strong> ${r.cancelHint} ${r.safetyRule}
          </div>

          <div style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:4px;">Запись в аудит-логе</div>
          <div class="mono" style="font-size:12px; padding:10px 12px; border-radius:8px; background:var(--bg-subtle); border:1px solid var(--border); color:var(--text-secondary);">
            ${r.audit}
          </div>
        </div>
      `;
    }

    roleBtns.forEach((b) => {
      b.addEventListener('click', () => {
        roleBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderRBAC(b.dataset.role19);
      });
    });
    renderRBAC('operator');

    /* 3. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer19'),
      rootEl.querySelector('#quizReset19'),
      [
        {
          q: '1. Диспетчер обрабатывает 200 рейсов за смену и жалуется, что в новом «красивом» интерфейсе на экран влезает всего 6 строк вместо 22. Какое решение системное?',
          options: [
            'Сказать, чтобы уменьшил масштаб браузера до 67%',
            'Ввести режимы плотности (Spacious / Comfortable / Compact) через токены/переменные и сделать Compact доступным в один клик или по шорткату',
            'Убрать из таблицы 5 важных колонок, оставив только номер',
            'Уменьшить шрифт до 9 px для всех пользователей без выбора'
          ],
          answer: 1,
          explanation: 'Режимы плотности позволяют сохранить комфорт для новых сотрудников и высокую пропускную способность для опытных операторов на одном компоненте таблицы.'
        },
        {
          q: '2. Как правильно должен работать чекбокс «Выбрать все» в шапке таблицы, если в отфильтрованном списке 1 200 заказов, а на текущей странице показано 50?',
          options: [
            'Молча выделять все 1 200 записей без предупреждения',
            'Выделять 50 строк текущей страницы и показывать в Bulk Action Bar явную ссылку «Выбрать все 1 200 по фильтру»',
            'Отключить чекбокс «Выбрать все», если записей больше 50',
            'Выделять случайные 50 записей'
          ],
          answer: 1,
          explanation: 'Так пользователь точно понимает масштаб операции и не удалит случайно 1 150 невидимых строк на остальных страницах.'
        },
        {
          q: '3. Оператор без прав руководителя видит на карточке заказа кнопку «Отменить отгрузку», которая нужна в его рабочем процессе при форс-мажоре. Как правильно обработать ограничение RBAC?',
          options: [
            'Оставить кнопку активной и показать красную ошибку «403 Forbidden» после клика',
            'Показать кнопку в состоянии disabled с ясным пояснением в тултипе, какая роль нужна и как запросить действие',
            'Убрать карточку заказа целиком',
            'Перенаправить на страницу логина'
          ],
          answer: 1,
          explanation: 'Для действий из рабочего потока лучше disabled + конкретное объяснение причины (чтобы человек знал, к кому обратиться), а не ошибка 403 постфактум.'
        },
        {
          q: '4. Зачем в B2B-таблицах используют паттерн Master-Detail (список слева/сверху + боковая карточка деталей)?',
          options: [
            'Чтобы занять пустое место на широком мониторе',
            'Чтобы специалист мог быстро пролистывать десятки заявок (↑/↓) и проверять детали, не теряя позицию в списке и фильтры',
            'Потому что браузер не умеет открывать новые вкладки',
            'Чтобы скрыть Bulk Action Bar'
          ],
          answer: 1,
          explanation: 'Master-Detail экономит сотни переходов «внутрь → назад → снова найти нужную строку» в течение рабочей смены.'
        },
        {
          q: '5. Какой уровень защиты от ошибок адекватен для необратимого массового удаления 80 архивных контрактов?',
          options: [
            'Удалять в один клик без подтверждения',
            'Обычный Undo-тост на 2 секунды, даже если данные стираются физически сразу',
            'Диалог подтверждения с указанием числа записей, последствий и вводом короткого подтверждения + запись в аудит-лог',
            'Спрятать кнопку удаления в настройки профиля'
          ],
          answer: 2,
          explanation: 'Трение интерфейса должно быть пропорционально цене ошибки: для обратимых правок — Undo, для необратимых массовых действий — осмысленное подтверждение и след в аудит-логе.'
        },
        {
          q: '6. В чём главное назначение «Сохранённых представлений» (Saved Views) в сложных ERP/CRM?',
          options: [
            'Менять цветовую тему таблицы',
            'Избавить сотрудника от ежедневного ручного выставления одних и тех же 5–7 фильтров и сортировок — переход в рабочую очередь за 1 клик',
            'Заменить ролевую модель доступа',
            'Сохранять скриншоты экрана в PNG'
          ],
          answer: 1,
          explanation: 'Сохранённые очереди («Мои просроченные», «Ждут согласования») мгновенно организуют рабочий день и снижают риск пропустить критичную заявку.'
        }
      ]
    );
  }
};
