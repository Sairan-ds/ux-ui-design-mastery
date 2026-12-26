window.UX_LESSONS['50-prioritization-and-scope-cutting'] = {
  lead: 'Умение вовремя отрезать две трети требований экономит кварталы разработки и спасает гипотезы от провала на релизе. Разбираем, почему скоринг RICE часто превращается в самообман, как работает Cost of Delay (CD3) и как сжать трёхмесячное ТЗ в двухнедельный вертикальный срез.',
  html: `
    <section class="lesson-section">
      <h2 id="why-rice-breaks-50">Почему RICE ломается и превращается в театр формул</h2>
      <p>Формула RICE (<code>Reach × Impact × Confidence / Effort</code>) выглядит строгой и объективной, пока таблица не доходит до живого квартального планирования. Через полчаса споров происходит предсказуемое: владелец любимой инициативы ставит Impact = 3 вместо 1, поднимает Confidence с 50% до 80% («мы же все чувствуем, что клиентам надо») и занижает Effort вдвое, забывая про миграцию базы и крайние состояния. Итоговый балл взлетает в шесть раз, хотя реальная ценность задачи не изменилась.</p>
      <p>Вторая слабость RICE — слепота ко времени. У двух задач может быть одинаковый Reach и одинаковый Impact, но первую нужно выпустить до сезонной распродажи или вступления закона в силу через 6 недель, а вторую можно спокойно сдвинуть на следующий квартал без потери денег. Классический RICE этого не видит, потому что в формуле нет цены ожидания.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Фреймворк</th>
              <th>Как принимает решение</th>
              <th>Сильная сторона</th>
              <th>Где начинает врать</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>RICE</strong></td>
              <td>(Reach × Impact × Confidence) / Effort</td>
              <td>Дисциплинирует сравнивать мелкие доработки с большим охватом</td>
              <td>Субъективный Impact (0.25–3) легко подкрутить под хотелку; нет фактора срочности</td>
            </tr>
            <tr>
              <td><strong>ICE</strong></td>
              <td>Impact × Confidence × Ease (1–10)</td>
              <td>Быстрая сортировка 30 сырых гипотез на брейншторме</td>
              <td>Все три числа — чистая интуиция; большие рискованные ставки проигрывают мелкой косметике</td>
            </tr>
            <tr>
              <td><strong>Cost of Delay (CD3)</strong></td>
              <td>Цена задержки в неделю / Длительность</td>
              <td>Переводит спор в деньги и время, оптимизирует поток прибыли</td>
              <td>Требует реальных цифр по выручке, оттоку или штрафам — нельзя заполнять «с потолка»</td>
            </tr>
            <tr>
              <td><strong>Appetite (Shape Up)</strong></td>
              <td>Фиксируем бюджет времени (2 или 6 недель) и вписываем скоуп</td>
              <td>Не даёт задаче раздуваться бесконечно, принуждает резать лишнее</td>
              <td>Плохо работает для задач с жёстким внешним ТЗ или обязательной сертификацией</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>На уровне Staff+ матрица приоритетов нужна для проявления разногласий, а не для механической сортировки строк. Если инженер оценивает Confidence в 30%, а продакт — в 90%, главная польза встречи — выяснить, каких данных не хватает, чтобы сблизить оценки, а не усреднить их до 60%.</p>
    </section>

    <section class="lesson-section">
      <h2 id="cost-of-delay-cd3-50">Cost of Delay и CD3: математика цены промедления</h2>
      <p>Дон Райнертсен в книге <em>The Principles of Product Development Flow</em> сформулировал жёсткое правило: если вы собираетесь измерять в разработке только одну величину, измеряйте <strong>Cost of Delay (цену задержки)</strong> — сколько денег или ценности бизнес теряет за каждую неделю, пока фича ещё не в продакшене.</p>
      <p>Когда известна цена задержки, приоритет задаёт индекс <strong>CD3 (Cost of Delay Divided by Duration)</strong>, известный в масштабируемой разработке как WSJF. Представьте две независимые задачи для одной команды:</p>
      <ul>
        <li><strong>Фича A (большой конструктор отчётов):</strong> принесёт $20 000 в месяц, разработка займёт 12 недель (3 месяца). Индекс CD3 = 20 / 3 = <strong>6.7</strong>.</li>
        <li><strong>Фича B (быстрое исправление сбоя оплаты):</strong> принесёт $15 000 в месяц, разработка займёт 3 недели (0.75 месяца). Индекс CD3 = 15 / 0.75 = <strong>20.0</strong>.</li>
      </ul>
      <p>Если делать первой «более крупную» Фичу A, бизнес 3 месяца ждёт, теряя за это время $45 000 на отложенной Фиче B. Если выпустить сначала короткую Фичу B с высоким CD3, через 3 недели она уже начинает приносить деньги, и за время разработки Фичи A компания теряет на ожидании A только $15 000 — чистый выигрыш от одного изменения порядка составил <strong>$30 000</strong>.</p>

      <div class="callout callout-note">
        <div class="callout-title">Четыре профиля срочности Cost of Delay</div>
        <p style="margin-bottom:6px;"><strong>1. Стандартный (линейный):</strong> каждую неделю теряем примерно одинаковую сумму (новая фича монетизации).</p>
        <p style="margin-bottom:6px;"><strong>2. Жёсткая дата (Fixed Date):</strong> задержка почти бесплатна до дедлайна (закон, Чёрная пятница, контракт), а после даты потери скачут вертикально.</p>
        <p style="margin-bottom:6px;"><strong>3. Экстренный (Expedite):</strong> критический баг или дыра в чекауте — кровотечение идёт прямо сейчас, задача обгоняет всю очередь.</p>
        <p style="margin-bottom:0;"><strong>4. Отложенный (Intangible):</strong> техдолг и устаревшая дизайн-система — сегодня потери малы, но через полгода скорость всех команд упадёт вдвое.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="vertical-slice-svg-50">Вертикальный срез против горизонтальных слоёв</h2>
      <p>Частая ошибка при попытке «сократить скоуп» — резать задачу горизонтально: в первом месяце нарисовать идеальный дизайн всех 14 экранов, во втором собрать весь бэкенд и админку, в третьем — интеграции и тестирование. На 10-й неделе ценность для пользователя всё ещё равна нулю, а любая ошибочная гипотеза вскрывается только после того, как потрачен весь бюджет.</p>
      <p><strong>Вертикальный срез (Vertical Slice)</strong> проходит через все слои — интерфейс, логику, данные и аналитику — но покрывает один узкий, законченный сценарий. Вместо трёхмесячного монолита команда выкатывает рабочую проверку ценности за 2 недели. Нажимайте на этапы схемы ниже, чтобы сравнить риск и скорость получения обратной связи.</p>

      <div class="widget-card" id="sliceFlow50">
        <div class="widget-header">
          <div>
            <div class="widget-title">Горизонтальные слои vs Вертикальные срезы (12 недель)</div>
            <div class="widget-subtitle">Кликните по любому блоку, чтобы сравнить накопленную ценность и снятый риск</div>
          </div>
          <span class="badge badge-accent" id="sliceActiveBadge50">Вертикальный срез 1</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" style="padding:16px; overflow-x:auto;">
            <svg id="sliceSvg50" viewBox="0 0 820 230" width="100%" style="display:block; min-width:620px; height:auto;" role="img" aria-label="Сравнение горизонтальной и вертикальной поставки">
              <defs>
                <marker id="ux50Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"></path>
                </marker>
              </defs>

              <!-- Track labels -->
              <text x="14" y="24" font-size="11.5" font-weight="700" fill="var(--rose)">ГОРИЗОНТАЛЬНАЯ ПОСТАВКА (ценность только в конце)</text>
              <text x="14" y="136" font-size="11.5" font-weight="700" fill="var(--emerald)">ВЕРТИКАЛЬНЫЕ СРЕЗЫ (проверка ценности со 2-й недели)</text>

              <!-- Top arrows -->
              <line x1="204" y1="68" x2="244" y2="68" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>
              <line x1="444" y1="68" x2="484" y2="68" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>
              <line x1="684" y1="68" x2="714" y2="68" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>

              <!-- Bottom arrows -->
              <line x1="204" y1="180" x2="244" y2="180" stroke="var(--emerald)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>
              <line x1="444" y1="180" x2="484" y2="180" stroke="var(--emerald)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>
              <line x1="684" y1="180" x2="714" y2="180" stroke="var(--emerald)" stroke-width="2" marker-end="url(#ux50Arrow)"></line>

              <!-- Horizontal Track Nodes -->
              <g class="slice-svg-node" data-snode="h1" style="cursor:pointer;">
                <rect x="14" y="38" width="188" height="60" rx="10" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="1.8"></rect>
                <text x="108" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--rose)">Нед. 1–4 · Полный UX/UI</text>
                <text x="108" y="82" text-anchor="middle" font-size="11" fill="var(--text-secondary)">14 экранов, 0 строк в проде</text>
              </g>
              <g class="slice-svg-node" data-snode="h2" style="cursor:pointer;">
                <rect x="248" y="38" width="194" height="60" rx="10" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="1.8"></rect>
                <text x="345" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--rose)">Нед. 5–9 · Весь бэкенд</text>
                <text x="345" y="82" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Роли, API, админка · 0 юзеров</text>
              </g>
              <g class="slice-svg-node" data-snode="h3" style="cursor:pointer;">
                <rect x="488" y="38" width="194" height="60" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"></rect>
                <text x="585" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--amber)">Нед. 10–12 · Стыковка и QA</text>
                <text x="585" y="82" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Поздние правки, срыв срока</text>
              </g>
              <g class="slice-svg-node" data-snode="h4" style="cursor:pointer;">
                <rect x="718" y="38" width="88" height="60" rx="10" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.8"></rect>
                <text x="762" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">Релиз</text>
                <text x="762" y="82" text-anchor="middle" font-size="10.5" fill="var(--rose)">12-я нед.</text>
              </g>

              <!-- Vertical Slice Track Nodes -->
              <g class="slice-svg-node" data-snode="v1" style="cursor:pointer;">
                <rect x="14" y="150" width="188" height="60" rx="10" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="3"></rect>
                <text x="108" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--emerald)">Срез 1 (Нед. 1–2) · MVP</text>
                <text x="108" y="194" text-anchor="middle" font-size="11" fill="var(--text-secondary)">1 сценарий в проде → данные</text>
              </g>
              <g class="slice-svg-node" data-snode="v2" style="cursor:pointer;">
                <rect x="248" y="150" width="194" height="60" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"></rect>
                <text x="345" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">Срез 2 (Нед. 3–5) · Расширение</text>
                <text x="345" y="194" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Доделываем то, что реально просят</text>
              </g>
              <g class="slice-svg-node" data-snode="v3" style="cursor:pointer;">
                <rect x="488" y="150" width="194" height="60" rx="10" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.8"></rect>
                <text x="585" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--violet)">Срез 3 (Нед. 6–8) · Масштаб</text>
                <text x="585" y="194" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Автоматизация и роли по спросу</text>
              </g>
              <g class="slice-svg-node" data-snode="v4" style="cursor:pointer;">
                <rect x="718" y="150" width="88" height="60" rx="10" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8"></rect>
                <text x="762" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="var(--emerald)">Пивот /</text>
                <text x="762" y="194" text-anchor="middle" font-size="10.5" fill="var(--emerald)">Стоп рано</text>
              </g>
            </svg>
          </div>
          <div id="sliceDetail50" class="timeline-detail" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="scope-cutting-simulator-50">Симулятор резки скоупа и Cost of Delay (MVP в 3× дешевле ТЗ)</h2>
      <p>Потренируйтесь резать раздутое ТЗ до рабочего вертикального среза. Выберите один из трёх реальных проектов, настройте цену задержки и включайте или отключайте слои скоупа. Задача — удержать не меньше 70% проверяемой ценности, сократив срок в 2.5–3× и подняв индекс CD3.</p>

      <div class="widget-card" id="scopeSim50">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор резки скоупа и CD3</div>
            <div class="widget-subtitle">Отключайте необязательные слои и смотрите, как меняются срок, риск и упущенная выгода</div>
          </div>
          <span class="badge badge-emerald" id="scopeVerdictBadge50">Сильный MVP</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="scopePresets50" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-spreset="b2b-reports">B2B-отчёты для клиентов</button>
            <button type="button" class="pill-toggle" data-spreset="ai-support">AI-черновики в саппорте</button>
            <button type="button" class="pill-toggle" data-spreset="checkout-bnpl">Чекаут с рассрочкой</button>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Cost of Delay (цена задержки / мес)</span><span class="control-value" id="scopeCodVal50">$40 тыс.</span></div>
              <input type="range" id="scopeCodRange50" min="5" max="120" step="5" value="40" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Коэффициент сложности интеграций</span><span class="control-value" id="scopeMultVal50">1.0×</span></div>
              <input type="range" id="scopeMultRange50" min="0.7" max="1.8" step="0.1" value="1.0" />
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
            <span style="font-size:13px; font-weight:700; color:var(--text-secondary);">Слои скоупа в ТЗ (кликайте, чтобы оставить или отложить в V2)</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-sm btn-secondary" id="scopeCutMvpBtn50">Срезать до MVP</button>
              <button type="button" class="btn btn-sm btn-secondary" id="scopeSelectAllBtn50">Включить всё ТЗ</button>
            </div>
          </div>

          <div id="scopeLayers50" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px; margin-bottom:16px;"></div>

          <div class="metrics-strip" id="scopeMetrics50" style="margin-top:0;"></div>
          <div id="scopeVerdictText50" class="level-verdict" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="one-way-two-way-doors-50">One-way vs Two-way doors и как говорить «нет» лишнему скоупу</h2>
      <p>Джефф Безос разделил продуктовые решения на два типа: <strong>односторонние двери (Type 1 / One-way doors)</strong> и <strong>двусторонние двери (Type 2 / Two-way doors)</strong>. Через одностороннюю дверь почти невозможно вернуться без больших потерь — сюда относятся модель данных биллинга, публичный API для партнёров, политика приватности и базовая информационная архитектура. Такие решения требуют глубокой проработки и RFC до написания кода.</p>
      <p>Двусторонние двери — 80% повседневных задач: формулировки онбординга, раскладка фильтров, формат экспорта, внешний вид второстепенных виджетов, внутренняя админка. Если решение оказалось неудачным, его откатывают за день. Главная причина торможения крупных команд — привычка обсуждать двусторонние двери по регламенту односторонних, тратя недели на полировку гипотезы, которую проще проверить на 10% трафика.</p>

      <h3>Как отказывать лишнему скоупу без конфликта</h3>
      <p>Слово «нет» редко работает в вакууме: стейкхолдер слышит, что его боль проигнорировали. Сильная позиция Staff+ — переводить разговор из «можно / нельзя» в <strong>явный обмен (trade-off)</strong> с ценой во времени и деньгах. Вместо «мы не успеем сделать конструктор ролей» говорите: «Конструктор ролей добавляет 5 недель и сдвигает запуск с 15 мая на 20 июня — это $50 000 упущенной выручки по Cost of Delay. Предлагаю запустить с двумя фиксированными ролями 15 мая, а гранулярные права взять в V2, как только подключим первых 15 корпоративных клиентов».</p>

      <div class="accordion" id="pushbackAcc50">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Возражение 1. «Клиенты без этого функционала вообще не купят»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Ответ Staff+:</strong> «Давайте проверим это на конкретном списке из 5–10 целевых клиентов до написания кода. Если дадим им рабочий базовый сценарий уже через 2 недели и покажем прототип расширенной версии, увидим, сколько сделок реально упёрлось в эту функцию, а сколько готово платить сразу».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Возражение 2. «Давайте сразу сделаем идеально, потом никогда не вернёмся»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Ответ Staff+:</strong> «Если мы не вернёмся к этой фиче после релиза, значит, она оказалась не так важна — и мы только что сэкономили 8 недель команды. А если по ней пойдёт трафик и выручка, бизнес сам выделит следующий спринт на развитие. При этом односторонние решения (схему БД и права доступа) мы заложим чисто сразу».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Возражение 3. «У конкурента всё это уже есть, мы будем выглядеть бедно»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Ответ Staff+:</strong> «Конкурент копил эти экраны четыре года, и 60% из них используют меньше 5% его базы. Если копировать весь чек-лист, мы выйдем на рынок через полгода без преимущества. Давайте за 2 недели сделаем главный сценарий вдвое быстрее и удобнее конкурента, а остальное доберём по запросам живых пользователей».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Возражение 4. «Но этот пункт уже вписали в квартальный план и ТЗ»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Ответ Staff+:</strong> «Цель квартального плана — бизнес-результат, а не закрытие списка пунктов. Вот два варианта на выбор: Вариант A — весь скоуп к концу квартала с риском не успеть замерить эффект; Вариант B — вертикальный срез через 2 недели, первые цифры через месяц и осознанное решение по оставшейся части. Какой риск для бизнеса предпочтительнее?»
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-50">Практическое задание: сожмите 3-месячную задачу в 2-недельный срез</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 50 · 40 минут</div>
        <h3 style="margin-top:0;">Подготовьте предложение по резке скоупа с расчётом Cost of Delay</h3>
        <p>Возьмите крупную задачу из текущего бэклога (или любой проект из симулятора выше) и оформите одностраничную записку по переводу её в вертикальный срез. Запишите расчёт в конспект урока.</p>
        <ul class="checklist" data-checklist-id="l50-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Оценили Cost of Delay в деньгах или ключевой метрике за месяц простоя и посчитали CD3 для полного ТЗ и для MVP.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Отделили One-way doors (что нельзя потом дёшево переделать) от Two-way doors (что безопасно упростить в V1).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Собрали вертикальный срез сроком до 2–3 недель, который проходит весь путь пользователя от входа до ценности.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Вынесли минимум 4 пункта в явную секцию «Не входит в V1 (Parking Lot)» с условием возврата к ним в V2.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Сформулировали аргумент для стейкхолдера через явный trade-off «срок ↔ упущенная выгода».</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-secondary" id="practiceNotesBtn">Открыть конспект и оформить срез</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-50">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по приоритизации, CD3 и резке скоупа</div>
            <div class="widget-subtitle">Проверьте умение отсекать лишнее и защищать быструю поставку ценности</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset50">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer50"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="references-50">Первоисточники и литература</h2>
      <ul>
        <li><strong>Donald G. Reinertsen</strong> — <em>The Principles of Product Development Flow</em> — фундаментальная работа по Cost of Delay, CD3/WSJF и управлению очередями разработки.</li>
        <li><strong>Jeff Patton</strong> — <em>User Story Mapping</em> — практическая техника нарезки продукта на вертикальные релизы вместо горизонтальных слоёв.</li>
        <li><strong>Ryan Singer (Basecamp)</strong> — <em>Shape Up: Stop Running in Circles and Ship Work that Matters</em> — концепция фиксированного «аппетита» (appetite) и гибкого скоупа.</li>
        <li><strong>Jeff Bezos</strong> — <em>1997 &amp; 2015 Amazon Shareholder Letters</em> — первоисточник фреймворка Type 1 / Type 2 (One-way vs Two-way doors).</li>
      </ul>
    </section>
  `,
  mount(rootEl, helpers) {
    function pluralRu(n, one, few, many) {
      const abs = Math.abs(Math.floor(n));
      const mod10 = abs % 10;
      const mod100 = abs % 100;
      if (mod10 === 1 && mod100 !== 11) return one;
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
      return many;
    }

    function fmtWeeks(w) {
      const rounded = Math.round(w * 10) / 10;
      if (Math.abs(rounded - Math.round(rounded)) < 0.05) {
        const whole = Math.round(rounded);
        return `${whole} ${pluralRu(whole, 'неделя', 'недели', 'недель')}`;
      }
      return `${rounded.toFixed(1)} нед.`;
    }

    /* 1. Interactive SVG Vertical vs Horizontal Slice Diagram */
    const sliceNodes = {
      h1: {
        badge: 'Горизонтальный слой 1',
        title: 'Недели 1–4: полная отрисовка 14 экранов и состояний',
        value: '0% ценности в продакшене',
        detail: 'Команда тратит месяц на детальную проработку фильтров, настроек и ролей, ещё не проверив, нужен ли клиентам сам сценарий. Любое изменение гипотезы обесценивает большую часть макетов.'
      },
      h2: {
        badge: 'Горизонтальный слой 2',
        title: 'Недели 5–9: разработка всего бэкенда и внутренней админки',
        value: '0% ценности, максимальный объём замороженного кода',
        detail: 'Бэкенд строится под идеальное ТЗ. Обратной связи от реальных пользователей по-прежнему нет, а интеграционные расхождения с фронтендом копятся до самого конца.'
      },
      h3: {
        badge: 'Горизонтальный слой 3',
        title: 'Недели 10–12: интеграция слоёв и авральное тестирование',
        value: 'Высокий риск срыва сроков и скрытых багов',
        detail: 'Когда UI, API и база наконец соединяются, всплывают краевые случаи. Команда либо срывает дедлайн, либо в панике выкидывает качество в последнюю ночь.'
      },
      h4: {
        badge: 'Поздний релиз',
        title: '12-я неделя: первый контакт с живыми пользователями',
        value: 'Вся ставка проверяется только после 100% затрат',
        detail: 'Если гипотеза не сработала (а в продуктах не взлетает больше половины идей), потеряны все 3 месяца и накопленный Cost of Delay.'
      },
      v1: {
        badge: 'Вертикальный срез 1',
        title: 'Недели 1–2: сквозной рабочий MVP в продакшене',
        value: '70–80% проверяемой ценности за 15–20% бюджета',
        detail: 'Один главный сценарий от входа до результата с реальной аналитикой. Вместо UI-админки — конфиг или ручная операция, вместо 12 ролей — одна. Уже на 14-й день видны живые цифры.'
      },
      v2: {
        badge: 'Вертикальный срез 2',
        title: 'Недели 3–5: усиление подтверждённой ценности',
        value: 'Инвестиции идут только туда, где есть спрос',
        detail: 'Записи сессий и тикеты показывают, чего клиентам действительно не хватает. Команда доделывает нужные фильтры и снимает узкие места, не тратя время на выдуманные требования.'
      },
      v3: {
        badge: 'Вертикальный срез 3',
        title: 'Недели 6–8: автоматизация и масштабирование',
        value: 'Фича уже окупает разработку живой выручкой',
        detail: 'Когда поток клиентов вырос, ручные процессы заменяют автоматикой, добавляют ролевую модель и экспорт. Итоговый продукт выходит на месяц раньше и с вдвое меньшим количеством лишнего кода.'
      },
      v4: {
        badge: 'Ранний пивот',
        title: 'Право остановиться на 2-й неделе без катастрофы',
        value: 'Сэкономлено до 10 недель команды',
        detail: 'Если первый срез показал нулевой интерес, команда спокойно закрывает ветку и переносит ресурсы на более сильную гипотезу, не сжигая целый квартал.'
      }
    };

    const sliceSvg = rootEl.querySelector('#sliceSvg50');
    const sliceDetail = rootEl.querySelector('#sliceDetail50');
    const sliceBadge = rootEl.querySelector('#sliceActiveBadge50');
    let activeSliceKey = 'v1';

    function renderSliceFlow() {
      if (!sliceSvg || !sliceDetail) return;
      const item = sliceNodes[activeSliceKey];
      if (sliceBadge) sliceBadge.textContent = item.badge;
      sliceSvg.querySelectorAll('.slice-svg-node').forEach((g) => {
        const isCurrent = g.dataset.snode === activeSliceKey;
        const rect = g.querySelector('rect');
        if (rect) {
          rect.setAttribute('stroke-width', isCurrent ? '3.5' : '1.6');
          rect.style.opacity = isCurrent ? '1' : '0.8';
        }
      });
      sliceDetail.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
          <strong style="font-size:15px; color:var(--text);">${item.title}</strong>
          <span class="badge ${activeSliceKey.startsWith('v') ? 'badge-emerald' : 'badge-rose'}">${item.value}</span>
        </div>
        <p style="margin:0; font-size:14px; color:var(--text-secondary);">${item.detail}</p>
      `;
    }

    if (sliceSvg) {
      sliceSvg.querySelectorAll('.slice-svg-node').forEach((g) => {
        g.addEventListener('click', () => {
          activeSliceKey = g.dataset.snode;
          renderSliceFlow();
        });
      });
      renderSliceFlow();
    }

    /* 2. Interactive Scope Cutting & Cost of Delay Simulator */
    const scopePresets = {
      'b2b-reports': {
        cod: 40,
        mult: 1.0,
        layers: [
          { id: 'core', name: 'Базовый отчёт за период + таблица (ядро)', weeks: 2.0, value: 65, risk: 1, mvp: true, required: true, door: 'One-way (схема данных)' },
          { id: 'csv', name: 'Выгрузка в CSV по одной кнопке', weeks: 0.5, value: 15, risk: 0, mvp: true, required: false, door: 'Two-way' },
          { id: 'builder', name: 'Drag-and-drop конструктор кастомных графиков', weeks: 4.5, value: 10, risk: 3, mvp: false, required: false, door: 'Two-way' },
          { id: 'roles', name: 'Матрица прав доступа на 12 ролей', weeks: 2.5, value: 5, risk: 2, mvp: false, required: false, door: 'One-way (RBAC)' },
          { id: 'pdf', name: 'Брендированный экспорт в PDF и рассылка по расписанию', weeks: 2.0, value: 3, risk: 2, mvp: false, required: false, door: 'Two-way' },
          { id: 'mobile', name: 'Отдельная адаптация конструктора под мобильные экраны', weeks: 1.5, value: 2, risk: 1, mvp: false, required: false, door: 'Two-way' }
        ]
      },
      'ai-support': {
        cod: 55,
        mult: 1.1,
        layers: [
          { id: 'core', name: 'Инлайн-черновик ответа по базе знаний + кнопка «Вставить»', weeks: 2.0, value: 70, risk: 1, mvp: true, required: true, door: 'One-way (индекс знаний)' },
          { id: 'feedback', name: 'Оценка ответа оператором (👍/👎) и логирование правок', weeks: 0.5, value: 12, risk: 0, mvp: true, required: false, door: 'Two-way' },
          { id: 'autosend', name: 'Полная автоотправка клиенту без оператора', weeks: 3.5, value: 7, risk: 4, mvp: false, required: false, door: 'One-way (репутация)' },
          { id: 'tones', name: 'Переключатель 6 стилей тона и мультиязычный перевод', weeks: 2.0, value: 5, risk: 1, mvp: false, required: false, door: 'Two-way' },
          { id: 'admin', name: 'UI-редактор системных промптов для менеджеров', weeks: 2.5, value: 4, risk: 2, mvp: false, required: false, door: 'Two-way' },
          { id: 'voice', name: 'Голосовая диктовка и расшифровка звонков в реальном времени', weeks: 3.0, value: 2, risk: 3, mvp: false, required: false, door: 'Two-way' }
        ]
      },
      'checkout-bnpl': {
        cod: 75,
        mult: 1.2,
        layers: [
          { id: 'core', name: 'Оплата частями через 1 провайдера на шаге чекаута', weeks: 2.5, value: 68, risk: 2, mvp: true, required: true, door: 'One-way (биллинг)' },
          { id: 'badge', name: 'Расчёт ежемесячного платежа на карточке товара', weeks: 0.5, value: 16, risk: 0, mvp: true, required: false, door: 'Two-way' },
          { id: 'multi', name: 'Подключение сразу 4 банков и скоринг-каскад', weeks: 4.5, value: 8, risk: 3, mvp: false, required: false, door: 'One-way (API)' },
          { id: 'cabinet', name: 'Личный кабинет управления графиком всех платежей', weeks: 3.0, value: 4, risk: 2, mvp: false, required: false, door: 'Two-way' },
          { id: 'promo', name: 'Комбинирование рассрочки со сложными промокодами и баллами', weeks: 2.5, value: 3, risk: 3, mvp: false, required: false, door: 'Two-way' },
          { id: 'custom-anim', name: 'Кастомные анимации одобрения и геймификация статуса', weeks: 1.0, value: 1, risk: 1, mvp: false, required: false, door: 'Two-way' }
        ]
      }
    };

    const codRange = rootEl.querySelector('#scopeCodRange50');
    const multRange = rootEl.querySelector('#scopeMultRange50');
    const codVal = rootEl.querySelector('#scopeCodVal50');
    const multVal = rootEl.querySelector('#scopeMultVal50');
    const layersWrap = rootEl.querySelector('#scopeLayers50');
    const metricsWrap = rootEl.querySelector('#scopeMetrics50');
    const verdictBadge = rootEl.querySelector('#scopeVerdictBadge50');
    const verdictText = rootEl.querySelector('#scopeVerdictText50');
    const presetBtns = rootEl.querySelectorAll('#scopePresets50 [data-spreset]');
    const cutMvpBtn = rootEl.querySelector('#scopeCutMvpBtn50');
    const selectAllBtn = rootEl.querySelector('#scopeSelectAllBtn50');

    let currentPresetKey = 'b2b-reports';
    let selectedIds = new Set(['core', 'csv']);

    function loadPreset(key) {
      currentPresetKey = key;
      const p = scopePresets[key];
      codRange.value = String(p.cod);
      multRange.value = String(p.mult);
      selectedIds = new Set(p.layers.filter((l) => l.mvp).map((l) => l.id));
      presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.spreset === key));
      renderScopeSim();
    }

    function renderScopeSim() {
      if (!layersWrap || !metricsWrap) return;
      const p = scopePresets[currentPresetKey];
      const cod = Math.max(5, Number(codRange.value));
      const mult = Math.max(0.5, Number(multRange.value));

      codVal.textContent = `$${cod} тыс.`;
      multVal.textContent = `${mult.toFixed(1)}×`;

      const fullWeeks = p.layers.reduce((acc, l) => acc + l.weeks, 0) * mult;
      const chosenLayers = p.layers.filter((l) => selectedIds.has(l.id));
      const curWeeks = Math.max(0.5, chosenLayers.reduce((acc, l) => acc + l.weeks, 0) * mult);
      const curValue = chosenLayers.reduce((acc, l) => acc + l.value, 0);
      const curRisk = chosenLayers.reduce((acc, l) => acc + l.risk, 0);
      const speedup = fullWeeks / curWeeks;
      const curMonths = curWeeks / 4.33;
      const cd3 = cod / curMonths;
      const lostWhileBuilding = cod * curMonths;
      const savedDelayCost = Math.max(0, cod * (fullWeeks / 4.33) - lostWhileBuilding);

      layersWrap.innerHTML = p.layers
        .map((l) => {
          const active = selectedIds.has(l.id);
          const adjWeeks = l.weeks * mult;
          return `
            <button type="button" data-layer="${l.id}" style="text-align:left; padding:12px 14px; border-radius:10px; border:1.5px solid ${active ? 'var(--accent)' : 'var(--border)'}; background:${active ? 'var(--accent-soft)' : 'var(--bg)'}; cursor:pointer; transition:all 0.14s;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
                <span class="badge ${active ? 'badge-accent' : ''}">${active ? 'В V1' : 'В V2'}</span>
                <span class="mono" style="font-size:11.5px; color:var(--text-muted);">${fmtWeeks(adjWeeks)} · +${l.value}% ценности</span>
              </div>
              <div style="font-size:13.5px; font-weight:700; color:var(--text); margin-bottom:4px;">${l.name}</div>
              <div style="font-size:11.5px; color:var(--text-secondary);">${l.door}${l.required ? ' · обязательное ядро' : ''}</div>
            </button>
          `;
        })
        .join('');

      layersWrap.querySelectorAll('[data-layer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.layer;
          const layer = p.layers.find((x) => x.id === id);
          if (!layer) return;
          if (layer.required) {
            helpers.showToast('Ядро сценария нельзя убрать — иначе не проверить гипотезу');
            return;
          }
          if (selectedIds.has(id)) selectedIds.delete(id);
          else selectedIds.add(id);
          renderScopeSim();
        });
      });

      let riskLabel = 'Низкий';
      let riskColor = 'var(--emerald)';
      if (curRisk >= 7) {
        riskLabel = 'Высокий';
        riskColor = 'var(--rose)';
      } else if (curRisk >= 4) {
        riskLabel = 'Средний';
        riskColor = 'var(--amber)';
      }

      let badgeCls = 'badge badge-emerald';
      let badgeTitle = 'Сильный вертикальный MVP';
      let msg = '';

      if (curWeeks <= fullWeeks * 0.42 && curValue >= 70) {
        badgeCls = 'badge badge-emerald';
        badgeTitle = `Сильный MVP (в ${speedup.toFixed(1)}× быстрее ТЗ)`;
        msg = `Вы оставили ${chosenLayers.length} ${pluralRu(chosenLayers.length, 'слой', 'слоя', 'слоёв')} из ${p.layers.length}, сохранили ${curValue}% проверяемой ценности и сократили срок до ${fmtWeeks(curWeeks)}. За счёт раннего выхода экономится ~$${Math.round(savedDelayCost)} тыс. цены задержки.`;
      } else if (curWeeks > fullWeeks * 0.72) {
        badgeCls = 'badge badge-rose';
        badgeTitle = 'Раздутый скоуп (водопад)';
        msg = `Выбран почти полный объём ТЗ (${fmtWeeks(curWeeks)}). Пока команда строит второстепенные функции, бизнес теряет ~$${Math.round(lostWhileBuilding)} тыс. на ожидании, а риск переделок остаётся высоким. Попробуйте вынести слои с вкладом ≤ 10% в V2.`;
      } else {
        badgeCls = 'badge badge-amber';
        badgeTitle = 'Умеренное сокращение';
        msg = `Срок снижен до ${fmtWeeks(curWeeks)} (в ${speedup.toFixed(1)}× быстрее полного ТЗ), покрыто ${curValue}% ценности. Проверьте, какие Two-way слои ещё можно отложить до первых данных от клиентов, чтобы поднять CD3 выше.`;
      }

      if (verdictBadge) {
        verdictBadge.className = badgeCls;
        verdictBadge.textContent = badgeTitle;
      }

      metricsWrap.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Срок выпуска V1</div>
          <div class="metric-card-val" style="font-size:16px;">${fmtWeeks(curWeeks)}</div>
          <div class="metric-card-sub">Полное ТЗ: ${fmtWeeks(fullWeeks)} (${speedup.toFixed(1)}×)</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Ценность гипотезы</div>
          <div class="metric-card-val" style="color:var(--accent);">${curValue}%</div>
          <div class="metric-card-sub">Выбрано: ${chosenLayers.length} ${pluralRu(chosenLayers.length, 'слой', 'слоя', 'слоёв')}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Индекс CD3</div>
          <div class="metric-card-val" style="color:var(--emerald);">${cd3.toFixed(1)}</div>
          <div class="metric-card-sub">Потери за разработку: $${Math.round(lostWhileBuilding)} тыс.</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Риск провала</div>
          <div class="metric-card-val" style="font-size:16px; color:${riskColor};">${riskLabel}</div>
          <div class="metric-card-sub">Сэкономлено на задержке: $${Math.round(savedDelayCost)} тыс.</div>
        </div>
      `;

      if (verdictText) {
        verdictText.innerHTML = `<strong>Разбор среза:</strong> ${msg}`;
      }
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => loadPreset(btn.dataset.spreset));
    });
    [codRange, multRange].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => renderScopeSim());
    });
    if (cutMvpBtn) {
      cutMvpBtn.addEventListener('click', () => {
        const p = scopePresets[currentPresetKey];
        selectedIds = new Set(p.layers.filter((l) => l.mvp).map((l) => l.id));
        renderScopeSim();
      });
    }
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', () => {
        const p = scopePresets[currentPresetKey];
        selectedIds = new Set(p.layers.map((l) => l.id));
        renderScopeSim();
      });
    }
    loadPreset('b2b-reports');

    /* 3. Practice Notes Button + Shared Helpers */
    const practiceNotesBtn = rootEl.querySelector('#practiceNotesBtn');
    if (practiceNotesBtn) {
      practiceNotesBtn.addEventListener('click', () => {
        if (helpers && typeof helpers.openNotes === 'function') {
          helpers.openNotes();
        } else {
          const toggleBtn = document.getElementById('notesToggleBtn');
          if (toggleBtn) toggleBtn.click();
        }
      });
    }

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 4. Quiz (6 questions, balanced answers across 0, 1, 2, 3) */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer50'), rootEl.querySelector('#quizReset50'), [
      {
        q: '1. Почему скоринг RICE часто даёт искажённые приоритеты в больших продуктовых командах?',
        options: [
          'Шкала Impact субъективна и легко подкручивается под нужную инициативу, а сама формула не учитывает срочность и цену задержки.',
          'RICE запрещает учитывать трудозатраты команды в человеко-месяцах.',
          'RICE подходит только для мобильных приложений, но не для B2B SaaS.',
          'В формуле RICE нельзя использовать проценты для параметра Confidence.'
        ],
        answer: 0,
        explanation: 'Две главные уязвимости RICE — субъективность оценок Impact/Confidence и отсутствие фактора времени (Cost of Delay).'
      },
      {
        q: '2. Есть две задачи для одной команды: Фича X приносит $30k/мес и делается 12 недель; Фича Y приносит $18k/мес и делается 3 недели. Какую брать первой по CD3?',
        options: [
          'Фичу X, потому что $30k/мес больше, чем $18k/мес.',
          'Делать обе параллельно, разделив команду пополам.',
          'Отложить обе и сначала посчитать их по шкале ICE.',
          'Фичу Y: её CD3 (18 / 0.75 = 24) в 2.4 раза выше, чем у Фичи X (30 / 3 = 10), поэтому выпуск Y первой принесёт бизнесу больше суммарных денег.'
        ],
        answer: 3,
        explanation: 'Короткая задача с высоким CD3 начинает приносить прибыль уже на 4-й неделе, резко сокращая суммарную упущенную выгоду за квартал.'
      },
      {
        q: '3. Какой вариант — настоящий вертикальный срез для запуска нового B2B-портала отчётов?',
        options: [
          'Полностью сверстать все 14 экранов интерфейса на моковых данных без бэкенда.',
          'Выпустить один востребованный отчёт на реальных данных с выгрузкой CSV за 2 недели, отложив конструктор графиков и 12 ролей в V2.',
          'Построить идеальную базу данных и ролевую модель за 6 недель, а интерфейс подключить в следующем квартале.',
          'Сделать кликабельный прототип в Figma и считать задачу выполненной.'
        ],
        answer: 1,
        explanation: 'Вертикальный срез проходит сквозь UX, бэкенд и данные, сразу доставляя пользователю законченную ценность и давая команде живую обратную связь.'
      },
      {
        q: '4. Какое решение относится к односторонним дверям (One-way door), на которых опасно экономить вслепую?',
        options: [
          'Порядок пунктов в выпадающем фильтре таблицы.',
          'Текст подсказки на пустом экране онбординга.',
          'Архитектура биллинга, публичный API для интеграций партнёров и базовая модель прав доступа.',
          'Цвет бейджа нового тарифа на странице настроек.'
        ],
        answer: 2,
        explanation: 'Публичные контракты API, биллинг и базовая модель данных дорого менять после выхода клиентов — это Type 1 (One-way doors), в отличие от обратимых интерфейсных деталей.'
      },
      {
        q: '5. Стейкхолдер настаивает добавить сложный экспорт в PDF в первую версию фичи, что сдвинет запуск на 4 недели при Cost of Delay $30k/мес. Как реагировать на уровне Staff+?',
        options: [
          'Молча взять в работу, чтобы не портить отношения с бизнесом.',
          'Показать явный trade-off: запуск с PDF обойдётся в $30k упущенной выгоды за месяц задержки; предложить выпустить CSV сейчас и добавить PDF в V2 при реальном спросе.',
          'Категорически запретить PDF без объяснения причин, сославшись на методологию Agile.',
          'Сократить время на тестирование и безопасность, чтобы впихнуть PDF в старый дедлайн.'
        ],
        answer: 1,
        explanation: 'Конструктивный отказ строится через прозрачную цену компромисса во времени и деньгах, оставляя выбор за владельцем бизнеса.'
      },
      {
        q: '6. Какой профиль срочности Cost of Delay описывает доработку чекаута под обязательное требование закона, вступающее в силу 1 сентября?',
        options: [
          'Линейный (Standard) — потери одинаковы каждую неделю.',
          'Отложенный (Intangible) — эффект проявится через год.',
          'Экстренный (Expedite) — убытки идут уже с сегодняшнего утра.',
          'Жёсткая дата (Fixed Date) — до 1 сентября цена задержки близка к нулю, а после дедлайна резко вырастает из-за штрафов или блокировки.'
        ],
        answer: 3,
        explanation: 'Для задач типа Fixed Date важно успеть с буфером к конкретному сроку, не бросая ради них всё за полгода, но и не опоздав к дате вступления правил.'
      }
    ]);
  }
};
