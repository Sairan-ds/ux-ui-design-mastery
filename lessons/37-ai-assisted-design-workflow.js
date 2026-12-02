window.UX_LESSONS['37-ai-assisted-design-workflow'] = {
  lead: 'AI-инструменты за пять минут соберут десять вариантов текста, найдут пятнадцать крайних случаев и нарисуют черновик ассетов — но так же быстро зальют продукт «пластиковым» шаблонным слопом. Разбираем рабочий пайплайн 2026 года, в котором модель ускоряет рутину, а вкус и продуктовые решения остаются за дизайнером.',
  html: `
    <section class="lesson-section">
      <h2 id="ai-sparring-37">Где AI экономит часы, а где тихо портит дизайн</h2>
      <p>Модели обучались на миллионах средних макетов, лендингов и шаблонных статей. Поэтому без жёсткой режиссуры они всегда тянут интерфейс к усреднённому результату: одинаковые карточки с фиолетовыми градиентами, пустые формулировки вроде «Оптимизируйте ваши процессы» и идеальные выдуманные данные. Чтобы получить реальное ускорение в 3–4 раза, нужно чётко разделить задачи, где модель сильна, и задачи, где она обманывает.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Этап работы</th>
              <th>Где AI реально ускоряет</th>
              <th>Где нужен строгий контроль дизайнера</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Поиск крайних случаев</strong></td>
              <td>За 30 секунд выдаёт 15 сценариев сбоев: нет прав, обрыв сети, длинные ФИО, дубль клика, 0 записей.</td>
              <td>Отбор реально вероятных кейсов под вашу архитектуру и бэкенд, чтобы не раздуть спринт.</td>
            </tr>
            <tr>
              <td><strong>UX-тексты и микрокопирайтинг</strong></td>
              <td>5 вариантов текста ошибки, сокращение длинных подсказок, проверка локализации на +35% длины (немецкий/финский).</td>
              <td>Вычистка канцелярита, точное соответствие терминам продукта и голосу бренда.</td>
            </tr>
            <tr>
              <td><strong>Реалистичные данные</strong></td>
              <td>Генерация грязных таблиц (русские адреса, реальные цены, обрывы статусов) вместо Lorem Ipsum.</td>
              <td>Проверка правдоподобия цифр и форматов (телефоны, ИНН, валюты, разряды).</td>
            </tr>
            <tr>
              <td><strong>Эвристический пре-аудит</strong></td>
              <td>Мультимодальная проверка скриншота до дизайн-критики: пропущенные подписи, слабая иерархия, ошибки форм.</td>
              <td>Контекст бизнеса и приоритеты: модель не знает, почему на экране оставлен конкретный блок.</td>
            </tr>
            <tr>
              <td><strong>Визуальные ассеты</strong></td>
              <td>Быстрые концепты, обтравка, генерация серии иллюстраций с общим Style Reference.</td>
              <td>Консистентность толщины штриха, света, пропорций и соответствие дизайн-системе.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило «Дизайнер как главный редактор»</div>
        <p>Относитесь к выводу LLM как к черновику стажёра, который очень быстро печатает, но никогда не видел ваших пользователей и не читал тикеты поддержки. Ваша главная ценность — <strong>редактура, отсечение лишнего и проверка на реальном сценарии</strong>.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-slop-vs-craft-37">Лаборатория: разбор AI-слопа против авторской редактуры</h2>
      <p>Ниже — типичная карточка тарифа и сводки, сгенерированная AI по запросу «Сделай современный экран подписки для B2B-аналитики». В ней собраны <strong>4 узнаваемых дефекта AI-слопа</strong>. Включайте тумблеры редактуры по одному и наблюдайте, как чистка деталей меняет восприятие и доверие к интерфейсу.</p>

      <div class="widget-card" id="slopWidget37">
        <div class="widget-header">
          <div>
            <div class="widget-title">Хирургия AI-слопа: очистите 4 типовых дефекта генерации</div>
            <div class="widget-subtitle">Включайте правки по одной или сравните «AI-слоп» и «После редактуры» целиком</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" id="slopResetBtn37">Сырой AI-слоп</button>
            <button type="button" class="pill-toggle" id="slopCleanAllBtn37">Авторская редактура (4/4)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="control-group" style="margin-bottom:14px;">
            <div class="control-label"><span>Пошаговые правки дизайнера (включайте и смотрите на макет)</span></div>
            <div class="pill-toggle-group" id="slopFixesGroup37"></div>
          </div>

          <div class="studio-canvas" id="slopCanvas37"></div>
          <div id="slopExplain37" style="margin-top:12px;"></div>
          <div class="metrics-strip" id="slopMetrics37"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="lab-prompt-builder-37">Лаборатория: конструктор сильного дизайн-промпта</h2>
      <p>Разница между бесполезным «напиши 5 вариантов ошибки» и рабочим ответом — в заданных ограничениях. Когда вы отдаёте модели роль, реальный контекст экрана, лимит символов, запрет штампов и формат таблицы, она экономит 40 минут рутинного перебора. Соберите промпт под свою задачу ниже и сравните со слабой версией.</p>

      <div class="widget-card" id="promptWidget37">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор инженерного дизайн-промпта</div>
            <div class="widget-subtitle">Выберите задачу, домен и защитные ограничения — получите готовый шаблон</div>
          </div>
          <span class="badge badge-emerald" id="promptScoreBadge37">Сила промпта: 85%</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>1. Задача для AI</span></div>
              <div class="pill-toggle-group" id="promptTaskGroup37">
                <button type="button" class="pill-toggle active" data-ptask37="edges">Крайние случаи</button>
                <button type="button" class="pill-toggle" data-ptask37="copy">UX-тексты и ошибки</button>
                <button type="button" class="pill-toggle" data-ptask37="audit">Пре-аудит макета</button>
                <button type="button" class="pill-toggle" data-ptask37="data">Грязные данные</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>2. Домен продукта</span></div>
              <div class="pill-toggle-group" id="promptDomainGroup37">
                <button type="button" class="pill-toggle active" data-pdom37="fintech">Финтех / Оплата</button>
                <button type="button" class="pill-toggle" data-pdom37="logistics">B2B Логистика</button>
                <button type="button" class="pill-toggle" data-pdom37="saas">SaaS Биллинг</button>
              </div>
            </div>
          </div>

          <div class="control-group" style="margin-bottom:14px;">
            <div class="control-label"><span>3. Защитные блоки (убирают «воду» и галлюцинации)</span></div>
            <div class="pill-toggle-group" id="promptGuardGroup37"></div>
          </div>

          <div class="studio-canvas" id="promptOutput37"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="visual-assets-direction-37">Арт-дирекшн ассетов и правила гигиены AI-процесса</h2>
      <p>Генерация иллюстраций и фото в продукте часто ломается на второй картинке: первый баннер в плоском векторе, второй в 3D-пластилине, на третьем изменился угол света и оттенок синего. Ниже — пять рабочих правил, которые держат визуальное качество и защищают команду от юридических и продуктовых проблем.</p>

      <div class="accordion" id="workflowAcc37">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Консистентность иллюстраций через Style Reference и жёсткую палитру</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Никогда не генерируйте 6 иллюстраций для онбординга отдельными текстовыми описаниями. Сначала утвердите 1–2 эталонные картинки, зафиксируйте их как Style Reference (или обучите компактный стиль), перечислите максимум 3 цвета из ваших токенов OKLCH и единый ракурс. Финальную доводку (обрезку, чистку артефактов и выравнивание контраста) всегда делайте руками.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Безопасность данных и NDA до загрузки скриншотов</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Перед тем как отправлять макет или транскрипт интервью в облачную модель на пре-аудит, убедитесь, что вы используете корпоративный аккаунт с отключённым обучением на данных (Zero Data Retention), а персональные данные клиентов (телефоны, ФИО, номера карт, реальные суммы выручки) обезличены.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Мультимодальный пре-аудит до командного дизайн-ревью</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Загрузите скриншот экрана с вопросом: «Найди проблемы по 10 эвристикам Нильсена, проверь ясность кнопок и назови 3 вопроса, которые задаст скептичный фронтенд-разработчик». Примерно половина замечаний окажется шумом, но 2–3 пропущенных состояния вы закроете ещё до созвона с командой.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Тест локализации и длинных строк за 20 секунд</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Попросите модель перевести все подписи кнопок и вкладок вашего экрана на немецкий и добавить три стрессовых ФИО длиной 45 символов. Вставьте в Figma через Auto Layout — сразу станет видно, где таббар ломается в две строки, а кнопка обрезается троеточием.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Защита собственного вкуса от «усреднения»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если начинать каждую задачу с генерации UI-макета в нейросети, через полгода все ваши экраны станут похожи на стандартный шаблон Tailwind с тремя карточками в ряд. Сначала формулируйте иерархию смыслов и эскиз на бумаге или во фрейме, а уже потом подключайте AI для ускорения вариантов, текстов и крайних случаев.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-37">Практическое задание: полный AI-цикл одной фичи с редактурой</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 37 · 30–40 минут</div>
        <h3 style="margin-top:0;">Прогоните одну реальную фичу через AI-спарринг и зафиксируйте, что вы отбросили</h3>
        <p>Возьмите любой экран из своего проекта (форма перевода, карточка товара, настройка прав доступа). Используйте собранный в лаборатории промпт, проведите спарринг с LLM и отметьте шаги в чек-листе:</p>
        <ul class="checklist" data-checklist-id="l37-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сгенерировано минимум 10 крайних случаев для экрана и отобраны 5–6 реально критичных для разработки.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Получены 3 варианта UX-текстов для самой сложной ошибки, вычищены канцелярит и лишние слова.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Макет заполнен реалистичными «грязными» данными (длинные названия, нулевые остатки, нестандартные статусы) вместо Lorem Ipsum.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Проведён пре-аудит скриншота экрана с проверкой контраста, иерархии кнопок и читаемости на 360px.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Явно записаны минимум 3 совета модели, которые вы осознанно отбросили, с объяснением «почему» (контекст бизнеса/пользователей).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Проверена гигиена приватности: в промптах и скриншотах нет реальных персональных данных и секретов под NDA.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesPractice37">Открыть конспект для отчёта</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-37">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 37</div>
            <div class="widget-subtitle">Проверьте умение отсекать AI-слоп и строить сильный дизайн-пайплайн</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset37">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer37"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. AI-Slop vs Authorial Craft Lab */
    const slopFixes = [
      {
        id: 'visual',
        label: '1. Убрать градиент-шум и бейдж «AI»',
        detail: 'Заменили кислотный фиолетово-синий градиент и декоративный бейдж «✨ AI Powered» на спокойную поверхность дизайн-системы с чистым акцентом.'
      },
      {
        id: 'copy',
        label: '2. Переписать штампы на живой язык',
        detail: 'Выкинули канцелярит («инновационная синергия для оптимизации опыта») — написали конкретную выгоду, цену и условия отмены.'
      },
      {
        id: 'cta',
        label: '3. Починить иерархию кнопок и KPI',
        detail: 'Убрали выдуманные «99.9% счастья / +300% роста» и 3 одинаковые кричащие кнопки — оставили 1 главный CTA и спокойную вторичную ссылку.'
      },
      {
        id: 'edge',
        label: '4. Добавить контраст и реальный контекст',
        detail: 'Подняли контраст подписи о биллинге до читаемого уровня и указали точную дату следующего списания и число активных мест.'
      }
    ];

    const activeFixes = new Set();
    const slopFixesGroup = rootEl.querySelector('#slopFixesGroup37');
    const slopCanvas = rootEl.querySelector('#slopCanvas37');
    const slopExplain = rootEl.querySelector('#slopExplain37');
    const slopMetrics = rootEl.querySelector('#slopMetrics37');
    const slopResetBtn = rootEl.querySelector('#slopResetBtn37');
    const slopCleanAllBtn = rootEl.querySelector('#slopCleanAllBtn37');

    function renderSlopLab() {
      if (!slopFixesGroup || !slopCanvas || !slopExplain || !slopMetrics) return;

      const fVis = activeFixes.has('visual');
      const fCopy = activeFixes.has('copy');
      const fCta = activeFixes.has('cta');
      const fEdge = activeFixes.has('edge');
      const fixedCount = activeFixes.size;

      if (slopResetBtn) slopResetBtn.classList.toggle('active', fixedCount === 0);
      if (slopCleanAllBtn) slopCleanAllBtn.classList.toggle('active', fixedCount === 4);

      slopFixesGroup.innerHTML = slopFixes
        .map(
          (f) =>
            `<button type="button" class="pill-toggle ${activeFixes.has(f.id) ? 'active' : ''}" data-sfix37="${f.id}">${
              activeFixes.has(f.id) ? '✓ ' : ''
            }${f.label}</button>`
        )
        .join('');

      slopFixesGroup.querySelectorAll('[data-sfix37]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.sfix37;
          if (activeFixes.has(id)) activeFixes.delete(id);
          else activeFixes.add(id);
          renderSlopLab();
        });
      });

      const cardStyle = fVis
        ? 'max-width:460px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:22px; box-shadow:var(--shadow-sm); color:var(--text);'
        : 'max-width:460px; margin:0 auto; background:linear-gradient(135deg, #4F46E5, #9333EA 58%, #EC4899); border:2px solid rgba(255,255,255,0.35); border-radius:20px; padding:20px; box-shadow:0 16px 36px rgba(147,51,234,0.35); color:#FFFFFF;';

      const badgeHTML = fVis
        ? `<span class="badge badge-emerald">Командный · 12 мест</span>`
        : `<span style="display:inline-block; padding:3px 10px; border-radius:999px; background:rgba(255,255,255,0.22); border:1px solid rgba(255,255,255,0.45); font-size:11px; font-weight:700;">✨ AI-POWERED ULTRA PRO</span>`;

      const headingHTML = fCopy
        ? `<div style="font-size:19px; font-weight:800; letter-spacing:-0.02em; margin-top:8px;">Тариф «Бизнес» — 4 900 ₽ / мес</div>
           <p style="margin:6px 0 14px; font-size:13.5px; color:${fVis ? 'var(--text-secondary)' : 'rgba(255,255,255,0.9)'}; line-height:1.5;">
             До 15 сотрудников, выгрузка отчётов в CSV/PDF и история изменений за 1 год. Отмена подписки в один клик.
           </p>`
        : `<div style="font-size:18px; font-weight:800; margin-top:8px;">Революционная синергия нового поколения 🚀</div>
           <p style="margin:6px 0 14px; font-size:13px; color:${fVis ? 'var(--text-secondary)' : 'rgba(255,255,255,0.88)'}; line-height:1.5;">
             Откройте инновационную платформу для оптимизации вашего цифрового опыта и масштабирования эффективности команды на 10x!
           </p>`;

      const kpiHTML = fCta
        ? `<div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px; font-size:12.5px; color:${fVis ? 'var(--text-secondary)' : '#fff'};">
             <span>✓ Занято 12 из 15 мест</span>
             <span>✓ Счёт-фактура и ЭДО</span>
           </div>`
        : `<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-bottom:14px; text-align:center;">
             <div style="padding:8px 4px; border-radius:10px; background:${fVis ? 'var(--bg)' : 'rgba(255,255,255,0.16)'};"><strong style="font-size:15px;">+340%</strong><div style="font-size:10.5px; opacity:0.85;">Синергия</div></div>
             <div style="padding:8px 4px; border-radius:10px; background:${fVis ? 'var(--bg)' : 'rgba(255,255,255,0.16)'};"><strong style="font-size:15px;">99.99%</strong><div style="font-size:10.5px; opacity:0.85;">Счастье</div></div>
             <div style="padding:8px 4px; border-radius:10px; background:${fVis ? 'var(--bg)' : 'rgba(255,255,255,0.16)'};"><strong style="font-size:15px;">10x</strong><div style="font-size:10.5px; opacity:0.85;">Магия AI</div></div>
           </div>`;

      const buttonsHTML = fCta
        ? `<div style="display:flex; flex-direction:column; gap:8px;">
             <button type="button" class="btn btn-primary" style="width:100%; cursor:default;">Перейти на тариф «Бизнес»</button>
             <div style="text-align:center; font-size:12.5px; color:${fVis ? 'var(--accent)' : '#fff'}; text-decoration:underline;">Сравнить лимиты всех тарифов</div>
           </div>`
        : `<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;">
             <button type="button" style="padding:9px 6px; border-radius:9px; border:none; background:#10B981; color:#fff; font-size:11.5px; font-weight:700; cursor:default;">Начать сейчас</button>
             <button type="button" style="padding:9px 6px; border-radius:9px; border:none; background:#F59E0B; color:#fff; font-size:11.5px; font-weight:700; cursor:default;">Узнать больше</button>
             <button type="button" style="padding:9px 6px; border-radius:9px; border:none; background:#EC4899; color:#fff; font-size:11.5px; font-weight:700; cursor:default;">Демо с AI</button>
           </div>`;

      const footHTML = fEdge
        ? `<div style="margin-top:12px; padding-top:10px; border-top:1px solid ${fVis ? 'var(--border)' : 'rgba(255,255,255,0.25)'}; font-size:12px; color:${
            fVis ? 'var(--text-secondary)' : 'rgba(255,255,255,0.92)'
          };">Следующее списание: 15 января · 4 900 ₽ с корпоративной карты •• 1044. При нехватке мест доступ не блокируется — приходит уведомление админу.</div>`
        : `<div style="margin-top:10px; font-size:10px; opacity:0.42;">*Условия могут меняться. Подробнее в оферте...</div>`;

      slopCanvas.innerHTML = `
        <div style="${cardStyle}">
          ${badgeHTML}
          ${headingHTML}
          ${kpiHTML}
          ${buttonsHTML}
          ${footHTML}
        </div>
      `;

      const appliedNotes = slopFixes.filter((f) => activeFixes.has(f.id));
      slopExplain.innerHTML =
        appliedNotes.length === 0
          ? `<div style="padding:10px 14px; border-radius:9px; background:var(--rose-soft); border:1px solid var(--rose-border); font-size:13px; color:var(--rose);"><strong>Диагноз (AI-слоп):</strong> кричащий градиент, бессмысленные «+340% синергии», 3 конкурирующие кнопки и нечитаемая сноска внизу. Включите правки выше, чтобы вычистить макет.</div>`
          : `<div style="padding:10px 14px; border-radius:9px; background:var(--bg); border:1px solid var(--border); font-size:12.5px;">
              <strong>Применённые правки (${appliedNotes.length} / 4):</strong>
              <ul style="margin:6px 0 0; padding-left:18px;">
                ${appliedNotes.map((n) => `<li style="margin-bottom:4px;">${n.detail}</li>`).join('')}
              </ul>
            </div>`;

      const trustPct = 28 + fixedCount * 18;
      const noiseLabel = fixedCount === 4 ? 'Низкий' : fixedCount >= 2 ? 'Средний' : 'Высокий';
      const scoreColor = fixedCount === 4 ? 'var(--emerald)' : fixedCount >= 2 ? 'var(--amber)' : 'var(--rose)';
      slopMetrics.innerHTML = `
        <div class="metric-card"><div class="metric-card-label">Визуальный шум</div><div class="metric-card-val" style="color:${scoreColor};">${noiseLabel}</div><div class="metric-card-sub">Очищено дефектов: ${fixedCount} / 4</div></div>
        <div class="metric-card"><div class="metric-card-label">Доверие B2B-клиента</div><div class="metric-card-val" style="color:${scoreColor};">${trustPct}%</div><div class="metric-card-sub">${fCopy && fEdge ? 'Ясная цена и условия' : 'Маркетинговая «вода»'}</div></div>
        <div class="metric-card"><div class="metric-card-label">Главное действие</div><div class="metric-card-val" style="color:${fCta ? 'var(--emerald)' : 'var(--rose)'};">${fCta ? '1 фокус' : '3 спорят'}</div><div class="metric-card-sub">${fCta ? 'Понятная иерархия' : 'Конфликт CTA'}</div></div>
      `;
    }

    if (slopResetBtn) {
      slopResetBtn.addEventListener('click', () => {
        activeFixes.clear();
        renderSlopLab();
      });
    }
    if (slopCleanAllBtn) {
      slopCleanAllBtn.addEventListener('click', () => {
        slopFixes.forEach((f) => activeFixes.add(f.id));
        renderSlopLab();
      });
    }
    renderSlopLab();

    /* 2. Design Prompt Builder */
    const promptState = {
      task: 'edges',
      domain: 'fintech',
      guards: new Set(['constraints', 'format', 'nofluff', 'a11y'])
    };

    const guardOptions = [
      { id: 'constraints', label: 'Роль и ограничения экрана', weight: 25 },
      { id: 'format', label: 'Вывод таблицей + приоритет', weight: 20 },
      { id: 'nofluff', label: 'Запрет канцелярита и воды', weight: 20 },
      { id: 'a11y', label: 'Длинные строки, 360px и a11y', weight: 20 }
    ];

    const domainContext = {
      fintech: 'Мобильный перевод по номеру телефона (B2C-банк, экран подтверждения суммы и комиссии).',
      logistics: 'Веб-кабинет диспетчера грузоперевозок (назначение водителя на рейс и статус накладной).',
      saas: 'Страница управления подпиской и местами команды в B2B SaaS (добавление пользователей, смена тарифа).'
    };

    const taskPrompts = {
      edges: {
        weak: '«Напиши крайние случаи для моего экрана»',
        body: 'Составь список из 10 неочевидных крайних случаев (технические сбои, пустые/пограничные значения, права доступа, повторные клики) для экрана: '
      },
      copy: {
        weak: '«Напиши красивый текст ошибки для пользователя»',
        body: 'Предложи по 3 варианта микрокопирайтинга для состояний (пустой экран, ошибка сервера 500, подтверждение критичного действия) для экрана: '
      },
      audit: {
        weak: '«Покритикуй мой дизайн на скриншоте»',
        body: 'Проведи эвристический пре-аудит приложенного экрана (иерархия, ясность CTA, лишние шаги, риски доверия) для контекста: '
      },
      data: {
        weak: '«Сгенерируй тестовые данные для таблицы»',
        body: 'Собери 8 реалистичных «грязных» тестовых записей на русском языке (включая длинное название >45 символов, нулевую сумму и редкий статус) для экрана: '
      }
    };

    const taskBtns = rootEl.querySelectorAll('#promptTaskGroup37 [data-ptask37]');
    const domBtns = rootEl.querySelectorAll('#promptDomainGroup37 [data-pdom37]');
    const guardGroup = rootEl.querySelector('#promptGuardGroup37');
    const promptOutput = rootEl.querySelector('#promptOutput37');
    const promptScoreBadge = rootEl.querySelector('#promptScoreBadge37');

    function renderPromptBuilder() {
      if (!guardGroup || !promptOutput) return;

      guardGroup.innerHTML = guardOptions
        .map(
          (g) =>
            `<button type="button" class="pill-toggle ${promptState.guards.has(g.id) ? 'active' : ''}" data-pguard37="${g.id}">${
              promptState.guards.has(g.id) ? '✓ ' : '+ '
            }${g.label}</button>`
        )
        .join('');

      guardGroup.querySelectorAll('[data-pguard37]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.pguard37;
          if (promptState.guards.has(id)) promptState.guards.delete(id);
          else promptState.guards.add(id);
          renderPromptBuilder();
        });
      });

      let score = 15;
      guardOptions.forEach((g) => {
        if (promptState.guards.has(g.id)) score += g.weight;
      });
      if (promptScoreBadge) {
        promptScoreBadge.className = score >= 75 ? 'badge badge-emerald' : score >= 50 ? 'badge badge-amber' : 'badge badge-rose';
        promptScoreBadge.textContent = `Сила промпта: ${score}%`;
      }

      const t = taskPrompts[promptState.task];
      const parts = [];
      if (promptState.guards.has('constraints')) {
        parts.push('Роль: Staff Product Designer и фронтенд-инженер. Учитывай, что часть пользователей заходит с нестабильной сетью и ограниченными правами.');
      }
      parts.push(`Задача: ${t.body}${domainContext[promptState.domain]}`);
      if (promptState.guards.has('nofluff')) {
        parts.push('Ограничения стиля: пиши коротко, без маркетинговых штампов, без канцелярита («осуществить», «вышеуказанный»), кнопки формулируй глаголами до 3 слов.');
      }
      if (promptState.guards.has('a11y')) {
        parts.push('Проверки: отдельно учти узкий экран 360px, перевод на +35% длины, контраст и фокус с клавиатуры.');
      }
      if (promptState.guards.has('format')) {
        parts.push('Формат ответа: Markdown-таблица с колонками [Сценарий | Критичность P0–P2 | Что показать в UI | Как восстановиться]. В конце — 2 вопроса о пробелах в ТЗ.');
      }

      const assembled = parts.join('\n\n');

      promptOutput.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px;">
          <div style="background:var(--surface); border:1px solid var(--rose-border); border-radius:10px; padding:12px;">
            <div style="font-size:11.5px; font-weight:700; color:var(--rose); margin-bottom:6px;">СЛАБЫЙ ПРОМПТ (ДАСТ «ВОДУ»)</div>
            <div style="font-size:13px; color:var(--text-secondary); margin-bottom:8px;">${t.weak}</div>
            <div style="font-size:11.5px; color:var(--text-muted);">Нет контекста продукта, лимитов длины, формата таблицы и критериев отсева — модель выдаст общие банальности.</div>
          </div>
          <div style="background:var(--surface); border:1px solid var(--emerald-border); border-radius:10px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="font-size:11.5px; font-weight:700; color:var(--emerald);">СИЛЬНЫЙ ИНЖЕНЕРНЫЙ ПРОМПТ</span>
              <button type="button" class="btn btn-sm btn-primary" id="copyPromptBtn37">Скопировать</button>
            </div>
            <pre style="margin:0; padding:10px 12px; font-size:12px; white-space:pre-wrap;"><code>${assembled.replace(/</g, '&lt;')}</code></pre>
          </div>
        </div>
      `;

      const copyBtn = promptOutput.querySelector('#copyPromptBtn37');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(assembled)
              .then(() => helpers.showToast('Промпт скопирован в буфер обмена'))
              .catch(() => helpers.showToast('Скопируйте текст из блока вручную'));
          } else {
            helpers.showToast('Промпт готов — выделите и скопируйте блок');
          }
        });
      }
    }

    taskBtns.forEach((b) =>
      b.addEventListener('click', () => {
        promptState.task = b.dataset.ptask37;
        taskBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderPromptBuilder();
      })
    );
    domBtns.forEach((b) =>
      b.addEventListener('click', () => {
        promptState.domain = b.dataset.pdom37;
        domBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderPromptBuilder();
      })
    );
    renderPromptBuilder();

    /* 3. Notes, Accordions, Checklists */
    const openNotesBtn = rootEl.querySelector('#openNotesPractice37');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 4. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer37'), rootEl.querySelector('#quizReset37'), [
      {
        q: '1. Какой признак почти безошибочно выдаёт неотредактированный AI-слоп на экране SaaS-продукта?',
        options: [
          'Использование 8pt-сетки и выравнивания по левому краю.',
          'Выдуманные круглые цифры («+300% роста»), кислотный градиент с бейджем «✨ AI Powered» и канцелярит вместо конкретных условий.',
          'Наличие светлой и тёмной темы на переменных.',
          'Показ реального остатка мест и даты следующего списания.'
        ],
        answer: 1,
        explanation: 'Модели тяготеют к усреднённому маркетинговому шаблону. Авторская редактура убирает шум и возвращает конкретику, иерархию и честные условия.'
      },
      {
        q: '2. В какой задаче ежедневного дизайн-процесса LLM приносит самую быструю и надёжную пользу?',
        options: [
          'Окончательное принятие продуктовой стратегии без общения с клиентами.',
          'Генерация списка крайних случаев, реалистичных «грязных» данных и вариантов микрокопирайтинга для дальнейшего отбора.',
          'Замена юзабилити-тестов на живых людях перед крупным релизом.',
          'Автоматический выбор бренд-цветов без проверки контраста.'
        ],
        answer: 1,
        explanation: 'Перебор крайних случаев, тестовые наборы данных и черновики микрокопирайтинга — идеальная зона для AI-спарринга под редактурой дизайнера.'
      },
      {
        q: '3. Дизайнеру нужно сделать серию из 6 иллюстраций для онбординга с помощью генеративной модели. Как сохранить единый стиль?',
        options: [
          'Писать 6 разных длинных описаний без привязки друг к другу.',
          'Утвердить 1–2 эталона, использовать Style Reference, ограничить палитру токенами продукта и довести финальные файлы руками.',
          'Сгенерировать каждую картинку в отдельной нейросети для разнообразия.',
          'Добавить на все картинки размытый градиент поверх.'
        ],
        answer: 1,
        explanation: 'Единый Style Reference, строгая палитра и одинаковый угол света удерживают серию в единой визуальной системе.'
      },
      {
        q: '4. Что обязательно проверить перед тем, как загрузить скриншот рабочего B2B-экрана на мультимодальный пре-аудит в облачную LLM?',
        options: [
          'Увеличить разрешение картинки до 8K.',
          'Обезличить персональные данные клиентов и NDA-цифры, а также проверить политику хранения данных (отключено ли обучение).',
          'Перевести интерфейс на английский язык.',
          'Удалить с макета все кнопки.'
        ],
        answer: 1,
        explanation: 'Загрузка реальных ФИО, телефонов, счетов и закрытой выручки в публичные модели нарушает NDA и законы о защите данных.'
      },
      {
        q: '5. Почему слабый промпт «Покритикуй мой экран» почти всегда даёт поверхностный ответ?',
        options: [
          'Потому что нейросети не умеют анализировать изображения.',
          'Без роли, контекста пользователя, ограничений формата и конкретных критериев (эвристики, мобилка 360px) модель отвечает общими фразами.',
          'Потому что промпт написан на русском языке.',
          'Потому что нужно просить минимум 50 пунктов критики.'
        ],
        answer: 1,
        explanation: 'Чёткий контекст сценария, запрет на «воду» и структурированный формат вывода (таблица с приоритетами) превращают общую критику в рабочий список находок.'
      },
      {
        q: '6. Как не потерять собственный визуальный вкус, активно используя AI-генераторы макетов?',
        options: [
          'Полностью отказаться от любых AI-инструментов.',
          'Сначала проектировать иерархию смыслов и структуру экрана самостоятельно, а AI использовать для разгона альтернатив, текстов и проверки слабых мест.',
          'Всегда принимать первый сгенерированный вариант, чтобы не тратить время.',
          'Копировать один и тот же промпт для всех проектов.'
        ],
        answer: 1,
        explanation: 'Собственная структура до генерации задаёт авторское решение, а не отдаёт композицию на откуп среднему шаблону модели.'
      }
    ]);
  }
};
