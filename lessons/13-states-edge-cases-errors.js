window.UX_LESSONS['13-states-edge-cases-errors'] = {
  lead: 'Идеальный экран с аккуратными данными — лишь треть реального продукта. Учимся проектировать все 9 состояний интерфейса, выбирать между скелетоном и прогресс-баром, делать мгновенный отклик через Optimistic UI и безопасно откатывать сбои.',
  html: `
    <section class="lesson-section">
      <h2 id="nine-states-theory-13">Матрица 9 состояний: почему Happy Path обманывает</h2>
      <p>В большинстве портфолио показан один кадр: на экране ровно четыре карточки, у каждой идеальная фотография, имя из десяти букв и мгновенный ответ сервера. В продакшене пользователь видит совсем другую картину: первый вход с пустым списком, мобильный интернет в лифте, ошибку 503 от платёжного шлюза и фамилию клиента длиной 42 символа.</p>
      <p>Скотт Хёрфф описал базовый <strong>UI Stack</strong> из пяти состояний (Blank, Loading, Partial, Error, Ideal). Для современных веб- и мобильных приложений 2026 года его расширяют до <strong>9 обязательных состояний</strong>, включая офлайн-режим, Optimistic UI и стресс-тест длинных строк.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Состояние</th>
              <th>Когда возникает</th>
              <th>Главная задача экрана</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Ideal</strong></td>
              <td>Нормальная работа, данные загружены.</td>
              <td>Чёткая иерархия и быстрый доступ к целевым действиям.</td>
            </tr>
            <tr>
              <td><strong>2. Blank (Empty)</strong></td>
              <td>Первый вход, всё удалено или 0 результатов фильтра.</td>
              <td>Объяснить, что здесь появится, и дать 1 явный первый шаг (CTA).</td>
            </tr>
            <tr>
              <td><strong>3. Loading Skeleton</strong></td>
              <td>Загрузка экрана 0.4–3 секунды.</td>
              <td>Повторить геометрию карточек, чтобы не было скачка вёрстки (CLS).</td>
            </tr>
            <tr>
              <td><strong>4. Spinner / Progress</strong></td>
              <td>Операция внутри кнопки или долгий процесс (экспорт, загрузка файла).</td>
              <td>Показать, что система не зависла, и при >3 сек — процент и отмену.</td>
            </tr>
            <tr>
              <td><strong>5. Partial</strong></td>
              <td>Данных мало (1 элемент, нет фото или адреса).</td>
              <td>Не выглядеть сломанным и мягко подтолкнуть к заполнению профиля.</td>
            </tr>
            <tr>
              <td><strong>6. Error</strong></td>
              <td>Сбой сервера (500/503), таймаут, нет прав доступа (403).</td>
              <td>Сохранить введённые данные, сказать правду человеческим языком, дать «Повторить».</td>
            </tr>
            <tr>
              <td><strong>7. Offline</strong></td>
              <td>Потеря связи в метро, лифте или дороге.</td>
              <td>Показать кэш, предупредить о статусе сети и поставить действия в очередь.</td>
            </tr>
            <tr>
              <td><strong>8. Optimistic UI</strong></td>
              <td>Частое простое действие (лайк, статус, галочка, архив).</td>
              <td>Обновить интерфейс за 0 мс до ответа сервера и тихо откатить при сбое.</td>
            </tr>
            <tr>
              <td><strong>9. Long Strings / Stress</strong></td>
              <td>Экстремально длинные имена, большие суммы, 10 000 строк.</td>
              <td>Проверить <code>text-overflow</code>, переносы, <code>tabular-nums</code> и защиту кнопок.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="nine-states-lab-13">Лаборатория: 9 состояний одного реального экрана</h2>
      <p>Перед вами один и тот же компонент — панель <strong>«Активные заказы доставки»</strong>. Переключайте все 9 состояний и следите, как меняется не только графика, но и тексты, кнопки восстановления и поведение вёрстки.</p>

      <div class="widget-card" id="nineStatesWidget13">
        <div class="widget-header">
          <div>
            <div class="widget-title">Переключатель 9 состояний UI на одном экране</div>
            <div class="widget-subtitle">Кликайте по состояниям, чтобы увидеть полную спецификацию компонента</div>
          </div>
          <span class="badge badge-accent" id="nsActiveBadge13">1 / 9 · Ideal</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="nsTabs13" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-st="ideal">1. Ideal</button>
            <button type="button" class="pill-toggle" data-st="blank">2. Blank</button>
            <button type="button" class="pill-toggle" data-st="skeleton">3. Skeleton</button>
            <button type="button" class="pill-toggle" data-st="spinner">4. Progress</button>
            <button type="button" class="pill-toggle" data-st="partial">5. Partial</button>
            <button type="button" class="pill-toggle" data-st="error">6. Error</button>
            <button type="button" class="pill-toggle" data-st="offline">7. Offline</button>
            <button type="button" class="pill-toggle" data-st="optimistic">8. Optimistic</button>
            <button type="button" class="pill-toggle" data-st="stress">9. Long Strings</button>
          </div>

          <div class="studio-canvas" id="nsCanvas13"></div>
          <div class="metrics-strip" id="nsMeta13"></div>
          <div class="level-verdict" id="nsVerdict13"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="optimistic-ui-lab-13">Лаборатория: Optimistic UI, откат сбоя и Undo вместо «Вы уверены?»</h2>
      <p>Почему Linear, Telegram и Apple Notes ощущаются мгновенными даже на среднем интернете? Секрет не только в быстрых серверах, но и в <strong>Optimistic UI</strong>. Когда вы ставите отметку «Готово» или архивируете письмо, в 99.5% случаев сервер ответит <code>200 OK</code>. Вместо того чтобы замораживать интерфейс спиннером на 800 мс, приложение обновляет экран <strong>в ту же миллисекунду</strong>, а сетевой запрос уходит в фоне.</p>
      <p>Главное правило проектирования Optimistic UI — <strong>честный и мягкий откат (Rollback)</strong>. Если запрос в те самые 0.5% всё же упал с ошибкой 500, элемент плавно возвращается в прежнее состояние, появляется понятное уведомление и кнопка «Повторить».</p>
      <p>Второй ускоритель — <strong>Undo вместо лишних модальных окон</strong>. При удалении некритичного элемента (задачи, письма, строки фильтра) окно «Вы точно уверены?» почти всегда нажимают на автомате. Гораздо безопаснее сразу убрать элемент и на 5 секунд показать плашку с кнопкой «Отменить».</p>

      <div class="widget-card" id="optLabWidget13">
        <div class="widget-header">
          <div>
            <div class="widget-title">Песочница: Optimistic vs Pessimistic UI + Undo</div>
            <div class="widget-subtitle">Измените задержку сети и включите «Сбой сервера 500», чтобы увидеть откат вживую</div>
          </div>
          <div class="pill-toggle-group" id="optStrategyGroup13">
            <button type="button" class="pill-toggle active" data-strat="optimistic">Optimistic UI (0 мс)</button>
            <button type="button" class="pill-toggle" data-strat="pessimistic">Pessimistic (ждать сервер)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <label class="control-label" for="optLatencyRange13">
                <span>Задержка сети (Latency)</span>
                <span class="control-value" id="optLatencyVal13">1200 мс</span>
              </label>
              <input type="range" id="optLatencyRange13" min="300" max="2500" step="100" value="1200" />
            </div>
            <div class="control-group" style="justify-content:center;">
              <label style="display:flex; align-items:center; gap:9px; font-size:13.5px; font-weight:650; cursor:pointer; padding:8px 12px; border-radius:9px; border:1px solid var(--rose-border); background:var(--rose-soft); color:var(--rose);">
                <input type="checkbox" id="optForceFail13" />
                <span>Симулировать сбой сервера (HTTP 500)</span>
              </label>
            </div>
          </div>

          <div class="studio-canvas">
            <div style="max-width:480px; margin:0 auto; display:flex; flex-direction:column; gap:10px;" id="optList13"></div>
            <div id="optUndoToast13" style="max-width:480px; margin:12px auto 0; display:none;"></div>
          </div>

          <div class="metrics-strip" id="optMetrics13"></div>
          <div class="level-verdict" id="optLog13">Нажмите «Подтвердить» или «В архив» на любом заказе выше, чтобы сравнить отклик.</div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="response-times-13">Три порога времени отклика и AI-стриминг в 2026</h2>
      <p>Выбор индикатора загрузки зависит от реального времени ответа (ориентиры Якоба Нильсена и порог Доэрти):</p>
      <ul>
        <li><strong>До 100–150 мс — мгновенно:</strong> не показывайте вообще никаких спиннеров! Мигающий на 80 мс скелетон воспринимается хуже, чем короткая пауза (используйте задержку появления индикатора <code>200–300 мс</code>).</li>
        <li><strong>От 0.4 до 3 секунд — Skeleton Screen:</strong> человек уже чувствует паузу, поэтому скелетон с точной формой будущих карточек создаёт ощущение прогресса и снижает субъективное ожидание на 20–30% по сравнению с крутящимся колесом.</li>
        <li><strong>Больше 3–10 секунд — прогресс-бар с шагами и отменой:</strong> для генерации отчёта, загрузки видео или сложного расчёта нужен детерминированный прогресс («Шаг 2 из 3: сверка адресов… 64%») и кнопка «Отменить» или фоновый режим («Сообщим, когда будет готово»).</li>
      </ul>

      <div class="callout callout-ai">
        <div class="callout-title">Новое состояние 2026 года: Streaming & Partial Generation</div>
        <p>В AI-интерфейсах ответ генерируется 4–12 секунд, но пользователь не должен смотреть на пустой экран. Проектируйте потоковое состояние (<strong>Streaming</strong>): шаги рассуждения или статуса инструмента («Ищу в базе заказов…»), постепенный вывод текста без скачков скролла, кнопку <strong>«Остановить генерацию»</strong> и сохранение уже полученной части при обрыве соединения.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-13">Практическое задание: полная матрица состояний экрана</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 13 · 35–45 минут</div>
        <h3 style="margin-top:0;">Распишите 6+ состояний для одного рабочего экрана</h3>
        <p>Выберите экран со списком или карточкой из вашего проекта (заказы, сообщения, транзакции, задачи) и соберите в Figma или таблице конспекта спецификацию крайних состояний перед передачей в разработку.</p>
        <ul class="checklist" data-checklist-id="l13-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Описано состояние <strong>Blank</strong> (первый вход) с понятной пользой и одной целевой кнопкой.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Собран <strong>Skeleton</strong>, точно повторяющий высоту и отступы реальных карточек (без скачков CLS).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Продумано состояние <strong>Error</strong> (сеть/сервер) с сохранением введённых данных и кнопкой «Повторить».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проверено <strong>Offline</strong>: какие данные доступны из кэша и как пользователь узнает о потере связи.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проведён <strong>стресс-тест длинных строк</strong>: 45-символьное ФИО, 9-значная сумма, отсутствие аватарки и 0 / 10 000 элементов.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Выделены действия для <strong>Optimistic UI</strong> (с планом отката) и места, где модалку «Вы уверены?» можно заменить на <strong>Undo</strong>.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice13">Открыть конспект для таблицы состояний</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-13">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 13</div>
            <div class="widget-subtitle">Проверьте системное мышление по крайним состояниям интерфейса</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset13">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer13"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       1. Nine States Interactive Switcher
       ====================================================================== */
    const statesData13 = {
      ideal: {
        num: '1 / 9 · Ideal',
        qa: 'Проверить ритм отступов, tabular-nums в суммах и видимость главного действия.',
        timing: 'Стабильное состояние',
        mistake: 'Остановиться на этом экране и передать файл в разработку.',
        verdict: '<strong>Ideal (идеальное состояние):</strong> чёткая иерархия, 3 заказа с разными статусами, суммы выровнены, у каждой карточки понятный следующий шаг.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <strong style="font-size:15px;">Активные доставки (3)</strong>
              <span class="badge badge-accent">+ Новый заказ</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:center; gap:10px;">
                <div>
                  <div style="font-weight:700; font-size:13.5px;">Заказ #4821 · Анна Соколова</div>
                  <div style="font-size:12px; color:var(--text-muted);">ул. Покровка, 18 · Курьер прибудет к 15:30</div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div class="mono" style="font-weight:750; font-size:13.5px;">4 290 ₽</div>
                  <span class="badge badge-emerald" style="font-size:10.5px;">В пути</span>
                </div>
              </div>
              <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:center; gap:10px;">
                <div>
                  <div style="font-weight:700; font-size:13.5px;">Заказ #4819 · Дмитрий Волков</div>
                  <div style="font-size:12px; color:var(--text-muted);">Пр-т Мира, 102 · Собирается на складе</div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div class="mono" style="font-weight:750; font-size:13.5px;">12 800 ₽</div>
                  <span class="badge badge-amber" style="font-size:10.5px;">Сборка</span>
                </div>
              </div>
            </div>
          </div>
        `
      },
      blank: {
        num: '2 / 9 · Blank (Empty)',
        qa: 'Разделить «первый вход» и «пусто по фильтру» — у них разные тексты и кнопки.',
        timing: 'Первый визит',
        mistake: 'Оставить сухое «Заказов нет» без объяснения и без кнопки действия.',
        verdict: '<strong>Blank State (пустое состояние):</strong> снимает растерянность при первом входе, объясняет ценность экрана в одной строке и даёт понятную кнопку старта.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:28px 20px; text-align:center; box-shadow:var(--shadow-sm);">
            <div style="width:44px; height:44px; margin:0 auto 10px; border-radius:12px; background:var(--accent-soft); border:1px solid var(--accent-border); display:grid; place-items:center; font-size:20px;">📦</div>
            <div style="font-size:16px; font-weight:750; margin-bottom:5px;">Здесь появятся ваши активные доставки</div>
            <div style="font-size:13px; color:var(--text-secondary); max-width:340px; margin:0 auto 14px;">Оформите первый заказ — мы покажем маршрут курьера на карте и пришлём точное время прибытия.</div>
            <button type="button" class="btn btn-sm btn-primary" style="cursor:default;">Создать первый заказ</button>
          </div>
        `
      },
      skeleton: {
        num: '3 / 9 · Loading Skeleton',
        qa: 'Высота скелетон-блоков обязана совпадать с реальными карточками (CLS = 0).',
        timing: '0.4–3 секунды',
        mistake: 'Показывать скелетон раньше 200 мс — тогда на быстрой сети экран неприятно мигает.',
        verdict: '<strong>Skeleton Screen:</strong> подготавливает глаз к будущей сетке карточек. Субъективно воспринимается быстрее вращающегося спиннера.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <div style="width:150px; height:16px; border-radius:6px; background:var(--bg-subtle);"></div>
              <div style="width:92px; height:22px; border-radius:999px; background:var(--bg-subtle);"></div>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${[1, 2]
                .map(
                  () => `
                <div style="padding:12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:center; gap:12px;">
                  <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
                    <div style="width:62%; height:13px; border-radius:5px; background:var(--border);"></div>
                    <div style="width:84%; height:10px; border-radius:5px; background:var(--bg-subtle);"></div>
                  </div>
                  <div style="width:68px; display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
                    <div style="width:54px; height:13px; border-radius:5px; background:var(--border);"></div>
                    <div style="width:46px; height:16px; border-radius:999px; background:var(--bg-subtle);"></div>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        `
      },
      spinner: {
        num: '4 / 9 · Progress / Long Task',
        qa: 'Для операций дольше 3 сек нужен процент/этап и кнопка «Отменить».',
        timing: '> 3 секунд',
        mistake: 'Бесконечный спиннер без текста: через 6 секунд человек решает, что сайт завис, и обновляет страницу.',
        verdict: '<strong>Детерминированный прогресс:</strong> при выгрузке накладных или синхронизации показывайте конкретный этап, процент и безопасную отмену.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong style="font-size:14px;">Формируем реестр доставок за март</strong>
              <span class="mono" style="font-size:13px; font-weight:750; color:var(--accent);">68%</span>
            </div>
            <div style="height:8px; border-radius:999px; background:var(--bg-subtle); overflow:hidden; margin-bottom:10px;">
              <div style="width:68%; height:100%; border-radius:999px; background:linear-gradient(90deg, var(--accent), var(--emerald));"></div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:var(--text-muted);">
              <span>Шаг 2 из 3 · Проверяем подписи перевозчиков (~4 сек)</span>
              <button type="button" class="btn btn-sm btn-secondary" style="padding:3px 9px; font-size:11.5px; cursor:default;">Отменить</button>
            </div>
          </div>
        `
      },
      partial: {
        num: '5 / 9 · Partial State',
        qa: 'Как выглядит экран с 1 элементом и незаполненными второстепенными полями.',
        timing: 'Первая неделя жизни аккаунта',
        mistake: 'Оставлять зияющую пустоту или падать с «undefined» при отсутствии телефона/адреса.',
        verdict: '<strong>Partial State:</strong> один заказ и мягкая подсказка завершить настройку (без навязчивых поп-апов), чтобы экран выглядел цельно.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm);">
            <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <div>
                <div style="font-weight:700; font-size:13.5px;">Заказ #4821 · Получатель не указан</div>
                <div style="font-size:12px; color:var(--amber);">Нужно добавить телефон для курьера</div>
              </div>
              <button type="button" class="btn btn-sm btn-secondary" style="padding:4px 9px; font-size:12px; cursor:default;">Дополнить</button>
            </div>
            <div style="padding:10px 12px; border-radius:9px; background:var(--accent-soft); border:1px dashed var(--accent-border); font-size:12.5px; color:var(--text-secondary); display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span>Настройка кабинета: <strong>2 из 4</strong> · Добавьте адрес склада для быстрого старта</span>
              <span class="mono" style="color:var(--accent); font-weight:700;">50%</span>
            </div>
          </div>
        `
      },
      error: {
        num: '6 / 9 · Error State',
        qa: 'Не стирать введённый контекст, дать кнопку «Повторить» и короткий код инцидента.',
        timing: 'Сбой API / 503',
        mistake: 'Показывать «Что-то пошло не так (ERR_503)» без кнопки восстановления.',
        verdict: '<strong>Error State:</strong> честное объяснение без обвинения пользователя, мгновенный путь восстановления («Повторить») и ссылка на статус/поддержку.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--rose-border); border-radius:12px; padding:18px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <div style="width:36px; height:36px; border-radius:9px; background:var(--rose-soft); color:var(--rose); display:grid; place-items:center; font-weight:800; flex-shrink:0;">!</div>
              <div style="flex:1;">
                <div style="font-weight:750; font-size:14.5px; color:var(--rose); margin-bottom:4px;">Не удалось загрузить список доставок</div>
                <div style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">Сервер временно перегружен. Ваши заказы в безопасности и продолжают обрабатываться.</div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm btn-primary" style="cursor:default;">Попробовать снова</button>
                  <span class="mono" style="font-size:11px; color:var(--text-muted);">Код: 503 · req-8f4a</span>
                </div>
              </div>
            </div>
          </div>
        `
      },
      offline: {
        num: '7 / 9 · Offline State',
        qa: 'Показать кэш с меткой времени обновления и заблокировать только действия, требующие сети.',
        timing: 'Нет интернета',
        mistake: 'Стирать уже загруженный экран белым листом «Нет подключения».',
        verdict: '<strong>Offline State:</strong> данные из кэша остаются читаемыми (телефон курьера и номер заказа всё ещё под рукой!), а сверху спокойный баннер о паузе синхронизации.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--amber-border); border-radius:12px; overflow:hidden; box-shadow:var(--shadow-sm);">
            <div style="padding:8px 14px; background:var(--amber-soft); border-bottom:1px solid var(--amber-border); color:var(--amber); font-size:12px; font-weight:700; display:flex; justify-content:space-between;">
              <span>Нет связи · Показаны данные на 14:12</span>
              <span>Ожидаем сеть…</span>
            </div>
            <div style="padding:14px; opacity:0.86;">
              <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <div style="font-weight:700; font-size:13.5px;">Заказ #4821 · Анна Соколова</div>
                  <div style="font-size:12px; color:var(--text-muted);">ул. Покровка, 18 · Курьер +7 999 000-11-22</div>
                </div>
                <span class="badge">Кэш</span>
              </div>
            </div>
          </div>
        `
      },
      optimistic: {
        num: '8 / 9 · Optimistic UI',
        qa: 'Статус меняется за 0 мс, рядом — тихий индикатор синхронизации и готовый rollback.',
        timing: '0 мс отклика',
        mistake: 'Не обрабатывать откат при ошибке — тогда на экране «Готово», а в базе ничего не сохранилось.',
        verdict: '<strong>Optimistic UI:</strong> пользователь нажал «Доставлено» и сразу увидел зелёный статус; пока летит запрос, в углу спокойно крутится «Сохраняем…».',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--emerald-border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm);">
            <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--emerald-border); background:var(--emerald-soft); display:flex; justify-content:space-between; align-items:center; gap:10px;">
              <div>
                <div style="font-weight:700; font-size:13.5px; color:var(--text);">✓ Заказ #4821 · Подтверждён</div>
                <div style="font-size:12px; color:var(--emerald);">Синхронизация с сервером в фоне…</div>
              </div>
              <button type="button" class="btn btn-sm btn-secondary" style="padding:4px 9px; font-size:12px; cursor:default;">Отменить</button>
            </div>
          </div>
        `
      },
      stress: {
        num: '9 / 9 · Long Strings & Edge Data',
        qa: 'Проверить переполнение по ширине (min-width: 0, ellipsis/wrap) и большие числа.',
        timing: 'Реальные грязные данные',
        mistake: 'Длинная фамилия выдавливает цену и бейдж статуса за правый край карточки.',
        verdict: '<strong>Стресс-тест:</strong> имя из 48 символов и сумма в 14 миллионов не ломают сетку — текст аккуратно переносится/обрезается, а сумма и бейдж защищены через <code>flex-shrink: 0</code>.',
        html: `
          <div style="max-width:500px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm);">
            <div style="padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--bg); display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
              <div style="min-width:0; flex:1;">
                <div style="font-weight:700; font-size:13.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="Константинопольская-Рождественская Екатерина Александровна">Заказ #9904821 · Константинопольская-Рождественская Екатерина Александровна</div>
                <div style="font-size:12px; color:var(--text-muted); line-height:1.4; margin-top:2px;">г. Санкт-Петербург, наб. реки Фонтанки, д. 114, корп. 2, лит. А, подъезд 4, код домофона #9482*</div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div class="mono" style="font-weight:800; font-size:13.5px; font-variant-numeric:tabular-nums;">14 950 000 ₽</div>
                <span class="badge badge-violet" style="font-size:10.5px;">Крупногабарит</span>
              </div>
            </div>
          </div>
        `
      }
    };

    const nsTabs = rootEl.querySelectorAll('#nsTabs13 [data-st]');
    const nsCanvas = rootEl.querySelector('#nsCanvas13');
    const nsMeta = rootEl.querySelector('#nsMeta13');
    const nsVerdict = rootEl.querySelector('#nsVerdict13');
    const nsBadge = rootEl.querySelector('#nsActiveBadge13');

    function renderNineState(key) {
      const s = statesData13[key];
      if (!s || !nsCanvas) return;
      if (nsBadge) nsBadge.textContent = s.num;
      nsCanvas.innerHTML = s.html;
      if (nsMeta) {
        nsMeta.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Когда включается</div><div class="metric-card-val" style="font-size:14px;">${s.timing}</div></div>
          <div class="metric-card"><div class="metric-card-label">Что проверить в QA</div><div class="metric-card-sub" style="margin-top:4px;">${s.qa}</div></div>
          <div class="metric-card"><div class="metric-card-label">Типичная ошибка</div><div class="metric-card-sub" style="margin-top:4px; color:var(--rose);">${s.mistake}</div></div>
        `;
      }
      if (nsVerdict) nsVerdict.innerHTML = s.verdict;
    }

    nsTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        nsTabs.forEach((b) => b.classList.toggle('active', b === btn));
        renderNineState(btn.dataset.st);
      });
    });
    renderNineState('ideal');

    /* ======================================================================
       2. Optimistic UI vs Pessimistic UI + Rollback + Undo Sandbox
       ====================================================================== */
    const optState = {
      strategy: 'optimistic',
      latency: 1200,
      forceFail: false,
      lastPerceivedMs: null,
      lastServerMs: null,
      rollbacks: 0,
      undoTimer: null,
      archivedItem: null,
      items: [
        { id: 'o1', title: 'Заказ #4821 · Доставка на Покровку', done: false, pending: false, archived: false },
        { id: 'o2', title: 'Заказ #4822 · Срочный курьер до 18:00', done: false, pending: false, archived: false },
        { id: 'o3', title: 'Заказ #4823 · Самовывоз со склада №2', done: true, pending: false, archived: false }
      ]
    };

    const optListEl = rootEl.querySelector('#optList13');
    const optUndoEl = rootEl.querySelector('#optUndoToast13');
    const optMetricsEl = rootEl.querySelector('#optMetrics13');
    const optLogEl = rootEl.querySelector('#optLog13');
    const optLatencyRange = rootEl.querySelector('#optLatencyRange13');
    const optLatencyVal = rootEl.querySelector('#optLatencyVal13');
    const optForceFailCb = rootEl.querySelector('#optForceFail13');
    const optStrategyBtns = rootEl.querySelectorAll('#optStrategyGroup13 [data-strat]');

    function renderOptSandbox() {
      if (!optListEl) return;
      const visible = optState.items.filter((i) => !i.archived);

      optListEl.innerHTML = visible.length
        ? visible
            .map(
              (item) => `
              <div style="background:var(--surface); border:1px solid ${item.done ? 'var(--emerald-border)' : 'var(--border)'}; border-radius:10px; padding:11px 14px; display:flex; align-items:center; justify-content:space-between; gap:10px; opacity:${item.pending && optState.strategy === 'pessimistic' ? '0.65' : '1'};">
                <div style="min-width:0;">
                  <div style="font-weight:700; font-size:13.5px; color:${item.done ? 'var(--emerald)' : 'var(--text)'};">
                    ${item.done ? '✓ ' : ''}${item.title}
                  </div>
                  <div style="font-size:11.5px; color:var(--text-muted);">
                    ${item.pending ? (optState.strategy === 'optimistic' ? 'Синхронизируем в фоне…' : 'Ждём ответ сервера…') : item.done ? 'Статус: Подтверждён' : 'Статус: Ожидает подтверждения'}
                  </div>
                </div>
                <div style="display:flex; gap:6px; flex-shrink:0;">
                  <button type="button" class="btn btn-sm ${item.done ? 'btn-done' : 'btn-primary'}" data-opt-toggle="${item.id}" ${item.pending ? 'disabled' : ''}>
                    ${item.pending && optState.strategy === 'pessimistic' ? 'Загрузка…' : item.done ? 'Готово' : 'Подтвердить'}
                  </button>
                  <button type="button" class="btn btn-sm btn-secondary" data-opt-archive="${item.id}" ${item.pending ? 'disabled' : ''}>В архив</button>
                </div>
              </div>`
            )
            .join('')
        : `<div style="text-align:center; padding:18px; background:var(--surface); border:1px dashed var(--border-strong); border-radius:10px; font-size:13.5px;">Все заказы в архиве. <button type="button" class="btn btn-sm btn-secondary" id="optRestoreAll13" style="margin-left:8px;">Вернуть список</button></div>`;

      optListEl.querySelectorAll('[data-opt-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => handleOptToggle(btn.dataset.optToggle));
      });
      optListEl.querySelectorAll('[data-opt-archive]').forEach((btn) => {
        btn.addEventListener('click', () => handleArchiveWithUndo(btn.dataset.optArchive));
      });
      const restoreAll = optListEl.querySelector('#optRestoreAll13');
      if (restoreAll) {
        restoreAll.addEventListener('click', () => {
          optState.items.forEach((i) => (i.archived = false));
          if (optUndoEl) optUndoEl.style.display = 'none';
          renderOptSandbox();
        });
      }

      if (optMetricsEl) {
        optMetricsEl.innerHTML = `
          <div class="metric-card">
            <div class="metric-card-label">Ощущаемый отклик UI</div>
            <div class="metric-card-val" style="color:${optState.lastPerceivedMs === 0 ? 'var(--emerald)' : 'var(--amber)'};">${optState.lastPerceivedMs === null ? '—' : optState.lastPerceivedMs + ' мс'}</div>
            <div class="metric-card-sub">Когда глаз увидел результат</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Реальное время сети</div>
            <div class="metric-card-val">${optState.lastServerMs === null ? '—' : optState.lastServerMs + ' мс'}</div>
            <div class="metric-card-sub">Задержка бэкенда</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Откатов (Rollbacks)</div>
            <div class="metric-card-val" style="color:${optState.rollbacks > 0 ? 'var(--rose)' : 'var(--text)'};">${optState.rollbacks}</div>
            <div class="metric-card-sub">Мягкое восстановление при 500</div>
          </div>
        `;
      }
    }

    function handleOptToggle(id) {
      const item = optState.items.find((i) => i.id === id);
      if (!item || item.pending) return;

      const prevDone = item.done;
      const nextDone = !prevDone;
      const delay = optState.latency;
      const willFail = optState.forceFail;

      if (optState.strategy === 'optimistic') {
        item.done = nextDone;
        item.pending = true;
        optState.lastPerceivedMs = 0;
        if (optLogEl) {
          optLogEl.style.borderLeftColor = 'var(--accent)';
          optLogEl.innerHTML = `<strong>0 мс:</strong> UI переключился мгновенно. Запрос ушёл на сервер (${delay} мс)…`;
        }
        renderOptSandbox();

        setTimeout(() => {
          item.pending = false;
          optState.lastServerMs = delay;
          if (willFail) {
            item.done = prevDone;
            optState.rollbacks += 1;
            helpers.showToast('Сбой сервера 500 — изменение откатилось');
            if (optLogEl) {
              optLogEl.style.borderLeftColor = 'var(--rose)';
              optLogEl.innerHTML = `<strong>Откат (Rollback) через ${delay} мс:</strong> сервер вернул HTTP 500. Статус «${item.title}» честно вернулся обратно, чтобы экран не врал пользователю.`;
            }
          } else {
            if (optLogEl) {
              optLogEl.style.borderLeftColor = 'var(--emerald)';
              optLogEl.innerHTML = `<strong>Подтверждено через ${delay} мс:</strong> сервер ответил 200 OK. Пользователь получил отклик за 0 мс и не потерял поток.`;
            }
          }
          renderOptSandbox();
        }, delay);
      } else {
        item.pending = true;
        if (optLogEl) {
          optLogEl.style.borderLeftColor = 'var(--amber)';
          optLogEl.innerHTML = `<strong>Ожидание сервера (${delay} мс):</strong> кнопка заблокирована, пользователь ждёт ответа…`;
        }
        renderOptSandbox();

        setTimeout(() => {
          item.pending = false;
          optState.lastPerceivedMs = delay;
          optState.lastServerMs = delay;
          if (willFail) {
            helpers.showToast('Ошибка 500: повторите позже');
            if (optLogEl) {
              optLogEl.style.borderLeftColor = 'var(--rose)';
              optLogEl.innerHTML = `<strong>Ошибка через ${delay} мс:</strong> сервер вернул HTTP 500. Статус не менялся, но человек прождал ${delay} мс впустую.`;
            }
          } else {
            item.done = nextDone;
            if (optLogEl) {
              optLogEl.style.borderLeftColor = 'var(--emerald)';
              optLogEl.innerHTML = `<strong>Готово через ${delay} мс:</strong> безопасно для денежных транзакций (списание карты), но ощущается «тяжёлым» для простых галочек.`;
            }
          }
          renderOptSandbox();
        }, delay);
      }
    }

    function handleArchiveWithUndo(id) {
      const item = optState.items.find((i) => i.id === id);
      if (!item) return;
      item.archived = true;
      optState.archivedItem = item;
      clearTimeout(optState.undoTimer);

      if (optUndoEl) {
        optUndoEl.style.display = 'block';
        optUndoEl.innerHTML = `
          <div style="padding:10px 14px; border-radius:9px; background:var(--code-bg); color:var(--code-text); display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:13px;">
            <span>«${item.title}» убран в архив без лишнего окна «Вы уверены?»</span>
            <button type="button" id="optUndoBtn13" style="border:none; background:var(--accent); color:#fff; padding:5px 11px; border-radius:6px; font-weight:700; font-size:12px; cursor:pointer; flex-shrink:0;">Отменить (Undo)</button>
          </div>
        `;
        const uBtn = optUndoEl.querySelector('#optUndoBtn13');
        if (uBtn) {
          uBtn.addEventListener('click', () => {
            clearTimeout(optState.undoTimer);
            item.archived = false;
            optUndoEl.style.display = 'none';
            helpers.showToast('Возвращено из архива');
            renderOptSandbox();
          });
        }
      }

      optState.undoTimer = setTimeout(() => {
        if (optUndoEl) optUndoEl.style.display = 'none';
      }, 5500);

      renderOptSandbox();
    }

    if (optLatencyRange) {
      optLatencyRange.addEventListener('input', (e) => {
        optState.latency = Number(e.target.value);
        if (optLatencyVal) optLatencyVal.textContent = optState.latency + ' мс';
      });
    }
    if (optForceFailCb) {
      optForceFailCb.addEventListener('change', (e) => {
        optState.forceFail = e.target.checked;
      });
    }
    optStrategyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        optState.strategy = btn.dataset.strat;
        optStrategyBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderOptSandbox();
      });
    });

    renderOptSandbox();

    /* ======================================================================
       3. Helpers & Quiz
       ====================================================================== */
    helpers.bindChecklists(rootEl);
    const openNotesBtn = rootEl.querySelector('#openNotesFromPractice13');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer13'),
      rootEl.querySelector('#quizReset13'),
      [
        {
          q: '1. Список карточек грузится с бэкенда 1.4 секунды. Что даст лучшее субъективное ощущение скорости без скачков макета?',
          options: [
            'Пустой белый экран до полной загрузки',
            'Skeleton Screen, точно повторяющий форму и высоту будущих карточек',
            'Полноэкранный поп-ап с текстом «Пожалуйста, подождите»',
            'Мигающий красный индикатор'
          ],
          answer: 1,
          explanation: 'Skeleton Screen снижает воспринимаемое время ожидания и удерживает геометрию страницы (CLS = 0).'
        },
        {
          q: '2. Для какого действия НЕ стоит применять Optimistic UI, а нужно дождаться реального ответа сервера?',
          options: [
            'Добавление товара в «Избранное»',
            'Отметка задачи выполненной в личном списке',
            'Списание 150 000 ₽ с банковской карты и выпуск авиабилета',
            'Сворачивание боковой панели'
          ],
          answer: 2,
          explanation: 'Optimistic UI идеален для обратимых частых действий с 99%+ успехом, но критичные финансовые транзакции требуют честного подтверждения сервера.'
        },
        {
          q: '3. При Optimistic UI сервер неожиданно вернул ошибку 500. Как должен повести себя качественный интерфейс?',
          options: [
            'Оставить элемент «выполненным», чтобы не расстраивать пользователя',
            'Молча перезагрузить всю страницу браузера',
            'Плавно откатить элемент в прежнее состояние, объяснить причину и предложить кнопку «Повторить»',
            'Выйти из аккаунта'
          ],
          answer: 2,
          explanation: 'Мягкий откат (rollback) с ясной обратной связью сохраняет доверие: экран никогда не расходится с реальным состоянием базы.'
        },
        {
          q: '4. Пользователь зашёл в метро и потерял сеть, когда смотрел адрес и номер заказа доставки. Как должно выглядеть Offline-состояние?',
          options: [
            'Стереть всю страницу и показать динозавра «Нет интернета»',
            'Оставить доступными кэшированные данные с меткой времени и показать спокойный баннер о потере связи',
            'Бесконечно крутить спиннер поверх экрана',
            'Закрыть приложение'
          ],
          answer: 1,
          explanation: 'В офлайне критично не отбирать уже загруженную информацию — человеку прямо сейчас может быть нужен адрес или телефон курьера.'
        },
        {
          q: '5. Пользователь удаляет письмо или задачу из списка. Почему паттерн Undo часто лучше модального окна «Вы уверены?»?',
          options: [
            'Потому что модальные окна запрещены в WCAG',
            'Окно «Вы уверены?» при частых действиях кликают на автомате, а мгновенное действие + плашка Undo на 5 секунд быстрее и реально спасает от случайного нажатия',
            'Undo проще нарисовать в Figma',
            'Undo нельзя использовать для необратимых действий, только для смены темы'
          ],
          answer: 1,
          explanation: 'Для легко обратимых действий Undo снимает лишнее трение и лучше страхует от промахов. Модальное подтверждение берегут для действительно необратимых удалений.'
        },
        {
          q: '6. Запрос к API обычно отвечает за 80–110 мс. Стоит ли показывать скелетон сразу при клике?',
          options: [
            'Да, чем чаще мигает скелетон, тем технологичнее продукт',
            'Нет: задержка до 150 мс ощущается мгновенной, а вспышка скелетона на десятую долю секунды создаёт визуальный мусор — индикатор стоит показывать с задержкой 200–300 мс',
            'Нужно искусственно замедлить API до 2 секунд',
            'Нужно показать прогресс-бар от 0 до 100%'
          ],
          answer: 1,
          explanation: 'Отложенный показ индикатора (200–300 мс) избавляет быстрые экраны от мерцания и делает интерфейс спокойным.'
        }
      ]
    );
  }
};
