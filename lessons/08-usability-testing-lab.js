window.UX_LESSONS['08-usability-testing-lab'] = {
  lead: 'Один день юзабилити-тестирования на пяти живых людях экономит три недели переделок в коде. Разбираем форматы тестов, учимся писать задания без подсказок словами из интерфейса, молчать в нужный момент и сводить находки в Rainbow Spreadsheet.',
  html: `
    <section class="lesson-section">
      <h2 id="mod-vs-unmod-08">Модерируемое, немодерируемое тестирование и правда о «5 пользователях»</h2>
      <p>Знаменитое правило Якоба Нильсена «5 пользователей находят 85% проблем» основано на формуле <code>1 − (1 − p)^n</code>, где <code>p ≈ 0.31</code> — вероятность заметить типовую проблему у одного человека. Правило отлично работает для <strong>качественного поиска крупных сбоев</strong> в одном сценарии на однородной аудитории, но у него есть жёсткие границы:</p>
      <ul>
        <li>Если в продукте две разные роли (например, продавец и покупатель), нужно по 5 человек <em>на каждую роль</em>, а не 5 всего.</li>
        <li>Если цель — <strong>количественный бенчмарк</strong> (доказать с доверительным интервалом, что время задачи упало с 42 до 28 секунд), 5 человек недостаточно: нужно минимум 20–40 участников.</li>
        <li>Лучше провести <strong>3 раунда по 5 человек</strong> с быстрыми правками прототипа между раундами, чем 15 тестов на одной и той же сломанной версии.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Формат теста</th>
              <th>Как проходит</th>
              <th>Сильная сторона</th>
              <th>Главное ограничение</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Коридорный (Guerrilla)</strong></td>
              <td>10–15 мин на коллегах из других отделов или знакомых без сложного рекрутинга.</td>
              <td>Бесплатно и за 2 часа; мгновенно ловит грубые провалы иерархии и текстов.</td>
              <td>Не подходит для узких B2B-доменов (бухгалтерия, логистика, медицина), где нужен спецконтекст.</td>
            </tr>
            <tr>
              <td><strong>Модерируемый (Zoom / лаборатория)</strong></td>
              <td>30–45 мин с модератором, протоколом «думай вслух» и уточняющими вопросами.</td>
              <td>Видны эмоции, сомнения, причины ступора; можно тестировать сырой прототип или живой код.</td>
              <td>Требует времени на организацию и аккуратной модерации без подсказок.</td>
            </tr>
            <tr>
              <td><strong>Немодерируемый (Maze, Useberry, Lyssna)</strong></td>
              <td>Участник сам проходит задания по ссылке на своём устройстве, система пишет экран и клики.</td>
              <td>Быстрый охват 20–50 человек за сутки, сбор клик-карт, Time on Task и SEQ.</td>
              <td>Нельзя задать уточняющий вопрос; прототип обязан быть идеально кликабельным без «мёртвых» кнопок.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="task-writing-lab-08">Как писать задания без подсказок словами из интерфейса</h2>
      <p>Самая частая ошибка на юзабилити-тесте — задание, которое само подсказывает дорогу. Если вы просите: <em>«Нажмите на “Фильтры”, выберите “Сначала дешёвые” и добавьте товар в “Избранное”»</em>, вы проверяете не удобство продукта, а умение человека читать русские слова на экране.</p>
      <p>Чистое задание строится по трём правилам:</p>
      <ol>
        <li><strong>Реалистичный жизненный контекст</strong> — зачем человек вообще открыл этот экран.</li>
        <li><strong>Конкретная проверяемая цель</strong> — чтобы и участник, и модератор понимали, когда задача решена.</li>
        <li><strong>Ноль слов из меню и кнопок интерфейса</strong> — описывайте намерение на языке пользователя, а не на языке ваших компонентов.</li>
      </ol>

      <div class="widget-card" id="taskRewriteWidget08">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр формулировок: переделайте 5 сломанных заданий</div>
            <div class="widget-subtitle">В каждом кейсе найдите вариант без наводящих слов из интерфейса и пошаговой диктовки</div>
          </div>
          <span class="badge badge-accent" id="taskScoreBadge08">Верно: 0 / 5</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="taskStage08"></div>
          <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12.5px; color:var(--text-muted);" id="taskHint08">Кликайте по кейсам и выбирайте чистую формулировку</span>
            <button type="button" class="btn btn-sm btn-secondary" id="taskResetBtn08">Сбросить тренажёр</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="moderation-metrics-08">Протокол «думай вслух», молчание модератора и 4 метрики теста</h2>
      <p>Когда участник теста на 15 секунд зависает перед очевидной (для вас) кнопкой, у автора макета внутри всё сжимается. Но если вы скажете «Посмотрите чуть правее», вы испортили наблюдение. В момент ступора работают три нейтральные техники модерации:</p>
      <ul>
        <li><strong>Бумеранг:</strong> участник спрашивает «Мне нажать “Применить”?» → вы спокойно отвечаете: <em>«А как вы думаете, что произойдёт, если нажать?»</em>.</li>
        <li><strong>Эхо:</strong> участник бормочет «Странный статус какой-то…» → вы повторяете последнюю фразу с лёгким вопросом: <em>«Странный статус?..»</em> — и человек сам объясняет ход мыслей.</li>
        <li><strong>Коломбо:</strong> делайте вид, что сами не до конца понимаете интерфейс: <em>«Ага, вы вернулись назад — расскажите, что вы ожидали увидеть на прошлом экране?»</em>.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Метрика юзабилити</th>
              <th>Что измеряет</th>
              <th>Ориентир (бенчмарк)</th>
              <th>Подводный камень</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Task Success Rate</strong></td>
              <td>Доля выполнивших задачу: <code>Успех</code> / <code>С ошибками</code> / <code>Провал</code>.</td>
              <td>≥ 80% для критических сценариев (оплата, логин).</td>
              <td>Не смешивайте чистый успех и успех после 3 минут блужданий — разделяйте градации.</td>
            </tr>
            <tr>
              <td><strong>Time on Task</strong></td>
              <td>Время от старта сценария до достижения цели.</td>
              <td>Сравнивают с прошлой версией или эталоном эксперта.</td>
              <td>В модерируемом тесте с «думай вслух» речь замедляет человека на 20–40% — время искажено.</td>
            </tr>
            <tr>
              <td><strong>Error Rate</strong></td>
              <td>Число ошибочных кликов, ложных переходов и срабатываний валидации.</td>
              <td>≤ 0.5 ошибки на простую задачу.</td>
              <td>Ошибки важно делить на мелкие промахи (slips) и неверную ментальную модель (mistakes).</td>
            </tr>
            <tr>
              <td><strong>SEQ (Single Ease Question)</strong></td>
              <td>Один вопрос сразу после задания: «Насколько легко было выполнить задачу?» по шкале 1–7.</td>
              <td>Среднее по индустрии — <strong>5.5</strong>. Ниже <strong>4.5</strong> — красный флаг.</td>
              <td>Вежливые участники завышают оценку; всегда сопоставляйте SEQ с реальным Task Success.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Почему прототипы в живом коде меняют тесты в 2026 году</div>
        <p>В кликабельном макете Figma участники постоянно натыкаются на неработающие поля ввода, фиксированный текст и заблокированные фильтры — это создаёт искусственные ошибки. С появлением быстрой сборки HTML/React-прототипов (v0, Cursor, Claude Code) сильные дизайнеры за 30 минут собирают живой прототип чекаута или поиска, куда человек вводит <strong>свой реальный запрос и реальный адрес</strong>. Качество находок вырастает кратно.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="rainbow-spreadsheet-08">Rainbow Spreadsheet: сводим находки и считаем приоритет</h2>
      <p>Длинные 40-страничные отчёты в PDF после юзабилити-теста никто не читает. Томер Шарон предложил <strong>Rainbow Spreadsheet</strong> — компактную матрицу, где строки — конкретные проблемы, а колонки — участники теста (<code>P1–P5</code>). Вся картина видна за 5 секунд, а приоритет считается честно: <code>Приоритет = Частота × Критичность (1–4)</code>.</p>
      <p>Поработайте с живой матрицей ниже по итогам теста мобильного чекаута: кликайте по ячейкам <code>P1–P5</code>, меняйте уровень критичности (1 — косметика, 4 — блокер оплаты) и сортируйте список, чтобы увидеть, что чинить до релиза, а что отложить в бэклог.</p>

      <div class="widget-card" id="rainbowWidget08">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный Rainbow Spreadsheet (5 респондентов × 6 проблем)</div>
            <div class="widget-subtitle">Кликайте по ячейкам P1–P5 и кнопкам критичности — приоритет и метрики пересчитываются мгновенно</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="rbSortBtn08">Сортировать по приоритету</button>
            <button type="button" class="btn btn-sm btn-secondary" id="rbResetBtn08">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="metrics-strip" id="rbMetrics08" style="margin-top:0; margin-bottom:14px;"></div>
          <div class="studio-canvas" id="rbTableWrap08" style="overflow-x:auto; padding:14px;"></div>
          <div class="level-verdict" id="rbSummary08"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-08">Практическое задание: проведите мини-тест на 3 людях за вечер</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 08 · 45–60 минут</div>
        <h3 style="margin-top:0;">Подготовьте 4 чистых задания и сведите 3 сессии в Rainbow Spreadsheet</h3>
        <p>Возьмите любой свой прототип в Figma или живой сайт (например, покупку билета на поезд, запись в клинику или заказ доставки). Проведите 3 короткие сессии по 15 минут с друзьями или коллегами из другого отдела. Отмечайте шаги в чек-листе ниже.</p>

        <ul class="checklist" data-checklist-id="l08-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Написаны 4 сценария заданий с жизненным контекстом и без единого слова из кнопок или пунктов меню.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Перед стартом проговорена вводная: «Мы тестируем интерфейс, а не вас; ошибок с вашей стороны быть не может».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Во время 3 сессий ни разу не дана прямая подсказка «нажми туда» (в моменты ступора применялись «Бумеранг» или «Эхо»).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>После каждого задания зафиксированы Task Success и субъективная оценка сложности SEQ (1–7).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Все наблюдения сведены в таблицу Rainbow Spreadsheet с расчётом частоты, критичности (1–4) и топ-3 правок до релиза.</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice08">Открыть конспект для плана теста</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-08">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 08</div>
            <div class="widget-subtitle">Проверьте умение формулировать задания, модерировать и приоритизировать баги</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset08">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer08"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Task Rewriting Lab */
    const taskCases08 = [
      {
        title: 'Кейс 1 · Интернет-магазин обуви',
        bad: '«Нажмите на иконку «Фильтры» в верхнем правом углу, выберите размер 42, цвет чёрный и отсортируйте по возрастанию цены».',
        clues: ['Нажмите на иконку «Фильтры»', 'пошаговая диктовка'],
        options: [
          {
            text: '«Откройте фильтр каталога и найдите чёрные кроссовки 42 размера дешевле остальных».',
            ok: false,
            why: 'Всё ещё есть слово-подсказка «фильтр» из интерфейса — участник будет глазами искать именно это слово, а не естественный путь.'
          },
          {
            text: '«Вы ищете себе чёрные кроссовки 42 размера для бега и хотите уложиться в минимальный бюджет. Подберите подходящую пару».',
            ok: true,
            why: 'Чистое задание: есть жизненный контекст, измеримая цель (42, чёрные, минимальный бюджет) и ноль подсказок про кнопки или фильтры.'
          },
          {
            text: '«Посмотрите на наш каталог и скажите, удобно ли вам выбирать размер и цену».',
            ok: false,
            why: 'Нет конкретной цели — вместо реального действия вы получите общие рассуждения и оценки из вежливости.'
          }
        ]
      },
      {
        title: 'Кейс 2 · Банковское приложение',
        bad: '«Перейдите в раздел «Платежи», откройте «Автоплатежи» и отключите регулярное списание за мобильную связь».',
        clues: ['раздел «Платежи»', 'откройте «Автоплатежи»'],
        options: [
          {
            text: '«Вы сменили тариф у оператора, и теперь хотите, чтобы банк больше не списывал деньги за телефон сам каждый месяц. Сделайте так, чтобы автоматические списания прекратились».',
            ok: true,
            why: 'Идеально: проверяется реальная навигация и информационная архитектура — найдёт ли человек настройку без диктовки названия раздела.'
          },
          {
            text: '«Зайдите в «Платежи» и найдите там настройку регулярного пополнения телефона».',
            ok: false,
            why: 'Вы уже подсказали первый уровень навигации («Платежи»). Если в жизни люди ищут это в «Профиле» или «Карте», тест этого не покажет.'
          },
          {
            text: '«Как вы думаете, где в этом приложении должна лежать отмена автоплатежа?»',
            ok: false,
            why: 'Вопрос о мнении вместо действия. Лучше молча наблюдать, куда человек реально нажмёт.'
          }
        ]
      },
      {
        title: 'Кейс 3 · SaaS-трекер задач',
        bad: '«Кликните на «Пригласить участника» в настройках воркспейса и выдайте коллеге роль «Только просмотр»».',
        clues: ['«Пригласить участника»', 'настройки воркспейса', 'роль «Только просмотр»'],
        options: [
          {
            text: '«В проект заходит внешний клиент. Нужно показать ему доску задач, но так, чтобы он случайно ничего не удалил и не отредактировал. Дайте ему доступ».',
            ok: true,
            why: 'Отличная постановка: проверяет и поиск экрана доступов, и понятность названий ролей без дословного копирования лейблов.'
          },
          {
            text: '«Откройте настройки команды и добавьте нового пользователя с ролью Viewer».',
            ok: false,
            why: 'Подсказаны и «настройки команды», и точное название роли — вы не проверите, понятен ли термин Viewer.'
          },
          {
            text: '«Представьте, что вы добавляете коллегу. Вам понятна кнопка плюсика сверху?»',
            ok: false,
            why: 'Наводящий вопрос прямо тычет пальцем в кнопку плюсика.'
          }
        ]
      },
      {
        title: 'Кейс 4 · Сервис бронирования отелей',
        bad: '«Включите тоггл «Бесплатная отмена» и проверьте в карточке отеля, до какой даты вернут 100% суммы».',
        clues: ['Включите тоггл «Бесплатная отмена»'],
        options: [
          {
            text: '«Ваша командировка в Казань на 12–14 мая ещё не утверждена, даты могут сдвинуться. Подберите отель в центре так, чтобы вы не потеряли деньги, если поездку отменят».',
            ok: true,
            why: 'Живой сценарий с реальным страхом потери денег — сразу покажет, заметят ли люди фильтр и понятны ли условия отмены в карточке.'
          },
          {
            text: '«Выберите любой отель с бесплатной отменой и скажите, нравятся ли вам условия».',
            ok: false,
            why: 'Фраза «бесплатная отмена» повторяет точное название фильтра, а «нравятся ли» уводит в субъективную болтовню.'
          },
          {
            text: '«Нажмите на первую карточку отеля и найдите мелкий текст про возврат денег».',
            ok: false,
            why: 'Вы сами ведёте человека за руку и подсказываете искать мелкий текст.'
          }
        ]
      },
      {
        title: 'Кейс 5 · Онлайн-школа (отмена подписки)',
        bad: '«Откройте «Профиль» → «Биллинг» → «Управление тарифом» и нажмите «Приостановить подписку»».',
        clues: ['весь путь целиком продиктован'],
        options: [
          {
            text: '«Вы уезжаете в отпуск на месяц и не хотите платить за следующий период, пока не занимаетесь. Сделайте так, чтобы деньги в следующем месяце не списались».',
            ok: true,
            why: 'Проверяет честность интерфейса: легко ли найти паузу или отмену, или она спрятана за тёмными паттернами.'
          },
          {
            text: '«Найдите в разделе «Биллинг», как поставить подписку на паузу».',
            ok: false,
            why: 'Вы подсказали раздел «Биллинг» и даже то, что в продукте вообще существует функция паузы.'
          },
          {
            text: '«Оцените от 1 до 5, насколько честно у нас сделана отмена подписки».',
            ok: false,
            why: 'Сначала человек должен попытаться выполнить действие своими руками, и только потом — короткая оценка SEQ.'
          }
        ]
      }
    ];

    let taskCur08 = 0;
    const taskAns08 = {};
    const taskStage08 = rootEl.querySelector('#taskStage08');
    const taskBadge08 = rootEl.querySelector('#taskScoreBadge08');
    const taskHint08 = rootEl.querySelector('#taskHint08');
    const taskResetBtn08 = rootEl.querySelector('#taskResetBtn08');

    function renderTaskLab08() {
      if (!taskStage08 || !taskBadge08) return;
      const done = Object.keys(taskAns08).length;
      const right = Object.entries(taskAns08).filter(([idx, optIdx]) => taskCases08[Number(idx)].options[optIdx].ok).length;

      taskBadge08.textContent = `Верно: ${right} / ${taskCases08.length}`;
      taskBadge08.className = `badge ${done === taskCases08.length ? 'badge-emerald' : 'badge-accent'}`;

      const item = taskCases08[taskCur08];
      const chosen = taskAns08[taskCur08];
      const isAnswered = chosen !== undefined;

      const pills = taskCases08
        .map((_, idx) => {
          const st = taskAns08[idx];
          const mark = st === undefined ? '' : taskCases08[idx].options[st].ok ? ' ✓' : ' ✕';
          return `<button type="button" class="pill-toggle ${idx === taskCur08 ? 'active' : ''}" data-tnav="${idx}">Кейс ${idx + 1}${mark}</button>`;
        })
        .join('');

      const optsHtml = item.options
        .map((o, idx) => {
          let bg = 'var(--surface)';
          let border = 'var(--border)';
          if (isAnswered) {
            if (o.ok) {
              bg = 'var(--emerald-soft)';
              border = 'var(--emerald)';
            } else if (idx === chosen) {
              bg = 'var(--rose-soft)';
              border = 'var(--rose)';
            }
          }
          return `
            <button type="button" data-topt="${idx}" ${isAnswered ? 'disabled' : ''} style="width:100%; text-align:left; padding:11px 13px; border-radius:9px; border:1px solid ${border}; background:${bg}; color:var(--text); font-size:13.5px; line-height:1.45; cursor:${isAnswered ? 'default' : 'pointer'};">
              ${o.text}
            </button>
          `;
        })
        .join('');

      const fbHtml = isAnswered
        ? `
          <div style="margin-top:12px; padding:12px 14px; border-radius:9px; background:var(--surface); border:1px solid ${item.options[chosen].ok ? 'var(--emerald-border)' : 'var(--rose-border)'}; font-size:13.5px;">
            <strong style="color:${item.options[chosen].ok ? 'var(--emerald)' : 'var(--rose)'};">${item.options[chosen].ok ? 'Чистое задание!' : 'Осталась подсказка:'}</strong>
            <span style="color:var(--text-secondary);"> ${item.options[chosen].why}</span>
          </div>
        `
        : '';

      taskStage08.innerHTML = `
        <div class="pill-toggle-group" style="margin-bottom:14px;">${pills}</div>
        <div style="background:var(--rose-soft); border:1px solid var(--rose-border); border-radius:10px; padding:12px 14px; margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:5px;">
            <strong style="font-size:13px; color:var(--rose);">${item.title} · Сломанное задание</strong>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              ${item.clues.map((c) => `<span class="badge badge-rose">Улика: ${c}</span>`).join('')}
            </div>
          </div>
          <div style="font-size:14px; color:var(--text);">${item.bad}</div>
        </div>
        <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:7px;">Выберите чистую переделку:</div>
        <div style="display:flex; flex-direction:column; gap:8px;">${optsHtml}</div>
        ${fbHtml}
      `;

      if (taskHint08) {
        taskHint08.textContent =
          done === taskCases08.length
            ? `Готово! Все 5 формулировок разобраны (${right} из 5 верно).`
            : `Разобрано: ${done} из ${taskCases08.length}`;
      }

      taskStage08.querySelectorAll('[data-tnav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          taskCur08 = Number(btn.dataset.tnav);
          renderTaskLab08();
        });
      });
      taskStage08.querySelectorAll('[data-topt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          taskAns08[taskCur08] = Number(btn.dataset.topt);
          renderTaskLab08();
        });
      });
    }

    if (taskResetBtn08) {
      taskResetBtn08.addEventListener('click', () => {
        Object.keys(taskAns08).forEach((k) => delete taskAns08[k]);
        taskCur08 = 0;
        renderTaskLab08();
      });
    }
    renderTaskLab08();

    /* 2. Interactive Rainbow Spreadsheet */
    const initialRainbow08 = [
      { id: 1, issue: 'Кнопка «Оплатить» неактивна, но не объясняет, какое поле не заполнено', severity: 4, hits: [true, true, true, false, true] },
      { id: 2, issue: 'Промокод прячет итоговую сумму с доставкой под сгиб на экране 375px', severity: 3, hits: [true, false, true, true, false] },
      { id: 3, issue: 'Непонятно, можно ли оплатить курьеру картой, а не онлайн', severity: 3, hits: [false, true, true, true, true] },
      { id: 4, issue: 'Поле телефона не принимает вставку номера с +7 и пробелами', severity: 4, hits: [true, true, false, true, false] },
      { id: 5, issue: 'Иконка подсказки у поля CVV слишком мелкая (16×16px), сложно попасть пальцем', severity: 2, hits: [false, true, false, false, true] },
      { id: 6, issue: 'Лёгкое смещение подписи «Скидка» на 2px в сводке заказа', severity: 1, hits: [true, false, false, false, false] }
    ];

    let rbData08 = initialRainbow08.map((r) => ({ ...r, hits: [...r.hits] }));
    const rbMetrics08 = rootEl.querySelector('#rbMetrics08');
    const rbTableWrap08 = rootEl.querySelector('#rbTableWrap08');
    const rbSummary08 = rootEl.querySelector('#rbSummary08');
    const rbSortBtn08 = rootEl.querySelector('#rbSortBtn08');
    const rbResetBtn08 = rootEl.querySelector('#rbResetBtn08');

    const pColors08 = ['#3B49DF', '#0B7A62', '#B45309', '#6D28D9', '#C81E4A'];

    function getPriorityMeta08(score, severity, count) {
      if (score >= 10 || (severity === 4 && count >= 2)) {
        return { label: 'P0 · До релиза', cls: 'badge-rose' };
      }
      if (score >= 6) {
        return { label: 'P1 · В спринт', cls: 'badge-amber' };
      }
      if (score >= 3) {
        return { label: 'P2 · План', cls: 'badge-accent' };
      }
      return { label: 'P3 · Бэклог', cls: 'badge' };
    }

    function renderRainbow08() {
      if (!rbMetrics08 || !rbTableWrap08 || !rbSummary08) return;

      let blockers = 0;
      let totalHits = 0;
      const pFailCounts = [0, 0, 0, 0, 0];

      rbData08.forEach((row) => {
        const count = row.hits.filter(Boolean).length;
        totalHits += count;
        row.hits.forEach((h, i) => {
          if (h && row.severity >= 3) pFailCounts[i] += 1;
        });
        const score = count * row.severity;
        if (score >= 10 || (row.severity === 4 && count >= 2)) blockers += 1;
      });

      const cleanParticipants = pFailCounts.filter((c) => c === 0).length;
      const estSuccess = Math.round(((5 - pFailCounts.filter((c) => c >= 2).length) / 5) * 100);
      const estSeq = Math.max(2.1, Math.min(6.8, Number((6.6 - totalHits * 0.14).toFixed(1))));

      rbMetrics08.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Блокеров к релизу (P0)</div>
          <div class="metric-card-val" style="color:${blockers > 0 ? 'var(--rose)' : 'var(--emerald)'};">${blockers}</div>
          <div class="metric-card-sub">Нужно чинить до выкатки</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Прогноз Task Success</div>
          <div class="metric-card-val" style="color:${estSuccess >= 80 ? 'var(--emerald)' : 'var(--amber)'};">${estSuccess}%</div>
          <div class="metric-card-sub">Без сбоев прошли: ${cleanParticipants} из 5</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Оценка удобства (SEQ)</div>
          <div class="metric-card-val" style="color:${estSeq >= 5.5 ? 'var(--emerald)' : estSeq >= 4.5 ? 'var(--amber)' : 'var(--rose)'};">${estSeq} / 7</div>
          <div class="metric-card-sub">Бенчмарк нормы ≥ 5.5</div>
        </div>
      `;

      const rowsHtml = rbData08
        .map((row, rIdx) => {
          const count = row.hits.filter(Boolean).length;
          const pct = Math.round((count / 5) * 100);
          const score = count * row.severity;
          const pMeta = getPriorityMeta08(score, row.severity, count);

          const pCells = row.hits
            .map(
              (hit, pIdx) => `
              <td style="text-align:center; padding:5px; border:1px solid var(--border);">
                <button type="button" data-rbr="${rIdx}" data-rbp="${pIdx}" title="Кликните, чтобы переключить" style="width:32px; height:28px; border-radius:6px; border:1px solid ${hit ? pColors08[pIdx] : 'var(--border)'}; background:${hit ? pColors08[pIdx] : 'var(--bg)'}; color:${hit ? '#fff' : 'var(--text-muted)'}; font-weight:750; font-size:12px; cursor:pointer;">
                  ${hit ? '●' : '–'}
                </button>
              </td>`
            )
            .join('');

          return `
            <tr>
              <td style="padding:8px 10px; border:1px solid var(--border); font-size:12.5px; line-height:1.35; min-width:210px;">${row.issue}</td>
              ${pCells}
              <td style="text-align:center; padding:6px; border:1px solid var(--border); font-family:var(--font-mono); font-size:12px; white-space:nowrap;">${count}/5 (${pct}%)</td>
              <td style="text-align:center; padding:6px; border:1px solid var(--border);">
                <button type="button" data-rbsev="${rIdx}" title="Нажмите, чтобы сменить критичность 1–4" style="padding:4px 9px; border-radius:6px; border:1px solid var(--border-strong); background:var(--surface); font-family:var(--font-mono); font-size:12px; font-weight:750; cursor:pointer; color:${row.severity === 4 ? 'var(--rose)' : row.severity === 3 ? 'var(--amber)' : 'var(--text)'};">
                  S${row.severity}
                </button>
              </td>
              <td style="text-align:center; padding:6px; border:1px solid var(--border); white-space:nowrap;">
                <span class="mono" style="font-weight:800; font-size:13px; margin-right:6px;">${score}</span>
                <span class="badge ${pMeta.cls}">${pMeta.label}</span>
              </td>
            </tr>
          `;
        })
        .join('');

      rbTableWrap08.innerHTML = `
        <table style="width:100%; border-collapse:collapse; margin:0;">
          <thead>
            <tr>
              <th style="padding:8px 10px; border:1px solid var(--border); background:var(--bg-subtle); text-align:left; font-size:11.5px;">Наблюдаемая проблема</th>
              ${['P1', 'P2', 'P3', 'P4', 'P5'].map((p, i) => `<th style="padding:8px 6px; border:1px solid var(--border); background:var(--bg-subtle); text-align:center; font-size:11.5px; color:${pColors08[i]};">${p}</th>`).join('')}
              <th style="padding:8px 6px; border:1px solid var(--border); background:var(--bg-subtle); text-align:center; font-size:11.5px;">Частота</th>
              <th style="padding:8px 6px; border:1px solid var(--border); background:var(--bg-subtle); text-align:center; font-size:11.5px;">Тяжесть (1–4)</th>
              <th style="padding:8px 6px; border:1px solid var(--border); background:var(--bg-subtle); text-align:center; font-size:11.5px;">Индекс / Статус</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      `;

      const topIssue = [...rbData08].sort((a, b) => b.hits.filter(Boolean).length * b.severity - a.hits.filter(Boolean).length * a.severity)[0];
      const topScore = topIssue.hits.filter(Boolean).length * topIssue.severity;
      rbSummary08.innerHTML =
        blockers > 0
          ? `<strong>Решение перед релизом:</strong> выкатывать чекаут рано — в таблице <strong>${blockers}</strong> критических блокера. Проблема №1 по индексу (${topScore} баллов): «${topIssue.issue}». Почините P0-пункты и прогоните быструю проверку на 3 новых людях.`
          : `<strong>Решение перед релизом:</strong> блокеров уровня P0 не осталось. Можно выпускать релиз и забирать оставшиеся пункты P1–P2 в плановый спринт.`;

      rbTableWrap08.querySelectorAll('button[data-rbr]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const r = Number(btn.dataset.rbr);
          const p = Number(btn.dataset.rbp);
          rbData08[r].hits[p] = !rbData08[r].hits[p];
          renderRainbow08();
        });
      });

      rbTableWrap08.querySelectorAll('button[data-rbsev]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const r = Number(btn.dataset.rbsev);
          rbData08[r].severity = (rbData08[r].severity % 4) + 1;
          renderRainbow08();
        });
      });
    }

    if (rbSortBtn08) {
      rbSortBtn08.addEventListener('click', () => {
        rbData08.sort((a, b) => {
          const sa = a.hits.filter(Boolean).length * a.severity;
          const sb = b.hits.filter(Boolean).length * b.severity;
          return sb - sa;
        });
        renderRainbow08();
        if (helpers && helpers.showToast) helpers.showToast('Отсортировано по приоритету');
      });
    }

    if (rbResetBtn08) {
      rbResetBtn08.addEventListener('click', () => {
        rbData08 = initialRainbow08.map((r) => ({ ...r, hits: [...r.hits] }));
        renderRainbow08();
      });
    }
    renderRainbow08();

    /* 3. Checklists & Notes */
    helpers.bindChecklists(rootEl);
    const notesBtn08 = rootEl.querySelector('#openNotesFromPractice08');
    if (notesBtn08) {
      notesBtn08.addEventListener('click', () => helpers.openNotes());
    }

    /* 4. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer08'),
      rootEl.querySelector('#quizReset08'),
      [
        {
          q: '1. Почему для количественного бенчмарка «на сколько секунд ускорился чекаут» недостаточно 5 участников с протоколом «думай вслух»?',
          options: [
            'Потому что правило 5 пользователей вообще не работает нигде',
            'Потому что 5 человек дают огромный статистический разброс, а комментирование вслух само по себе замедляет выполнение задачи на 20–40%',
            'Потому что в Figma нельзя замерять время',
            'Потому что нужно обязательно приглашать 500 человек'
          ],
          answer: 1,
          explanation: '5 человек с «думай вслух» идеальны для качественного поиска UX-проблем, но для точных временных бенчмарков нужна выборка от 20+ человек в тихом прохождении.'
        },
        {
          q: '2. Какая формулировка задания для юзабилити-теста написана без скрытых подсказок?',
          options: [
            '«Нажмите на иконку шестерёнки и включите двухфакторную аутентификацию»',
            '«Перейдите в раздел «Безопасность» и настройте вход по SMS-коду»',
            '«Вы переживаете за сохранность аккаунта и хотите, чтобы при входе с нового телефона система просила дополнительный код подтверждения. Настройте это»',
            '«Посмотрите на экран настроек и скажите, легко ли тут найти защиту аккаунта»'
          ],
          answer: 2,
          explanation: 'Третий вариант задаёт жизненную мотивацию и проверяемый результат, не называя ни иконку шестерёнки, ни раздел «Безопасность».'
        },
        {
          q: '3. На 12-й секунде теста участник замирает и спрашивает вас: «А мне сюда нажать или в верхнее меню?». Как правильно ответить?',
          options: [
            '«Нажмите в верхнее меню, там нужный пункт»',
            '«А как вы сами думаете, что произойдёт, если нажать туда или туда?» (техника «Бумеранг»)',
            'Прервать задание и сразу перейти к следующему',
            'Извиниться за плохой макет и объяснить логику дизайнера'
          ],
          answer: 1,
          explanation: 'Техника «Бумеранг» мягко возвращает вопрос участнику, не подсказывая путь и раскрывая его ментальную модель.'
        },
        {
          q: '4. После задания участник 3 раза ошибся, с трудом нашёл кнопку, но в конце поставил SEQ = 6 из 7 («вроде нормально»). Как трактовать результат?',
          options: [
            'Проблемы нет, оценка 6 выше среднего бенчмарка 5.5',
            'Опираться прежде всего на наблюдаемое поведение (3 ошибки и ступор): люди часто завышают SEQ из вежливости',
            'Удалить этого участника из отчёта',
            'Убрать вопрос SEQ навсегда'
          ],
          answer: 1,
          explanation: 'Поведение в тесте всегда важнее самооценки. SEQ дополняет картину, но никогда не отменяет зафиксированных ошибок и провалов.'
        },
        {
          q: '5. В Rainbow Spreadsheet проблема А встретилась у 1 из 5 человек, но имеет критичность S1 (мелкий отступ). Проблема Б встретилась у 2 из 5 человек, но имеет критичность S4 (невозможно завершить оплату). Что чинить в первую очередь?',
          options: [
            'Проблему А, потому что её быстрее поправить в CSS',
            'Проблему Б: блокер критического сценария (S4) даже у 40% выборки напрямую режет выручку и блокирует релиз',
            'Обе отложить до следующего квартала, пока не наберётся 5 из 5',
            'Провести опрос в соцсетях, какая проблема важнее'
          ],
          answer: 1,
          explanation: 'Приоритизация строится на произведении частоты и критичности, при этом любой блокер оплаты уровня S4 у нескольких участников закрывают до выкатки.'
        },
        {
          q: '6. Когда немодерируемый тест (Maze / Useberry) окажется плохим выбором и лучше провести 5 модерируемых созвонов?',
          options: [
            'Когда нужно быстро проверить понятность 2 вариантов текста на лендинге у 40 человек',
            'Когда прототип ещё сырой, сценарий сложный (B2B) и вам критично понять, ПОЧЕМУ человек сомневается и что именно он ожидал увидеть',
            'Когда все участники говорят на одном языке',
            'Когда нужно измерить карту кликов на готовом экране'
          ],
          answer: 1,
          explanation: 'В немодерируемом тесте вы не можете задать уточняющий вопрос в момент ступора, а незалинкованные кнопки прототипа ломают сценарий.'
        }
      ]
    );
  }
};
