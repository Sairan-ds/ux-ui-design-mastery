window.UX_LESSONS['07-cjm-service-blueprints'] = {
  lead: 'Половина дизайнерских карт в Miro умирает через день после презентации — выбрали не тот масштаб или нарисовали процесс «из головы». Разбираем, когда хватит User Flow, как собрать доказательную CJM и как Service Blueprint находит скрытые разрывы на стыке интерфейса, склада и поддержки.',
  html: `
    <section class="lesson-section">
      <h2 id="mapping-chooser-07">Task Flow, User Flow, CJM или Service Blueprint: выбираем инструмент под масштаб</h2>
      <p>Новички часто рисуют гигантскую CJM на 40 колонок ради починки одной кнопки — или, наоборот, пытаются починить падающий сервис возвратов одним экранным User Flow, когда проблема сидит в обмене статусами между складом и банком.</p>
      <p>Каждый формат карты отвечает на свой вопрос и живёт на своём уровне зума. Переключайте четыре артефакта ниже на одном кейсе — возврате товара в интернет-магазине.</p>

      <div class="widget-card" id="mapCompareWidget07">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение на одном кейсе: User Flow vs Wireflow vs CJM vs Service Blueprint</div>
            <div class="widget-subtitle">Кейс: покупатель возвращает бракованную куртку в интернет-магазин</div>
          </div>
          <span class="badge badge-accent">Масштаб картографирования</span>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="mapTabs07" role="tablist">
            <button type="button" class="tab-btn active" data-map="userflow">Task / User Flow</button>
            <button type="button" class="tab-btn" data-map="wireflow">Wireflow</button>
            <button type="button" class="tab-btn" data-map="cjm">Customer Journey Map</button>
            <button type="button" class="tab-btn" data-map="blueprint">Service Blueprint</button>
          </div>
          <div class="studio-canvas" id="mapPreview07"></div>
          <div class="metrics-strip" id="mapMetrics07"></div>
          <div class="level-verdict" id="mapVerdict07"></div>
        </div>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Быстрое правило выбора за 15 секунд</div>
        <p><strong>1. Один экран или ветвление условий (авторизация, оплата, фильтр)?</strong> Берите <strong>User Flow / Wireflow</strong>.<br />
        <strong>2. Нужна картина глазами клиента сквозь дни, каналы и эмоции (реклама → сайт → доставка → повторная покупка)?</strong> Нужна <strong>CJM</strong>.<br />
        <strong>3. Боль клиента рождается за кулисами (поддержка, склад, курьер, CRM, платёжный шлюз, ручные согласования)?</strong> Без <strong>Service Blueprint</strong> почините только верхушку айсберга.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="cjm-evidence-07">Customer Journey Map на реальных данных, а не «из головы»</h2>
      <p>Самый бесполезный вид CJM — карта, которую дизайнер в одиночку придумал за вечер в FigJam, расставив весёлые и грустные смайлики по собственным ощущениям. Такая схема называется <em>Assumption Map</em> (карта допущений): её полезно набросать за 30 минут, чтобы увидеть пробелы, но опасно класть в основу дорожной карты квартала.</p>
      <p>Рабочая CJM опирается на проверяемые источники для каждой строки:</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Строка карты (CJM)</th>
              <th>Откуда брать правду (доказательная база)</th>
              <th>Чего избегать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Этапы и действия клиента</strong></td>
              <td>Продуктовая аналитика (воронки, переходы), записи сессий, 5–8 глубинных интервью.</td>
              <td>Описывать идеальный путь из презентации маркетинга вместо реальных возвратов и обходных шагов.</td>
            </tr>
            <tr>
              <td><strong>Мысли и вопросы</strong></td>
              <td>Прямые цитаты из звонков, тексты обращений в чат поддержки, поисковые запросы на сайте.</td>
              <td>Выдумывать литературные фразы вроде «Я восхищён простотой навигации!».</td>
            </tr>
            <tr>
              <td><strong>Эмоции и моменты истины</strong></td>
              <td>Пики жалоб в поддержке, оценки CSAT/NPS после шага, длинные паузы и яростные клики (rage clicks).</td>
              <td>Рисовать плавную синусоиду без привязки к реальным причинам провала.</td>
            </tr>
            <tr>
              <td><strong>Каналы и точки касания</strong></td>
              <td>Логи пушей, SMS, писем, чата, звонков курьера и экранов приложения.</td>
              <td>Забывать про внешние каналы (SMS от банка, звонок с незнакомого номера, бумажный чек).</td>
            </tr>
            <tr>
              <td><strong>Метрики разрыва</strong></td>
              <td>Конверсия шага, доля оттока (drop-off), среднее время ожидания, число тикетов на 100 заказов.</td>
              <td>Оставлять карту без цифр — тогда невозможно доказать бизнесу приоритет правок.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Внутри каждой карты ищите <strong>Моменты истины (Moments of Truth)</strong> — два-три коротких эпизода, от которых зависит, вернётся ли человек снова. По эффекту Пик-Конца (Даниэль Канеман) клиент запоминает не средний уровень удобства всех 18 экранов, а самую острую эмоцию и финал. В e-commerce идеальная покупка за 30 секунд полностью стирается из памяти, если возврат денег занял 9 дней молчания.</p>
    </section>

    <section class="lesson-section">
      <h2 id="service-blueprint-lab-07">Service Blueprint: рентген процесса возврата товара</h2>
      <p>Service Blueprint раскладывает сервис на видимую и невидимую части и разделяет их тремя горизонтальными границами:</p>
      <ul>
        <li><strong>Линия взаимодействия (Line of Interaction)</strong> — где клиент напрямую касается интерфейса или сотрудника.</li>
        <li><strong>Линия видимости (Line of Visibility)</strong> — граница между <em>Фронтстейджем</em> (что человек видит) и <em>Бэкстейджем</em> (работа склада, модераторов и бухгалтерии за кулисами).</li>
        <li><strong>Линия внутренних процессов (Line of Internal Interaction)</strong> — ниже неё живут системы, API, базы данных и внешние подрядчики, без которых процесс встаёт.</li>
      </ul>
      <p>Изучите живой Service Blueprint процесса возврата ниже. Включайте фильтр слоёв, нажмите <strong>«Подсветить точки разрыва»</strong> и кликайте по любой ячейке, чтобы увидеть реальную причину сбоя и инженерно-дизайнерское решение.</p>

      <div class="widget-card" id="blueprintWidget07">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный Service Blueprint: возврат товара</div>
            <div class="widget-subtitle">Кликайте по ячейкам матрицы, фильтруйте слои и находите скрытые разрывы</div>
          </div>
          <div class="pill-toggle-group" id="bpLayerFilters07">
            <button type="button" class="pill-toggle active" data-layer="all">Все слои</button>
            <button type="button" class="pill-toggle" data-layer="customer">Клиент</button>
            <button type="button" class="pill-toggle" data-layer="frontstage">Фронтстейдж</button>
            <button type="button" class="pill-toggle" data-layer="backstage">Бэкстейдж</button>
            <button type="button" class="pill-toggle" data-layer="support">Системы</button>
            <button type="button" class="pill-toggle" id="bpBreaksToggle07">Точки разрыва: выкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="bpGridCanvas07" style="overflow-x:auto;"></div>
          <div class="timeline-detail" id="bpCellDetail07" style="margin-top:16px;"></div>
          <div class="metrics-strip" id="bpMetrics07"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="map-to-backlog-07">Как превратить карту боли в рабочий бэклог</h2>
      <p>Красивая схема сама по себе не снижает отток. После сборки CJM или Service Blueprint команда должна провести 60-минутную рабочую сессию (дизайнер + PM + техлид + руководитель поддержки) и перевести каждую красную точку разрыва в конкретную запись бэклога по формуле:</p>
      <pre><code>[Точка разрыва] → [Корневая причина: UI / Процесс / Данные] → [Решение] → [Метрика успеха] → [Владелец]</code></pre>
      <p>Например, для разрыва на шаге приёмки на складе правка может состоять из двух частей: бэкенд пробрасывает событие <code>WAREHOUSE_SCANNED</code> в мобильный API, а дизайнер добавляет на экран возврата понятную шкалу из 4 шагов с прогнозом даты зачисления. Так снимаются 45% лишних обращений в поддержку «Где мои деньги?».</p>

      <div class="accordion" id="mapTrapsAcc07">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Рисовать карту в одиночку без поддержки, логистики и инженеров</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Дизайнер знает только видимый интерфейс. Пока вы не посадите рядом бэкенд-разработчика и старшего оператора поддержки, вы не узнаете, что данные из складской системы синхронизируются раз в сутки ночью, а оператор вручную сверяет номера заказов в двух окнах. Совместная сборка за 90 минут даёт больше пользы, чем неделя одиночного рисования.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Смешивать текущее состояние (As-Is) и идеальное будущее (To-Be) на одной доске</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Сначала всегда фиксируйте честную, местами некрасивую реальность (As-Is) — с ручными таблицами, задержками и дублирующимися SMS. Только после того как все участники согласятся, где именно течёт процесс, делайте отдельную версию целевого состояния (To-Be).
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Делать карту «обо всём на свете» вместо одного сценария</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Попытка уложить весь жизненный цикл клиента от первого клика по рекламе до программы лояльности через 3 года превращает карту в простыню без деталей. Сужайте фокус до одного узкого места: «от получения бракованного товара до возврата денег» или «от регистрации до первого оплаченного заказа».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Бросить карту после презентации (эффект «кладбища стикеров»)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Каждая красная точка на Service Blueprint должна получить ссылку на конкретную задачу в Jira или Linear с ответственным и сроком. Раз в квартал команда открывает карту на 20 минут, отмечает закрытые разрывы и сверяет, упало ли число обращений в поддержку.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-07">Практическое задание: соберите Service Blueprint</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 07 · 40–50 минут</div>
        <h3 style="margin-top:0;">Постройте Service Blueprint процесса возврата или доставки с 4 слоями</h3>
        <p>Выберите реальный сервисный сценарий, в котором участвуют и интерфейс, и офлайн/бэкенд (возврат товара, отмена бронирования отеля, запись к врачу или вызов курьера). Откройте конспект (<kbd>N</kbd>) или FigJam и пройдите чек-лист ниже.</p>

        <ul class="checklist" data-checklist-id="l07-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выбран чёткий масштаб сценария (начальная и конечная точка пути, 4–6 этапов по горизонтали).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Заполнены все 4 слоя: действия клиента, Фронтстейдж, Бэкстейдж и поддерживающие системы/API.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>На карте явно обозначены Линия взаимодействия и Линия видимости.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Найдены минимум 3 точки разрыва (задержка статуса, ручная передача, потеря контекста между каналами) и указаны ориентировочные задержки по времени.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Каждый разрыв переведён в конкретную задачу для UI, бэкенда или процесса поддержки с одной метрикой проверки.</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice07">Открыть конспект для Service Blueprint</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-07">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 07</div>
            <div class="widget-subtitle">Проверьте умение выбирать нужную карту и находить корневые разрывы сервиса</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset07">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer07"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. User Flow vs Wireflow vs CJM vs Service Blueprint */
    const mapArtifacts07 = {
      userflow: {
        title: 'Task / User Flow — логика шагов и развилок внутри интерфейса',
        diagram: `
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; justify-content:center; padding:12px 6px;">
            <span style="padding:8px 12px; border-radius:8px; background:var(--surface); border:1px solid var(--border); font-size:12.5px; font-weight:650;">Карточка заказа</span>
            <span style="color:var(--text-muted);">→</span>
            <span style="padding:8px 12px; border-radius:8px; background:var(--accent-soft); border:1px solid var(--accent); font-size:12.5px; font-weight:650;">Прошло ≤ 14 дней?</span>
            <span style="color:var(--text-muted);">→ Да →</span>
            <span style="padding:8px 12px; border-radius:8px; background:var(--surface); border:1px solid var(--border); font-size:12.5px; font-weight:650;">Выбор причины + фото</span>
            <span style="color:var(--text-muted);">→</span>
            <span style="padding:8px 12px; border-radius:8px; background:var(--emerald-soft); border:1px solid var(--emerald); font-size:12.5px; font-weight:650;">QR-код для ПВЗ</span>
          </div>
          <div style="text-align:center; font-size:12px; color:var(--rose); margin-top:4px;">Ветка «Нет (&gt; 14 дней)» → экран правил гарантийного возврата</div>
        `,
        metrics: [
          { label: 'Главный вопрос', val: 'Куда ведёт клик?', sub: 'Логика ветвлений и ошибок' },
          { label: 'Время сборки', val: '30–90 мин', sub: 'Дизайнер + фронтенд/PM' },
          { label: 'Чего не видно', val: 'Склад и люди', sub: 'Нет эмоций и бэкстейджа' }
        ],
        verdict: '<strong>Когда выбирать:</strong> нужно быстро согласовать шаги, проверки прав и крайние развилки одного сценария до отрисовки детальных макетов.'
      },
      wireflow: {
        title: 'Wireflow — схема переходов прямо с мини-экранами',
        diagram: `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(135px, 1fr)); gap:10px; align-items:stretch;">
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:10px; font-size:11.5px;">
              <div class="mono" style="color:var(--accent); font-weight:700; margin-bottom:4px;">Экран 1</div>
              <div style="font-weight:700; margin-bottom:6px;">Выбор товара</div>
              <div style="height:8px; background:var(--bg-subtle); border-radius:3px; margin-bottom:4px;"></div>
              <div style="height:8px; width:70%; background:var(--bg-subtle); border-radius:3px; margin-bottom:8px;"></div>
              <div style="padding:4px 6px; border-radius:5px; background:var(--accent-soft); color:var(--accent); font-weight:700; text-align:center;">Оформить возврат</div>
            </div>
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:10px; font-size:11.5px;">
              <div class="mono" style="color:var(--accent); font-weight:700; margin-bottom:4px;">Экран 2</div>
              <div style="font-weight:700; margin-bottom:6px;">Причина + фото</div>
              <div style="padding:4px 6px; border:1px dashed var(--border-strong); border-radius:5px; text-align:center; margin-bottom:6px; color:var(--text-muted);">+ 2 фото брака</div>
              <div style="padding:4px 6px; border-radius:5px; background:var(--accent-soft); color:var(--accent); font-weight:700; text-align:center;">Выбрать ПВЗ</div>
            </div>
            <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:10px; padding:10px; font-size:11.5px;">
              <div class="mono" style="color:var(--emerald); font-weight:700; margin-bottom:4px;">Экран 3</div>
              <div style="font-weight:700; margin-bottom:6px;">QR + статус</div>
              <div style="height:26px; width:26px; margin:0 auto 6px; border:2px solid var(--text); border-radius:4px;"></div>
              <div style="text-align:center; color:var(--emerald); font-weight:700;">Покажите в ПВЗ</div>
            </div>
          </div>
        `,
        metrics: [
          { label: 'Главный вопрос', val: 'Что на экране?', sub: 'Связь UI-элемента с переходом' },
          { label: 'Время сборки', val: '2–4 часа', sub: 'Прямо в Figma на вайрфреймах' },
          { label: 'Сильная сторона', val: 'Передача в Dev', sub: 'Инженеры сразу видят состояния' }
        ],
        verdict: '<strong>Когда выбирать:</strong> идеальный рабочий формат в Figma для сложных мобильных и B2B-экранов, когда абстрактных прямоугольников User Flow уже мало.'
      },
      cjm: {
        title: 'Customer Journey Map — опыт клиента во времени, каналах и эмоциях',
        diagram: `
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px;">
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:9px; padding:10px; font-size:12px;">
              <div style="font-weight:750;">1. Нашёл брак</div>
              <div style="color:var(--text-muted); margin:4px 0;">Эмоция: досада</div>
              <div style="color:var(--text-secondary);">«Опять возиться с бумагами и почтой?»</div>
            </div>
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:9px; padding:10px; font-size:12px;">
              <div style="font-weight:750;">2. Сдал в ПВЗ</div>
              <div style="color:var(--emerald); margin:4px 0;">Эмоция: облегчение</div>
              <div style="color:var(--text-secondary);">«Приняли за 2 минуты по QR без чека»</div>
            </div>
            <div style="background:var(--rose-soft); border:1px solid var(--rose-border); border-radius:9px; padding:10px; font-size:12px;">
              <div style="font-weight:750; color:var(--rose);">3. 5 дней тишины</div>
              <div style="color:var(--rose); margin:4px 0;">Эмоция: тревога и злость</div>
              <div style="color:var(--text);">«Товар забрали, а денег нет. Пишу в чат!»</div>
            </div>
          </div>
        `,
        metrics: [
          { label: 'Главный вопрос', val: 'Что чувствует?', sub: 'Боль, ожидания и моменты истины' },
          { label: 'Время сборки', val: '1–3 дня', sub: 'На базе интервью, чатов и воронки' },
          { label: 'Чего не видно', val: 'Внутренняя кухня', sub: 'Не объясняет, почему склад молчит' }
        ],
        verdict: '<strong>Когда выбирать:</strong> нужно выровнять продукт, маркетинг и поддержку вокруг реальной боли клиента сквозь несколько дней и каналов.'
      },
      blueprint: {
        title: 'Service Blueprint — связка клиента с Фронтстейджем, Бэкстейджем и API',
        diagram: `
          <div style="display:flex; flex-direction:column; gap:6px; font-size:12.5px;">
            <div style="padding:8px 12px; border-radius:8px; background:var(--accent-soft); border:1px solid var(--accent-border);"><strong>Клиент:</strong> сдал куртку в ПВЗ, 4 дня видит в приложении «Ожидает отправки».</div>
            <div style="text-align:center; font-size:10.5px; color:var(--text-muted); font-family:var(--font-mono);">── Линия взаимодействия ──</div>
            <div style="padding:8px 12px; border-radius:8px; background:var(--surface); border:1px solid var(--border);"><strong>Фронтстейдж:</strong> приложение не обновляет статус; оператор чата не видит трек склада.</div>
            <div style="text-align:center; font-size:10.5px; color:var(--text-muted); font-family:var(--font-mono);">── Линия видимости ──</div>
            <div style="padding:8px 12px; border-radius:8px; background:var(--rose-soft); border:1px solid var(--rose-border); color:var(--text);"><strong>Бэкстейдж + Системы (разрыв!):</strong> склад принял коробку ещё вчера, но WMS шлёт файл выгрузки раз в 48 часов, а вебхук в мобильный API не подключён.</div>
          </div>
        `,
        metrics: [
          { label: 'Главный вопрос', val: 'Где сбой системы?', sub: 'Стык UI, сотрудников и сервисов' },
          { label: 'Время сборки', val: '2–5 дней', sub: 'Дизайн + PM + Бэкенд + Операции' },
          { label: 'Главная ценность', val: 'Корневые правки', sub: 'Чинит причину, а не текст баннера' }
        ],
        verdict: '<strong>Когда выбирать:</strong> в процессе участвуют несколько команд, офлайн-точки, поддержка, ручные согласования или асинхронные бэкенд-сервисы.'
      }
    };

    let activeMap07 = 'userflow';
    const mapPreview07 = rootEl.querySelector('#mapPreview07');
    const mapMetrics07 = rootEl.querySelector('#mapMetrics07');
    const mapVerdict07 = rootEl.querySelector('#mapVerdict07');
    const mapTabs07 = rootEl.querySelectorAll('#mapTabs07 [data-map]');

    function renderMapCompare07() {
      if (!mapPreview07 || !mapMetrics07 || !mapVerdict07) return;
      const cur = mapArtifacts07[activeMap07];
      mapPreview07.innerHTML = `
        <div style="font-weight:750; font-size:14.5px; margin-bottom:12px; color:var(--text);">${cur.title}</div>
        ${cur.diagram}
      `;
      mapMetrics07.innerHTML = cur.metrics
        .map(
          (m) => `
          <div class="metric-card">
            <div class="metric-card-label">${m.label}</div>
            <div class="metric-card-val" style="font-size:15.5px; color:var(--accent);">${m.val}</div>
            <div class="metric-card-sub">${m.sub}</div>
          </div>`
        )
        .join('');
      mapVerdict07.innerHTML = cur.verdict;
    }

    mapTabs07.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMap07 = btn.dataset.map;
        mapTabs07.forEach((b) => b.classList.toggle('active', b === btn));
        renderMapCompare07();
      });
    });
    renderMapCompare07();

    /* 2. Interactive Service Blueprint of Product Return */
    const bpStages07 = [
      '1. Заявка в приложении',
      '2. Сдача в ПВЗ / курьеру',
      '3. Приёмка на складе',
      '4. Проверка брака',
      '5. Возврат денег'
    ];

    const bpRows07 = [
      {
        key: 'customer',
        label: 'Клиент',
        badge: 'Действия и артефакты',
        cells: [
          {
            short: 'Ищет кнопку возврата, прикрепляет 2 фото брака',
            sla: '4–8 мин',
            isBreak: true,
            detail: 'Кнопка «Вернуть товар» спрятана в меню «•••» внутри старого заказа. 28% пользователей не находят её и сразу пишут в чат поддержки.',
            fix: 'Вынести явное действие «Вернуть или обменять» в карточку доставленного заказа на 14 дней.'
          },
          {
            short: 'Приносит куртку в ПВЗ и показывает QR-код',
            sla: '10 мин + дорога',
            isBreak: false,
            detail: 'Быстрый и спокойный шаг: не нужно печатать бумажное заявление и искать кассовый чек.',
            fix: 'Сохранить простоту и добавить на экран QR короткую памятку: «Пакет и бирка нужны, паспорт — нет».'
          },
          {
            short: 'Ждёт обновления статуса 3 дня — экран не меняется',
            sla: '72 часа тишины',
            isBreak: true,
            detail: 'Точка максимальной тревоги: товар уже отдан, а в приложении висит «Создана заявка». Клиент думает, что посылку потеряли, и звонит на горячую линию.',
            fix: 'Показать 4-шаговый трекер с датой сдачи в ПВЗ и прогнозом срока следующего шага.'
          },
          {
            short: 'Получает пуш «Возврат одобрен»',
            sla: '1–2 дня',
            isBreak: false,
            detail: 'После одобрения напряжение падает, но клиент не понимает, почему денег ещё нет на карте.',
            fix: 'Указать прямо в пуше и карточке: «Деньги отправлены в банк · зачисление до 18 мая (зависит от вашего банка)».'
          },
          {
            short: 'Проверяет выписку банка — сумма вернулась',
            sla: '1–3 рабочих дня',
            isBreak: false,
            detail: 'Финал пути (Момент истины). Если срок совпал с обещанным, доверие к магазину восстанавливается даже после брака.',
            fix: 'Прислать чек возврата на почту и короткий опрос в 1 тап, чтобы ловить сбои банков.'
          }
        ]
      },
      {
        key: 'frontstage',
        label: 'Фронтстейдж',
        badge: 'Видимый UI и люди',
        cells: [
          {
            short: 'Форма возврата в приложении с загрузкой фото',
            sla: 'Мгновенно',
            isBreak: false,
            detail: 'Форма требует обязательный комментарий на 20 символов и падает без объяснения, если фото в формате HEIC весит больше 5 МБ.',
            fix: 'Сжимать фото на клиенте автоматически и сделать текстовый комментарий необязательным при выборе типовой причины.'
          },
          {
            short: 'Сотрудник ПВЗ сканирует QR и выдаёт электронный акт',
            sla: '2 мин',
            isBreak: false,
            detail: 'Менеджер ПВЗ подтверждает приём в своём терминале, но у клиента статус обновляется не сразу.',
            fix: 'Отправлять мгновенный пуш «ПВЗ принял ваш возврат» сразу после сканирования штрихкода.'
          },
          {
            short: 'Оператор чата поддержки отвечает «Уточняем у склада»',
            sla: '18 мин ожидания',
            isBreak: true,
            detail: 'У оператора в CRM нет доступа к треку перемещения между ПВЗ и складом, поэтому он отвечает шаблонной отпиской и раздражает клиента ещё сильнее.',
            fix: 'Вывести в карточку заказа в админке поддержки таймлайн сканов ПВЗ и склада из логистической шины.'
          },
          {
            short: 'Статус в приложении меняется на «Одобрено»',
            sla: 'После смены статуса',
            isBreak: false,
            detail: 'Интерфейс наконец показывает зелёный бейдж, но не объясняет, на какую именно карту ушли деньги (особенно если оплата была через СБП или бонусами).',
            fix: 'Отобразить маску карты (•••• 4812) или способ возврата + разбивку «Рубли / Бонусы».'
          },
          {
            short: 'Электронный чек возврата в истории заказов',
            sla: 'Автоматически',
            isBreak: false,
            detail: 'Чек доступен для скачивания, но редко открывается, если деньги уже видны в банковском пуше.',
            fix: 'Подсветить номер платёжного поручения (RRN/ARN) для редких споров с банком.'
          }
        ]
      },
      {
        key: 'backstage',
        label: 'Бэкстейдж',
        badge: 'За линией видимости',
        cells: [
          {
            short: 'Создание заявки в OMS и резерв возвратной накладной',
            sla: '< 2 сек',
            isBreak: false,
            detail: 'Система управления заказами (OMS) регистрирует заявку и генерирует штрихкод возврата.',
            fix: 'Работает стабильно — достаточно логировать отказы валидации фото.'
          },
          {
            short: 'Консолидация возвратов в мешок и ночной забор курьером',
            sla: '12–24 часа',
            isBreak: false,
            detail: 'Коробка лежит в ПВЗ до вечерней машины. Это нормальный логистический цикл, но клиент о нём не знает.',
            fix: 'Объяснить этап в UI: «Принято в ПВЗ · едет на склад проверки».'
          },
          {
            short: 'Склад сканирует коробку в WMS, но статус не уходит в OMS',
            sla: 'Разрыв 24–48 ч',
            isBreak: true,
            detail: 'Главный системный разрыв процесса! Складская система (WMS) передаёт отчёт о приёмке пакетным файлом раз в двое суток, а не событием в реальном времени.',
            fix: 'Заменить пакетный обмен на событие в Kafka/вебхук сразу в момент приёмного скана на складе.'
          },
          {
            short: 'Инспектор качества сверяет фото брака с товаром',
            sla: '4–16 часов',
            isBreak: false,
            detail: 'Для недорогих товаров до 2 000 ₽ ручная проверка дороже самой вещи, но правило действует для всех подряд.',
            fix: 'Ввести автоодобрение возврата в момент сдачи в ПВЗ для надёжных клиентов с высоким рейтингом выкупа.'
          },
          {
            short: 'Реестр возвратов закрывается в бухгалтерии',
            sla: 'Раз в сутки',
            isBreak: false,
            detail: 'Бухгалтерия сверяет реестр с банком-эквайером и закрывает проводку.',
            fix: 'Автоматическая сверка по ID транзакции без ручного участия оператора.'
          }
        ]
      },
      {
        key: 'support',
        label: 'Системы и API',
        badge: 'Поддержка процесса',
        cells: [
          {
            short: 'Mobile API + S3-хранилище фотографий',
            sla: '99.9% uptime',
            isBreak: false,
            detail: 'Принимает фото и создаёт сущность возврата. Лимит 5 МБ без клиентского ресайза создаёт ложные ошибки на новых смартфонах.',
            fix: 'Увеличить лимит и сжимать фото перед отправкой.'
          },
          {
            short: 'Терминал ПВЗ ↔ Сервис логистики',
            sla: 'Онлайн',
            isBreak: false,
            detail: 'Событие приёмки в ПВЗ уже фиксируется в базе логистики, но не подписано на уведомления клиенту.',
            fix: 'Подписать сервис нотификаций на событие «Принято в ПВЗ».'
          },
          {
            short: 'Устаревший ночной импорт WMS → OMS (CSV-выгрузка)',
            sla: 'Задержка до 48 ч',
            isBreak: true,
            detail: 'Технический долг: из-за ночной выгрузки два дня все видят устаревший статус, а поддержка тонет в однотипных чатах.',
            fix: 'Внедрить событийную интеграцию WMS → OMS (окупится за 2 месяца за счёт снижения нагрузки на колл-центр).'
          },
          {
            short: 'Платёжный шлюз: команда Refund в эквайринг',
            sla: '1–5 сек',
            isBreak: false,
            detail: 'Шлюз мгновенно отправляет команду возврата, если нет частичной оплаты сертификатом + картой.',
            fix: 'Добавить чёткую обработку смешанных оплат (карта + баллы) без ручного тикета.'
          },
          {
            short: 'Банк-эмитент клиента (клиринг)',
            sla: '1–3 дня (вне контроля)',
            isBreak: false,
            detail: 'Магазин не управляет скоростью зачисления внутри банка клиента, но может управлять ожиданиями.',
            fix: 'Честно предупреждать о сроке банка и давать RRN-код транзакции в интерфейсе.'
          }
        ]
      }
    ];

    let activeBpLayer07 = 'all';
    let showBpBreaks07 = false;
    let selectedBpCell07 = { row: 2, col: 2 };

    const bpGridCanvas07 = rootEl.querySelector('#bpGridCanvas07');
    const bpCellDetail07 = rootEl.querySelector('#bpCellDetail07');
    const bpMetrics07 = rootEl.querySelector('#bpMetrics07');
    const bpFilterBtns07 = rootEl.querySelectorAll('#bpLayerFilters07 [data-layer]');
    const bpBreaksToggle07 = rootEl.querySelector('#bpBreaksToggle07');

    function renderBlueprint07() {
      if (!bpGridCanvas07 || !bpCellDetail07 || !bpMetrics07) return;

      const visibleRows = bpRows07
        .map((r, rIdx) => ({ ...r, origIdx: rIdx }))
        .filter((r) => activeBpLayer07 === 'all' || r.key === activeBpLayer07);

      const headerCols = bpStages07
        .map((st) => `<th style="min-width:138px; font-size:11.5px; padding:8px 9px; background:var(--bg-subtle); border:1px solid var(--border); text-align:left;">${st}</th>`)
        .join('');

      const rowsHtml = visibleRows
        .map((row) => {
          const lineSep =
            activeBpLayer07 === 'all' && (row.key === 'frontstage' || row.key === 'backstage' || row.key === 'support')
              ? `<tr><td colspan="6" style="padding:3px 8px; font-family:var(--font-mono); font-size:10.5px; color:var(--accent); background:var(--accent-soft); border:1px dashed var(--accent-border); text-align:center;">${
                  row.key === 'frontstage'
                    ? '── Линия взаимодействия (Line of Interaction) ──'
                    : row.key === 'backstage'
                    ? '── Линия видимости (Line of Visibility) ──'
                    : '── Линия внутренних систем (Line of Internal Interaction) ──'
                }</td></tr>`
              : '';

          const cellsHtml = row.cells
            .map((cell, cIdx) => {
              const isSelected = selectedBpCell07.row === row.origIdx && selectedBpCell07.col === cIdx;
              const highlightBreak = showBpBreaks07 && cell.isBreak;
              let bg = 'var(--surface)';
              let border = '1px solid var(--border)';
              if (highlightBreak) {
                bg = 'var(--rose-soft)';
                border = '2px solid var(--rose)';
              }
              if (isSelected) {
                border = '2px solid var(--accent)';
                if (!highlightBreak) bg = 'var(--accent-soft)';
              }
              return `
                <td style="padding:4px; border:1px solid var(--border); vertical-align:top; background:transparent;">
                  <button type="button" data-bpr="${row.origIdx}" data-bpc="${cIdx}" style="width:100%; min-height:76px; text-align:left; padding:8px 9px; border-radius:7px; border:${border}; background:${bg}; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; gap:6px; transition:all 0.14s;">
                    <span style="font-size:12px; line-height:1.35; color:var(--text); font-weight:${isSelected ? '700' : '500'};">${cell.short}</span>
                    <span style="display:flex; align-items:center; justify-content:space-between; gap:4px; font-family:var(--font-mono); font-size:10px; color:${cell.isBreak ? 'var(--rose)' : 'var(--text-muted)'};">
                      <span>${cell.sla}</span>
                      ${cell.isBreak ? '<strong style="color:var(--rose);">● Разрыв</strong>' : ''}
                    </span>
                  </button>
                </td>
              `;
            })
            .join('');

          return `
            ${lineSep}
            <tr>
              <th style="min-width:118px; padding:8px 9px; background:var(--bg-subtle); border:1px solid var(--border); text-align:left; vertical-align:top;">
                <div style="font-size:12.5px; font-weight:750; color:var(--text);">${row.label}</div>
                <div style="font-size:10.5px; font-weight:500; color:var(--text-muted); margin-top:2px;">${row.badge}</div>
              </th>
              ${cellsHtml}
            </tr>
          `;
        })
        .join('');

      bpGridCanvas07.innerHTML = `
        <table style="width:100%; border-collapse:collapse; margin:0; font-size:12px;">
          <thead>
            <tr>
              <th style="min-width:118px; padding:8px 9px; background:var(--bg-subtle); border:1px solid var(--border); text-align:left;">Слой / Этап</th>
              ${headerCols}
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      const curRow = bpRows07[selectedBpCell07.row];
      const curCell = curRow.cells[selectedBpCell07.col];

      bpCellDetail07.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="font-size:15px;">${curRow.label} · ${bpStages07[selectedBpCell07.col]}</strong>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <span class="badge">Время/SLA: ${curCell.sla}</span>
            <span class="badge ${curCell.isBreak ? 'badge-rose' : 'badge-emerald'}">${curCell.isBreak ? 'Точка разрыва' : 'Штатный шаг'}</span>
          </div>
        </div>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Что реально происходит:</strong> <span style="color:var(--text-secondary);">${curCell.detail}</span></p>
        <p style="margin:0; font-size:14px;"><strong>Как починить (UI + процесс):</strong> <span style="color:var(--emerald); font-weight:600;">${curCell.fix}</span></p>
      `;

      const totalBreaks = bpRows07.reduce((acc, r) => acc + r.cells.filter((c) => c.isBreak).length, 0);
      bpMetrics07.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Точек разрыва на карте</div>
          <div class="metric-card-val" style="color:var(--rose);">${totalBreaks}</div>
          <div class="metric-card-sub">Из них 2 — за линией видимости</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Цикл возврата (As-Is)</div>
          <div class="metric-card-val" style="color:var(--amber);">6–9 дней</div>
          <div class="metric-card-sub">До 48 ч теряется на выгрузке WMS</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Эффект системной правки</div>
          <div class="metric-card-val" style="color:var(--emerald);">−45% чатов</div>
          <div class="metric-card-sub">Прогноз снижения тикетов «Где деньги?»</div>
        </div>
      `;

      bpGridCanvas07.querySelectorAll('button[data-bpr]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedBpCell07 = { row: Number(btn.dataset.bpr), col: Number(btn.dataset.bpc) };
          renderBlueprint07();
        });
      });
    }

    bpFilterBtns07.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBpLayer07 = btn.dataset.layer;
        bpFilterBtns07.forEach((b) => b.classList.toggle('active', b === btn));
        renderBlueprint07();
      });
    });

    if (bpBreaksToggle07) {
      bpBreaksToggle07.addEventListener('click', () => {
        showBpBreaks07 = !showBpBreaks07;
        bpBreaksToggle07.classList.toggle('active', showBpBreaks07);
        bpBreaksToggle07.textContent = showBpBreaks07 ? 'Точки разрыва: вкл' : 'Точки разрыва: выкл';
        renderBlueprint07();
      });
    }
    renderBlueprint07();

    /* 3. Accordions & Checklists */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    const notesBtn07 = rootEl.querySelector('#openNotesFromPractice07');
    if (notesBtn07) {
      notesBtn07.addEventListener('click', () => helpers.openNotes());
    }

    /* 4. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer07'),
      rootEl.querySelector('#quizReset07'),
      [
        {
          q: '1. Команде нужно продумать ветвления экрана сброса пароля (верный код, просроченный код, 5 неверных попыток, нет доступа к почте). Какой артефакт выбрать?',
          options: [
            'Полный Service Blueprint на 10 отделов компании',
            'User Flow или Wireflow с разбором всех веток и крайних состояний',
            'Customer Journey Map за весь год жизни клиента',
            'Демографическую персону пользователя'
          ],
          answer: 1,
          explanation: 'Для одного интерфейсного сценария с логикой ветвлений лучше всего подходит User Flow или Wireflow — быстро, наглядно и сразу полезно разработчикам.'
        },
        {
          q: '2. В сервисе доставки 40% звонков в поддержку — вопрос «Где мой возврат?», хотя интерфейс заявки на возврат сделан чисто и без ошибок. Какой инструмент поможет найти корневую причину?',
          options: [
            'Смена цветовой палитры кнопки возврата',
            'Service Blueprint, связывающий экран клиента с ПВЗ, складом (WMS), поддержкой и шиной статусов',
            'Карточная сортировка верхнего меню сайта',
            'Увеличение кегля заголовка на экране заказов'
          ],
          answer: 1,
          explanation: 'Проблема лежит за линией видимости — на стыке склада, API и CRM поддержки. Только Service Blueprint покажет задержку передачи статусов между системами.'
        },
        {
          q: '3. Что отделяет Линия видимости (Line of Visibility) в Service Blueprint?',
          options: [
            'Платную версию приложения от бесплатной',
            'То, что видит и с чем контактирует клиент (Фронтстейдж), от внутренних действий сотрудников за кулисами (Бэкстейдж)',
            'Мобильную версию сайта от десктопной',
            'Первый экран сайта от блока ниже сгиба'
          ],
          answer: 1,
          explanation: 'Линия видимости показывает границу восприятия клиента: всё выше неё человек видит глазами, а всё ниже происходит скрыто (склад, проверка, бухгалтерия).'
        },
        {
          q: '4. Дизайнер нарисовал красивую CJM за вечер в одиночку, опираясь на собственные предположения, и принёс её на планирование квартала. В чём главный риск?',
          options: [
            'Слишком мало декоративных иллюстраций на доске',
            'Это карта допущений (Assumption Map), а не реальный опыт клиентов — приоритеты квартала могут оказаться полностью мимо реальных болей',
            'CJM вообще нельзя собирать в FigJam или Miro',
            'На карте должно быть минимум 25 этапов'
          ],
          answer: 1,
          explanation: 'Без опоры на аналитику, тикеты поддержки и живые интервью CJM закрепляет иллюзии команды вместо реального поведения клиентов.'
        },
        {
          q: '5. Почему в Service Blueprint нельзя смешивать текущее состояние (As-Is) и идеальное будущее (To-Be) на одной схеме?',
          options: [
            'Потому что не хватит цветов стикеров',
            'Потому что команда перестанет видеть, какие разрывы и ручные костыли реально работают сегодня, и не сможет оценить объём изменений',
            'Потому что разработчики читают только схемы To-Be',
            'Запрещено методологией NN/g без исключений'
          ],
          answer: 1,
          explanation: 'Сначала все участники должны договориться о честной картине текущих сбоев (As-Is), и только потом проектировать целевой процесс (To-Be).'
        },
        {
          q: '6. Какой признак говорит о том, что проведённый Service Blueprint реально принёс пользу продукту?',
          options: [
            'Карта получила 20 реакций-огоньков в рабочем чате',
            'Каждая найденная точка разрыва превратилась в конкретные задачи в бэклоге дизайна, бэкенда и поддержки с измеримой метрикой снижения сбоев',
            'Её распечатали на стене в переговорке',
            'На карте заполнено больше 150 стикеров'
          ],
          answer: 1,
          explanation: 'Ценность любой карты измеряется не красотой доски, а тем, сколько системных разрывов команда закрыла в продакшене и как сдвинулись метрики.'
        }
      ]
    );
  }
};
