window.UX_LESSONS['09-ai-research-synthesis'] = {
  lead: 'LLM сокращают расшифровку и первичную разметку интервью с двух дней до двух часов — но при небрежном промпте тихо выдумывают цифры, сглаживают противоречия и подталкивают команду к ложным решениям. Собираем надёжный AI-пайплайн с цитатами, атомарный репозиторий и чёткие границы синтетических пользователей.',
  html: `
    <section class="lesson-section">
      <h2 id="ai-research-pipeline-09">Пайплайн 2026: как ускорить синтез в 5 раз и не потерять правду</h2>
      <p>Главная ошибка при работе с AI в исследованиях — переложить на модель <em>мышление</em> вместо <em>рутинной сортировки</em>. Когда дизайнер скидывает 6 часовых транскриптов в чат и пишет «Выдели главные выводы», модель выдаёт гладкий корпоративный текст, который звучит убедительно, но теряет редкие крайние случаи, эмоции и реальные пропорции.</p>
      <p>Рабочий принцип 2026 года: <strong>модель отвечает за навигацию, тегирование и поиск цитат; человек отвечает за интерпретацию, контраргументы и продуктовое решение</strong>. Нажмите на каждый шаг пайплайна ниже.</p>

      <div class="widget-card" id="aiPipeWidget09">
        <div class="widget-header">
          <div>
            <div class="widget-title">5 шагов безопасного AI-синтеза исследований</div>
            <div class="widget-subtitle">От записи звонка до проверяемой карточки в репозитории команды</div>
          </div>
          <span class="badge badge-accent">Human-in-the-Loop</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="aiPipeTrack09"></div>
          <div class="timeline-detail" id="aiPipeDetail09"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="grounded-synthesis-lab-09">Сырой AI-пересказ vs Grounded-синтез с цитатами и таймкодами</h2>
      <p>В исследованиях действует жёсткое правило <strong>grounding (заземления)</strong>: ни одно утверждение модели не считается фактом, пока рядом не стоят код респондента, точный таймкод и дословная цитата из транскрипта. Ещё важнее просить модель отдельно выводить <em>противоречащие сигналы</em> и <em>то, чего в данных нет</em> — иначе LLM автоматически сгладит острые углы.</p>
      <p>Сравните два результата на одном и том же массиве из 5 интервью о мобильном банкинге. Включите режим <strong>«Аудит фактов»</strong>, чтобы увидеть, где сырой пересказ тихо соврал.</p>

      <div class="widget-card" id="groundingCompareWidget09">
        <div class="widget-header">
          <div>
            <div class="widget-title">Сравнение: Сырой AI-пересказ vs Grounded-синтез</div>
            <div class="widget-subtitle">Один и тот же набор из 5 интервью, два принципиально разных уровня доверия</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-gmode="raw">Сырой AI-пересказ</button>
            <button type="button" class="pill-toggle" data-gmode="grounded">Grounded-синтез</button>
            <button type="button" class="pill-toggle" id="groundAuditBtn09">Аудит фактов: выкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="groundCanvas09"></div>
          <div class="metrics-strip" id="groundMetrics09"></div>
          <div style="margin-top:14px;">
            <button type="button" class="btn btn-sm btn-secondary" id="promptToggleBtn09">Показать рабочий Grounded-промпт</button>
            <pre id="promptBox09" style="display:none; margin-top:10px;"><code>Ты помогаешь UX-исследователю разобрать обезличенные транскрипты интервью (R01–R05).
Строгие правила:
1. Запрещено обобщать словами «большинство», «многие» или выдумывать проценты. Всегда указывай точное число (например, «2 из 5: R02, R04»).
2. Каждый тезис обязан сопровождаться дословной цитатой и таймкодом [R0X · MM:SS]. Если прямой цитаты нет — не включай тезис.
3. Разделяй сегменты: не смешивай новых пользователей и опытных клиентов в одном выводе.
4. Отдельным блоком выпиши «Противоречия и исключения» (где люди говорили противоположное) и «Пробелы в данных» (на какие вопросы в записях нет ответа).
Формат ответа: Тема → Наблюдение → Кто упомянул → Прямая цитата [Код · Таймкод] → Противоречие.</code></pre>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="atomic-repository-09">Атомарный UX-research и репозиторий (Dovetail, Notion, Linear)</h2>
      <p>Даже идеальный отчёт в Google Docs умирает через три недели: новые сотрудники его не находят, а через полгода команда снова платит за те же интервью. Томер Шарон предложил модель <strong>Atomic UX Research</strong> — хранить знания не в «кирпичах» презентаций, а в переиспользуемых атомах, связанных цепочкой:</p>
      <pre><code>Исследование (источник и дата) → Факт (цитата / клип 20 сек) → Атом знания (Nugget) → Продуктовое решение (ссылка на Jira/Linear)</code></pre>
      <p>Каждый атом помечается четырьмя тегами: <code>сегмент</code>, <code>этап пути</code>, <code>тема боли</code> и <code>срок актуальности</code> (если экрану больше года, старый факт нельзя тащить в спор без перепроверки).</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Размер команды</th>
              <th>Рабочий стек репозитория</th>
              <th>Как встроить AI без хаоса</th>
              <th>Типичный риск</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1–3 дизайнера (стартап)</strong></td>
              <td>Notion / Obsidian + папка с таймкод-транскриптами</td>
              <td>База карточек с полями «Цитата», «Сегмент», «Ссылка на задачу»; локальный или приватный AI-поиск по базе.</td>
              <td>Через 2 месяца теги расползаются на 90 синонимов — держите жёсткий словарь из 10–15 тегов.</td>
            </tr>
            <tr>
              <td><strong>Продуктовая команда (5–20 чел.)</strong></td>
              <td>Dovetail / Condens / EnjoyHQ + связка с Linear/Jira</td>
              <td>Авторасшифровка видео, быстрая нарезка 20-секундных клипов, прикрепление клипов прямо в тикеты инженерам.</td>
              <td>Никто кроме исследователя не заходит в Dovetail — поэтому каждую пятницу шлите 3 коротких клипа в общий чат команды.</td>
            </tr>
            <tr>
              <td><strong>Крупный B2B / Enterprise</strong></td>
              <td>Корпоративный репозиторий + Zero-Data-Retention LLM</td>
              <td>Единый поиск по тикетам поддержки, звонкам продаж и UX-интервью с контролем доступа (RBAC) и маскированием PII.</td>
              <td>Загрузка конфиденциальных данных клиентов в личные бесплатные аккаунты нейросетей.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="synthetic-users-lab-09">Синтетические пользователи: где они экономят часы, а где опасны</h2>
      <p>В 2025–2026 годах рынок заполонили сервисы «проведите 100 интервью с AI-персонами за 5 минут». Исследования Nielsen Norman Group показывают трезвую картину: языковые модели генерируют <em>правдоподобный усреднённый текст</em> на основе интернет-дискуссий, склонны к соглашательству (sycophancy) и не обладают реальными деньгами, усталостью, стыдом, спешкой и физическими ограничениями.</p>
      <p>При этом полностью запрещать синтетические прогоны тоже неразумно — на ранней подготовке они экономят часы. Проверьте своё чутьё в тренажёре ниже: для 6 рабочих сценариев выберите вердикт.</p>

      <div class="widget-card" id="synthCheckerWidget09">
        <div class="widget-header">
          <div>
            <div class="widget-title">Чекер: когда синтетические пользователи подходят, а когда опасны</div>
            <div class="widget-subtitle">Оцените 6 рабочих сценариев и сравните своё решение с практикой NN/g</div>
          </div>
          <span class="badge badge-violet" id="synthScoreBadge09">Верно: 0 / 6</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="synthStage09"></div>
          <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12.5px; color:var(--text-muted);" id="synthHint09">Выберите вердикт для каждого сценария</span>
            <button type="button" class="btn btn-sm btn-secondary" id="synthResetBtn09">Сбросить чекер</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="privacy-pii-09">Приватность, PII и юридическая гигиена при работе с AI</h2>
      <p>Один загруженный в публичный чат транскрипт, где клиент назвал фамилию, номер договора, ИНН компании и внутренние финансовые цифры, способен создать серьёзный инцидент безопасности. Перед любой AI-обработкой исследований соблюдайте пять правил:</p>

      <div class="callout callout-warn">
        <div class="callout-title">Пять обязательных правил защиты данных (PII и NDA)</div>
        <p><strong>1. Информированное согласие.</strong> Предупреждайте респондента до старта записи не только о видео, но и о том, что расшифровка обрабатывается программными инструментами, и фиксируйте согласие.<br />
        <strong>2. Обезличивание до загрузки (Redaction).</strong> Заменяйте ФИО на код <code>R01</code>, удаляйте телефоны, email, номера карт, ИНН, названия закрытых работодателей и скриншоты с личными данными.<br />
        <strong>3. Ноль обучения на ваших данных.</strong> Используйте только корпоративные тарифы или API с отключённым дообучением (Zero Data Retention), а не личные бесплатные аккаунты.<br />
        <strong>4. Локальный контур для медицины, финтеха и госсектора.</strong> Для чувствительных записей запускайте расшифровку локально (Whisper) и работайте в утверждённом закрытом контуре компании.<br />
        <strong>5. Срок хранения сырых записей.</strong> Удаляйте исходные видео через 90–180 дней, оставляя в репозитории только обезличенные текстовые атомы и короткие согласованные фрагменты.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-09">Практическое задание: сверьте ручной и AI-синтез</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 09 · 35–45 минут</div>
        <h3 style="margin-top:0;">Найдите расхождения между собственным разбором и Grounded AI-синтезом</h3>
        <p>Возьмите 3 обезличенных транскрипта интервью (или 20 подробных отзывов реальных пользователей из App Store / Google Play на одно приложение). Проведите короткий ручной разбор, а затем прогоните те же тексты через Grounded-промпт из этого урока и сверьте результаты по чек-листу.</p>

        <ul class="checklist" data-checklist-id="l09-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Исходные тексты полностью очищены от персональных данных (PII: имена, почты, телефоны, названия компаний заменены на коды R01–R03).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Сначала вручную выписаны 3–5 главных повторяющихся проблем и 1 неожиданное исключение (до запуска AI).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>AI-синтез выполнен с обязательными прямыми цитатами, кодами источников и отдельным блоком противоречий.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Каждая цитата из ответа модели проверена поиском по исходнику (Ctrl+F), чтобы исключить додуманные формулировки.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Оформлены минимум 3 атомарные карточки (Nuggets) в формате «Факт → Цитата → Сегмент → Предложение в бэклог».</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice09">Открыть конспект для разбора</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-09">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 09</div>
            <div class="widget-subtitle">Проверьте умение строить Grounded-синтез, избегать галлюцинаций и защищать данные</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset09">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer09"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. AI Research Pipeline Timeline */
    const pipeSteps09 = [
      {
        num: '01',
        name: 'Запись и согласие',
        goal: 'Получить чистое аудио и явное согласие респондента на запись и программную обработку текста.',
        ai: 'Автозапись с разделением дорожек спикеров (диаризация) — потом модель не путает слова интервьюера со словами респондента.',
        pitfall: 'Записать оба голоса в одну дорожку без меток спикеров: AI начнёт приписывать ваши наводящие вопросы пользователю.'
      },
      {
        num: '02',
        name: 'Обезличивание (PII)',
        goal: 'Удалить имена, телефоны, email, номера карт, ИНН и названия закрытых компаний до отправки текста в облачную модель.',
        ai: 'Автоматический скрипт замены PII по шаблонам + быстрый ручной просмотр перед загрузкой.',
        pitfall: 'Кинуть сырой транскрипт клиента с реальными паспортными данными в публичный чат с включённым дообучением.'
      },
      {
        num: '03',
        name: 'Транскрипт с таймкодами',
        goal: 'Получить точный текст с метками времени [MM:SS] и исправить отраслевые термины, которые ASR распознал криво.',
        ai: 'Модели распознавания речи (Whisper / встроенная расшифровка) экономят до 90% времени на наборе текста.',
        pitfall: 'Не проверить терминологию: «эквайринг» превращается в «аквариум», а «СБП» — в «СПб», искажая смысл.'
      },
      {
        num: '04',
        name: 'Grounded-тегирование',
        goal: 'Сгруппировать повторяющиеся боли, обходные пути и противоречия со строгой привязкой к прямым цитатам.',
        ai: 'Первичная разметка по вашему словарю тегов, поиск контраргументов и пробелов в данных за 10 минут.',
        pitfall: 'Принять саммари на веру без проверки цитат поиском по исходнику и без просмотра хотя бы ключевых моментов видео.'
      },
      {
        num: '05',
        name: 'Атомы в репозитории',
        goal: 'Сохранить проверяемые карточки (Nuggets) с датой, сегментом и 20-секундными клипами рядом с задачами разработки.',
        ai: 'Генерация черновиков карточек по единому шаблону и семантический поиск по прошлым исследованиям команды.',
        pitfall: 'Сложить всё в один длинный PDF «Отчёт_финал_v3.pdf», который никто не откроет через месяц.'
      }
    ];

    let activePipe09 = 0;
    const pipeTrack09 = rootEl.querySelector('#aiPipeTrack09');
    const pipeDetail09 = rootEl.querySelector('#aiPipeDetail09');

    function renderPipe09() {
      if (!pipeTrack09 || !pipeDetail09) return;
      pipeTrack09.innerHTML = pipeSteps09
        .map(
          (s, idx) => `
          <button type="button" class="timeline-step ${idx === activePipe09 ? 'active' : ''}" data-pidx="${idx}">
            <div class="timeline-step-num">Шаг ${s.num}</div>
            <div class="timeline-step-name">${s.name}</div>
          </button>`
        )
        .join('');

      const cur = pipeSteps09[activePipe09];
      pipeDetail09.innerHTML = `
        <div style="font-weight:750; font-size:15.5px; margin-bottom:10px;">${cur.num}. ${cur.name}</div>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Задача этапа:</strong> ${cur.goal}</p>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Роль AI:</strong> <span style="color:var(--emerald);">${cur.ai}</span></p>
        <p style="margin:0; font-size:14px; color:var(--rose);"><strong>Где ломается доверие:</strong> ${cur.pitfall}</p>
      `;

      pipeTrack09.querySelectorAll('.timeline-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          activePipe09 = Number(btn.dataset.pidx);
          renderPipe09();
        });
      });
    }
    renderPipe09();

    /* 2. Raw AI Summary vs Grounded Synthesis */
    let gMode09 = 'raw';
    let gAuditOn09 = false;
    const groundCanvas09 = rootEl.querySelector('#groundCanvas09');
    const groundMetrics09 = rootEl.querySelector('#groundMetrics09');
    const groundModeBtns09 = rootEl.querySelectorAll('#groundingCompareWidget09 [data-gmode]');
    const groundAuditBtn09 = rootEl.querySelector('#groundAuditBtn09');
    const promptToggleBtn09 = rootEl.querySelector('#promptToggleBtn09');
    const promptBox09 = rootEl.querySelector('#promptBox09');

    function renderGrounding09() {
      if (!groundCanvas09 || !groundMetrics09) return;

      const auditTag = (text, color) =>
        gAuditOn09
          ? `<span style="display:inline-block; margin-left:6px; padding:1px 6px; border-radius:4px; font-family:var(--font-mono); font-size:10.5px; font-weight:700; background:${color}; color:#fff; vertical-align:middle;">${text}</span>`
          : '';

      if (gMode09 === 'raw') {
        const badSpan = (content, tag) =>
          gAuditOn09
            ? `<span style="background:var(--rose-soft); border-bottom:2px solid var(--rose); padding:1px 3px; border-radius:3px;">${content}</span>${auditTag(tag, 'var(--rose)')}`
            : content;

        groundCanvas09.innerHTML = `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px; font-size:14px; line-height:1.65;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <strong>Ответ на промпт «Сделай краткое саммари 5 интервью»</strong>
              <span class="badge badge-rose">Высокий риск искажений</span>
            </div>
            <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:10px;">
              <li>${badSpan('Подавляющее большинство пользователей (около 80%)', 'Галлюцинация: было 2 из 5')} недовольны разделом переводов и просят переделать его с нуля.</li>
              <li>${badSpan('Клиенты отмечают, что приложению не хватает AI-ассистента для планирования бюджета', 'Додумано: сказал сам интервьюер')}, который автоматически давал бы советы по инвестициям.</li>
              <li>${badSpan('Пользователи единогласно хотят видеть все счета на одном главном экране без скрытия баланса', 'Склейка сегментов: 2 просили скрывать баланс')}.</li>
            </ul>
            ${
              gAuditOn09
                ? `<div style="margin-top:14px; padding:11px 13px; border-radius:8px; background:var(--rose-soft); border-left:3px solid var(--rose); font-size:13px; color:var(--text);">
                     <strong>Что выявила проверка по транскриптам:</strong> 1) Про переводы жаловались только 2 новых клиента из 5. 2) Про AI-ассистента спросил сам ведущий, а респондент вежливо кивнул «ну да, прикольно». 3) Двое людей, которые открывают банк в метро, наоборот, просили прятать баланс.
                   </div>`
                : ''
            }
          </div>
        `;

        groundMetrics09.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Проверяемость</div><div class="metric-card-val" style="color:var(--rose);">0%</div><div class="metric-card-sub">Нет ни цитат, ни таймкодов</div></div>
          <div class="metric-card"><div class="metric-card-label">Точность цифр</div><div class="metric-card-val" style="color:var(--rose);">Ложные</div><div class="metric-card-sub">Выдуманные «80%» и «единогласно»</div></div>
          <div class="metric-card"><div class="metric-card-label">Противоречия</div><div class="metric-card-val" style="color:var(--rose);">Стёрты</div><div class="metric-card-sub">Важный сегмент скрыт средним</div></div>
        `;
      } else {
        const okBadge = (txt) => auditTag(txt, 'var(--emerald)');
        groundCanvas09.innerHTML = `
          <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:12px; padding:18px; font-size:13.5px; line-height:1.6;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <strong>Ответ на Grounded-промпт с жёсткой привязкой к источникам</strong>
              <span class="badge badge-emerald">Проверяется за 30 сек</span>
            </div>

            <div style="padding:11px 13px; border-radius:9px; background:var(--bg); border:1px solid var(--border); margin-bottom:10px;">
              <div><strong>1. Заминка при первом переводе по СБП</strong> · <span class="mono" style="color:var(--accent);">2 из 5 (R01, R04 · новые клиенты)</span> ${okBadge('Точный счёт')}</div>
              <div style="margin-top:5px; color:var(--text-secondary);">Цитата <span class="mono">[R01 · 11:42]</span>: <em>«Искал кнопку СБП сверху, а она оказалась в самом низу списка банков — потратил почти минуту»</em>. ${okBadge('Проверяется по Ctrl+F')}</div>
              <div style="margin-top:5px; color:var(--amber);"><strong>Противоположный сигнал:</strong> R02, R03 и R05 (клиенты &gt; 1 года) переводят через «Частые контакты» за 5 секунд и проблемы не замечают.</div>
            </div>

            <div style="padding:11px 13px; border-radius:9px; background:var(--bg); border:1px solid var(--border); margin-bottom:10px;">
              <div><strong>2. Приватность баланса на главном экране</strong> · <span class="mono" style="color:var(--accent);">Разделение 3 против 2</span> ${okBadge('Без усреднения')}</div>
              <div style="margin-top:5px; color:var(--text-secondary);">Цитата <span class="mono">[R03 · 19:08]</span>: <em>«В метро постоянно закрываю экран ладонью, когда плачу за кофе — хочу, чтобы баланс был скрыт по умолчанию»</em>.</div>
              <div style="margin-top:5px; color:var(--text-secondary);">Цитата <span class="mono">[R05 · 07:15]</span>: <em>«Мне важно сразу видеть сумму всех вкладов без лишнего тапа»</em> → решение: запоминаемая настройка «Скрывать баланс», а не жёсткий единый режим.</div>
            </div>

            <div style="padding:10px 13px; border-radius:9px; background:var(--amber-soft); border:1px solid var(--amber-border);">
              <strong>Пробел в данных / предупреждение:</strong> Тема «AI-ассистента» была предложена самим интервьюером на <span class="mono">[R02 · 26:10]</span> — самостоятельного спроса в записях не зафиксировано.
            </div>
          </div>
        `;

        groundMetrics09.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Проверяемость</div><div class="metric-card-val" style="color:var(--emerald);">100%</div><div class="metric-card-sub">Цитата + таймкод у каждого факта</div></div>
          <div class="metric-card"><div class="metric-card-label">Точность цифр</div><div class="metric-card-val" style="color:var(--emerald);">2 из 5</div><div class="metric-card-sub">Без дутых процентов</div></div>
          <div class="metric-card"><div class="metric-card-label">Находка для UI</div><div class="metric-card-val" style="color:var(--emerald);">Точная</div><div class="metric-card-sub">Запоминаемый тоггл скрытия баланса</div></div>
        `;
      }
    }

    groundModeBtns09.forEach((btn) => {
      btn.addEventListener('click', () => {
        gMode09 = btn.dataset.gmode;
        groundModeBtns09.forEach((b) => b.classList.toggle('active', b === btn));
        renderGrounding09();
      });
    });

    if (groundAuditBtn09) {
      groundAuditBtn09.addEventListener('click', () => {
        gAuditOn09 = !gAuditOn09;
        groundAuditBtn09.classList.toggle('active', gAuditOn09);
        groundAuditBtn09.textContent = gAuditOn09 ? 'Аудит фактов: вкл' : 'Аудит фактов: выкл';
        renderGrounding09();
      });
    }

    if (promptToggleBtn09 && promptBox09) {
      promptToggleBtn09.addEventListener('click', () => {
        const isOpen = promptBox09.style.display !== 'none';
        promptBox09.style.display = isOpen ? 'none' : 'block';
        promptToggleBtn09.textContent = isOpen ? 'Показать рабочий Grounded-промпт' : 'Скрыть Grounded-промпт';
      });
    }
    renderGrounding09();

    /* 3. Synthetic Users Checker (6 Scenarios) */
    const synthCases09 = [
      {
        title: 'Сценарий 1 · Стресс-тест скрипта интервью до звонков',
        desc: 'Вы написали 10 вопросов для интервью с логистами и хотите прогнать их на AI-роли, чтобы поймать наводящие формулировки, двусмысленность и пробелы в логике.',
        answer: 'fit',
        explain: 'Отличное применение! Синтетический прогон как «пилот №0» помогает почистить наводящие вопросы, уточнить термины и отрепетировать тайминг, не сжигая бюджет на живых респондентов.'
      },
      {
        title: 'Сценарий 2 · Проверка готовности платить 2 990 ₽/мес за новый тариф',
        desc: 'PM предлагает сэкономить две недели и опросить 50 AI-персон «владельцев малого бизнеса», сколько они готовы платить за новую B2B-подписку.',
        answer: 'danger',
        explain: 'Опасно! У LLM нет реального кошелька, бюджетных согласований и боли расставания с деньгами. Модель выдаст усреднённый вежливый ответ из статей в интернете — бизнес примет решение вслепую.'
      },
      {
        title: 'Сценарий 3 · Генерация крайних случаев для формы адреса и доставки',
        desc: 'Нужно быстро накидать 20 нетипичных пользовательских ситуаций (нет квартиры, длинная фамилия, закрытый двор, другой получатель, отсутствие сети в подъезде) перед ревью макета.',
        answer: 'fit',
        explain: 'Подходит на 100%. Языковые модели отлично расширяют чек-лист крайних состояний (edge cases), про которые дизайнер в офисе легко забывает.'
      },
      {
        title: 'Сценарий 4 · Проверка доступности интерфейса для незрячих со скринридером',
        desc: 'Команда хочет заменить тест с реальными пользователями VoiceOver/NVDA на прогон HTML-кода через синтетического «незрячего AI-агента».',
        answer: 'danger',
        explain: 'Опасно! Автоматические линтеры и AI поймают отсутствие alt-текста или сломанный aria-label (это полезный пречек), но никогда не заменят живого человека со скринридером, реальной скоростью чтения и когнитивной нагрузкой.'
      },
      {
        title: 'Сценарий 5 · Первичная проверка 3 вариантов микрокопирайтинга ошибки оплаты',
        desc: 'Нужно отсеять самые запутанные формулировки текста ошибки до того, как вынести 2 лучших варианта на быстрый тест с живыми пользователями.',
        answer: 'draft',
        explain: 'Хорошо работает как предварительный фильтр (черновик + живая проверка). AI быстро подсветит канцелярит и двусмысленность, но финальный выбор всё равно подтверждают живые люди или A/B-тест.'
      },
      {
        title: 'Сценарий 6 · Решение об удалении старой функции у лояльных клиентов',
        desc: 'Вы хотите удалить сложную таблицу массового редактирования и спрашиваете синтетических «опытных пользователей», расстроятся ли они.',
        answer: 'danger',
        explain: 'Опасно! Только реальная аналитика использования, тикеты поддержки и живые разговоры с power-users покажут скрытые рабочие процессы и бизнес-последствия удаления функции.'
      }
    ];

    const synthVerdicts09 = [
      { id: 'fit', label: 'Подходит (ускоритель)' },
      { id: 'draft', label: 'Только черновик + живые люди' },
      { id: 'danger', label: 'Опасно (только живые люди)' }
    ];

    let synthCur09 = 0;
    const synthAns09 = {};
    const synthStage09 = rootEl.querySelector('#synthStage09');
    const synthBadge09 = rootEl.querySelector('#synthScoreBadge09');
    const synthHint09 = rootEl.querySelector('#synthHint09');
    const synthResetBtn09 = rootEl.querySelector('#synthResetBtn09');

    function renderSynth09() {
      if (!synthStage09 || !synthBadge09) return;
      const done = Object.keys(synthAns09).length;
      const right = Object.entries(synthAns09).filter(([idx, v]) => synthCases09[Number(idx)].answer === v).length;

      synthBadge09.textContent = `Верно: ${right} / ${synthCases09.length}`;
      synthBadge09.className = `badge ${done === synthCases09.length ? 'badge-emerald' : 'badge-violet'}`;

      const item = synthCases09[synthCur09];
      const chosen = synthAns09[synthCur09];
      const isAnswered = chosen !== undefined;
      const isRight = chosen === item.answer;

      const navHtml = synthCases09
        .map((_, idx) => {
          const st = synthAns09[idx];
          const mark = st === undefined ? '' : st === synthCases09[idx].answer ? ' ✓' : ' ✕';
          return `<button type="button" class="pill-toggle ${idx === synthCur09 ? 'active' : ''}" data-snav="${idx}">Сценарий ${idx + 1}${mark}</button>`;
        })
        .join('');

      const btnsHtml = synthVerdicts09
        .map((v) => {
          let bg = 'var(--surface)';
          let border = 'var(--border)';
          if (isAnswered) {
            if (v.id === item.answer) {
              bg = 'var(--emerald-soft)';
              border = 'var(--emerald)';
            } else if (v.id === chosen) {
              bg = 'var(--rose-soft)';
              border = 'var(--rose)';
            }
          }
          return `
            <button type="button" data-sopt="${v.id}" ${isAnswered ? 'disabled' : ''} style="padding:10px 12px; border-radius:9px; border:1px solid ${border}; background:${bg}; color:var(--text); font-size:13px; font-weight:650; text-align:center; cursor:${isAnswered ? 'default' : 'pointer'};">
              ${v.label}
            </button>
          `;
        })
        .join('');

      const fbHtml = isAnswered
        ? `
          <div style="margin-top:14px; padding:12px 14px; border-radius:9px; background:var(--surface); border:1px solid ${isRight ? 'var(--emerald-border)' : 'var(--rose-border)'}; font-size:13.5px;">
            <strong style="color:${isRight ? 'var(--emerald)' : 'var(--rose)'};">${isRight ? 'Верная оценка границ AI.' : 'Здесь другая граница риска:'}</strong>
            <span style="color:var(--text-secondary);"> ${item.explain}</span>
          </div>
        `
        : '';

      synthStage09.innerHTML = `
        <div class="pill-toggle-group" style="margin-bottom:14px;">${navHtml}</div>
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px; margin-bottom:12px;">
          <div style="font-weight:750; font-size:14.5px; margin-bottom:6px;">${item.title}</div>
          <div style="font-size:14px; color:var(--text-secondary);">${item.desc}</div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(175px, 1fr)); gap:8px;">${btnsHtml}</div>
        ${fbHtml}
      `;

      if (synthHint09) {
        synthHint09.textContent =
          done === synthCases09.length
            ? `Все 6 сценариев оценены: ${right} из 6 верно.`
            : `Оценено сценариев: ${done} из ${synthCases09.length}`;
      }

      synthStage09.querySelectorAll('[data-snav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          synthCur09 = Number(btn.dataset.snav);
          renderSynth09();
        });
      });

      synthStage09.querySelectorAll('[data-sopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          synthAns09[synthCur09] = btn.dataset.sopt;
          renderSynth09();
        });
      });
    }

    if (synthResetBtn09) {
      synthResetBtn09.addEventListener('click', () => {
        Object.keys(synthAns09).forEach((k) => delete synthAns09[k]);
        synthCur09 = 0;
        renderSynth09();
      });
    }
    renderSynth09();

    /* 4. Checklists & Notes */
    helpers.bindChecklists(rootEl);
    const notesBtn09 = rootEl.querySelector('#openNotesFromPractice09');
    if (notesBtn09) {
      notesBtn09.addEventListener('click', () => helpers.openNotes());
    }

    /* 5. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer09'),
      rootEl.querySelector('#quizReset09'),
      [
        {
          q: '1. Вы загрузили 5 транскриптов в LLM с промптом «Сделай выжимку главных проблем». В чём самый коварный риск такого подхода?',
          options: [
            'Модель вернёт ответ слишком быстро',
            'Модель сгладит противоречия между сегментами, может выдумать проценты и приписать респонденту мысли, которые подсказал сам интервьюер',
            'LLM не умеет читать текст на русском языке',
            'Такой текст будет слишком коротким для презентации'
          ],
          answer: 1,
          explanation: 'Без жёсткого grounding-промпта (прямые цитаты, таймкоды, точный счёт и отдельный блок противоречий) модель производит гладкий, но ненадёжный пересказ.'
        },
        {
          q: '2. Зачем в Grounded-промпте отдельно просить модель выписывать «Противоречия» и «Пробелы в данных»?',
          options: [
            'Чтобы увеличить длину ответа',
            'Потому что без этого LLM стремится выдать гладкое среднее, скрывая конфликтующие потребности разных сегментов и додумывая недостающие детали',
            'Чтобы проверить знание грамматики модели',
            'Это нужно только для академических диссертаций'
          ],
          answer: 1,
          explanation: 'Именно в противоречиях между сегментами часто прячется правильное архитектурное решение, а список пробелов показывает, что нужно доуточнить на следующих звонках.'
        },
        {
          q: '3. Что нужно сделать с расшифровкой интервью ДО того, как отправить её в облачную LLM?',
          options: [
            'Перевести её на английский язык',
            'Удалить персональные данные (PII: ФИО, телефоны, email, номера договоров, названия закрытых компаний), проверить согласие и убедиться, что тариф не обучается на ваших данных',
            'Удалить все таймкоды, чтобы текст был короче',
            'Объединить реплики интервьюера и респондента в один абзац'
          ],
          answer: 1,
          explanation: 'Обезличивание (redaction) и запрет на обучение модели (Zero Data Retention) защищают приватность респондентов и исключают утечку NDA-информации.'
        },
        {
          q: '4. Где синтетические пользователи действительно полезны в 2026 году?',
          options: [
            'Для финального решения о цене новой платной подписки без общения с клиентами',
            'Для предварительного стресс-теста скрипта интервью на наводящие вопросы и расширения списка крайних случаев до встреч с живыми людьми',
            'Для полной замены юзабилити-тестов с людьми, пользующимися скринридером',
            'Для доказательства инвесторам реального спроса на рынке'
          ],
          answer: 1,
          explanation: 'Синтетические прогоны — отличный инструмент подготовки и поиска слепых зон, но они не заменяют валидацию на реальных пользователях с реальным контекстом.'
        },
        {
          q: '5. В чём главное преимущество Atomic UX Research (хранения атомарных карточек-Nuggets) перед обычными PDF-отчётами?',
          options: [
            'PDF-файлы занимают слишком много места на диске',
            'Атомы легко искать по тегам, связывать с задачами в Linear/Jira и переиспользовать через полгода без повторных трат на те же исследования',
            'В атомарном репозитории не нужны цитаты',
            'Атомарные карточки можно вообще не проверять на актуальность'
          ],
          answer: 1,
          explanation: 'Атомы с цитатами, короткими клипами, сегментом и датой превращают разрозненные звонки в живую базу знаний продукта.'
        },
        {
          q: '6. AI-инструмент выдал вам красивую цитату респондента R03 в подтверждение вашей гипотезы. Какое обязательное действие нужно сделать перед тем, как нести её на ревью команде?',
          options: [
            'Сразу вставить её крупным шрифтом на первый слайд',
            'Проверить точность цитаты поиском по исходному транскрипту и при сомнении переслушать 20 секунд видео по таймкоду',
            'Попросить модель переписать цитату более литературным языком',
            'Заменить код R03 на реальную фамилию клиента'
          ],
          answer: 1,
          explanation: 'Модели иногда склеивают две разные фразы в одну «цитату» или теряют иронию в голосе. Быстрая сверка по таймкоду гарантирует 100% точность.'
        }
      ]
    );
  }
};
