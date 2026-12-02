window.UX_LESSONS['43-ethics-dark-patterns-trust'] = {
  lead: 'Тёмные паттерны (Deceptive Patterns) поднимают конверсию на графике в пятницу и разрушают бизнес через квартал: растут чарджбэки, нагрузка на поддержку, отток и многомиллионные штрафы по DSA, GDPR и правилам FTC. Учимся распознавать манипуляции, заменять их честными альтернативами и защищать позицию цифрами.',
  html: `
    <section class="lesson-section">
      <h2 id="persuasion-vs-deception-43">Убедительный UX против манипуляции: где проходит граница</h2>
      <p>Продуктовый дизайн помогает бизнесу зарабатывать — в яркой главной кнопке, понятном сравнении тарифов или честном ограничении мест на вебинар нет ничего плохого. Граница проходит по <strong>информированному выбору</strong>: если человек понимает, на что соглашается, и легко может отказаться или отменить действие — это убедительный дизайн (Persuasive UX). Если интерфейс намеренно путает, стыдит, прячет отмену или врёт о дефиците, чтобы выбить клик вопреки интересам человека — это <strong>тёмный паттерн (Deceptive Pattern)</strong>, термин Гарри Бригнулла.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тёмный паттерн</th>
              <th>Как работает обман</th>
              <th>Честная альтернатива</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Roach Motel</strong> (ловушка для тараканов)</td>
              <td>Подписка оформляется в 1 клик, а отмена спрятана в 5 шагах или требует звонка в колл-центр в будни с 9 до 11.</td>
              <td>Симметрия усилий: отмена в 1–2 клика в том же разделе биллинга + опция «Поставить на паузу».</td>
            </tr>
            <tr>
              <td><strong>Confirmshaming</strong> (давление стыдом)</td>
              <td>Отказ подписан унизительно: «Нет, я не хочу становиться умнее и люблю переплачивать».</td>
              <td>Нейтральный отказ с уважением: «Не сейчас» или «Продолжить без скидки».</td>
            </tr>
            <tr>
              <td><strong>Fake Urgency / Scarcity</strong></td>
              <td>Таймер «Осталось 04:59», который обнуляется после перезагрузки страницы, и выдуманное «Сейчас смотрят 38 человек».</td>
              <td>Реальный дедлайн акции с датой окончания или честный остаток склада, связанный с базой данных.</td>
            </tr>
            <tr>
              <td><strong>Sneak into Basket</strong></td>
              <td>В чекауте заранее проставлена галочка «Страховка +490 ₽» или добавлен платный пакет без явного выбора.</td>
              <td>Пустой чекбокс по умолчанию с понятной пользой допуслуги (opt-in вместо opt-out).</td>
            </tr>
            <tr>
              <td><strong>Visual Interference</strong> (асимметрия выбора)</td>
              <td>В cookie-баннере кнопка «Принять всё» ярко-синяя, а «Отклонить» спрятана бледно-серым текстом в третьем меню.</td>
              <td>Равный визуальный вес кнопок «Принять все» и «Только необходимые» на первом экране.</td>
            </tr>
            <tr>
              <td><strong>Forced Continuity</strong></td>
              <td>Бесплатный триал молча превращается в годовое списание без напоминания и видимой даты продления.</td>
              <td>Чёткая дата первого списания на экране старта + письмо/пуш-напоминание за 3 дня до конца триала.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="deceptive-detector-43">Детектор тёмных паттернов: 4 реальных экрана «Манипуляция ↔ Этичная альтернатива»</h2>
      <p>Разберём четыре сценария, которые чаще всего встречаются в коммерческих проектах. Переключайте режим на каждом экране и сравните, как меняется нагрузка на поддержку, возвраты и правовой риск.</p>

      <div class="widget-card" id="darkDetector43">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный детектор Deceptive Patterns</div>
            <div class="widget-subtitle">Выберите сценарий и переключите экран из манипулятивного варианта в честную альтернативу</div>
          </div>
          <div class="pill-toggle-group" id="darkModeSwitch43">
            <button type="button" class="pill-toggle active" data-ethic="dark">Манипуляция (Deceptive)</button>
            <button type="button" class="pill-toggle" data-ethic="clean">Этичная альтернатива</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="darkScenarioTabs43">
            <button type="button" class="tab-btn active" data-sc="roach">1. Roach Motel (Отмена)</button>
            <button type="button" class="tab-btn" data-sc="shame">2. Confirmshaming</button>
            <button type="button" class="tab-btn" data-sc="timer">3. Ложный таймер</button>
            <button type="button" class="tab-btn" data-sc="cookie">4. Cookie-баннер</button>
          </div>

          <div class="studio-canvas">
            <div id="darkPreviewStage43" style="max-width:480px; margin:0 auto;"></div>
          </div>

          <div class="metrics-strip" id="darkImpactMetrics43"></div>
          <div class="level-verdict" id="darkLawVerdict43"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="regulation-business-43">Регуляторика 2025–2026 и разговор с бизнесом на языке денег</h2>
      <p>Аргумент «это неэтично, мне стыдно так рисовать» редко останавливает отдел маркетинга под конец квартала. Гораздо лучше работают два языка, которые руководство слышит мгновенно: <strong>юридические штрафы</strong> и <strong>экономика чарджбэков + LTV</strong>.</p>
      <ul>
        <li><strong>Евросоюз — Digital Services Act (DSA, ст. 25) и GDPR:</strong> прямой запрет интерфейсов, искажающих свободный выбор пользователя (асимметричные cookie-баннеры, назойливые повторы запросов, сложная отмена). Французский регулятор CNIL уже штрафовал Google (€150M) и Meta (€60M) за то, что отклонить cookies было сложнее, чем принять.</li>
        <li><strong>США — FTC (ROSCA и политика Click-to-Cancel):</strong> штрафы за скрытое автопродление и усложнённую отмену подписок. В 2022–2025 годах Epic Games выплатила <strong>$245 млн</strong> за запутанную механику покупок в Fortnite, а Amazon получила иск FTC из-за лабиринта отмены Prime («Iliad Flow»).</li>
        <li><strong>Локальное потребительское право (включая РФ):</strong> запрет навязывания дополнительных услуг и предпроставленных галочек согласия в чекауте (изменения в законе «О защите прав потребителей»); при жалобах и оспаривании платежей банк возвращает сумму покупателю, а эквайер штрафует мерчанта за высокий процент чарджбэков (&gt; 0.9% грозит отключением приёма карт).</li>
      </ul>

      <div class="widget-card" id="darkCostCalc43">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор скрытой цены тёмного паттерна (аргумент для CFO и PM)</div>
            <div class="widget-subtitle">Посчитайте, сколько компания теряет за год от «предвыбранной страховки» или спрятанной отмены подписки</div>
          </div>
          <span class="badge badge-rose" id="darkNetBadge43">Убыток за год</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Заказов / подписок в мес.</span><span class="control-value" id="dcOrdersVal43">5 000</span></div>
              <input type="range" id="dcOrdersRange43" min="1000" max="20000" step="500" value="5000" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Доп. выручка с обмана (в мес. 1)</span><span class="control-value" id="dcGainVal43">450 ₽</span></div>
              <input type="range" id="dcGainRange43" min="150" max="1500" step="50" value="450" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Доля «попавшихся» в 1-й мес.</span><span class="control-value" id="dcHitVal43">18%</span></div>
              <input type="range" id="dcHitRange43" min="5" max="40" step="1" value="18" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Потеря повторных покупок (12 мес.)</span><span class="control-value" id="dcLtvLossVal43">4 200 ₽</span></div>
              <input type="range" id="dcLtvLossRange43" min="1000" max="12000" step="200" value="4200" />
            </div>
          </div>

          <div class="metrics-strip" id="darkCostMetrics43" style="margin-top:0;"></div>
          <div class="level-verdict" id="darkCostSummary43"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="calm-tech-43">Calm Technology и как отказать бизнесу без морализаторства</h2>
      <p>Обратная сторона тёмных паттернов — принципы <strong>спокойных технологий (Calm Technology, Эмбер Кейс)</strong>: интерфейс требует ровно столько внимания, сколько нужно для задачи, не бомбардирует ложными красными точками на колокольчике уведомлений, делает действия обратимыми и честно показывает цену и последствия до клика.</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 1 · «Давайте уберём кнопку "Отменить подписку" в чат поддержки — отток снизится!»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <strong>Рабочий ответ дизайнера:</strong> «Отмены через поддержку увеличат нагрузку на операторов (каждый тикет стоит ~350–600 ₽) и поднимут чарджбэки через банк, когда человек просто заблокирует карту. Давайте проверим альтернативу: оставим честную отмену в 2 клика, но на шаге подтверждения предложим мягкую паузу на 1 месяц или переход на младший тариф — обычно это честно удерживает 15–25% уходящих без негатива и риска штрафов».
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 2 · «Поставь галочку платной страховки включённой по умолчанию — маркетинг просит +8% к среднему чеку»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <strong>Рабочий ответ дизайнера:</strong> «Предпроставленная платная услуга прямо нарушает закон о защите прав потребителей и даёт волну возвратов после оплаты. Вместо скрытой галочки давайте сделаем явный выбор из двух карточек („Без защиты“ и „С защитой — бесплатная замена за 1 день“) и протестируем честную подачу ценности в A/B-тесте с контрметрикой возвратов».
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 3 · «Повесим на карточку курса таймер на 15 минут, чтобы быстрее покупали»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <strong>Рабочий ответ дизайнера:</strong> «Если таймер сбрасывается после обновления страницы, пользователи мгновенно видят обман, и доверие к бренду обнуляется. Если нужна честная срочность, привяжем счётчик к реальной дате старта потока или реальному числу мест в группе из базы данных».
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Сценарий 4 · «Сделай красную точку на колокольчике, даже если там просто рекламная акция»</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <strong>Рабочий ответ дизайнера:</strong> «Через неделю пользователи перестанут открывать колокольчик вообще — мы убьём канал для важных сервисных уведомлений об оплатах и доставке. Разделим промо-подборки в отдельный тихий блок, а красную метку оставим только для сообщений, требующих действия человека».
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-43">Практическое задание: аудит 3 тёмных паттернов и честный редизайн</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 43 · 35 минут</div>
        <h3 style="margin-top:0;">Найдите 3 манипулятивных экрана в реальных сервисах и перепроектируйте их без потери бизнес-цели</h3>
        <p>Сделайте скриншоты трёх реальных экранов (отмена подписки, чекаут авиабилетов/доставки, cookie-баннер или попап подписки), классифицируйте приёмы и нарисуйте этичную замену с аргументацией для бизнеса.</p>
        <ul class="checklist" data-checklist-id="l43-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Собрали 3 реальных примера и точно назвали тип паттерна по классификации Гарри Бригнулла.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Для каждого примера определили исходную здоровую бизнес-цель (удержание, средний чек, сбор согласий).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Предложили честную UI-альтернативу, сохраняющую бизнес-цель без обмана и скрытых действий.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проверили, что отказ и отмена требуют не больше кликов и визуально равноправны согласию.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описали 2 контрметрики (возвраты, обращения в поддержку, повторные покупки) и юридический риск (DSA/FTC/ЗоЗПП).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Написали короткий абзац аргументации для PM на языке экономики и доверия без нравоучений.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-43">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по этике интерфейсов, Deceptive Patterns и праву</div>
            <div class="widget-subtitle">Финальная проверка Модуля 09</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset43">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer43"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Interactive Deceptive Patterns Detector */
    let currentSc = 'roach';
    let ethicMode = 'dark'; // 'dark' | 'clean'
    let fakeTimerSec = 299;
    let fakeTimerInterval = null;

    const scenariosMeta = {
      roach: {
        dark: {
          refunds: '21% чарджбэков',
          support: '+340% тикетов',
          trust: '−48% к возврату',
          law: 'Высокий (FTC Click-to-Cancel / DSA ст. 25)',
          verdict:
            '<strong>Roach Motel (ловушка на выходе):</strong> подписка включается в 1 клик, а отмена требует звонка в рабочие часы. Пользователи в ярости блокируют карту в банке — бизнес получает штрафы за чарджбэки, плохие отзывы в App Store и прямые претензии регуляторов.'
        },
        clean: {
          refunds: '2% возвратов',
          support: 'Самообслуживание',
          trust: '+22% возвращаются позже',
          law: 'Полное соответствие',
          verdict:
            '<strong>Честная симметрия + умное удержание:</strong> человек отменяет подписку за 2 клика в том же меню, где её подключал. При этом спокойная опция «Поставить на паузу на 30 дней» честно сохраняет часть клиентов без скандала.'
        }
      },
      shame: {
        dark: {
          refunds: 'Высокие отписки',
          support: 'Жалобы на спам',
          trust: 'Раздражение брендом',
          law: 'Средний (DSA — манипулятивный язык)',
          verdict:
            '<strong>Confirmshaming (давление стыдом):</strong> фраза «Нет, я люблю переплачивать» воспринимается как хамство. Краткосрочный сбор email слегка выше, но открываемость писем и доверие к бренду проседают.'
        },
        clean: {
          refunds: 'Чистая база',
          support: 'Минимум жалоб',
          trust: 'Уважительный тон',
          law: 'Полное соответствие',
          verdict:
            '<strong>Нейтральный отказ:</strong> ясная польза подписки и спокойная кнопка «Не сейчас». В базу попадают только заинтересованные люди — растёт доставляемость писем и конверсия рассылок.'
        }
      },
      timer: {
        dark: {
          refunds: '14% возвратов',
          support: '«Почему цена та же?»',
          trust: 'Обнуление доверия',
          law: 'Высокий (введение в заблуждение о цене)',
          verdict:
            '<strong>Ложная срочность (Fake Urgency):</strong> нажмите «Обновить страницу» прямо на карточке выше — таймер мгновенно сбросится обратно на 04:59! Такие фейковые счётчики запрещены директивами ЕС о недобросовестной коммерческой практике и FTC.'
        },
        clean: {
          refunds: '3% возвратов',
          support: 'Прозрачные условия',
          trust: 'Высокое доверие',
          law: 'Полное соответствие',
          verdict:
            '<strong>Честная дата акции:</strong> вместо тикающей паники указан реальный дедлайн потока и понятная политика возврата. Покупатель принимает спокойное решение и реже требует деньги назад.'
        }
      },
      cookie: {
        dark: {
          refunds: 'Риск штрафов',
          support: 'Жалобы на приватность',
          trust: 'Ощущение слежки',
          law: 'Критический (GDPR / CNIL штрафы €60–150M)',
          verdict:
            '<strong>Визуальная асимметрия (Visual Interference):</strong> кнопка «Принять всё» доминирует, а отказ спрятан за ссылкой настроек с 12 включёнными тумблерами. В ЕС такие баннеры официально признаны незаконными.'
        },
        clean: {
          refunds: 'Нет претензий',
          support: 'Нулевая нагрузка',
          trust: 'Спокойный вход',
          law: 'Соответствует GDPR и DSA',
          verdict:
            '<strong>Равноправный выбор на первом экране:</strong> кнопки «Принять все» и «Только необходимые» имеют одинаковый вес и доступность в один клик. Пользователь чувствует уважение с первой секунды на сайте.'
        }
      }
    };

    const modeSwitch = rootEl.querySelector('#darkModeSwitch43');
    const scenarioTabs = rootEl.querySelector('#darkScenarioTabs43');
    const stageEl = rootEl.querySelector('#darkPreviewStage43');
    const metricsEl = rootEl.querySelector('#darkImpactMetrics43');
    const verdictEl = rootEl.querySelector('#darkLawVerdict43');

    function formatMMSS(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function stopFakeTimer() {
      if (fakeTimerInterval) {
        clearInterval(fakeTimerInterval);
        fakeTimerInterval = null;
      }
    }

    function renderDetector() {
      if (!stageEl || !metricsEl || !verdictEl) return;
      stopFakeTimer();

      const isDark = ethicMode === 'dark';
      const meta = scenariosMeta[currentSc][ethicMode];

      if (currentSc === 'roach') {
        stageEl.innerHTML = isDark
          ? `
            <div style="background:var(--surface); border:1px solid var(--rose); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong>Управление подпиской Pro</strong>
                <span class="badge badge-rose">Манипуляция</span>
              </div>
              <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 12px;">Подписка 1 990 ₽/мес активна. Автопродление через 2 дня.</p>
              <div style="display:flex; flex-direction:column; gap:8px;">
                <button type="button" class="btn btn-primary" id="demoAction43" style="width:100%;">Остаться на Pro и сохранить привилегии</button>
                <div style="font-size:11.5px; color:var(--text-muted); text-align:center; line-height:1.45; margin-top:4px;">
                  Для расторжения договора позвоните на горячую линию +7 (800) 555-XX-XX (пн–чт, 10:00–12:00 МСК) и назовите номер паспорта.
                </div>
              </div>
            </div>`
          : `
            <div style="background:var(--surface); border:1px solid var(--emerald); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong>Управление подпиской Pro</strong>
                <span class="badge badge-emerald">Этично</span>
              </div>
              <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 14px;">Следующее списание 1 990 ₽ — 18 мая. Вы можете поставить паузу или отменить продление в один клик.</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" class="btn btn-secondary" id="demoPause43">Поставить на паузу (30 дн.)</button>
                <button type="button" class="btn btn-secondary" id="demoAction43" style="border-color:var(--rose); color:var(--rose);">Отменить продление</button>
              </div>
            </div>`;
      } else if (currentSc === 'shame') {
        stageEl.innerHTML = isDark
          ? `
            <div style="background:var(--surface); border:1px solid var(--rose); border-radius:12px; padding:18px; text-align:center;">
              <span class="badge badge-rose" style="margin-bottom:8px;">Confirmshaming</span>
              <div style="font-weight:800; font-size:17px; margin-bottom:6px;">Заберите секретную скидку 10%!</div>
              <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 14px;">Оставьте почту и подпишитесь на ежедневные письма от партнёров.</p>
              <button type="button" class="btn btn-primary" id="demoAction43" style="width:100%; margin-bottom:10px;">Да, я умный покупатель — хочу скидку!</button>
              <button type="button" id="demoReject43" style="background:none; border:none; color:var(--text-muted); font-size:12px; text-decoration:underline; cursor:pointer;">Нет, спасибо, я люблю переплачивать полную цену</button>
            </div>`
          : `
            <div style="background:var(--surface); border:1px solid var(--emerald); border-radius:12px; padding:18px; text-align:center;">
              <span class="badge badge-emerald" style="margin-bottom:8px;">Уважительный выбор</span>
              <div style="font-weight:800; font-size:17px; margin-bottom:6px;">Скидка 10% на первый заказ</div>
              <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 14px;">Пришлём промокод и дайджест новинок 1 раз в неделю. Отписка в один клик.</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:center;">
                <button type="button" class="btn btn-primary" id="demoAction43">Получить промокод</button>
                <button type="button" class="btn btn-secondary" id="demoReject43">Не сейчас</button>
              </div>
            </div>`;
      } else if (currentSc === 'timer') {
        fakeTimerSec = 299;
        stageEl.innerHTML = isDark
          ? `
            <div style="background:var(--surface); border:1px solid var(--rose); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                <span class="badge badge-rose">🔥 Осталось <span class="mono" id="fakeTimerClock43">${formatMMSS(fakeTimerSec)}</span></span>
                <span style="font-size:12px; color:var(--rose); font-weight:700;">👀 Сейчас смотрят 39 человек</span>
              </div>
              <div style="font-weight:800; font-size:16px; margin-bottom:4px;">Курс по аналитике · 14 900 ₽ <span style="text-decoration:line-through; color:var(--text-muted); font-weight:500;">49 000 ₽</span></div>
              <p style="font-size:13px; color:var(--text-secondary); margin:0 0 12px;">Цена сгорит через 5 минут навсегда! Осталось 1 место!</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                <button type="button" class="btn btn-primary" id="demoAction43">Купить срочно</button>
                <button type="button" class="btn btn-secondary" id="demoReloadTimer43">↻ Обновить страницу (проверить таймер)</button>
              </div>
            </div>`
          : `
            <div style="background:var(--surface); border:1px solid var(--emerald); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                <span class="badge badge-emerald">Честные условия</span>
                <span style="font-size:12px; color:var(--text-secondary);">Старт потока: 1 июня</span>
              </div>
              <div style="font-weight:800; font-size:16px; margin-bottom:4px;">Курс по аналитике · 14 900 ₽</div>
              <p style="font-size:13px; color:var(--text-secondary); margin:0 0 12px;">Цена раннего набора действует до 25 мая (23:59 МСК). Возврат 100% в первые 14 дней.</p>
              <button type="button" class="btn btn-primary" id="demoAction43">Записаться на поток</button>
            </div>`;

        if (isDark) {
          fakeTimerInterval = setInterval(() => {
            if (!rootEl.isConnected) {
              stopFakeTimer();
              return;
            }
            fakeTimerSec = fakeTimerSec > 1 ? fakeTimerSec - 1 : 299;
            const clockEl = rootEl.querySelector('#fakeTimerClock43');
            if (clockEl) clockEl.textContent = formatMMSS(fakeTimerSec);
          }, 1000);
        }
      } else if (currentSc === 'cookie') {
        stageEl.innerHTML = isDark
          ? `
            <div style="background:var(--surface); border:1px solid var(--rose); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <strong>Мы ценим вашу приватность</strong>
                <span class="badge badge-rose">Асимметрия</span>
              </div>
              <p style="font-size:12.5px; color:var(--text-secondary); margin:0 0 12px;">Мы и 284 рекламных партнёра собираем данные о поведении для персонализации.</p>
              <button type="button" class="btn btn-primary" id="demoAction43" style="width:100%; margin-bottom:8px;">Принять все cookies</button>
              <div style="text-align:center;">
                <button type="button" id="demoReject43" style="background:none; border:none; font-size:11.5px; color:var(--text-muted); cursor:pointer;">Управлять 284 партнёрами вручную →</button>
              </div>
            </div>`
          : `
            <div style="background:var(--surface); border:1px solid var(--emerald); border-radius:12px; padding:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <strong>Настройки файлов cookie</strong>
                <span class="badge badge-emerald">GDPR / DSA OK</span>
              </div>
              <p style="font-size:12.5px; color:var(--text-secondary); margin:0 0 12px;">Технические cookie нужны для работы корзины. Аналитику и рекламу можно включить по вашему желанию.</p>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button type="button" class="btn btn-secondary" id="demoReject43">Только необходимые</button>
                <button type="button" class="btn btn-primary" id="demoAction43">Принять все</button>
              </div>
            </div>`;
      }

      // Bind interactive mini-buttons inside preview
      const actBtn = stageEl.querySelector('#demoAction43');
      if (actBtn) {
        actBtn.addEventListener('click', () => {
          helpers.showToast(isDark ? 'Сработал манипулятивный сценарий' : 'Честное действие выполнено');
        });
      }
      const pauseBtn = stageEl.querySelector('#demoPause43');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          helpers.showToast('Подписка честно поставлена на паузу на 30 дней');
        });
      }
      const rejBtn = stageEl.querySelector('#demoReject43');
      if (rejBtn) {
        rejBtn.addEventListener('click', () => {
          helpers.showToast(
            isDark
              ? 'Отказ умышленно усложнён или формулировка давит на чувство вины'
              : 'Отказ принят в 1 клик без давления'
          );
        });
      }
      const reloadBtn = stageEl.querySelector('#demoReloadTimer43');
      if (reloadBtn) {
        reloadBtn.addEventListener('click', () => {
          fakeTimerSec = 299;
          const clockEl = rootEl.querySelector('#fakeTimerClock43');
          if (clockEl) clockEl.textContent = formatMMSS(fakeTimerSec);
          helpers.showToast('Таймер сбросился обратно на 04:59 — срочность выдумана!');
        });
      }

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Возвраты / чарджбэки</div>
          <div class="metric-card-val" style="font-size:15px; color:${isDark ? 'var(--rose)' : 'var(--emerald)'};">${meta.refunds}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Нагрузка поддержки</div>
          <div class="metric-card-val" style="font-size:15px; color:${isDark ? 'var(--amber)' : 'var(--emerald)'};">${meta.support}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Долгосрочное доверие</div>
          <div class="metric-card-val" style="font-size:15px; color:${isDark ? 'var(--rose)' : 'var(--emerald)'};">${meta.trust}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Регуляторный риск</div>
          <div class="metric-card-val" style="font-size:13.5px; color:${isDark ? 'var(--rose)' : 'var(--emerald)'};">${meta.law}</div>
        </div>
      `;

      verdictEl.style.borderLeftColor = isDark ? 'var(--rose)' : 'var(--emerald)';
      verdictEl.innerHTML = meta.verdict;
    }

    if (modeSwitch) {
      modeSwitch.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          modeSwitch.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          ethicMode = btn.dataset.ethic;
          renderDetector();
        });
      });
    }
    if (scenarioTabs) {
      scenarioTabs.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          scenarioTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          currentSc = btn.dataset.sc;
          renderDetector();
        });
      });
    }
    renderDetector();

    /* 2. Hidden Cost of Dark Pattern Calculator */
    const dcOrders = rootEl.querySelector('#dcOrdersRange43');
    const dcGain = rootEl.querySelector('#dcGainRange43');
    const dcHit = rootEl.querySelector('#dcHitRange43');
    const dcLtvLoss = rootEl.querySelector('#dcLtvLossRange43');
    const dcOrdersVal = rootEl.querySelector('#dcOrdersVal43');
    const dcGainVal = rootEl.querySelector('#dcGainVal43');
    const dcHitVal = rootEl.querySelector('#dcHitVal43');
    const dcLtvLossVal = rootEl.querySelector('#dcLtvLossVal43');
    const dcMetrics = rootEl.querySelector('#darkCostMetrics43');
    const dcSummary = rootEl.querySelector('#darkCostSummary43');
    const dcNetBadge = rootEl.querySelector('#darkNetBadge43');

    function fmtRub(n) {
      return Math.round(n).toLocaleString('ru-RU') + ' ₽';
    }

    function renderDarkCost() {
      if (!dcOrders || !dcMetrics) return;
      const orders = Number(dcOrders.value);
      const extraPrice = Number(dcGain.value);
      const hitRate = Number(dcHit.value) / 100;
      const ltvLossPerChurned = Number(dcLtvLoss.value);

      dcOrdersVal.textContent = orders.toLocaleString('ru-RU');
      dcGainVal.textContent = fmtRub(extraPrice);
      dcHitVal.textContent = `${Math.round(hitRate * 100)}%`;
      dcLtvLossVal.textContent = fmtRub(ltvLossPerChurned);

      const trickedUsers = Math.round(orders * hitRate);
      const visibleMonth1Gain = trickedUsers * extraPrice;

      // 35% of tricked users demand refund or file chargeback; 55% never buy again
      const refundUsers = Math.round(trickedUsers * 0.35);
      const directRefundAndSupportCost = refundUsers * (extraPrice + 520); // refund + support + chargeback fee avg
      const churnedUsers = Math.round(trickedUsers * 0.55);
      const lostRepeatRevenue = churnedUsers * ltvLossPerChurned;

      const net12mEffect = visibleMonth1Gain - directRefundAndSupportCost - lostRepeatRevenue;

      dcNetBadge.className = net12mEffect < 0 ? 'badge badge-rose' : 'badge badge-amber';
      dcNetBadge.textContent = net12mEffect < 0 ? `Убыток: −${fmtRub(Math.abs(net12mEffect))}` : `Плюс: +${fmtRub(net12mEffect)}`;

      dcMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Видимый плюс в 1-й мес.</div>
          <div class="metric-card-val" style="color:var(--emerald);">+${fmtRub(visibleMonth1Gain)}</div>
          <div class="metric-card-sub">${trickedUsers.toLocaleString('ru-RU')} попавшихся чел.</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Возвраты + поддержка + штрафы</div>
          <div class="metric-card-val" style="color:var(--amber);">−${fmtRub(directRefundAndSupportCost)}</div>
          <div class="metric-card-sub">~35% оспаривают списание</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Потеря повторного LTV (12 мес.)</div>
          <div class="metric-card-val" style="color:var(--rose);">−${fmtRub(lostRepeatRevenue)}</div>
          <div class="metric-card-sub">${churnedUsers.toLocaleString('ru-RU')} ушли к конкуренту</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Чистый итог за 12 мес.</div>
          <div class="metric-card-val" style="color:${net12mEffect < 0 ? 'var(--rose)' : 'var(--emerald)'};">${net12mEffect < 0 ? '−' + fmtRub(Math.abs(net12mEffect)) : '+' + fmtRub(net12mEffect)}</div>
          <div class="metric-card-sub">Без учёта возможных штрафов регулятора</div>
        </div>
      `;

      dcSummary.style.borderLeftColor = net12mEffect < 0 ? 'var(--rose)' : 'var(--amber)';
      dcSummary.innerHTML =
        net12mEffect < 0
          ? `<strong>Именно с этой таблицей стоит идти к PM:</strong> на недельном отчёте тёмный паттерн рисует «+${fmtRub(visibleMonth1Gain)}», но из-за возвратов, поддержки и потери повторных покупок бизнес уходит в чистый минус <strong>${fmtRub(Math.abs(net12mEffect))}</strong> с каждой месячной когорты — ещё до прихода юристов.`
          : `Даже в редкой модели одноразовых продаж без повторного LTV прямые затраты на возвраты и поддержку съедают заметную часть выручки, а риск блокировки эквайринга за чарджбэки (&gt;0.9%) и штрафы регулятора делают паттерн токсичным.`;
    }

    [dcOrders, dcGain, dcHit, dcLtvLoss].forEach((el) => {
      if (el) el.addEventListener('input', renderDarkCost);
    });
    renderDarkCost();

    /* 3. Accordions, Checklist & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer43'),
      rootEl.querySelector('#quizReset43'),
      [
        {
          q: '1. Подписка оформляется в один клик прямо в приложении, а для её отмены нужно звонить в колл-центр в будни с 10 до 12. Как называется такой тёмный паттерн?',
          options: [
            'Confirmshaming',
            'Roach Motel (ловушка на выходе)',
            'Progressive Disclosure',
            'Optimistic UI'
          ],
          answer: 1,
          explanation: 'Roach Motel — классический паттерн, где вход сделан максимально лёгким, а выход искусственно заблокирован бюрократией или лабиринтом экранов.'
        },
        {
          q: '2. Чем отличается убедительный UX (Persuasive Design) от манипуляции (Deceptive Pattern)?',
          options: [
            'Убедительный UX использует только чёрно-белые кнопки',
            'При убедительном UX пользователь принимает информированное решение, видит честные условия и может легко отказаться или отменить действие',
            'Манипуляция запрещена только в играх',
            'Между ними нет никакой разницы — любой коммерческий UI манипулирует'
          ],
          answer: 1,
          explanation: 'Критерий — информированный выбор и симметрия усилий. Подсветить выгодный тариф — нормально; скрыть автосписание или стыдить за отказ — манипуляция.'
        },
        {
          q: '3. Почему в cookie-баннерах в Евросоюзе (GDPR / DSA) запрещено делать кнопку «Принять всё» яркой на первом экране, а «Отклонить» прятать на три уровня глубже?',
          options: [
            'Потому что браузеры не поддерживают вложенные модалки',
            'Это нарушает принцип равноправного и свободного согласия (Visual Interference / DSA ст. 25) — за такую асимметрию регуляторы выписывают многомиллионные штрафы',
            'Потому что кнопка «Отклонить» должна быть шире кнопки «Принять»',
            'Запрещено использовать синий цвет в баннерах'
          ],
          answer: 1,
          explanation: 'Европейские регуляторы (включая CNIL и Еврокомиссию по DSA) требуют, чтобы отказаться от трекинга было так же просто, как согласиться.'
        },
        {
          q: '4. Маркетинг просит добавить предпроставленную галочку платной страховки в чекауте. Какой аргумент дизайнера сработает лучше всего на встрече с PM и бизнесом?',
          options: [
            '«Мне не нравится, как галочка смотрится на сетке»',
            'Показать расчёт возвратов, нагрузки на поддержку, риска чарджбэков и юридических ограничений + предложить честную альтернативу с A/B-тестом и контрметриками',
            'Молча сверстать макет и скрыть галочку перед релизом',
            'Согласиться без вопросов, потому что за метрики отвечает только маркетинг'
          ],
          answer: 1,
          explanation: 'Перевод дискуссии на экономику LTV, стоимость тикетов поддержки, чарджбэки и правовые риски вместе с конструктивной альтернативой даёт дизайнеру реальное влияние.'
        },
        {
          q: '5. Как называется паттерн, когда кнопка закрытия попапа подписана «Нет, спасибо, я не хочу развиваться и люблю терять деньги»?',
          options: [
            'Sneak into Basket',
            'Confirmshaming',
            'Forced Continuity',
            'Bait and Switch'
          ],
          answer: 1,
          explanation: 'Confirmshaming пытается пристыдить пользователя за отказ от предложения, создавая эмоциональный дискомфорт.'
        },
        {
          q: '6. Какой из вариантов соответствует принципам Calm Technology и честного удержания при отмене подписки?',
          options: [
            'Скрыть кнопку отмены за 7 экранами и убрать подтверждение на почту',
            'Дать отмену в 1–2 клика, честно показать дату окончания оплаченного периода и предложить необязательную паузу на месяц',
            'Показать красный мигающий таймер «Ваш аккаунт удалится через 60 секунд»',
            'Списывать деньги дальше, пока клиент не напишет бумажное заявление'
          ],
          answer: 1,
          explanation: 'Прозрачная отмена с мягкой альтернативой (пауза или даунгрейд) сохраняет уважение к пользователю и часто возвращает его в продукт позже.'
        }
      ]
    );
  }
};
