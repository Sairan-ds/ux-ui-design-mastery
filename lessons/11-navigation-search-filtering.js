window.UX_LESSONS['11-navigation-search-filtering'] = {
  lead: 'Даже безупречная информационная архитектура развалится, если выбрать тесный паттерн навигации или заставить человека перезагружать каталог после каждого чекбокса. Разбираем паттерны навигации, живой фасетный поиск и работу с большими списками.',
  html: `
    <section class="lesson-section">
      <h2 id="nav-patterns-11">Паттерны навигации: где каждый силён и где ломается</h2>
      <p>Навигация отвечает сразу на три вопроса пользователя: <em>«Где я сейчас?»</em>, <em>«Куда я могу пойти?»</em> и <em>«Как вернуться обратно?»</em>. Ошибка новичков — тянуть один и тот же паттерн в любой продукт: ставить верхнюю полосу в сложную ERP с 18 модулями или прятать в гамбургер три главных раздела мобильного приложения.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Паттерн</th>
              <th>Оптимально пунктов</th>
              <th>Где работает лучше всего</th>
              <th>Когда начинает ломаться</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Top Bar (горизонтальная)</strong></td>
              <td>4–7 пунктов</td>
              <td>Маркетинговые сайты, интернет-магазины, простые сервисы с акцентом на контент.</td>
              <td>При росте выше 7–8 пунктов, длинных названиях на немецком/русском и частых переключениях.</td>
            </tr>
            <tr>
              <td><strong>Sidebar (левая панель)</strong></td>
              <td>6–18 пунктов (с группами)</td>
              <td>SaaS, админки, CRM, аналитика, курсы — там, где структура глубокая и растёт.</td>
              <td>На узких экранах съедает место (нужен коллапс в drawer или нижний бар).</td>
            </tr>
            <tr>
              <td><strong>Bottom Tab Bar</strong></td>
              <td>3–5 вкладок</td>
              <td>Мобильные приложения: главные разделы всегда под большим пальцем.</td>
              <td>При 6+ вкладках цели сжимаются ниже 44px и подписи обрезаются.</td>
            </tr>
            <tr>
              <td><strong>Breadcrumbs (хлебные крошки)</strong></td>
              <td>2–5 уровней пути</td>
              <td>Глубокие каталоги, документация, файловые хранилища, приход из поиска сразу на карточку.</td>
              <td>В плоских сервисах без иерархии превращаются в бесполезный шум.</td>
            </tr>
            <tr>
              <td><strong>Command Palette (<code>Cmd+K</code>)</strong></td>
              <td>Десятки сущностей и действий</td>
              <td>Pro-инструменты (Linear, Figma, VS Code, Notion) для ежедневных пользователей.</td>
              <td>Как единственная навигация: новички не знают шорткат и не видят карту разделов.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="nav-matrix-lab-11">Лаборатория: матрица выбора навигации</h2>
      <p>Подберите параметры продукта ниже — симулятор перестроит каркас интерфейса, покажет основной и вспомогательный паттерны и предупредит о типичных провалах на выбранной конфигурации.</p>

      <div class="widget-card" id="navMatrixWidget11">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор архитектуры навигации</div>
            <div class="widget-subtitle">Меняйте ограничения продукта и смотрите живой каркас решения</div>
          </div>
          <span class="badge badge-violet" id="navRecBadge11">Sidebar + Breadcrumbs</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Платформа</span></div>
              <div class="pill-toggle-group" id="nmPlatform11">
                <button type="button" class="pill-toggle active" data-val="desktop">Desktop Web</button>
                <button type="button" class="pill-toggle" data-val="mobile">Mobile App</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Разделов 1-го уровня</span></div>
              <div class="pill-toggle-group" id="nmCount11">
                <button type="button" class="pill-toggle" data-val="few">3–5</button>
                <button type="button" class="pill-toggle active" data-val="mid">6–12</button>
                <button type="button" class="pill-toggle" data-val="many">15+</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Глубина вложенности</span></div>
              <div class="pill-toggle-group" id="nmDepth11">
                <button type="button" class="pill-toggle" data-val="flat">1–2 уровня</button>
                <button type="button" class="pill-toggle active" data-val="deep">3+ уровня</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Аудитория</span></div>
              <div class="pill-toggle-group" id="nmAudience11">
                <button type="button" class="pill-toggle" data-val="b2c">B2C / Новички</button>
                <button type="button" class="pill-toggle active" data-val="pro">Pro / Ежедневно</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="navWireframe11"></div>
          <div class="metrics-strip" id="navMatrixMetrics11"></div>
          <div class="level-verdict" id="navMatrixVerdict11"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="faceted-search-lab-11">Лаборатория: фасетный поиск, фильтры и нулевая выдача</h2>
      <p>По данным Baymard Institute, в крупных каталогах более половины покупателей начинают путь с поиска или фильтров, но именно там чаще всего застревают. Хорошая система фильтрации держится на пяти опорах:</p>
      <ol>
        <li><strong>Счётчики на фасетах:</strong> рядом с каждым значением видно, сколько товаров останется, чтобы человек не кликал в пустоту.</li>
        <li><strong>Осознанный режим применения:</strong> на быстром десктопе удобно <em>автоприменение сразу</em>; на мобильных шторках и тяжёлых API — явная кнопка <em>«Показать N товаров»</em>, чтобы экран не прыгал после каждого нажатия.</li>
        <li><strong>Видимые чипы активных фильтров:</strong> пользователь должен в один клик видеть, чем именно сузил выдачу, и сбрасывать любой критерий отдельно.</li>
        <li><strong>Умный поиск:</strong> терпимость к опечаткам, автодополнение по категориям и быстрая очистка строки.</li>
        <li><strong>Восстановление при нулевой выдаче:</strong> никогда не оставляйте тупик «Ничего не найдено». Подскажите, какой один фильтр ослабить, чтобы вернуть товары.</li>
      </ol>
      <p>Попробуйте живой каталог ниже: введите запрос с опечаткой (например <code>манитор</code> или <code>макбук</code>), пощёлкайте фильтры в двух режимах применения и специально доведите выдачу до нуля, чтобы увидеть механизм мягкого восстановления.</p>

      <div class="widget-card" id="catalogLabWidget11">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живой симулятор фасетного каталога (12 товаров)</div>
            <div class="widget-subtitle">Сравните «Автоприменение» и «Показать N», проверьте опечатки и нулевую выдачу</div>
          </div>
          <div class="pill-toggle-group" id="catApplyMode11">
            <button type="button" class="pill-toggle active" data-amode="auto">Автоприменение сразу</button>
            <button type="button" class="pill-toggle" data-amode="button">Кнопка «Показать N»</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" style="padding:16px;">
            <!-- Search bar -->
            <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
              <div style="position:relative; flex:1; min-width:220px;">
                <input type="text" id="catSearchInput11" placeholder="Поиск: ноутбук, монитор, наушники, или с опечаткой «манитор»..." style="width:100%; height:38px; padding:0 34px 0 12px; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); font-size:13.5px;" />
                <button type="button" id="catSearchClear11" title="Очистить" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); border:none; background:transparent; color:var(--text-muted); font-size:16px; cursor:pointer; display:none;">×</button>
              </div>
              <select id="catSortSelect11" style="height:38px; padding:0 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); font-size:13px;">
                <option value="pop">Сначала популярные</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
              </select>
            </div>

            <!-- Typo suggestion / quick queries -->
            <div id="catTypoBar11" style="margin-bottom:10px;"></div>

            <!-- Active filter chips -->
            <div id="catChipsBar11" style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:12px;"></div>

            <div style="display:grid; grid-template-columns:220px minmax(0, 1fr); gap:14px; align-items:start;" id="catLayout11">
              <!-- Filters column -->
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:12px;">
                <div>
                  <div style="font-size:12px; font-weight:750; color:var(--text-secondary); margin-bottom:6px;">Категория</div>
                  <div id="catFacetCategory11" style="display:flex; flex-direction:column; gap:5px; font-size:13px;"></div>
                </div>
                <div style="border-top:1px solid var(--border); padding-top:10px;">
                  <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:750; color:var(--text-secondary); margin-bottom:5px;">
                    <span>Цена до</span>
                    <span class="mono" style="color:var(--accent);" id="catMaxPriceVal11">250 000 ₽</span>
                  </div>
                  <input type="range" id="catMaxPriceRange11" min="15000" max="250000" step="5000" value="250000" />
                </div>
                <div style="border-top:1px solid var(--border); padding-top:10px;">
                  <div style="font-size:12px; font-weight:750; color:var(--text-secondary); margin-bottom:6px;">Бренд</div>
                  <div id="catFacetBrand11" style="display:flex; flex-direction:column; gap:5px; font-size:13px;"></div>
                </div>
                <div style="border-top:1px solid var(--border); padding-top:10px;">
                  <label style="display:flex; align-items:center; gap:7px; font-size:13px; cursor:pointer;">
                    <input type="checkbox" id="catInStockCb11" />
                    <span>Только в наличии сегодня</span>
                  </label>
                </div>
                <div id="catApplyBtnWrap11" style="display:none; border-top:1px solid var(--border); padding-top:10px;">
                  <button type="button" class="btn btn-sm btn-primary" id="catApplyDraftBtn11" style="width:100%;">Показать 12 товаров</button>
                </div>
              </div>

              <!-- Results column -->
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:12.5px; color:var(--text-muted);" id="catResultSummary11">Найдено 12 товаров</span>
                  <button type="button" class="btn btn-sm btn-secondary" id="catForceZeroBtn11" style="padding:4px 9px; font-size:11.5px;">Смоделировать 0 товаров</button>
                </div>
                <div id="catResultsGrid11" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(175px, 1fr)); gap:10px;"></div>
              </div>
            </div>
          </div>

          <div class="level-verdict" id="catModeHint11"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="pagination-vs-scroll-11">Пагинация, «Загрузить ещё» и бесконечная лента</h2>
      <p>Способ подгрузки большого списка напрямую влияет на то, сможет ли человек сравнить варианты и вернуться к понравившейся карточке. Слишком часто команды включают бесконечную ленту (Infinite Scroll) в интернет-магазине просто «потому что так в соцсетях», а потом удивляются падению конверсии.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Способ подгрузки</th>
              <th>Плюсы</th>
              <th>Минусы</th>
              <th>Где применять</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Нумерованная пагинация</strong></td>
              <td>Чувство контроля, легко запомнить «было на 3-й странице», доступен футер, удобно для SEO и B2B-таблиц.</td>
              <td>Лишние переходы при просмотре каталога; на мобилке мелкие номера неудобны.</td>
              <td>Таблицы заказов, CRM, поисковая выдача, админки.</td>
            </tr>
            <tr>
              <td><strong>Кнопка «Показать ещё 24»</strong></td>
              <td>Не ломает футер, показывает прогресс («Показано 48 из 190»), сохраняет просмотренные карточки на одном экране.</td>
              <td>Если не сохранять позицию в URL/истории, кнопка «Назад» вернёт наверх.</td>
              <td>Интернет-магазины, каталоги недвижимости, вакансии (лучший баланс по Baymard).</td>
            </tr>
            <tr>
              <td><strong>Бесконечная лента</strong></td>
              <td>Нулевое трение при пассивном потреблении контента без конкретной цели.</td>
              <td>Футер недосягаем, сложно сравнить 15-й и 70-й элемент, усталость от отсутствия «дна».</td>
              <td>Соцсети, ленты новостей, вдохновение (Pinterest, Mobbin).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-ai">
        <div class="callout-title">Гибридный поиск 2026: семантический AI + честные фасеты</div>
        <p>В 2026 году многие каталоги добавляют поиск на естественном языке («тихий ноутбук до 140 тысяч для Figma в дорогу»). Хороший паттерн — не прятать логику в «чёрный ящик», а <strong>превращать запрос пользователя в видимые активные чипы фильтров</strong> (<code>Категория: Ноутбуки</code>, <code>Цена: до 140 000 ₽</code>). Тогда человек сразу видит, как система его поняла, и может одной кнопкой поправить порог цены, не переписывая весь промпт.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-11">Практическое задание: каталог с фильтрами и нулевой выдачей</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 11 · 40–50 минут</div>
        <h3 style="margin-top:0;">Спроектируйте экран каталога в Desktop и Mobile</h3>
        <p>Выберите любую предметную область (кроссовки, аренда квартир, поиск врачей или B2B-список рейсов) и соберите в Figma или живом коде экран поиска с 6 фильтрами и тремя состояниями выдачи.</p>
        <ul class="checklist" data-checklist-id="l11-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выбран и обоснован паттерн навигации + хлебные крошки или контекст возврата.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Спроектирована панель из 6 фасетов: на десктопе автоприменение или горизонтальная панель, на мобилке — шторка с кнопкой «Показать N».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>У каждого значения фильтра указан счётчик доступных результатов (или состояние «0» затемнено и не даёт тупика).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Вынесены активные чипы выбранных фильтров с отдельным крестиком и кнопкой «Сбросить всё».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Отрисовано состояние «Ничего не найдено» с подсказкой снять конкретный конфликтный фильтр или исправить опечатку.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Показана подгрузка списка («Показано 24 из 148» + кнопка «Показать ещё») и сохранение позиции при возврате из карточки.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice11">Записать решения в конспект</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-11">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 11</div>
            <div class="widget-subtitle">Реальные продуктовые задачи по навигации, поиску и фильтрам</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset11">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer11"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       1. Navigation Pattern Matrix Simulator
       ====================================================================== */
    const nmState = { platform: 'desktop', count: 'mid', depth: 'deep', audience: 'pro' };
    const navRecBadge = rootEl.querySelector('#navRecBadge11');
    const navWireframe = rootEl.querySelector('#navWireframe11');
    const navMetrics = rootEl.querySelector('#navMatrixMetrics11');
    const navVerdict = rootEl.querySelector('#navMatrixVerdict11');

    function bindPillGroup(selector, key) {
      const group = rootEl.querySelector(selector);
      if (!group) return;
      group.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          nmState[key] = btn.dataset.val;
          group.querySelectorAll('.pill-toggle').forEach((b) => b.classList.toggle('active', b === btn));
          renderNavMatrix();
        });
      });
    }

    function renderNavMatrix() {
      if (!navWireframe) return;
      const { platform, count, depth, audience } = nmState;
      let primary = '';
      let secondary = [];
      let warning = '';
      let wireframeHTML = '';

      if (platform === 'mobile') {
        if (count === 'few') {
          primary = 'Bottom Tab Bar (3–5 вкладок)';
          if (depth === 'deep') secondary.push('Стек навигации с кнопкой «Назад»');
          if (audience === 'pro') secondary.push('Быстрый поиск / Quick Actions');
          warning = 'Держите подписи под всеми иконками — без них узнаваемость разделов падает на 30–50%.';
          wireframeHTML = `
            <div style="width:240px; margin:0 auto; border:2px solid var(--border-strong); border-radius:20px; background:var(--surface); overflow:hidden; box-shadow:var(--shadow-sm);">
              <div style="padding:10px 12px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:700;">
                <span>${depth === 'deep' ? '← Каталог / Детали' : 'Главный экран'}</span>
                ${audience === 'pro' ? '<span class="badge badge-accent" style="font-size:10px;">Поиск</span>' : '<span style="color:var(--text-muted);">•••</span>'}
              </div>
              <div style="height:124px; padding:12px; display:flex; flex-direction:column; gap:8px; background:var(--bg);">
                <div style="height:34px; border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
                <div style="height:56px; border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
              </div>
              <div style="display:grid; grid-template-columns:repeat(4, 1fr); border-top:1px solid var(--border); padding:7px 4px; background:var(--accent-soft); text-align:center; font-size:10px; font-weight:700; color:var(--accent);">
                <div>Дом</div><div>Заказы</div><div>Поиск</div><div>Профиль</div>
              </div>
            </div>
          `;
        } else {
          primary = 'Bottom Tab Bar (4 главных) + «Меню / Ещё» (Drawer)';
          secondary.push('Глобальный поиск в шапке');
          if (depth === 'deep') secondary.push('Заголовок с возвратом на уровень вверх');
          warning = 'Не пытайтесь втиснуть 7+ вкладок в нижнюю панель — вынесите 4 самых частых сценария, а редкие сгруппируйте в полноэкранное меню с поиском.';
          wireframeHTML = `
            <div style="width:240px; margin:0 auto; border:2px solid var(--border-strong); border-radius:20px; background:var(--surface); overflow:hidden; box-shadow:var(--shadow-sm);">
              <div style="padding:9px 12px; border-bottom:1px solid var(--border); display:flex; gap:6px; align-items:center;">
                <div style="flex:1; padding:4px 8px; border-radius:6px; background:var(--bg-subtle); font-size:11px; color:var(--text-muted);">Поиск по ${count === 'many' ? '15+' : '10'} разделам…</div>
              </div>
              <div style="height:124px; padding:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px; background:var(--bg);">
                <div style="border-radius:8px; background:var(--surface); border:1px solid var(--border); padding:8px; font-size:11px; color:var(--text-muted);">Быстрый доступ</div>
                <div style="border-radius:8px; background:var(--surface); border:1px solid var(--border); padding:8px; font-size:11px; color:var(--text-muted);">Недавние</div>
                <div style="grid-column:1/-1; border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
              </div>
              <div style="display:grid; grid-template-columns:repeat(5, 1fr); border-top:1px solid var(--border); padding:7px 2px; background:var(--accent-soft); text-align:center; font-size:9.5px; font-weight:700; color:var(--accent);">
                <div>Главная</div><div>Каталог</div><div>Задачи</div><div>Чат</div><div>Меню</div>
              </div>
            </div>
          `;
        }
      } else {
        if (count === 'few' && audience === 'b2c') {
          primary = 'Top Bar (горизонтальная шапка)';
          if (depth === 'deep') secondary.push('Breadcrumbs (хлебные крошки)');
          secondary.push('Поиск в шапке');
          warning = 'Оставляйте максимум 5–6 пунктов в одной строке и не прячьте их в гамбургер на десктопе — скрытая навигация режет переходы вдвое.';
          wireframeHTML = `
            <div style="max-width:520px; margin:0 auto; border:1px solid var(--border-strong); border-radius:12px; background:var(--surface); overflow:hidden; box-shadow:var(--shadow-sm);">
              <div style="padding:10px 14px; background:var(--accent-soft); border-bottom:1px solid var(--accent-border); display:flex; align-items:center; justify-content:space-between; font-size:12px; font-weight:700; color:var(--accent);">
                <span>LOGO</span>
                <div style="display:flex; gap:12px;"><span>Каталог</span><span>Акции</span><span>Доставка</span><span>Помощь</span></div>
                <span class="badge badge-accent">Поиск</span>
              </div>
              ${depth === 'deep' ? '<div style="padding:7px 14px; font-size:11px; color:var(--text-muted); border-bottom:1px solid var(--border);">Главная / Каталог / Ноутбуки</div>' : ''}
              <div style="height:110px; padding:14px; display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; background:var(--bg);">
                <div style="border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
                <div style="border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
                <div style="border-radius:8px; background:var(--surface); border:1px solid var(--border);"></div>
              </div>
            </div>
          `;
        } else {
          primary = count === 'many' ? 'Группированный Sidebar + Поиск по меню' : 'Collapsible Sidebar (левая панель)';
          if (depth === 'deep') secondary.push('Breadcrumbs');
          if (audience === 'pro') secondary.push('Command Palette (Cmd+K)');
          warning =
            count === 'many'
              ? 'Разбейте 15+ разделов на 3–4 смысловые группы и дайте закрепление «Избранных» пунктов, иначе левая панель станет бесконечной простынёй.'
              : 'Сделайте сайдбар сворачиваемым (иконки + тултипы), чтобы на ноутбуках 13" оставалось место для таблиц и канваса.';
          wireframeHTML = `
            <div style="max-width:540px; margin:0 auto; border:1px solid var(--border-strong); border-radius:12px; background:var(--surface); overflow:hidden; box-shadow:var(--shadow-sm); display:grid; grid-template-columns:150px 1fr;">
              <div style="background:var(--accent-soft); border-right:1px solid var(--accent-border); padding:10px; display:flex; flex-direction:column; gap:5px; font-size:11.5px;">
                <div style="font-weight:800; color:var(--accent); margin-bottom:4px;">WORKSPACE</div>
                ${audience === 'pro' ? '<div style="padding:4px 7px; border-radius:6px; background:var(--surface); border:1px solid var(--accent-border); font-size:10.5px; color:var(--text-muted); display:flex; justify-content:space-between;"><span>Поиск</span><span class="mono">⌘K</span></div>' : ''}
                <div style="padding:4px 7px; border-radius:6px; background:var(--accent); color:#fff; font-weight:650;">Заказы</div>
                <div style="padding:4px 7px; color:var(--text-secondary);">Клиенты</div>
                <div style="padding:4px 7px; color:var(--text-secondary);">Аналитика</div>
                ${count === 'many' ? '<div style="font-size:10px; text-transform:uppercase; color:var(--text-muted); margin-top:4px;">Администрирование</div><div style="padding:4px 7px; color:var(--text-secondary);">Роли · Логи · API</div>' : '<div style="padding:4px 7px; color:var(--text-secondary);">Настройки</div>'}
              </div>
              <div style="background:var(--bg); display:flex; flex-direction:column;">
                <div style="padding:8px 12px; border-bottom:1px solid var(--border); background:var(--surface); font-size:11.5px; color:var(--text-muted); display:flex; justify-content:space-between;">
                  <span>${depth === 'deep' ? 'Заказы / Март / #4821' : 'Список заказов'}</span>
                  <span class="badge badge-emerald" style="font-size:10px;">Рабочая область</span>
                </div>
                <div style="flex:1; padding:12px; display:flex; flex-direction:column; gap:8px;">
                  <div style="height:28px; border-radius:7px; background:var(--surface); border:1px solid var(--border);"></div>
                  <div style="height:64px; border-radius:7px; background:var(--surface); border:1px solid var(--border);"></div>
                </div>
              </div>
            </div>
          `;
        }
      }

      if (navRecBadge) navRecBadge.textContent = primary;
      navWireframe.innerHTML = wireframeHTML;
      if (navMetrics) {
        navMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Основной паттерн</div><div class="metric-card-val" style="font-size:14px; color:var(--accent);">${primary}</div></div>
          <div class="metric-card"><div class="metric-card-label">Обязательные усилители</div><div class="metric-card-val" style="font-size:13.5px;">${secondary.length ? secondary.join(' + ') : 'Минимальная обвязка'}</div></div>
        `;
      }
      if (navVerdict) {
        navVerdict.innerHTML = `<strong>На что обратить внимание:</strong> ${warning}`;
      }
    }

    bindPillGroup('#nmPlatform11', 'platform');
    bindPillGroup('#nmCount11', 'count');
    bindPillGroup('#nmDepth11', 'depth');
    bindPillGroup('#nmAudience11', 'audience');
    renderNavMatrix();

    /* ======================================================================
       2. Live Faceted Search & Filtering Catalog Simulator
       ====================================================================== */
    const products11 = [
      { id: 1, name: 'MacBook Air 15 M3', cat: 'Ноутбуки', brand: 'Apple', price: 149000, inStock: true, pop: 98 },
      { id: 2, name: 'MacBook Pro 14 M4', cat: 'Ноутбуки', brand: 'Apple', price: 229000, inStock: true, pop: 95 },
      { id: 3, name: 'ThinkPad X1 Carbon', cat: 'Ноутбуки', brand: 'Lenovo', price: 168000, inStock: false, pop: 84 },
      { id: 4, name: 'Zenbook 14 OLED', cat: 'Ноутбуки', brand: 'ASUS', price: 112000, inStock: true, pop: 87 },
      { id: 5, name: 'Studio Display 27" 5K', cat: 'Мониторы', brand: 'Apple', price: 185000, inStock: false, pop: 90 },
      { id: 6, name: 'UltraSharp 27" 4K USB-C', cat: 'Мониторы', brand: 'Dell', price: 74000, inStock: true, pop: 94 },
      { id: 7, name: 'ProArt 27" QHD', cat: 'Мониторы', brand: 'ASUS', price: 49000, inStock: true, pop: 82 },
      { id: 8, name: 'ThinkVision 32" 4K', cat: 'Мониторы', brand: 'Lenovo', price: 89000, inStock: true, pop: 76 },
      { id: 9, name: 'AirPods Max USB-C', cat: 'Наушники', brand: 'Apple', price: 62000, inStock: true, pop: 91 },
      { id: 10, name: 'WH-1000XM5 ANC', cat: 'Наушники', brand: 'Sony', price: 36000, inStock: true, pop: 96 },
      { id: 11, name: 'WF-1000XM5 TWS', cat: 'Наушники', brand: 'Sony', price: 24000, inStock: true, pop: 88 },
      { id: 12, name: 'Dell Pro Wireless ANC', cat: 'Наушники', brand: 'Dell', price: 19000, inStock: false, pop: 70 }
    ];

    const typoMap11 = {
      манитор: 'монитор',
      маниторы: 'мониторы',
      макбук: 'macbook',
      ноут: 'ноутбук',
      наушник: 'наушники',
      эпл: 'apple',
      сони: 'sony',
      делл: 'dell'
    };

    const categories11 = ['Ноутбуки', 'Мониторы', 'Наушники'];
    const brands11 = ['Apple', 'Dell', 'ASUS', 'Sony', 'Lenovo'];

    const catState = {
      applyMode: 'auto', // 'auto' | 'button'
      query: '',
      sort: 'pop',
      applied: { cats: new Set(), brands: new Set(), maxPrice: 250000, inStock: false },
      draft: { cats: new Set(), brands: new Set(), maxPrice: 250000, inStock: false }
    };

    const fmtRub = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

    function filterProducts(filters, queryStr, ignoreKey) {
      const raw = (queryStr || '').trim().toLowerCase();
      return products11.filter((p) => {
        if (raw) {
          const hay = `${p.name} ${p.cat} ${p.brand}`.toLowerCase();
          if (!hay.includes(raw)) return false;
        }
        if (ignoreKey !== 'cats' && filters.cats.size > 0 && !filters.cats.has(p.cat)) return false;
        if (ignoreKey !== 'brands' && filters.brands.size > 0 && !filters.brands.has(p.brand)) return false;
        if (ignoreKey !== 'maxPrice' && p.price > filters.maxPrice) return false;
        if (ignoreKey !== 'inStock' && filters.inStock && !p.inStock) return false;
        return true;
      });
    }

    function cloneFilters(f) {
      return {
        cats: new Set(f.cats),
        brands: new Set(f.brands),
        maxPrice: f.maxPrice,
        inStock: f.inStock
      };
    }

    const searchInput11 = rootEl.querySelector('#catSearchInput11');
    const searchClear11 = rootEl.querySelector('#catSearchClear11');
    const sortSelect11 = rootEl.querySelector('#catSortSelect11');
    const typoBar11 = rootEl.querySelector('#catTypoBar11');
    const chipsBar11 = rootEl.querySelector('#catChipsBar11');
    const facetCatEl = rootEl.querySelector('#catFacetCategory11');
    const facetBrandEl = rootEl.querySelector('#catFacetBrand11');
    const maxPriceRange11 = rootEl.querySelector('#catMaxPriceRange11');
    const maxPriceVal11 = rootEl.querySelector('#catMaxPriceVal11');
    const inStockCb11 = rootEl.querySelector('#catInStockCb11');
    const applyBtnWrap11 = rootEl.querySelector('#catApplyBtnWrap11');
    const applyDraftBtn11 = rootEl.querySelector('#catApplyDraftBtn11');
    const resultSummary11 = rootEl.querySelector('#catResultSummary11');
    const resultsGrid11 = rootEl.querySelector('#catResultsGrid11');
    const forceZeroBtn11 = rootEl.querySelector('#catForceZeroBtn11');
    const modeHint11 = rootEl.querySelector('#catModeHint11');
    const applyModeBtns11 = rootEl.querySelectorAll('#catApplyMode11 [data-amode]');

    function syncAndRenderCatalog() {
      const activeControlSet = catState.applyMode === 'auto' ? catState.applied : catState.draft;

      if (searchClear11) searchClear11.style.display = catState.query ? 'block' : 'none';
      if (maxPriceRange11) maxPriceRange11.value = String(activeControlSet.maxPrice);
      if (maxPriceVal11) maxPriceVal11.textContent = fmtRub(activeControlSet.maxPrice);
      if (inStockCb11) inStockCb11.checked = activeControlSet.inStock;

      // Typo bar
      if (typoBar11) {
        const qLow = catState.query.trim().toLowerCase();
        const corrected = typoMap11[qLow];
        if (corrected) {
          const cnt = filterProducts(catState.applied, corrected).length;
          typoBar11.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:12.5px; padding:7px 10px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border);">
              <span>Возможно, вы искали:</span>
              <button type="button" class="btn btn-sm btn-secondary" id="applyTypoFix11" style="padding:2px 9px; font-size:12px;">${corrected} (${cnt})</button>
            </div>
          `;
          const fixBtn = typoBar11.querySelector('#applyTypoFix11');
          if (fixBtn) {
            fixBtn.addEventListener('click', () => {
              catState.query = corrected;
              if (searchInput11) searchInput11.value = corrected;
              syncAndRenderCatalog();
            });
          }
        } else {
          typoBar11.innerHTML = `
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; font-size:11.5px; color:var(--text-muted);">
              <span>Быстрый тест запроса:</span>
              <button type="button" class="pill-toggle" data-quickq="манитор" style="padding:2px 8px; font-size:11.5px;">«манитор» (опечатка)</button>
              <button type="button" class="pill-toggle" data-quickq="Apple" style="padding:2px 8px; font-size:11.5px;">Apple</button>
              <button type="button" class="pill-toggle" data-quickq="ANC" style="padding:2px 8px; font-size:11.5px;">ANC</button>
            </div>
          `;
          typoBar11.querySelectorAll('[data-quickq]').forEach((b) => {
            b.addEventListener('click', () => {
              catState.query = b.dataset.quickq;
              if (searchInput11) searchInput11.value = catState.query;
              syncAndRenderCatalog();
            });
          });
        }
      }

      // Facet counts based on current control set
      if (facetCatEl) {
        const baseForCat = filterProducts(activeControlSet, catState.query, 'cats');
        facetCatEl.innerHTML = categories11
          .map((cat) => {
            const count = baseForCat.filter((p) => p.cat === cat).length;
            const checked = activeControlSet.cats.has(cat);
            return `
              <label style="display:flex; align-items:center; justify-content:space-between; gap:6px; cursor:pointer; opacity:${count === 0 && !checked ? '0.5' : '1'};">
                <span style="display:flex; align-items:center; gap:7px;">
                  <input type="checkbox" data-fcat="${cat}" ${checked ? 'checked' : ''} />
                  <span>${cat}</span>
                </span>
                <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${count}</span>
              </label>
            `;
          })
          .join('');

        facetCatEl.querySelectorAll('[data-fcat]').forEach((cb) => {
          cb.addEventListener('change', () => {
            const target = catState.applyMode === 'auto' ? catState.applied : catState.draft;
            if (cb.checked) target.cats.add(cb.dataset.fcat);
            else target.cats.delete(cb.dataset.fcat);
            if (catState.applyMode === 'auto') catState.draft = cloneFilters(catState.applied);
            syncAndRenderCatalog();
          });
        });
      }

      if (facetBrandEl) {
        const baseForBrand = filterProducts(activeControlSet, catState.query, 'brands');
        facetBrandEl.innerHTML = brands11
          .map((br) => {
            const count = baseForBrand.filter((p) => p.brand === br).length;
            const checked = activeControlSet.brands.has(br);
            return `
              <label style="display:flex; align-items:center; justify-content:space-between; gap:6px; cursor:pointer; opacity:${count === 0 && !checked ? '0.5' : '1'};">
                <span style="display:flex; align-items:center; gap:7px;">
                  <input type="checkbox" data-fbrand="${br}" ${checked ? 'checked' : ''} />
                  <span>${br}</span>
                </span>
                <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${count}</span>
              </label>
            `;
          })
          .join('');

        facetBrandEl.querySelectorAll('[data-fbrand]').forEach((cb) => {
          cb.addEventListener('change', () => {
            const target = catState.applyMode === 'auto' ? catState.applied : catState.draft;
            if (cb.checked) target.brands.add(cb.dataset.fbrand);
            else target.brands.delete(cb.dataset.fbrand);
            if (catState.applyMode === 'auto') catState.draft = cloneFilters(catState.applied);
            syncAndRenderCatalog();
          });
        });
      }

      // Draft apply button state
      if (applyBtnWrap11 && applyDraftBtn11) {
        const isButtonMode = catState.applyMode === 'button';
        applyBtnWrap11.style.display = isButtonMode ? 'block' : 'none';
        if (isButtonMode) {
          const draftCount = filterProducts(catState.draft, catState.query).length;
          applyDraftBtn11.textContent = draftCount === 0 ? 'Показать (0 товаров)' : `Показать ${draftCount} товаров`;
        }
      }

      // Active chips (from applied filters)
      const chips = [];
      if (catState.query.trim()) chips.push({ key: 'query', label: `Поиск: «${catState.query.trim()}»` });
      catState.applied.cats.forEach((c) => chips.push({ key: 'cat', val: c, label: c }));
      catState.applied.brands.forEach((b) => chips.push({ key: 'brand', val: b, label: b }));
      if (catState.applied.maxPrice < 250000) chips.push({ key: 'maxPrice', label: `До ${fmtRub(catState.applied.maxPrice)}` });
      if (catState.applied.inStock) chips.push({ key: 'inStock', label: 'В наличии сегодня' });

      if (chipsBar11) {
        chipsBar11.innerHTML = chips.length
          ? chips
              .map(
                (ch) => `
                <button type="button" data-rm-chip="${ch.key}" data-rm-val="${ch.val || ''}" style="display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:999px; border:1px solid var(--accent-border); background:var(--accent-soft); color:var(--accent); font-size:12px; font-weight:650; cursor:pointer;">
                  <span>${ch.label}</span>
                  <span>×</span>
                </button>`
              )
              .join('') +
            `<button type="button" id="catClearAllChips11" style="border:none; background:transparent; color:var(--text-muted); font-size:12px; font-weight:650; cursor:pointer; padding:4px 6px; text-decoration:underline;">Сбросить всё</button>`
          : `<span style="font-size:12px; color:var(--text-muted);">Активные фильтры появятся здесь в виде чипов быстрого сброса</span>`;

        chipsBar11.querySelectorAll('[data-rm-chip]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const k = btn.dataset.rmChip;
            const v = btn.dataset.rmVal;
            if (k === 'query') {
              catState.query = '';
              if (searchInput11) searchInput11.value = '';
            } else if (k === 'cat') {
              catState.applied.cats.delete(v);
              catState.draft.cats.delete(v);
            } else if (k === 'brand') {
              catState.applied.brands.delete(v);
              catState.draft.brands.delete(v);
            } else if (k === 'maxPrice') {
              catState.applied.maxPrice = 250000;
              catState.draft.maxPrice = 250000;
            } else if (k === 'inStock') {
              catState.applied.inStock = false;
              catState.draft.inStock = false;
            }
            syncAndRenderCatalog();
          });
        });

        const clearAll = chipsBar11.querySelector('#catClearAllChips11');
        if (clearAll) {
          clearAll.addEventListener('click', () => {
            catState.query = '';
            if (searchInput11) searchInput11.value = '';
            catState.applied = { cats: new Set(), brands: new Set(), maxPrice: 250000, inStock: false };
            catState.draft = cloneFilters(catState.applied);
            syncAndRenderCatalog();
          });
        }
      }

      // Render applied results
      let results = filterProducts(catState.applied, catState.query);
      if (catState.sort === 'price_asc') results = results.slice().sort((a, b) => a.price - b.price);
      else if (catState.sort === 'price_desc') results = results.slice().sort((a, b) => b.price - a.price);
      else results = results.slice().sort((a, b) => b.pop - a.pop);

      if (resultSummary11) {
        resultSummary11.textContent = `Показано ${results.length} из ${products11.length} товаров`;
      }

      if (resultsGrid11) {
        if (results.length === 0) {
          // Smart recovery suggestions
          const suggestions = [];
          if (catState.applied.maxPrice < 250000) {
            const withoutPrice = filterProducts(catState.applied, catState.query, 'maxPrice').length;
            if (withoutPrice > 0) suggestions.push({ action: 'relaxPrice', text: `Убрать потолок цены (${withoutPrice} шт.)` });
          }
          if (catState.applied.inStock) {
            const withoutStock = filterProducts(catState.applied, catState.query, 'inStock').length;
            if (withoutStock > 0) suggestions.push({ action: 'relaxStock', text: `Показать товары под заказ (${withoutStock} шт.)` });
          }
          if (catState.applied.brands.size > 0) {
            const withoutBrand = filterProducts(catState.applied, catState.query, 'brands').length;
            if (withoutBrand > 0) suggestions.push({ action: 'relaxBrand', text: `Снять фильтр бренда (${withoutBrand} шт.)` });
          }

          resultsGrid11.innerHTML = `
            <div style="grid-column:1/-1; background:var(--surface); border:1px dashed var(--border-strong); border-radius:10px; padding:20px; text-align:center;">
              <div style="font-size:15px; font-weight:750; margin-bottom:5px;">По выбранным условиям товаров нет</div>
              <div style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">Не бросайте пользователя в тупик — дайте ослабить один конфликтный фильтр в один клик:</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">
                ${suggestions
                  .map((s) => `<button type="button" class="btn btn-sm btn-primary" data-recover="${s.action}">${s.text}</button>`)
                  .join('')}
                <button type="button" class="btn btn-sm btn-secondary" data-recover="resetAll">Сбросить все фильтры</button>
              </div>
            </div>
          `;

          resultsGrid11.querySelectorAll('[data-recover]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const act = btn.dataset.recover;
              if (act === 'relaxPrice') {
                catState.applied.maxPrice = 250000;
                catState.draft.maxPrice = 250000;
              } else if (act === 'relaxStock') {
                catState.applied.inStock = false;
                catState.draft.inStock = false;
              } else if (act === 'relaxBrand') {
                catState.applied.brands.clear();
                catState.draft.brands.clear();
              } else {
                catState.query = '';
                if (searchInput11) searchInput11.value = '';
                catState.applied = { cats: new Set(), brands: new Set(), maxPrice: 250000, inStock: false };
                catState.draft = cloneFilters(catState.applied);
              }
              syncAndRenderCatalog();
            });
          });
        } else {
          resultsGrid11.innerHTML = results
            .map(
              (p) => `
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:11px; display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:4px; margin-bottom:5px;">
                    <span style="font-size:11px; font-weight:700; color:var(--text-muted);">${p.brand} · ${p.cat}</span>
                    <span class="badge ${p.inStock ? 'badge-emerald' : 'badge-amber'}" style="font-size:10px; padding:1px 6px;">${p.inStock ? 'В наличии' : 'Под заказ'}</span>
                  </div>
                  <div style="font-weight:700; font-size:13.5px; line-height:1.3;">${p.name}</div>
                </div>
                <div class="mono" style="font-size:14.5px; font-weight:800; color:var(--text);">${fmtRub(p.price)}</div>
              </div>`
            )
            .join('');
        }
      }

      if (modeHint11) {
        modeHint11.innerHTML =
          catState.applyMode === 'auto'
            ? '<strong>Режим «Автоприменение»:</strong> выдача обновляется сразу после клика. Отлично работает на быстром десктопе с боковой панелью, если ответ сервера быстрее 200–300 мс и список не прыгает.'
            : '<strong>Режим «Кнопка Показать N»:</strong> фильтры сначала собираются в черновик, а кнопка заранее показывает точное число совпадений. Обязателен для мобильных шторок и медленных B2B-запросов, где пользователь выбирает 4–5 параметров подряд.';
      }
    }

    if (searchInput11) {
      searchInput11.addEventListener('input', (e) => {
        catState.query = e.target.value;
        syncAndRenderCatalog();
      });
    }
    if (searchClear11) {
      searchClear11.addEventListener('click', () => {
        catState.query = '';
        if (searchInput11) searchInput11.value = '';
        syncAndRenderCatalog();
      });
    }
    if (sortSelect11) {
      sortSelect11.addEventListener('change', (e) => {
        catState.sort = e.target.value;
        syncAndRenderCatalog();
      });
    }
    if (maxPriceRange11) {
      maxPriceRange11.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        if (catState.applyMode === 'auto') {
          catState.applied.maxPrice = val;
          catState.draft.maxPrice = val;
        } else {
          catState.draft.maxPrice = val;
        }
        syncAndRenderCatalog();
      });
    }
    if (inStockCb11) {
      inStockCb11.addEventListener('change', (e) => {
        const val = e.target.checked;
        if (catState.applyMode === 'auto') {
          catState.applied.inStock = val;
          catState.draft.inStock = val;
        } else {
          catState.draft.inStock = val;
        }
        syncAndRenderCatalog();
      });
    }
    if (applyDraftBtn11) {
      applyDraftBtn11.addEventListener('click', () => {
        catState.applied = cloneFilters(catState.draft);
        helpers.showToast('Фильтры применены');
        syncAndRenderCatalog();
      });
    }
    if (forceZeroBtn11) {
      forceZeroBtn11.addEventListener('click', () => {
        catState.query = '';
        if (searchInput11) searchInput11.value = '';
        catState.applied = { cats: new Set(['Ноутбуки']), brands: new Set(['Apple']), maxPrice: 40000, inStock: true };
        catState.draft = cloneFilters(catState.applied);
        syncAndRenderCatalog();
      });
    }

    applyModeBtns11.forEach((btn) => {
      btn.addEventListener('click', () => {
        catState.applyMode = btn.dataset.amode;
        applyModeBtns11.forEach((b) => b.classList.toggle('active', b === btn));
        if (catState.applyMode === 'auto') {
          catState.applied = cloneFilters(catState.draft);
        }
        syncAndRenderCatalog();
      });
    });

    syncAndRenderCatalog();

    /* ======================================================================
       3. Helpers & Quiz
       ====================================================================== */
    helpers.bindChecklists(rootEl);
    const openNotesBtn = rootEl.querySelector('#openNotesFromPractice11');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer11'),
      rootEl.querySelector('#quizReset11'),
      [
        {
          q: '1. Вы проектируете мобильное приложение доставки с 4 основными разделами. Разработчик предлагает спрятать всё в «гамбургер» в левом верхнем углу, чтобы «освободить экран». Почему это плохое решение?',
          options: [
            'Гамбургер нельзя нарисовать в Figma',
            'Скрытая навигация резко снижает переходы по разделам, а левый верхний угол — самая труднодоступная зона для большого пальца',
            'На мобильных нельзя делать больше 2 экранов',
            'В нижней панели помещается до 10 вкладок'
          ],
          answer: 1,
          explanation: 'Для 3–5 главных разделов Bottom Tab Bar всегда выигрывает у скрытого меню: разделы видны сразу и доступны одним касанием.'
        },
        {
          q: '2. В мобильной шторке фильтров каталога одежды пользователь выбирает размер, цвет, бренд и цену. Какой режим применения фильтров сработает лучше?',
          options: [
            'Закрывать шторку и перезагружать весь каталог после каждого чекбокса',
            'Накапливать выбор в шторке и обновлять счётчик на кнопке «Показать 38 товаров»',
            'Не показывать количество товаров до нажатия «Применить»',
            'Запретить выбирать больше одного фильтра одновременно'
          ],
          answer: 1,
          explanation: 'Кнопка «Показать N товаров» даёт спокойно отметить 4–5 критериев без дёрганья экрана и заранее предупреждает, если комбинация даёт 0.'
        },
        {
          q: '3. Покупатель отфильтровал ноутбуки по бренду, весу и потолку цены 45 000 ₽ и получил 0 результатов. Как должно выглядеть пустое состояние выдачи?',
          options: [
            'Короткая фраза «Ничего не найдено» без дополнительных кнопок',
            'Автоматически перебросить человека на главную страницу',
            'Показать активные фильтры и предложить в один клик снять самый жёсткий ограничитель (например, потолок цены) с прогнозом числа товаров',
            'Скрыть блок фильтров, чтобы не мешал'
          ],
          answer: 2,
          explanation: 'Хорошая нулевая выдача — это не тупик, а мост к восстановлению: пользователь сразу понимает, какое условие обнулило список.'
        },
        {
          q: '4. Команда интернет-магазина хочет заменить кнопку «Показать ещё» на бесконечную ленту (Infinite Scroll). Какую реальную проблему это почти наверняка создаст?',
          options: [
            'Карточки станут чёрно-белыми',
            'Станет невозможно добраться до футера (доставка, возврат, контакты) и сложнее возвращаться к конкретной позиции после просмотра товара',
            'Поиск перестанет принимать кириллицу',
            'Слишком быстро вырастет средний чек'
          ],
          answer: 1,
          explanation: 'Для целевого выбора в каталоге кнопка «Показать ещё» с индикатором «Показано 48 из 190» почти всегда обгоняет бесконечную ленту.'
        },
        {
          q: '5. Зачем в B2B-сервисе рядом с обычным сайдбаром добавляют Command Palette (Cmd+K)?',
          options: [
            'Чтобы полностью удалить сайдбар и оставить пустой экран',
            'Чтобы ежедневные пользователи могли за секунду прыгнуть к любому объекту или действию с клавиатуры, не ломая обзорность для новичков',
            'Только ради красивой тёмной темы',
            'Чтобы заменить фасетную фильтрацию в таблицах'
          ],
          answer: 1,
          explanation: 'Cmd+K — идеальный ускоритель для опытной аудитории, но он дополняет видимую навигацию, а не заменяет её.'
        },
        {
          q: '6. В каталоге добавили AI-поиск на естественном языке («монитор 4K до 80 тысяч в наличии»). Как сделать результат прозрачным и управляемым?',
          options: [
            'Скрыть все фильтры, чтобы не спорить с нейросетью',
            'Показать распознанные условия как обычные активные чипы фильтров, которые можно поправить или снять кликом',
            'Вывести только один товар без права выбора',
            'Просить пользователя вводить JSON-запрос'
          ],
          answer: 1,
          explanation: 'Преобразование естественного запроса в видимые фасетные чипы объединяет скорость AI и полный контроль пользователя.'
        }
      ]
    );
  }
};
