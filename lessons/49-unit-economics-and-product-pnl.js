window.UX_LESSONS['49-unit-economics-and-product-pnl'] = {
  lead: 'Удобный интерфейс может разорить компанию, если каждый привлечённый пользователь сжигает маржу на серверах, поддержке или LLM-токенах. Разбираем P&L продукта, когортный LTV, честный CAC и способ защищать дизайн- и инженерные решения на языке денег.',
  html: `
    <section class="lesson-section">
      <h2 id="pnl-and-margins-49">P&amp;L продукта: Gross Margin, Contribution Margin и когортный LTV/CAC</h2>
      <p>Дизайнер и инженер часто приходят на квартальный обзор с сильной презентацией: конверсия онбординга выросла на 14%, время выполнения задачи упало на треть, а NPS поднялся до 54. Финансовый директор кивает и спрашивает одно: сколько денег осталось у бизнеса после расходов на привлечение, хостинг, платёжные комиссии и поддержку. Если команда не умеет читать отчёт о прибылях и убытках (P&amp;L), даже удачная фича проигрывает спор за бюджет.</p>
      <p>Продуктовый P&amp;L раскладывает выручку на понятные слои. Сверху стоит выручка (Revenue). Из неё сразу вычитают прямую себестоимость оказания услуги — COGS (Cost of Goods Sold): облачные серверы, эквайринг 2.5–3.5%, сторонние API, платные карты и SMS, токены языковых моделей и первую линию поддержки, которая растёт пропорционально базе. Разница между выручкой и COGS даёт валовую прибыль (Gross Profit), а её доля от выручки — валовую маржу (Gross Margin).</p>
      <p>Классический B2B SaaS держал валовую маржу на уровне 75–85%, потому что выдача ещё одной копии интерфейса почти ничего не стоила. У продуктов с генеративным AI, платёжной инфраструктурой или тяжёлым видео валовая маржа легко проваливается до 45–60%. Вклад каждого клиента после вычета всех переменных расходов, включая маркетинг привлечения и бонусы, называют Contribution Margin (маржинальным вкладом). Именно он показывает, сколько денег клиент реально приносит на покрытие зарплат разработки, аренды и развития продукта (OpEx).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Показатель P&amp;L</th>
              <th>Как считается</th>
              <th>Что внутри</th>
              <th>На что влияет UX и разработка</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Revenue (MRR / ARPU)</strong></td>
              <td>Платящие клиенты × средний чек</td>
              <td>Подписки, транзакционная комиссия, пакеты использования</td>
              <td>Активация, прозрачность тарифов, апсейл без манипуляций</td>
            </tr>
            <tr>
              <td><strong>COGS (Себестоимость)</strong></td>
              <td>Прямые расходы на обслуживание 1 юзера</td>
              <td>Облако, эквайринг, LLM-токены, API, тикеты поддержки</td>
              <td>Самообслуживание, кэширование, ясные ошибки вместо звонков в саппорт</td>
            </tr>
            <tr>
              <td><strong>Gross Margin</strong></td>
              <td>(Revenue − COGS) / Revenue</td>
              <td>Доля выручки, оставшаяся после прямой доставки сервиса</td>
              <td>Экономичная архитектура фичи, умные дефолты для AI-запросов</td>
            </tr>
            <tr>
              <td><strong>Contribution Margin</strong></td>
              <td>Gross Profit − переменные S&amp;M и скидки</td>
              <td>Чистый денежный вклад клиента в покрытие постоянных затрат</td>
              <td>Снижение оттока (Churn) и рост органического вирального охвата</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Когортный LTV и почему формула «ARPU / Churn» завышает оценку</h3>
      <p>В учебниках часто приводят короткую формулу <code>LTV = ARPU / Churn</code>. В живом продукте у неё сразу две опасные погрешности. Первая — игнорирование валовой маржи. Если клиент платит $100 в месяц, но его обслуживание и AI-запросы обходятся в $45, в расчёт LTV должны идти $55, а не $100. Забытая маржа раздувает LTV почти вдвое и толкает маркетинг закупать трафик в убыток.</p>
      <p>Вторая погрешность — предположение о постоянном оттоке. Простая формула считает, что каждый месяц уходит ровно 5% оставшихся клиентов, словно база тает по идеальной экспоненте. В реальности 30–50% новых пользователей отваливаются в первые 60 дней, а пережившие этот порог клиенты остаются на годы и докупают рабочие места. Поэтому зрелые команды считают <strong>когортный LTV</strong>: берут группу клиентов, пришедших в январе, и суммируют фактическую валовую прибыль с этой группы за 3, 6, 12 и 24 месяца, ограничивая горизонт оценки двумя-тремя годами.</p>

      <h3>Честный CAC и период окупаемости (Payback Period)</h3>
      <p>CAC (Customer Acquisition Cost) — полная стоимость привлечения одного платящего клиента: рекламный бюджет, зарплаты маркетинга и отдела продаж, комиссии партнёров и скидки первого месяца, поделённые на число новых платящих клиентов. Главная ловушка — смешивать органический и платный трафик в один Blended CAC. Органика маскирует убыточную рекламу: средний CAC выглядит приемлемым, хотя каждый дополнительный рубль в перформанс-канале уходит в минус. Для решений о масштабировании всегда смотрят отдельно <strong>Paid CAC</strong>.</p>
      <p>Даже при красивом <code>LTV / CAC = 4×</code> бизнес способен задохнуться от кассового разрыва. Если клиент окупает затраты на привлечение за 26 месяцев, компания должна два года авансировать маркетинг из собственных резервов. Здоровым ориентиром для SMB SaaS считают окупаемость (CAC Payback) до 12 месяцев, для B2C — до 3–6 месяцев, для крупного Enterprise с годовыми контрактами по предоплате — до 18–24 месяцев.</p>

      <div class="callout callout-staff">
        <div class="callout-title">Правило Staff+ на продуктовом ревью</div>
        <p>Никогда не считайте LTV по выручке и не обсуждайте рост конверсии в отрыве от маржи и окупаемости. Если редизайн онбординга снизил месячный отток с 8% до 6%, срок жизни клиента вырос на 33% без единого лишнего доллара в рекламном бюджете — это прямой вклад в LTV/CAC и капитализацию компании.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="cashflow-svg-49">Денежный поток юнит-экономики: интерактивная схема</h2>
      <p>Чтобы видеть всю цепочку сразу, проследите путь одного клиента от рекламного клика до чистой прибыли в P&amp;L. Нажмите на любой узел схемы, чтобы увидеть формулу, ориентиры по рынку и конкретные рычаги, на которые влияют дизайн и разработка.</p>

      <div class="widget-card" id="ueFlow49">
        <div class="widget-header">
          <div>
            <div class="widget-title">Карта денежного потока одного клиента</div>
            <div class="widget-subtitle">Кликайте по блокам диаграммы — разберите формулы и точки влияния продукта</div>
          </div>
          <span class="badge badge-accent" id="ueFlowActiveBadge49">Узел 1 из 6</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" style="padding:16px; overflow-x:auto;">
            <svg id="ueFlowSvg49" viewBox="0 0 820 220" width="100%" style="display:block; min-width:620px; height:auto;" role="img" aria-label="Схема денежного потока юнит-экономики">
              <defs>
                <marker id="ux49Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"></path>
                </marker>
              </defs>

              <!-- Connectors -->
              <line x1="138" y1="78" x2="178" y2="78" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux49Arrow)"></line>
              <line x1="306" y1="78" x2="346" y2="78" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux49Arrow)"></line>
              <line x1="474" y1="78" x2="514" y2="78" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux49Arrow)"></line>
              <line x1="642" y1="78" x2="682" y2="78" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux49Arrow)"></line>
              <path d="M 410 116 L 410 144" stroke="var(--rose)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ux49Arrow)"></path>
              <path d="M 746 116 L 746 176 L 560 176" stroke="var(--emerald)" stroke-width="2" fill="none" marker-end="url(#ux49Arrow)"></path>

              <!-- Node 0: CAC -->
              <g class="ue-svg-node" data-node="cac" style="cursor:pointer;">
                <rect x="14" y="42" width="122" height="72" rx="10" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="2"></rect>
                <text x="75" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--rose)">1. CAC</text>
                <text x="75" y="87" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Цена привлечения</text>
                <text x="75" y="103" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">S&amp;M / Новые юзеры</text>
              </g>

              <!-- Node 1: ARPU -->
              <g class="ue-svg-node" data-node="arpu" style="cursor:pointer;">
                <rect x="182" y="42" width="122" height="72" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"></rect>
                <text x="243" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)">2. ARPU</text>
                <text x="243" y="87" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Чек в месяц</text>
                <text x="243" y="103" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">MRR / Платящие</text>
              </g>

              <!-- Node 2: Gross Margin -->
              <g class="ue-svg-node" data-node="margin" style="cursor:pointer;">
                <rect x="350" y="42" width="122" height="72" rx="10" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2"></rect>
                <text x="411" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--emerald)">3. Gross Margin</text>
                <text x="411" y="87" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Валовая прибыль</text>
                <text x="411" y="103" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">ARPU − COGS − AI</text>
              </g>

              <!-- Node 3: COGS & AI (leakage) -->
              <g class="ue-svg-node" data-node="cogs" style="cursor:pointer;">
                <rect x="316" y="148" width="190" height="58" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"></rect>
                <text x="411" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--amber)">4. COGS: Инфра, AI, Саппорт</text>
                <text x="411" y="191" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Утечка маржи на каждом запросе</text>
              </g>

              <!-- Node 4: Retention / LTV -->
              <g class="ue-svg-node" data-node="ltv" style="cursor:pointer;">
                <rect x="518" y="42" width="122" height="72" rx="10" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="2"></rect>
                <text x="579" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--violet)">5. Когортный LTV</text>
                <text x="579" y="87" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Жизнь × Маржа</text>
                <text x="579" y="103" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">С учётом Churn / NRR</text>
              </g>

              <!-- Node 5: Payback & P&L -->
              <g class="ue-svg-node" data-node="payback" style="cursor:pointer;">
                <rect x="686" y="42" width="120" height="72" rx="10" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="2"></rect>
                <text x="746" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--coral)">6. Payback &amp; P&amp;L</text>
                <text x="746" y="87" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Окупаемость</text>
                <text x="746" y="103" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">CAC / Маржа мес.</text>
              </g>

              <text x="650" y="196" text-anchor="middle" font-size="10.5" fill="var(--emerald)" font-weight="600">Реинвестиция прибыли в R&amp;D и рост</text>
            </svg>
          </div>
          <div id="ueFlowDetail49" class="timeline-detail" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="burning-growth-ai-49">AI-токены, инфра и «рост выручки, который сжигает деньги»</h2>
      <p>Самый болезненный сценарий 2024–2026 годов — продукт растёт по регистрациям и выручке на 20% в месяц, а кассовый разрыв увеличивается ещё быстрее. Причина почти всегда одна: отрицательный или близкий к нулю маржинальный вклад на активного пользователя. Стартап продаёт безлимитный AI-помощник за $19 в месяц, а 15% самых лояльных клиентов гоняют агентные цепочки на десятки миллионов токенов, генерируя счёт от провайдера моделей на $35–$60 за каждого.</p>
      <p>Парадокс в том, что рост вовлечённости и удержания при отрицательной марже ускоряет гибель продукта. В обычном SaaS активный клиент (power user) приносит прибыль и приводит коллег. В безлимитном AI-продукте без контроля себестоимости power user превращается в главный источник убытка, субсидируемый теми, кто купил подписку и забыл про неё.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Симптом «убыточного роста»</th>
              <th>Что происходит в P&amp;L</th>
              <th>Архитектурное и UX-решение</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Безлимитный AI на плоском тарифе $15–$20</td>
              <td>Топ-10% активных юзеров съедают 70% счёта за токены, Gross Margin падает ниже 30%</td>
              <td>Маршрутизация моделей (лёгкая модель по умолчанию, тяжёлая по запросу), кэширование контекста, понятный счётчик кредитов</td>
            </tr>
            <tr>
              <td>Запутанный биллинг и скрытые лимиты</td>
              <td>На каждого 4-го клиента падает тикет в поддержку по $5–$9, съедая месячную прибыль</td>
              <td>Прозрачная история списаний, предпросмотр цены действия до нажатия, самообслуживание отмены и паузы</td>
            </tr>
            <tr>
              <td>Агрессивный перформанс-маркетинг на сырой онбординг</td>
              <td>Paid CAC растёт в 2×, а 60% трафика уходит в первый месяц, не дойдя до окупаемости</td>
              <td>Остановить масштабирование рекламы, пока активация и удержание 1-го месяца не выведут Payback в норму</td>
            </tr>
            <tr>
              <td>Скидки 50% ради квартального плана продаж</td>
              <td>Выручка на слайде растёт, но ARPU и маржа рушатся, а клиенты уходят при продлении по полной цене</td>
              <td>Вместо скидки на цену предлагать годовую предоплату (улучшает Cash Flow) или расширенный лимит функций</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Цена одного «лишнего» клика в AI-интерфейсе</div>
        <p>Если автодополнение или саммаризация запускается при каждом открытии карточки, даже когда пользователь просто пролистывал список, вы сжигаете бюджет впустую. Дизайнер напрямую экономит COGS, когда проектирует явный триггер тяжёлого запроса, локальный кэш последнего ответа и аккуратное превью результата до запуска дорогого многошагового агента.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="unit-econ-calc-49">Живой калькулятор Unit Economics &amp; Payback</h2>
      <p>Проверьте экономику своего продукта или сравните четыре типовых профиля бизнеса. Обратите внимание, как резко меняется срок окупаемости и LTV, когда к базовой себестоимости добавляются всего $6–$12 расходов на AI-инфраструктуру на одного пользователя.</p>

      <div class="widget-card" id="ueCalc49">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор Unit Economics &amp; Payback</div>
            <div class="widget-subtitle">Подвигайте ползунки или выберите бизнес-модель, чтобы увидеть вклад фичи в P&amp;L</div>
          </div>
          <span class="badge badge-emerald" id="ueVerdictBadge49">Здоровая экономика</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="uePresets49" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-preset="saas">B2B SaaS</button>
            <button type="button" class="pill-toggle" data-preset="b2c-ai">B2C AI</button>
            <button type="button" class="pill-toggle" data-preset="marketplace">Маркетплейс</button>
            <button type="button" class="pill-toggle" data-preset="burning">Убыточный рост</button>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>ARPU (выручка / мес)</span><span class="control-value" id="ueArpuVal49">$120</span></div>
              <input type="range" id="ueArpuRange49" min="5" max="500" step="1" value="120" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Базовая маржа (без AI)</span><span class="control-value" id="ueMarginVal49">80%</span></div>
              <input type="range" id="ueMarginRange49" min="20" max="95" step="1" value="80" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Месячный Churn</span><span class="control-value" id="ueChurnVal49">3.0%</span></div>
              <input type="range" id="ueChurnRange49" min="1" max="25" step="0.5" value="3" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>CAC (привлечение)</span><span class="control-value" id="ueCacVal49">$900</span></div>
              <input type="range" id="ueCacRange49" min="10" max="2000" step="5" value="900" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>AI / инфра на юзера в мес</span><span class="control-value" id="ueAiVal49">$6</span></div>
              <input type="range" id="ueAiRange49" min="0" max="80" step="1" value="6" />
            </div>
          </div>

          <div class="metrics-strip" id="ueMetrics49" style="margin-top:0;"></div>

          <div class="studio-canvas" style="margin-top:16px; padding:16px 18px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:8px;">Структура каждого доллара ARPU</div>
            <div id="ueBar49" style="display:flex; height:18px; border-radius:999px; overflow:hidden; border:1px solid var(--border); background:var(--bg-subtle);"></div>
            <div id="ueBarLegend49" style="display:flex; flex-wrap:wrap; gap:14px; margin-top:10px; font-size:12.5px; color:var(--text-secondary);"></div>
            <div id="ueVerdictText49" class="level-verdict" style="margin-top:14px;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="defending-investments-49">Как защищать UX- и инженерные инвестиции на языке P&amp;L</h2>
      <p>Частая причина отказа на защите инициативы — разрыв словарей. Команда просит два спринта на переделку формы ошибок, ускорение таблицы или рефакторинг AI-поиска, объясняя это «техническим долгом» и «устаревшим интерфейсом». Руководитель P&amp;L слышит просьбу потратить $40 000 зарплатного фонда без понятной отдачи.</p>
      <p>Перевод на язык P&amp;L строится через три конкретных канала: рост удержания (Retention → LTV), сокращение прямой себестоимости (COGS → Gross Margin) и снижение цены привлечения или ускорение активации (Conversion → Paid CAC и Payback). Подставьте в расчёт консервативную оценку эффекта и сравните её со стоимостью разработки — разговор сразу переходит в плоскость инвестиционного решения.</p>

      <div class="accordion" id="pnlScripts49">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 1. Защита редизайна онбординга через LTV и Payback</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Слабо:</strong> «Онбординг перегружен, пользователи жалуются, надо упростить на 3 спринта».<br />
            <strong>На языке P&amp;L:</strong> «Сейчас 42% новых клиентов не доходят до первого результата и отваливаются в первые 60 дней, что держит средний churn на 7%. Если уберём два лишних шага и сократим churn хотя бы до 6%, LTV вырастет на $140 с каждого клиента. При 300 новых продажах в квартал это +$42 000 дополнительной валовой прибыли за квартал против $18 000 стоимости разработки».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 2. Защита самообслуживания и UX-текстов через COGS поддержки</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Слабо:</strong> «Надо переписать тексты ошибок биллинга и сделать нормальную страницу инвойсов».<br />
            <strong>На языке P&amp;L:</strong> «Из-за непонятных отказов оплаты и отсутствия скачивания закрывающих документов поддержка разбирает 1 600 однотипных тикетов в месяц. Средняя цена обработки тикета — $5.5, то есть мы теряем $8 800 валовой прибыли каждый месяц ($105 600 в год). Самообслуживание и внятные тексты ошибок за 1 спринт окупаются за 7 недель».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 3. Защита оптимизации AI-фичи через валовую маржу</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Слабо:</strong> «Давайте прикрутим кэш и переключим автоподсказки на модель поменьше».<br />
            <strong>На языке P&amp;L:</strong> «Сейчас AI-ассистент обходится в $7.4 на активного подписчика при тарифе $25 — это съедает почти 30 процентных пунктов маржи. Перевод фоновой классификации на быструю модель + кэширование повторных запросов снизят расход до $2.2 на юзера без потери качества, вернув продукту +21 п.п. Gross Margin и $26 000 чистой прибыли в месяц на базе 5 000 платящих».
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-49">Практическое задание: соберите экономику одной фичи</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 49 · 35 минут</div>
        <h3 style="margin-top:0;">Рассчитайте юнит-экономику и защитный кейс для реальной фичи</h3>
        <p>Возьмите ключевую фичу вашего текущего продукта (или проект из учебного портфолио) и прогоните её через калькулятор выше. Зафиксируйте расчёт в личном конспекте и проверьте себя по чек-листу.</p>
        <ul class="checklist" data-checklist-id="l49-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Выписали ARPU, базовую валовую маржу и отдельные переменные расходы на 1 юзера (облако, эквайринг, саппорт, AI-токены).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Посчитали LTV именно по валовой прибыли, а не по грязной выручке, и проверили Payback Period в месяцах.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Разделили Paid CAC и органику — убедились, что платный канал не субсидируется вслепую.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проверили поведение power-юзеров (топ-10% по активности): остаётся ли их маржа положительной.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Сформулировали одно UX- или инженерное улучшение и перевели его эффект в конкретную строку P&amp;L (LTV, COGS или Payback).</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-secondary" id="practiceNotesBtn">Открыть конспект и записать расчёт</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-49">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по юнит-экономике и P&amp;L</div>
            <div class="widget-subtitle">Проверьте умение считать маржу, окупаемость и находить убыточный рост</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset49">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer49"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="references-49">Первоисточники и литература</h2>
      <ul>
        <li><strong>David Skok</strong> — <em>SaaS Metrics 2.0: A Guide to Measuring and Improving What Matters</em> (forentrepreneurs.com) — канонический разбор LTV, CAC, Payback и когортной динамики.</li>
        <li><strong>a16z (Martin Casado &amp; Matt Bornstein)</strong> — <em>The Economic Case for Generative AI and Foundation Models</em> — как инференс и токены меняют структуру валовой маржи в AI-продуктах.</li>
        <li><strong>Bessemer Venture Partners</strong> — <em>State of the Cloud &amp; Efficiency Benchmarks</em> — ориентиры по Gross Margin, CAC Payback и NRR для разных сегментов SaaS.</li>
        <li><strong>Dan McCarthy &amp; Peter Fader</strong> — <em>Customer-Based Corporate Valuation (CBCV)</em> — почему когортный анализ удержания точнее средних формул LTV.</li>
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

    function formatMonths(val) {
      if (!Number.isFinite(val)) return 'Не окупается';
      const rounded = Math.round(val * 10) / 10;
      const isInt = Math.abs(rounded - Math.round(rounded)) < 0.05;
      if (isInt) {
        const whole = Math.round(rounded);
        return `${whole} ${pluralRu(whole, 'месяц', 'месяца', 'месяцев')}`;
      }
      return `${rounded.toFixed(1)} мес.`;
    }

    /* 1. Interactive SVG Cashflow Diagram */
    const flowNodes = {
      cac: {
        step: '1 из 6',
        title: 'CAC — полная стоимость привлечения платящего клиента',
        formula: 'Paid CAC = (Реклама + Зарплаты продаж/маркетинга + Скидки входа) / Новые платящие из платного канала',
        benchmark: 'Считайте Paid CAC отдельно от Blended CAC. Органика не должна скрывать минусовую рекламу.',
        uxLever: 'Чёткий оффер на лендинге, быстрая регистрация без лишних полей и сильный первый экран поднимают конверсию в оплату и напрямую снижают CAC.'
      },
      arpu: {
        step: '2 из 6',
        title: 'ARPU — средняя ежемесячная выручка с платящего пользователя',
        formula: 'ARPU = MRR / Количество активных платящих клиентов',
        benchmark: 'Важно смотреть в разрезе тарифов и когорт: один крупный клиент может маскировать просадку массового сегмента.',
        uxLever: 'Понятная тарифная сетка, честное сравнение планов и естественные точки апсейла в момент реальной потребности клиента.'
      },
      margin: {
        step: '3 из 6',
        title: 'Gross Margin — валовая прибыль после прямой себестоимости',
        formula: 'Валовая прибыль / юзера = ARPU × Базовая маржа − Переменные расходы на AI/инфру',
        benchmark: 'Для чистого SaaS норма 75–85%, для AI-native продуктов 55–70%, для маркетплейсов 50–65% от комиссии.',
        uxLever: 'Сокращение обращений в поддержку через самообслуживание и проектирование экономных сценариев генерации без лишних фоновых вызовов.'
      },
      cogs: {
        step: '4 из 6',
        title: 'COGS: инфраструктура, AI-токены, эквайринг и поддержка',
        formula: 'COGS / юзера = Облако + Эквайринг + Сторонние API + LLM-инференс + Тикеты саппорта',
        benchmark: 'Если топ-10% самых активных пользователей тратят на токены больше своего тарифа, рост активности бьёт по прибыли.',
        uxLever: 'Стриминг с кнопкой «Остановить», кэширование повторных запросов, предпросмотр контекста и ясные лимиты для тяжёлых операций.'
      },
      ltv: {
        step: '5 из 6',
        title: 'Когортный LTV — суммарная валовая прибыль за срок жизни клиента',
        formula: 'Базовая оценка: (Валовая прибыль в месяц) / Месячный Churn; точная: сумма маржи когорты за 24–36 мес.',
        benchmark: 'Целевое соотношение LTV / CAC ≥ 3×. Ниже 2× бизнес почти не оставляет запаса на разработку и управление.',
        uxLever: 'Быстрое доведение до первого результата (Time-to-Value), устранение багов в ключевых сценариях и привычка возвращаться в продукт.'
      },
      payback: {
        step: '6 из 6',
        title: 'CAC Payback и вклад в операционный P&L',
        formula: 'Payback (мес.) = CAC / Месячная валовая прибыль с клиента',
        benchmark: 'B2C: 3–6 месяцев; SMB SaaS: до 12 месяцев; Enterprise: 15–24 месяца (при годовой предоплате кассовый разрыв исчезает).',
        uxLever: 'Стимулирование годовой подписки понятной выгодой и снижение раннего оттока в первые 60 дней.'
      }
    };

    const flowSvg = rootEl.querySelector('#ueFlowSvg49');
    const flowDetail = rootEl.querySelector('#ueFlowDetail49');
    const flowBadge = rootEl.querySelector('#ueFlowActiveBadge49');
    let activeFlowKey = 'cac';

    function renderFlow() {
      if (!flowSvg || !flowDetail) return;
      const item = flowNodes[activeFlowKey];
      if (flowBadge) flowBadge.textContent = `Узел ${item.step}`;
      flowSvg.querySelectorAll('.ue-svg-node').forEach((g) => {
        const isCurrent = g.dataset.node === activeFlowKey;
        const rect = g.querySelector('rect');
        if (rect) {
          rect.setAttribute('stroke-width', isCurrent ? '3.5' : '1.8');
          rect.style.opacity = isCurrent ? '1' : '0.82';
        }
      });
      flowDetail.innerHTML = `
        <div style="font-weight:750; font-size:15px; margin-bottom:6px; color:var(--text);">${item.title}</div>
        <p style="margin:0 0 8px; font-size:13.5px; font-family:var(--font-mono); color:var(--accent);">${item.formula}</p>
        <p style="margin:0 0 8px; font-size:14px; color:var(--text-secondary);"><strong>Ориентир:</strong> ${item.benchmark}</p>
        <p style="margin:0; font-size:14px; color:var(--text);"><strong>Рычаг дизайна и инженерии:</strong> ${item.uxLever}</p>
      `;
    }

    if (flowSvg) {
      flowSvg.querySelectorAll('.ue-svg-node').forEach((g) => {
        g.addEventListener('click', () => {
          activeFlowKey = g.dataset.node;
          renderFlow();
        });
      });
      renderFlow();
    }

    /* 2. Live Unit Economics & Payback Calculator */
    const presets = {
      saas: { arpu: 120, margin: 80, churn: 3, cac: 900, ai: 6 },
      'b2c-ai': { arpu: 20, margin: 75, churn: 9, cac: 35, ai: 8 },
      marketplace: { arpu: 45, margin: 62, churn: 6, cac: 110, ai: 2 },
      burning: { arpu: 18, margin: 65, churn: 11, cac: 95, ai: 13 }
    };

    const arpuRange = rootEl.querySelector('#ueArpuRange49');
    const marginRange = rootEl.querySelector('#ueMarginRange49');
    const churnRange = rootEl.querySelector('#ueChurnRange49');
    const cacRange = rootEl.querySelector('#ueCacRange49');
    const aiRange = rootEl.querySelector('#ueAiRange49');

    const arpuVal = rootEl.querySelector('#ueArpuVal49');
    const marginVal = rootEl.querySelector('#ueMarginVal49');
    const churnVal = rootEl.querySelector('#ueChurnVal49');
    const cacVal = rootEl.querySelector('#ueCacVal49');
    const aiVal = rootEl.querySelector('#ueAiVal49');

    const metricsEl = rootEl.querySelector('#ueMetrics49');
    const barEl = rootEl.querySelector('#ueBar49');
    const barLegendEl = rootEl.querySelector('#ueBarLegend49');
    const verdictBadge = rootEl.querySelector('#ueVerdictBadge49');
    const verdictText = rootEl.querySelector('#ueVerdictText49');
    const presetBtns = rootEl.querySelectorAll('#uePresets49 [data-preset]');

    function fmtUsd(num) {
      if (!Number.isFinite(num)) return '$0';
      const sign = num < 0 ? '−' : '';
      const abs = Math.abs(num);
      if (abs >= 100) return `${sign}$${Math.round(abs).toLocaleString('ru-RU')}`;
      return `${sign}$${abs.toFixed(1)}`;
    }

    function renderCalc() {
      if (!arpuRange || !metricsEl) return;
      const arpu = Math.max(1, Number(arpuRange.value));
      const baseMarginPct = Math.min(99, Math.max(1, Number(marginRange.value)));
      const churnPct = Math.max(0.5, Number(churnRange.value));
      const cac = Math.max(1, Number(cacRange.value));
      const aiCost = Math.max(0, Number(aiRange.value));

      arpuVal.textContent = `$${arpu}`;
      marginVal.textContent = `${baseMarginPct}%`;
      churnVal.textContent = `${churnPct.toFixed(1)}%`;
      cacVal.textContent = `$${cac}`;
      aiVal.textContent = `$${aiCost}`;

      const baseCogs = arpu * (1 - baseMarginPct / 100);
      const monthlyProfit = arpu - baseCogs - aiCost;
      const effMarginPct = (monthlyProfit / arpu) * 100;
      const lifetimeMonths = 100 / churnPct;

      let ltvText = 'Убыток';
      let ratioText = 'Отрицат.';
      let paybackText = 'Не окупается';
      let badgeCls = 'badge badge-emerald';
      let badgeTitle = 'Здоровая экономика';
      let verdictMsg = '';
      let ratioVal = 0;
      let paybackVal = Infinity;

      if (monthlyProfit <= 0) {
        badgeCls = 'badge badge-rose';
        badgeTitle = 'Убыточный рост';
        verdictMsg = `Каждый активный клиент приносит ${fmtUsd(monthlyProfit)} в месяц ещё до учёта CAC. Масштабирование рекламы при такой марже ускорит кассовый разрыв. Сначала снижайте стоимость AI/инфры (${fmtUsd(aiCost)} съедают ${Math.round((aiCost / arpu) * 100)}% чека) или пересматривайте тариф и лимиты.`;
      } else {
        const ltv = monthlyProfit * lifetimeMonths;
        ratioVal = ltv / cac;
        paybackVal = cac / monthlyProfit;
        ltvText = fmtUsd(ltv);
        ratioText = `${ratioVal.toFixed(2)}×`;
        paybackText = formatMonths(paybackVal);

        if (ratioVal < 1.5 || paybackVal > 24) {
          badgeCls = 'badge badge-rose';
          badgeTitle = 'Опасная зона P&L';
          verdictMsg = `Соотношение LTV/CAC (${ratioVal.toFixed(2)}×) слишком низкое, а окупаемость тянется ${paybackText}. После оплаты привлечения почти не остаётся денег на разработку. Ищите утечки в churn (${churnPct.toFixed(1)}%) и стоимости AI (${fmtUsd(aiCost)} / юзера).`;
        } else if (ratioVal < 3 || paybackVal > 14 || effMarginPct < 50) {
          badgeCls = 'badge badge-amber';
          badgeTitle = 'Хрупкий запас маржи';
          verdictMsg = `Экономика сходится в плюс (LTV/CAC ${ratioVal.toFixed(2)}×, Payback ${paybackText}), но запас прочности невелик: эффективная маржа ${effMarginPct.toFixed(0)}%. Увеличение стоимости клика на 20% или рост активности в AI-функциях быстро съест прибыль.`;
        } else {
          badgeCls = 'badge badge-emerald';
          badgeTitle = 'Здоровая экономика';
          verdictMsg = `Сильный профиль P&L: чистый вклад ${fmtUsd(monthlyProfit)} в месяц, эффективная маржа ${effMarginPct.toFixed(0)}%, LTV/CAC ${ratioVal.toFixed(2)}× и окупаемость ${paybackText}. Можно масштабировать привлечение и реинвестировать прибыль в продукт.`;
        }
      }

      if (verdictBadge) {
        verdictBadge.className = badgeCls;
        verdictBadge.textContent = badgeTitle;
      }

      const lifeWhole = Math.round(lifetimeMonths);
      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Валовая прибыль / мес</div>
          <div class="metric-card-val" style="color:${monthlyProfit > 0 ? 'var(--emerald)' : 'var(--rose)'};">${fmtUsd(monthlyProfit)}</div>
          <div class="metric-card-sub">Эффективная маржа: ${effMarginPct.toFixed(0)}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Расчётный LTV</div>
          <div class="metric-card-val">${ltvText}</div>
          <div class="metric-card-sub">Жизнь: ~${lifeWhole} ${pluralRu(lifeWhole, 'месяц', 'месяца', 'месяцев')}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">LTV / CAC</div>
          <div class="metric-card-val" style="color:${monthlyProfit <= 0 || ratioVal < 2 ? 'var(--rose)' : ratioVal < 3 ? 'var(--amber)' : 'var(--emerald)'};">${ratioText}</div>
          <div class="metric-card-sub">Ориентир: ≥ 3.0×</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Payback Period</div>
          <div class="metric-card-val" style="font-size:16px;">${paybackText}</div>
          <div class="metric-card-sub">Возврат CAC (${fmtUsd(cac)})</div>
        </div>
      `;

      /* Revenue composition bar */
      const totalDenom = Math.max(arpu, baseCogs + aiCost);
      const cogsShare = Math.min(100, (baseCogs / totalDenom) * 100);
      const aiShare = Math.min(100 - cogsShare, (aiCost / totalDenom) * 100);
      const profitShare = Math.max(0, 100 - cogsShare - aiShare);

      if (barEl && barLegendEl) {
        barEl.innerHTML = `
          <div style="width:${cogsShare.toFixed(1)}%; background:var(--amber);" title="Базовый COGS"></div>
          <div style="width:${aiShare.toFixed(1)}%; background:var(--rose);" title="AI и инфра"></div>
          <div style="width:${profitShare.toFixed(1)}%; background:var(--emerald);" title="Валовая прибыль"></div>
        `;
        barLegendEl.innerHTML = `
          <span><strong style="color:var(--amber);">■</strong> Базовый COGS: ${fmtUsd(baseCogs)}</span>
          <span><strong style="color:var(--rose);">■</strong> AI / инфра: ${fmtUsd(aiCost)}</span>
          <span><strong style="color:${monthlyProfit > 0 ? 'var(--emerald)' : 'var(--rose)'};">■</strong> ${monthlyProfit > 0 ? 'Валовая прибыль' : 'Дефицит на юзера'}: ${fmtUsd(monthlyProfit)}</span>
        `;
      }

      if (verdictText) {
        verdictText.innerHTML = `<strong>Вердикт P&amp;L:</strong> ${verdictMsg}`;
      }
    }

    function clearPresetActive() {
      presetBtns.forEach((b) => b.classList.remove('active'));
    }

    [arpuRange, marginRange, churnRange, cacRange, aiRange].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        clearPresetActive();
        renderCalc();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        arpuRange.value = String(p.arpu);
        marginRange.value = String(p.margin);
        churnRange.value = String(p.churn);
        cacRange.value = String(p.cac);
        aiRange.value = String(p.ai);
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCalc();
      });
    });
    renderCalc();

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
    helpers.mountQuiz(rootEl.querySelector('#quizContainer49'), rootEl.querySelector('#quizReset49'), [
      {
        q: '1. Команда посчитала LTV как ARPU ($50) / Churn (5%) = $1 000, хотя валовая маржа продукта 50%. К чему приведёт эта ошибка?',
        options: [
          'LTV окажется заниженным вдвое, и маркетинг недополучит бюджет.',
          'Ни к чему, потому что COGS учитывается отдельно в конце года.',
          'LTV завышен вдвое (реальный — $500): бизнес начнёт покупать рекламу по CAC $300–$400 в убыток.',
          'Ошибка влияет только на Payback Period, а на LTV/CAC не сказывается.'
        ],
        answer: 2,
        explanation: 'Настоящий LTV всегда считается от валовой прибыли с клиента, а не от грязной выручки. Иначе компания платит за привлечение больше, чем реально зарабатывает после оплаты серверов, комиссий и поддержки.'
      },
      {
        q: '2. В новом AI-сервисе подписка стоит $19/мес, базовый COGS $3, а активные пользователи сжигают LLM-токенов на $22/мес. Выручка растёт на 25% в месяц. Что происходит с P&L?',
        options: [
          'Каждый активный подписчик приносит минус $6 маржи в месяц — рост активности ускоряет сжигание денег.',
          'Если привлечь в 3 раза больше пользователей, себестоимость токенов автоматически упадёт до нуля.',
          'Пока выручка (MRR) растёт быстрее 20% в месяц, отрицательная маржа безопасна.',
          'Нужно просто увеличить бюджет на перформанс-рекламу, чтобы окупить разработку.'
        ],
        answer: 0,
        explanation: 'Переменный расход на токены растёт линейно с активностью, а не размазывается как постоянные затраты. Пока Contribution Margin отрицательный, масштабирование лишь увеличивает убыток.'
      },
      {
        q: '3. Почему в B2B-продукте Blended CAC $200 может скрывать серьёзную проблему в экономике роста?',
        options: [
          'Потому что Blended CAC не включает стоимость облачных серверов.',
          'Потому что его нельзя сравнить с валовой маржой.',
          'Потому что он учитывает только клиентов с годовыми контрактами.',
          'Потому что дешёвая органика усредняется с платными каналами, где реальный Paid CAC может быть $800 и не окупаться.'
        ],
        answer: 3,
        explanation: 'Органика ограничена по объёму. Когда компания пытается ускорить рост через платную рекламу, решает именно Paid CAC — если он не окупается, масштабирование сжигает бюджет.'
      },
      {
        q: '4. У SaaS-продукта отличный LTV/CAC = 4.2×, но CAC Payback равен 26 месяцам при помесячной оплате. В чём главный риск?',
        options: [
          'Высокий риск оттока только на первом месяце.',
          'Острый кассовый разрыв: компания должна больше двух лет финансировать маркетинг авансом, прежде чем вернёт вложенные деньги.',
          'LTV/CAC выше 4× означает, что тариф слишком дорогой для рынка.',
          'Риск отсутствует — главное, что LTV в четыре раза превышает CAC.'
        ],
        answer: 1,
        explanation: 'Хороший LTV/CAC показывает долгосрочную прибыльность, но Payback отвечает за скорость возврата живых денег. При 26-месячной окупаемости быстрый рост требует огромных оборотных средств.'
      },
      {
        q: '5. Какой аргумент лучше всего защитит двухнедельный спринт на переделку непонятного экрана биллинга перед CFO?',
        options: [
          '«Сейчас 1 200 обращений в саппорт в месяц по $6 связаны с ошибками оплаты — фикс вернёт ~$7 200 валовой прибыли ежемесячно и окупится за 2 месяца».',
          '«Интерфейс биллинга выглядит устаревшим по сравнению с конкурентами и портит визуальную консистентность».',
          '«Мы переведём все кнопки на новые токены OKLCH, что повысит качество дизайн-системы».',
          '«Пользователям станет приятнее работать с разделом настроек, и бренд получит больше доверия».'
        ],
        answer: 0,
        explanation: 'Перевод UX-проблемы в конкретную строку P&L (снижение COGS поддержки с понятным сроком окупаемости) даёт финансовому директору проверяемый инвестиционный кейс.'
      },
      {
        q: '6. Какое UX-решение напрямую снижает себестоимость (COGS) генеративной AI-фичи без ухудшения пользовательского опыта?',
        options: [
          'Запускать самую тяжёлую модель автоматически при каждом открытии карточки, чтобы ответ был готов заранее.',
          'Скрыть счётчик лимитов, чтобы пользователи не тревожились о расходе кредитов.',
          'Перевести фоновую классификацию на быструю дешёвую модель, кэшировать повторные запросы и запускать тяжёлый агент только по явному подтверждению.',
          'Увеличить длину системного промпта в три раза для всех экранов приложения.'
        ],
        answer: 2,
        explanation: 'Маршрутизация по сложности задачи, кэш и явный триггер тяжёлой генерации убирают холостые вызовы LLM и сохраняют валовую маржу продукта.'
      }
    ]);
  }
};
