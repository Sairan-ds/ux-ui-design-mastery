window.UX_LESSONS['51-ab-testing-statistical-traps'] = {
  lead: 'Урок 42 дал базу экспериментов: гипотеза, выборка и запрет на раннюю остановку. Теперь разберём, почему даже «аккуратные» A/B-тесты в зрелых командах регулярно обманывают: подглядывание, перекос трафика (SRM), проклятие малой мощности, ускорение через CUPED и нарушение независимости групп.',
  html: `
    <section class="lesson-section">
      <h2 id="why-ab-lies-51">Почему зелёный дашборд A/B-теста врёт чаще, чем кажется</h2>
      <p>В Уроке 42 мы разобрали карточку гипотезы и базовую формулу выборки. На практике этого хватает ровно до первых пяти сложных запусков. По публикациям платформ экспериментов Microsoft ExP, Booking и Airbnb, заметная доля «победителей», показавших <code>p-value &lt; 0.05</code> в наспех собранном отчёте, на деле оказывается шумом, багом сплиттера или временным всплеском любопытства.</p>
      <p>Когда команда выкатывает такой ложный выигрыш в продакшен, предсказанный прирост +12% бесследно растворяется в квартальном P&amp;L. После трёх таких случаев руководство перестаёт верить аналитике вообще. Чтобы этого не случилось, дизайнер и продакт уровня Staff+ должны замечать три скрытых статистических искажения ещё до принятия решения.</p>
      <ul>
        <li><strong>Подглядывание и множественные проверки:</strong> порог <code>α = 0.05</code> работает ровно один раз — в заранее зафиксированной точке финиша и по одной первичной метрике. Ежедневная проверка дашборда с правом «остановить, как только позеленело» раздувает долю ложных побед до 20–25%. Если вдобавок прогнать 20 сегментов и метрик, в среднем один «успех» гарантирован даже на пустом месте.</li>
        <li><strong>Недокормленные тесты и «проклятие победителя» (Type M error):</strong> Эндрю Гельман показал, что при низкой статистической мощности (например, 20–40% вместо 80%) через порог значимости пробиваются только случайно завышенные всплески. Если реальный эффект +2%, а тест рассчитан на MDE +15%, любая «значимая» победа покажет выдуманные +16% — ошибка масштаба в восемь раз.</li>
        <li><strong>Сломанная рандомизация (SRM):</strong> если в группу A попало 50 900 пользователей, а в группу B — 49 100, тест мёртв. Почти всегда это означает, что вариант B теряет часть аудитории из-за медленного редиректа, падения скрипта на Safari или бага с куками, а значит, вы сравниваете несравнимые группы.</li>
      </ul>

      <div class="callout callout-staff">
        <div class="callout-title">Закон Тваймана в экспериментах</div>
        <p>«Любая цифра, которая выглядит неожиданно интересной или слишком хорошей, скорее всего ошибочна». Если кнопка нового цвета подняла оплату на +28% за два дня, не открывайте шампанское — ищите сломанный трекинг, дубли событий или SRM.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="experiment-pipeline-svg-51">Конвейер надёжного эксперимента: интерактивная схема</h2>
      <p>Надёжный эксперимент держится на шести проверках от постановки гипотезы до holdout-замера — одного финального p-value мало. Кликайте по узлам конвейера ниже, чтобы увидеть инвариант, типичный симптом поломки и действие команды.</p>

      <div class="widget-card" id="expPipe51">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конвейер контроля качества A/B-эксперимента</div>
            <div class="widget-subtitle">Нажимайте на этапы от предрегистрации до holdout-проверки</div>
          </div>
          <span class="badge badge-accent" id="expPipeBadge51">Этап 1 из 6</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" style="padding:16px; overflow-x:auto;">
            <svg id="expPipeSvg51" viewBox="0 0 820 210" width="100%" style="display:block; min-width:620px; height:auto;" role="img" aria-label="Конвейер надёжного A/B-эксперимента">
              <defs>
                <marker id="ux51Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"></path>
                </marker>
              </defs>

              <!-- Connectors -->
              <line x1="254" y1="58" x2="288" y2="58" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux51Arrow)"></line>
              <line x1="530" y1="58" x2="564" y2="58" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux51Arrow)"></line>
              <path d="M 684 94 L 684 126" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux51Arrow)"></path>
              <line x1="564" y1="162" x2="530" y2="162" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux51Arrow)"></line>
              <line x1="288" y1="162" x2="254" y2="162" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#ux51Arrow)"></line>

              <!-- Row 1 -->
              <g class="exp-svg-node" data-enode="prereg" style="cursor:pointer;">
                <rect x="14" y="24" width="238" height="68" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="3"></rect>
                <text x="133" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">1. Pre-reg, MDE и OEC</text>
                <text x="133" y="70" text-anchor="middle" font-size="11" fill="var(--text-secondary)">1 метрика, срок и критерий до старта</text>
              </g>

              <g class="exp-svg-node" data-enode="split" style="cursor:pointer;">
                <rect x="292" y="24" width="236" height="68" rx="10" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.8"></rect>
                <text x="410" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--violet)">2. Единица сплита</text>
                <text x="410" y="70" text-anchor="middle" font-size="11" fill="var(--text-secondary)">User vs Account vs Geo-кластер</text>
              </g>

              <g class="exp-svg-node" data-enode="srm" style="cursor:pointer;">
                <rect x="568" y="24" width="236" height="68" rx="10" fill="var(--rose-soft)" stroke="var(--rose)" stroke-width="1.8"></rect>
                <text x="686" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--rose)">3. SRM Gate (24–48 ч)</text>
                <text x="686" y="70" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Хи-квадрат тест 50/50 · стоп-кран</text>
              </g>

              <!-- Row 2 (right to left) -->
              <g class="exp-svg-node" data-enode="cuped" style="cursor:pointer;">
                <rect x="568" y="128" width="236" height="68" rx="10" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8"></rect>
                <text x="686" y="154" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--emerald)">4. CUPED / Ковариаты</text>
                <text x="686" y="174" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Снижение дисперсии по предпериоду</text>
              </g>

              <g class="exp-svg-node" data-enode="horizon" style="cursor:pointer;">
                <rect x="292" y="128" width="236" height="68" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"></rect>
                <text x="410" y="154" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--amber)">5. Фикс. горизонт / GST</text>
                <text x="410" y="174" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Защита от peeking и кратных проверок</text>
              </g>

              <g class="exp-svg-node" data-enode="novelty" style="cursor:pointer;">
                <rect x="14" y="128" width="238" height="68" rx="10" fill="var(--coral-soft)" stroke="var(--coral)" stroke-width="1.8"></rect>
                <text x="133" y="154" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--coral)">6. Новизна и Holdout</text>
                <text x="133" y="174" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Проверка эффекта через 2–4 недели</text>
              </g>
            </svg>
          </div>
          <div id="expPipeDetail51" class="timeline-detail" style="margin-top:14px;"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="cuped-network-novelty-51">CUPED, сетевые эффекты и когда A/B-тест вообще бессмыслен</h2>

      <h3>Как CUPED ускоряет эксперименты почти вдвое без нового трафика</h3>
      <p>Главная причина, почему тесты на выручку или повторные заказы тянутся по два месяца — огромная природная дисперсия между людьми: один клиент покупает на $10, другой на $1 500. Метод <strong>CUPED (Controlled-experiment Using Pre-Experiment Data)</strong>, описанный аналитиками Microsoft в 2013 году, использует поведение тех же пользователей за 2–4 недели <em>до</em> старта эксперимента, чтобы вычесть из метрики предсказуемый индивидуальный фон.</p>
      <p>В формуле <code>Y_cuped = Y − θ × (X − E[X])</code> величина <code>X</code> — метрика пользователя в предпериоде, а <code>θ = Cov(Y, X) / Var(X)</code>. Среднее смещение не меняется, зато дисперсия падает в <code>(1 − ρ²)</code> раз, где <code>ρ</code> — корреляция между прошлым и текущим поведением. В зрелых продуктах с <code>ρ ≈ 0.65</code> дисперсия сокращается на ~42%: выборка и длительность теста уменьшаются почти вдвое при той же статистической мощности. Ограничение одно: для совершенно новых анонимных посетителей предпериода нет, поэтому CUPED для них не работает (или опирается только на грубые признаки устройства и региона).</p>

      <h3>Сетевые эффекты, нарушение SUTVA и кластерная рандомизация</h3>
      <p>Классический A/B-тест предполагает независимость пользователей (допущение SUTVA): то, что увидел участник группы B, не влияет на поведение участника группы A. В маркетплейсах, такси, доставке, соцсетях и командных B2B-инструментах это правило ломается. Если водитель или продавец из ветки B получает приоритетный интерфейс распределения заказов, он забирает заказы у водителя из ветки A в том же городе. Разница между B и A искусственно удваивается, хотя общее число заказов в городе не выросло ни на один.</p>
      <p>В таких системах делят не отдельных пользователей, а независимые <strong>кластеры</strong>: целые компании (account-level split для B2B), города или районы (geo-кластеры) либо интервалы времени поочерёдно (switchback-эксперименты: в чётные часы весь город в A, в нечётные — в B).</p>

      <h3>Эффект новизны и границы применимости A/B</h3>
      <p>Лояльные пользователи часто кликают по перекрашенному блоку из любопытства (эффект новизны) или, наоборот, временно тормозят, потеряв привычную кнопку (эффект первичности — primacy effect). Чтобы отличить устойчивый сдвиг от первой реакции, сравнивают поведение новых пользователей (у которых нет старой привычки) и старых, а для крупных редизайнов оставляют 5% контрольный holdout на 4–6 недель.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Когда A/B-тест бессмыслен</th>
              <th>Почему он сломается</th>
              <th>Что использовать вместо него</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Мало трафика (&lt; 300 конверсий в месяц на ветку)</td>
              <td>Тест поймает только гигантский сдвиг +40%+, мелкие улучшения утонут в шуме</td>
              <td>5–8 юзабилити-тестов, разбор записей сессий, когортный замер до/после</td>
            </tr>
            <tr>
              <td>Длинный цикл сделки в Enterprise (3–9 месяцев)</td>
              <td>Результат наступит, когда продукт уже дважды поменяется</td>
              <td>Пилоты с 3–5 клиентами, интервью с ЛПР, прокси-метрики активации</td>
            </tr>
            <tr>
              <td>Явный баг, падение скорости или нарушение a11y</td>
              <td>Тестировать сломанную кнопку на 50% аудитории — сознательная потеря денег</td>
              <td>Исправить сразу, проконтролировать ошибки и конверсию по мониторингу</td>
            </tr>
            <tr>
              <td>Ребрендинг, новая ценовая политика, юридические изменения</td>
              <td>Невозможно скрыть разную цену от пользователей без риска скандала и утечек</td>
              <td>Пошаговая раскатка по странам/сегментам, Synthetic Control, опросы готовности платить</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="mde-peeking-calc-51">Калькулятор MDE, длительности, CUPED и риска peeking</h2>
      <p>Проверьте, сколько дней реально займёт эксперимент, как сильно помогает CUPED и во сколько раз вырастает шанс поймать ложную победу, если команда «просто заглядывает в отчёт» каждый день.</p>

      <div class="widget-card" id="statLab51">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор MDE / длительности + инфляция ошибки при peeking</div>
            <div class="widget-subtitle">Настройте трафик, MDE, число подглядываний и режим CUPED (мощность 80%, базовая α = 5%)</div>
          </div>
          <span class="badge badge-emerald" id="statVerdictBadge51">Надёжный дизайн</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="statPresets51" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-abp="b2c">B2C чекаут</button>
            <button type="button" class="pill-toggle" data-abp="b2b">B2B онбординг</button>
            <button type="button" class="pill-toggle" data-abp="underpowered">Недокормленный тест</button>
            <button type="button" class="pill-toggle" data-abp="peeking">Ежедневный peeking</button>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Базовая конверсия (p₀)</span><span class="control-value" id="statBaseVal51">6.0%</span></div>
              <input type="range" id="statBaseRange51" min="1" max="30" step="0.5" value="6" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Относительный MDE</span><span class="control-value" id="statMdeVal51">+8%</span></div>
              <input type="range" id="statMdeRange51" min="2" max="35" step="1" value="8" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Дневной трафик на экран</span><span class="control-value" id="statTrafficVal51">8 000 / день</span></div>
              <input type="range" id="statTrafficRange51" min="200" max="50000" step="200" value="8000" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Число «подглядываний» за тест</span><span class="control-value" id="statPeeksVal51">1 проверка</span></div>
              <input type="range" id="statPeeksRange51" min="1" max="20" step="1" value="1" />
            </div>
          </div>

          <label style="display:inline-flex; align-items:center; gap:9px; padding:9px 13px; border-radius:9px; border:1px solid var(--border); background:var(--bg); cursor:pointer; font-size:13.5px; font-weight:600; margin-bottom:16px;">
            <input type="checkbox" id="statCupedCheck51" style="width:16px; height:16px; accent-color:var(--emerald); cursor:pointer;" />
            <span>Включить CUPED (предпериодная ковариата, −40% дисперсии при ρ ≈ 0.63)</span>
          </label>

          <div class="metrics-strip" id="statMetrics51" style="margin-top:0;"></div>

          <div class="studio-canvas" style="margin-top:16px; padding:16px 18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; font-size:12.5px; margin-bottom:6px;">
              <span style="font-weight:700; color:var(--text-secondary);">Реальный риск ложноположительного вывода (инфляция α)</span>
              <span class="mono" id="statAlphaRiskLabel51" style="font-weight:700; color:var(--emerald);">5.0% (норма)</span>
            </div>
            <div style="height:12px; border-radius:999px; background:var(--bg-subtle); border:1px solid var(--border); overflow:hidden;">
              <div id="statAlphaBar51" style="height:100%; width:15%; background:var(--emerald); transition:width 0.2s, background 0.2s;"></div>
            </div>
            <div id="statVerdictText51" class="level-verdict" style="margin-top:14px;"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="four-traps-accordion-51">Четыре главные ловушки A/B-тестов на продакшене</h2>
      <p>Разберите четыре сбоя, которые чаще всего всплывают на разборах экспериментов в крупных продуктах, и запомните короткую проверку для каждого.</p>

      <div class="accordion" id="statTraps51">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 1. Sample Ratio Mismatch (SRM) — перекос долей трафика</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Как выглядит:</strong> тест настроили 50/50, а через три дня в A 50 720 пользователей и в B 49 280. Кажется, разница меньше 1.5% — ерунда. Но критерий хи-квадрат для такой выборки даёт <code>p &lt; 0.00001</code>: случайностью это быть не может.<br />
            <strong>Почему опасно:</strong> обычно в ветке B падает клиентский рендер на части браузеров, дольше срабатывает редирект или иначе фильтруются боты. «Выжившие» пользователи в B систематически отличаются от A.<br />
            <strong>Правило:</strong> при провале SRM (<code>p &lt; 0.001</code>) анализ метрик сразу запрещён. Сначала чинят сплиттер и перезапускают тест.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 2. Peeking и «рыбалка по сегментам» (p-hacking)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Как выглядит:</strong> главный результат нейтральный (<code>p = 0.34</code>), но аналитик начинает резать отчёт по iOS/Android, регионам, новым/старым и 12 метрикам, пока не находит «+9% у женщин 25–34 на Android в Самаре, p = 0.04».<br />
            <strong>Почему опасно:</strong> при 20 независимых проверках вероятность хотя бы одной ложной тревоги равна <code>1 − 0.95²⁰ = 64%</code>.<br />
            <strong>Правило:</strong> сегментные находки постфактум считаются не результатом, а новой гипотезой для отдельного теста; если нужен ранний стоп, используют Group Sequential Testing (O’Brien-Fleming) или Always-Valid p-values.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 3. Недокормленный тест и ошибка масштаба (Type M)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Как выглядит:</strong> команда запускает тест на маленькой B2B-странице с мощностью 25%. Большинство таких тестов даст «нет эффекта», но редкий тест, который случайно перепрыгнул <code>p &lt; 0.05</code>, покажет +24% при истинном эффекте +3%.<br />
            <strong>Почему опасно:</strong> на основании раздутого прогноза +24% планируют годовой бюджет и квартальные цели, которые гарантированно не сходятся после раскатки.<br />
            <strong>Правило:</strong> если честный расчёт при мощности 80% требует больше 45–60 дней, сужайте задачу до качественного исследования, прокси-метрики выше по воронке или подключайте CUPED.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 4. Эффект новизны и перетекание между группами</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Как выглядит:</strong> яркий новый блок в личном кабинете даёт +18% кликов в первые 4 дня, на 10-й день прирост сдувается до +2%; либо в корпоративном SaaS один сотрудник видит вариант A, а его коллега в том же рабочем пространстве — вариант B.<br />
            <strong>Почему опасно:</strong> краткосрочный всплеск любопытства принимают за рост удержания, а смешение групп внутри одной компании или города искажает сам механизм работы продукта.<br />
            <strong>Правило:</strong> смотрите динамику эффекта по дням, разделяйте новых и вернувшихся пользователей и выбирайте уровень рандомизации (account / geo / switchback) по физике продукта.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-51">Практическое задание: аудит «успешного» A/B-теста на скрытые ловушки</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 51 · 35 минут</div>
        <h3 style="margin-top:0;">Проведите ревизию последнего эксперимента вашей команды</h3>
        <p>Возьмите отчёт по недавнему A/B-тесту (или смоделируйте свой кейс в калькуляторе выше) и прогоните его через шесть ворот качества. Выводы запишите в конспект урока.</p>
        <ul class="checklist" data-checklist-id="l51-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проверили пропорцию выборки A/B на SRM (если доли 50/50 разошлись статистически значимо — зафиксировали блокер).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Убедились, что длительность покрыла минимум 1–2 полных недельных цикла и не обрывалась по первому зелёному p-value.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проверили расчётный MDE и мощность: способен ли тест вообще заметить реалистичный эффект без завышения (Type M).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Оценили применимость CUPED: есть ли предпериодная метрика для снижения дисперсии.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Проверили риск сетевых эффектов и выбрали правильную единицу рандомизации (user, account, geo или switchback).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Посмотрели эффект отдельно для новых и старых пользователей, чтобы отсечь эффект новизны.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-secondary" id="practiceNotesBtn">Открыть конспект и записать аудит</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-51">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по статистическим ловушкам A/B-тестов</div>
            <div class="widget-subtitle">Проверьте защиту от SRM, peeking, недокормленных тестов и сетевых утечек</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset51">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer51"></div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="references-51">Первоисточники и литература</h2>
      <ul>
        <li><strong>Ron Kohavi, Diane Tang &amp; Ya Xu</strong> — <em>Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing</em> — главный индустриальный учебник по SRM, OEC, эффекту новизны и ловушкам масштабирования.</li>
        <li><strong>Alex Deng, Ya Xu, Ron Kohavi &amp; Toby Walker</strong> — <em>Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data</em> (WSDM 2013) — оригинальная статья по методу CUPED.</li>
        <li><strong>Aleksander Fabijan et al.</strong> — <em>Diagnosing Sample Ratio Mismatch in Online Controlled Experiments</em> (KDD 2019) — таксономия причин SRM и правила диагностики.</li>
        <li><strong>Evan Miller</strong> — <em>How Not To Run an A/B Test</em> (evanmiller.org) — классический наглядный разбор инфляции ошибки первого рода при подглядывании.</li>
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

    /* 1. Interactive SVG Experiment Pipeline */
    const pipeNodes = {
      prereg: {
        step: '1 из 6',
        title: 'Предрегистрация: OEC, MDE и фиксированный горизонт',
        invariant: 'Ровно 1 первичная метрика решения (OEC), 2–3 контрметрики и расчётная длительность зафиксированы до старта.',
        symptom: 'Если метрику успеха выбирают после выгрузки отчёта, команда подгоняет историю под случайный всплеск.',
        action: 'Оформите короткий pre-reg документ и согласуйте с аналитиком минимальный эффект, ради которого стоит катить фичу.'
      },
      split: {
        step: '2 из 6',
        title: 'Единица рандомизации и детерминированный сплит',
        invariant: 'Пользователь (или кластер) стабильно попадает в одну ветку через хеш ID + соль эксперимента и не влияет на соседнюю ветку.',
        symptom: 'Коллеги в одном B2B-аккаунте видят разный UI, или водители в одном городе делят общий пул заказов (нарушение SUTVA).',
        action: 'Для командного B2B сплитуйте по account_id, для маркетплейсов и доставки — по geo-кластерам или switchback-интервалам.'
      },
      srm: {
        step: '3 из 6',
        title: 'SRM Gate: автоматическая проверка 50/50 в первые 24–48 часов',
        invariant: 'Фактическое соотношение размеров групп A и B проходит хи-квадрат тест (p ≥ 0.001).',
        symptom: 'Расхождение даже 50.8% vs 49.2% на большой базе говорит о потере событий, падении скрипта или баге редиректа в одной из веток.',
        action: 'При красном SRM немедленно остановите чтение бизнес-метрик, найдите технический перекос по платформам/браузерам и перезапустите тест.'
      },
      cuped: {
        step: '4 из 6',
        title: 'CUPED: снижение дисперсии по данным предпериода',
        invariant: 'Ковариата X собирается строго до старта эксперимента, чтобы на неё никак не повлияло само изменение.',
        symptom: 'Без CUPED метрики выручки и повторных заказов имеют огромный разброс и требуют по 60–90 дней сбора.',
        action: 'Вычитайте предсказуемый фон предпериода (Y − θ(X − E[X])) для авторизованной аудитории — это сокращает дисперсию на 30–55%.'
      },
      horizon: {
        step: '5 из 6',
        title: 'Фиксированный горизонт или честные sequential bounds',
        invariant: 'Решение принимается один раз в конце расчётного срока (или по специальным границам Group Sequential Testing).',
        symptom: 'Ежедневное подглядывание в p-value разгоняет реальный уровень ложных побед с 5% до 20–25%.',
        action: 'Скрывайте значки «победитель» в дашборде до набора выборки либо настройте последовательный критерий с контролем alpha-spending.'
      },
      novelty: {
        step: '6 из 6',
        title: 'Проверка эффекта новизны и долгосрочный holdout',
        invariant: 'Эффект держится у новых пользователей и не затухает к концу второй недели у старой аудитории.',
        symptom: 'Резкий скачок CTR в первые 3 дня, который затем плавно сползает обратно к контрольной группе.',
        action: 'Смотрите график разницы по дням отдельно для новых и вернувшихся юзеров; для крупных изменений оставляйте 5% holdout на месяц.'
      }
    };

    const pipeSvg = rootEl.querySelector('#expPipeSvg51');
    const pipeDetail = rootEl.querySelector('#expPipeDetail51');
    const pipeBadge = rootEl.querySelector('#expPipeBadge51');
    let activePipeKey = 'prereg';

    function renderPipe() {
      if (!pipeSvg || !pipeDetail) return;
      const item = pipeNodes[activePipeKey];
      if (pipeBadge) pipeBadge.textContent = `Этап ${item.step}`;
      pipeSvg.querySelectorAll('.exp-svg-node').forEach((g) => {
        const isCurrent = g.dataset.enode === activePipeKey;
        const rect = g.querySelector('rect');
        if (rect) {
          rect.setAttribute('stroke-width', isCurrent ? '3.5' : '1.6');
          rect.style.opacity = isCurrent ? '1' : '0.82';
        }
      });
      pipeDetail.innerHTML = `
        <div style="font-weight:750; font-size:15px; margin-bottom:7px; color:var(--text);">${item.title}</div>
        <p style="margin:0 0 7px; font-size:14px;"><strong>Инвариант:</strong> ${item.invariant}</p>
        <p style="margin:0 0 7px; font-size:14px; color:var(--rose);"><strong>Как ломается:</strong> ${item.symptom}</p>
        <p style="margin:0; font-size:14px; color:var(--emerald);"><strong>Действие Staff+:</strong> ${item.action}</p>
      `;
    }

    if (pipeSvg) {
      pipeSvg.querySelectorAll('.exp-svg-node').forEach((g) => {
        g.addEventListener('click', () => {
          activePipeKey = g.dataset.enode;
          renderPipe();
        });
      });
      renderPipe();
    }

    /* 2. MDE, Duration, CUPED & Peeking Risk Calculator */
    // Exact calibrated two-sided alpha=0.05 inflation table (Armitage, McPherson & Rowe, 1969)
    const peekingAlphaTable = [
      0.050, 0.083, 0.107, 0.126, 0.142,
      0.155, 0.166, 0.176, 0.185, 0.193,
      0.200, 0.207, 0.213, 0.219, 0.224,
      0.229, 0.234, 0.239, 0.244, 0.248
    ];

    const presets = {
      b2c: { base: 6, mde: 8, traffic: 8000, peeks: 1, cuped: false },
      b2b: { base: 14, mde: 12, traffic: 1200, peeks: 1, cuped: true },
      underpowered: { base: 3, mde: 5, traffic: 1000, peeks: 1, cuped: false },
      peeking: { base: 8, mde: 10, traffic: 6000, peeks: 14, cuped: false }
    };

    const baseRange = rootEl.querySelector('#statBaseRange51');
    const mdeRange = rootEl.querySelector('#statMdeRange51');
    const trafficRange = rootEl.querySelector('#statTrafficRange51');
    const peeksRange = rootEl.querySelector('#statPeeksRange51');
    const cupedCheck = rootEl.querySelector('#statCupedCheck51');

    const baseVal = rootEl.querySelector('#statBaseVal51');
    const mdeVal = rootEl.querySelector('#statMdeVal51');
    const trafficVal = rootEl.querySelector('#statTrafficVal51');
    const peeksVal = rootEl.querySelector('#statPeeksVal51');

    const metricsEl = rootEl.querySelector('#statMetrics51');
    const verdictBadge = rootEl.querySelector('#statVerdictBadge51');
    const verdictText = rootEl.querySelector('#statVerdictText51');
    const alphaBar = rootEl.querySelector('#statAlphaBar51');
    const alphaRiskLabel = rootEl.querySelector('#statAlphaRiskLabel51');
    const presetBtns = rootEl.querySelectorAll('#statPresets51 [data-abp]');

    function calcPerVariant(p1, relMde, useCuped) {
      const p2 = Math.min(0.99, p1 * (1 + relMde));
      const diff = Math.max(0.0001, p2 - p1);
      const pBar = (p1 + p2) / 2;
      const zAlpha = 1.95996;
      const zBeta = 0.84162; // 80% power
      const num = Math.pow(
        zAlpha * Math.sqrt(2 * pBar * (1 - pBar)) + zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)),
        2
      );
      const raw = num / (diff * diff);
      const factor = useCuped ? 0.6 : 1.0;
      return Math.max(100, Math.ceil(raw * factor));
    }

    function renderStatCalc() {
      if (!baseRange || !metricsEl) return;
      const p0 = Math.max(0.005, Number(baseRange.value) / 100);
      const mde = Math.max(0.01, Number(mdeRange.value) / 100);
      const traffic = Math.max(100, Number(trafficRange.value));
      const peeks = Math.min(20, Math.max(1, Math.round(Number(peeksRange.value))));
      const useCuped = Boolean(cupedCheck && cupedCheck.checked);

      baseVal.textContent = `${(p0 * 100).toFixed(1)}%`;
      mdeVal.textContent = `+${Math.round(mde * 100)}%`;
      trafficVal.textContent = `${traffic.toLocaleString('ru-RU')} / день`;
      peeksVal.textContent = `${peeks} ${pluralRu(peeks, 'проверка', 'проверки', 'проверок')}`;

      const perVar = calcPerVariant(p0, mde, useCuped);
      const perVarNoCuped = calcPerVariant(p0, mde, false);
      const totalSample = perVar * 2;
      const rawDays = Math.max(1, Math.ceil(totalSample / traffic));
      const rawDaysNoCuped = Math.max(1, Math.ceil((perVarNoCuped * 2) / traffic));
      const savedDays = Math.max(0, rawDaysNoCuped - rawDays);
      const recDays = Math.max(14, rawDays);

      const realAlpha = peekingAlphaTable[peeks - 1] || 0.248;
      const realAlphaPct = (realAlpha * 100).toFixed(1);
      const targetCr = Math.min(99, p0 * (1 + mde) * 100).toFixed(2);

      let alphaColor = 'var(--emerald)';
      let alphaNote = 'норма';
      if (realAlpha >= 0.15) {
        alphaColor = 'var(--rose)';
        alphaNote = 'высокий риск шума';
      } else if (realAlpha > 0.055) {
        alphaColor = 'var(--amber)';
        alphaNote = 'завышенный риск';
      }

      if (alphaBar && alphaRiskLabel) {
        const barPct = Math.min(100, (realAlpha / 0.30) * 100);
        alphaBar.style.width = `${barPct.toFixed(1)}%`;
        alphaBar.style.background = alphaColor;
        alphaRiskLabel.style.color = alphaColor;
        alphaRiskLabel.textContent = `${realAlphaPct}% (${alphaNote})`;
      }

      let badgeCls = 'badge badge-emerald';
      let badgeTitle = 'Надёжный дизайн теста';
      let verdictMsg = '';

      if (peeks >= 5 && rawDays > 45) {
        badgeCls = 'badge badge-rose';
        badgeTitle = 'Долго и опасно (peeking)';
        verdictMsg = `Двойной удар: тест требует ${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')}, а ${peeks} ${pluralRu(peeks, 'подглядывание', 'подглядывания', 'подглядываний')} разгоняют риск ложной победы до ${realAlphaPct}%. Переходите на качественные тесты или прокси-метрику и уберите ранние остановки.`;
      } else if (peeks >= 5) {
        badgeCls = 'badge badge-rose';
        badgeTitle = `Ловушка peeking (α = ${realAlphaPct}%)`;
        verdictMsg = `По выборке тест реалистичен (${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')}), но ${peeks} ${pluralRu(peeks, 'подглядывание', 'подглядывания', 'подглядываний')} поднимают шанс признать победителем чистый шум в ${(realAlpha / 0.05).toFixed(1)} раза. Либо смотрите результат ровно один раз в конце, либо используйте последовательные границы (GST).`;
      } else if (rawDays > 45) {
        badgeCls = 'badge badge-rose';
        badgeTitle = 'Недокормленный тест';
        verdictMsg = `При таком трафике и MDE +${Math.round(mde * 100)}% набор выборки займёт ${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')} — слишком долго для продуктовой итерации. ${useCuped ? 'Даже с CUPED трафика не хватает: ' : 'Попробуйте включить CUPED, '}проверяйте более сильное изменение или используйте юзабилити-тесты.`;
      } else if (peeks > 1 || rawDays > 28) {
        badgeCls = 'badge badge-amber';
        badgeTitle = 'Требует осторожности';
        verdictMsg = `Набор выборки займёт ${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')} (рекомендуем держать не короче ${recDays} ${pluralRu(recDays, 'дня', 'дней', 'дней')}). ${peeks > 1 ? `Даже ${peeks} ${pluralRu(peeks, 'проверка', 'проверки', 'проверок')} увеличивают риск ложной тревоги до ${realAlphaPct}%. ` : ''}${useCuped ? `CUPED экономит ${savedDays} ${pluralRu(savedDays, 'день', 'дня', 'дней')}.` : 'Включение CUPED для возвратной аудитории сократит срок на 40%.'}`;
      } else {
        badgeCls = 'badge badge-emerald';
        badgeTitle = 'Надёжный дизайн теста';
        verdictMsg = `Хорошие параметры: выборка набирается за ${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')}, держите тест минимум ${recDays} ${pluralRu(recDays, 'день', 'дня', 'дней')} ради недельного цикла и сглаживания новизны. ${useCuped ? `CUPED сократил расчётный срок на ${savedDays} ${pluralRu(savedDays, 'день', 'дня', 'дней')}.` : 'Одна финальная проверка удерживает α строго на 5.0%.'}`;
      }

      if (verdictBadge) {
        verdictBadge.className = badgeCls;
        verdictBadge.textContent = badgeTitle;
      }

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Выборка (A + B)</div>
          <div class="metric-card-val">${totalSample.toLocaleString('ru-RU')}</div>
          <div class="metric-card-sub">${perVar.toLocaleString('ru-RU')} на ветку · цель ${targetCr}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Расчётный срок</div>
          <div class="metric-card-val" style="color:${rawDays > 45 ? 'var(--rose)' : rawDays > 28 ? 'var(--amber)' : 'var(--emerald)'};">${rawDays} ${pluralRu(rawDays, 'день', 'дня', 'дней')}</div>
          <div class="metric-card-sub">${useCuped ? `CUPED сэкономил ${savedDays} ${pluralRu(savedDays, 'день', 'дня', 'дней')}` : `Мин. цикл: ${recDays} ${pluralRu(recDays, 'день', 'дня', 'дней')}`}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Реальный риск α</div>
          <div class="metric-card-val" style="color:${alphaColor};">${realAlphaPct}%</div>
          <div class="metric-card-sub">Вместо номинальных 5.0%</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Рекомендация срока</div>
          <div class="metric-card-val" style="font-size:16px;">${rawDays > 60 ? 'Не запускать A/B' : `${recDays} ${pluralRu(recDays, 'день', 'дня', 'дней')}`}</div>
          <div class="metric-card-sub">${rawDays > 60 ? 'Перейти на Qual / прокси' : 'С учётом 2 полных недель'}</div>
        </div>
      `;

      if (verdictText) {
        verdictText.innerHTML = `<strong>Вердикт аналитика:</strong> ${verdictMsg}`;
      }
    }

    function clearStatPresetActive() {
      presetBtns.forEach((b) => b.classList.remove('active'));
    }

    [baseRange, mdeRange, trafficRange, peeksRange].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        clearStatPresetActive();
        renderStatCalc();
      });
    });

    if (cupedCheck) {
      cupedCheck.addEventListener('change', () => {
        clearStatPresetActive();
        renderStatCalc();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.abp];
        if (!p) return;
        baseRange.value = String(p.base);
        mdeRange.value = String(p.mde);
        trafficRange.value = String(p.traffic);
        peeksRange.value = String(p.peeks);
        if (cupedCheck) cupedCheck.checked = p.cuped;
        presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderStatCalc();
      });
    });
    renderStatCalc();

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
    helpers.mountQuiz(rootEl.querySelector('#quizContainer51'), rootEl.querySelector('#quizReset51'), [
      {
        q: '1. Через 48 часов после старта теста 50/50 в ветке A оказалось 61 200 пользователей, а в B — 58 800, при этом конверсия в B выше на +6% (p = 0.01). Каким должно быть первое действие?',
        options: [
          'Раскатывать вариант B, пока он показывает сильный плюс.',
          'Отрезать лишние 2 400 случайных юзеров из A, чтобы выровнять группы.',
          'Продлить тест ещё на две недели — перекос сгладится сам.',
          'Зафиксировать SRM (Sample Ratio Mismatch), не доверять метрикам и искать технический баг сплиттера или потери событий в B.'
        ],
        answer: 3,
        explanation: 'Перекос 61 200 vs 58 800 имеет крайне низкую вероятность случайности. Потерянные 2 400 юзеров в B почти наверняка сместили состав группы — выводы по таким цифрам недействительны.'
      },
      {
        q: '2. Что происходит с уровнем ложноположительных выводов (α = 5%), если команда проверяет дашборд каждый день в течение двух недель и готова остановить тест при первом p < 0.05?',
        options: [
          'Ничего не меняется: p-value всегда гарантирует ровно 5% ошибки.',
          'Реальная вероятность поймать ложную победу подскакивает с 5% до ~22%.',
          'Ошибка падает до 1%, потому что команда чаще контролирует качество.',
          'Инфляция ошибки возникает только при конверсии ниже 2%.'
        ],
        answer: 1,
        explanation: 'Многократная проверка накапливает шанс того, что случайное блуждание однажды коснётся границы значимости. Без sequential-поправок peeking делает четверть «побед» шумом.'
      },
      {
        q: '3. За счёт чего метод CUPED ускоряет A/B-эксперимент без увеличения трафика?',
        options: [
          'Вычитает индивидуальный фон поведения пользователей из предпериода, снижая дисперсию метрики без смещения среднего.',
          'Поднимает допустимый уровень ошибки α с 5% до 15%.',
          'Удаляет из выборки всех пользователей, которые не совершили покупку.',
          'Автоматически удваивает долю варианта B за счёт контроля.'
        ],
        answer: 0,
        explanation: 'CUPED использует корреляцию между прошлым (до старта теста) и текущим поведением юзера, уменьшая разброс данных в (1 − ρ²) раз.'
      },
      {
        q: '4. Вы тестируете новый интерфейс распределения заказов для курьеров доставки в одном городе. Почему обычный сплит 50/50 по user_id исказит результат?',
        options: [
          'Потому что у курьеров разные модели смартфонов.',
          'Потому что для курьеров нельзя рассчитать MDE.',
          'Из-за нарушения независимости (SUTVA): курьеры из группы B будут перехватывать общий пул заказов у курьеров группы A, искусственно удваивая разрыв.',
          'Потому что метод CUPED не совместим с мобильными приложениями.'
        ],
        answer: 2,
        explanation: 'На двусторонних рынках с общим пулом спроса и предложения группы конкурируют за одни и те же заказы. Нужна кластерная (geo) или временная (switchback) рандомизация.'
      },
      {
        q: '5. Чем опасно запускать «недокормленный» A/B-тест с малой мощностью (25–30%) и принимать решение, если он всё же дал p < 0.05?',
        options: [
          'Срабатывает ошибка масштаба (Type M): через порог проходят только случайно раздутые всплески, и наблюдаемый прирост в 2–4 раза завышает реальный.',
          'Тест с малой мощностью всегда показывает отрицательный эффект.',
          'Малая мощность автоматически вызывает Sample Ratio Mismatch.',
          'Опасности нет: если p < 0.05 достигнуто, размер эффекта уже доказан точно.'
        ],
        answer: 0,
        explanation: 'При низкой мощности маленький реальный эффект почти никогда не переходит порог значимости, кроме редких случаев удачного шума, что систематически завышает оценку выигрыша.'
      },
      {
        q: '6. После редизайна главного дашборда CTR нового блока вырос на +19% в первые три дня, а к десятому дню опустился до +1%. Как проверить, не был ли это эффект новизны?',
        options: [
          'Остановить тест задним числом на третьем дне, пока результат был лучшим.',
          'Разделить когорты на новых пользователей (без старой привычки) и вернувшихся, а также посмотреть динамику разницы по дням и на holdout-выборке.',
          'Увеличить размер кнопки в два раза на четвёртый день теста.',
          'Пересчитать p-value по одностороннему критерию.'
        ],
        answer: 1,
        explanation: 'У новых пользователей нет привычки к старому экрану, поэтому их метрика чище отражает устойчивую ценность редизайна, а график по дням сразу вскрывает затухающий всплеск любопытства.'
      }
    ]);
  }
};
