window.UX_LESSONS['45-case-studies-portfolio'] = {
  lead: 'Нанимающий менеджер решает судьбу отклика за первую минуту. Разбираем, почему 15 экранов со стикерами и выдуманными персонами закрывают на двадцатой секунде, как показывать развилки и честные провалы и что делать с жёстким NDA.',
  html: `
    <section class="lesson-section">
      <h2 id="sixty-sec-reality">Правило 60 секунд: как дизайн-лиды реально читают портфолио</h2>
      <p>У дизайн-лида открыты 35 вкладок с откликами перед созвонами. Он не читает ваш кейс от начала до конца как роман — он <strong>сканирует</strong> его по диагонали, чтобы ответить на три вопроса за минуту:</p>
      <ol>
        <li><strong>Визуальный порог (0–10 секунд):</strong> аккуратен ли сам сайт, читается ли типографика, есть ли живой продукт на обложке, а не абстрактный мокап телефона под углом 45 градусов?</li>
        <li><strong>Ясность вклада (10–30 секунд):</strong> какую проблему решали, какая роль была именно у вас (а не у команды из 10 человек) и чем всё закончилось?</li>
        <li><strong>Глубина мышления (30–60 секунд):</strong> какие были альтернативы, почему вы выбрали это решение, какие ограничения пришлось обойти и что сломалось по дороге?</li>
      </ol>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Грейд</th>
              <th>Что ищет нанимающий менеджер</th>
              <th>Сильный сигнал в кейсе</th>
              <th>Красный флаг (отказ)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Junior</strong></td>
              <td>Крепкая визуальная база, понимание сценариев, умение провести тест на 5 людях.</td>
              <td>2–3 аккуратных кейса с реальной проверкой на пользователях и исправлением ошибок.</td>
              <td>Фейковый редизайн Spotify/Telegram без задачи, 10 слайдов «эмпатия → персона Маша».</td>
            </tr>
            <tr>
              <td><strong>Middle</strong></td>
              <td>Самостоятельное ведение фичи от проблемы до продакшена, работа с крайними состояниями и разработкой.</td>
              <td>Показаны состояния (Empty/Error), диалог с фронтендом, живой интерфейс в проде и честные выводы.</td>
              <td>Только «счастливый путь» (Happy Path) и ноль упоминаний об ограничениях или итерациях.</td>
            </tr>
            <tr>
              <td><strong>Senior</strong></td>
              <td>Влияние на продуктовые метрики, выбор правильной задачи, снятие рисков, работа со сложными системами.</td>
              <td>Сравнение 2–3 развилок, компромиссы по срокам, аналитика до/после, работа с токенами и живым кодом.</td>
              <td>Список экранов «что нарисовал» без объяснения, почему бизнес вообще за это заплатил.</td>
            </tr>
            <tr>
              <td><strong>Staff+</strong></td>
              <td>Кросс-командный масштаб, стратегия, дизайн-RFC, подъём качества и скорости других команд.</td>
              <td>Как вы выровняли 4 команды, сократили техдолг, создали Vision Prototype и изменили процессы.</td>
              <td>Портфолио выглядит как набор одиночных фич без влияния на организацию.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="portfolio-xray">Живой рентген кейса за 60 секунд</h2>
      <p>Переключайте режим между типичным «учебным кейсом» и сильным продуктовым кейсом. Нажмите «Запустить 60 сек» или кликайте по отрезкам времени, чтобы увидеть внутренний монолог нанимающего менеджера и момент, когда вкладка закрывается.</p>

      <div class="widget-card" id="caseXray45">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор внимания нанимающего менеджера (0 → 60 сек)</div>
            <div class="widget-subtitle">Сравните два подхода к подаче одной и той же задачи редизайна чекаута</div>
          </div>
          <div class="pill-toggle-group">
            <button type="button" class="pill-toggle active" data-cmode="weak">Слабый учебный кейс</button>
            <button type="button" class="pill-toggle" data-cmode="strong">Сильный продуктовый кейс</button>
          </div>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
            <div class="pill-toggle-group" id="xrayTimeBtns45">
              <button type="button" class="pill-toggle active" data-sec="5">0–10 сек · Обложка</button>
              <button type="button" class="pill-toggle" data-sec="18">10–25 сек · Старт</button>
              <button type="button" class="pill-toggle" data-sec="36">25–45 сек · Середина</button>
              <button type="button" class="pill-toggle" data-sec="55">45–60 сек · Финал</button>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-sm btn-primary" id="xrayPlayBtn45">▶ Запустить просмотр</button>
              <button type="button" class="btn btn-sm btn-secondary" id="xrayResetBtn45">Сброс</button>
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted); margin-bottom:5px;">
              <span>Таймер сканирования: <strong class="mono" id="xraySecLabel45" style="color:var(--text);">5 сек / 60 сек</strong></span>
              <span id="xrayAttentionLabel45" style="font-weight:700;">Внимание менеджера</span>
            </div>
            <div style="height:8px; background:var(--bg-subtle); border-radius:999px; overflow:hidden; border:1px solid var(--border);">
              <div id="xrayBarFill45" style="height:100%; width:8%; background:var(--accent); transition:width 0.25s, background 0.25s;"></div>
            </div>
          </div>

          <div class="studio-canvas" id="xrayCaseCanvas45"></div>
          <div class="metrics-strip" id="xrayCaseMetrics45"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="case-structure">Анатомия сильного кейса и ценность честных компромиссов</h2>
      <p>Не прячьте результат в самом низу страницы как детективную развязку — до конца дочитывают меньше трети зрителей. Сильный кейс строится по принципу перевёрнутой пирамиды: сначала главное (результат + визуал), затем глубина решений.</p>

      <div class="callout callout-note">
        <div class="callout-title">6 блоков кейса, который дочитывают до конца</div>
        <ol style="margin:8px 0 0; padding-left:20px;">
          <li><strong>Заголовок с результатом + один сильный экран:</strong> «Сократил время оформления возврата на 42% и снял 1 400 тикетов поддержки в месяц».</li>
          <li><strong>Карточка контекста (30 секунд чтения):</strong> продукт, бизнес-цель, ваша конкретная роль, состав команды, сроки и главные ограничения.</li>
          <li><strong>Боль в фактах:</strong> 2–3 реальные цитаты пользователей, точка обрыва воронки или запись сессии вместо выдуманной персоны.</li>
          <li><strong>2–3 ключевые дизайн-развилки (ядро кейса):</strong> какие альтернативы рассматривали, почему отбросили Вариант A, что сломалось на тесте и почему выбрали Вариант B.</li>
          <li><strong>Финальное решение в деталях:</strong> живая ссылка на прототип (в 2026 году интерактив в браузере бьёт статику в разы), крайние состояния, доступность, передача в код.</li>
          <li><strong>Эффект и честные уроки:</strong> что выросло, что пошло не по плану и что бы вы переделали, зная результаты сейчас.</li>
        </ol>
      </div>

      <h3>Что писать в «Результатах», если у вас не было A/B-теста?</h3>
      <p>Новички и дизайнеры из небольших компаний часто либо вообще пропускают блок эффекта, либо придумывают фальшивые «+35% конверсии». На интервью выдуманные цифры вскрываются за два вопроса («какой был размер выборки и базовая конверсия?»). Используйте честные прокси-метрики:</p>
      <ul>
        <li><strong>Результаты юзабилити-тестов:</strong> «На первом прототипе 4 из 5 участников застряли на выборе тарифа; после правки иерархии все 5 прошли сценарий без подсказок за 38 секунд вместо 2 минут».</li>
        <li><strong>Операционный эффект:</strong> «Сократили число обращений в поддержку по теме возврата с 180 до 70 в неделю» или «ускорили сборку новых экранов с 4 дней до 1 дня за счёт Figma Variables».</li>
        <li><strong>Бизнес-события:</strong> «Решение прошло ревью безопасности и разблокировало контракт с 3 корпоративными клиентами».</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="nda-matrix">Как показывать проекты под NDA без нарушения договора</h2>
      <p>Фраза «Все мои лучшие проекты под NDA, поэтому показать нечего» почти гарантированно закрывает путь к сильной вакансии. В 90% случаев соглашение о неразглашении запрещает публиковать <em>конфиденциальные данные, бренд, секретные алгоритмы и абсолютные финансовые показатели</em>, но не запрещает рассказывать о вашем процессе и паттернах в обезличенном виде.</p>
      <p>Выберите тип ограничений и формат показа ниже — матрица подскажет безопасную и убедительную стратегию.</p>

      <div class="widget-card" id="ndaMatrix45">
        <div class="widget-header">
          <div>
            <div class="widget-title">Матрица безопасной работы с NDA</div>
            <div class="widget-subtitle">Подберите тактику под ваш уровень ограничений и этап отбора</div>
          </div>
          <span class="badge badge-emerald">Без риска и без пустого портфолио</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Тип NDA / ограничения</span></div>
              <div class="pill-toggle-group" id="ndaTypeBtns45">
                <button type="button" class="pill-toggle active" data-ntype="bank">Жёсткий Enterprise / Банк</button>
                <button type="button" class="pill-toggle" data-ntype="metrics">Нельзя публиковать цифры</button>
                <button type="button" class="pill-toggle" data-ntype="internal">Внутренняя админка</button>
                <button type="button" class="pill-toggle" data-ntype="killed">Проект закрыли до релиза</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Где показываете</span></div>
              <div class="pill-toggle-group" id="ndaChannelBtns45">
                <button type="button" class="pill-toggle active" data-nchan="public">Публичный сайт</button>
                <button type="button" class="pill-toggle" data-nchan="locked">Страница под паролем</button>
                <button type="button" class="pill-toggle" data-nchan="call">Живой созвон (Дек)</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="ndaOutput45"></div>
        </div>
      </div>

      <div class="accordion" id="portfolioMyths45">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Миф 1. В портфолио нужно выложить 10–12 проектов, чтобы показать опыт</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Сила портфолио оценивается по его <strong>самому слабому</strong> кейсу. Три глубоких, свежих и разных по задачам проекта (например: рост конверсии B2C, сложный B2B-сценарий и системная работа с токенами/прототипом) работают в разы лучше свалки из двенадцати старых работ.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Миф 2. Закрытый проект, который не вышел в прод, нельзя класть в портфолио</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Можно, если вы честно объясните причину закрытия и пользу вашей работы. Кейс «Провели прототипирование за неделю, проверили на 8 клиентах и доказали, что гипотеза не сходится по экономике — сэкономили команде 4 месяца разработки» показывает зрелость уровня Senior.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Миф 3. Портфолио в Notion или Framer хуже, чем самописный сайт</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Инструмент вторичен — важны скорость загрузки, читаемость на телефоне, аккуратная сетка и содержание. Чистый Framer, Readymag или аккуратный HTML/CSS-сайт работают отлично. Самописный код даёт сильный плюс, если вы метите в роль Design Engineer и прикладываете живые интерактивные прототипы прямо внутри кейса.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-45">Практическое задание: одностраничный скелет сильного кейса</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 45 · 40–50 минут</div>
        <h3 style="margin-top:0;">Соберите каркас одного кейса без единого лишнего абзаца</h3>
        <p>Выберите ваш лучший рабочий, учебный или пет-проект и соберите текстово-визуальный скелет кейса, который можно просканировать за 60 секунд. Отмечайте пункты по мере готовности.</p>
        <ul class="checklist" data-checklist-id="l45-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Заголовок кейса формулирует конкретный результат или решённую боль (не просто название приложения).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>На первом экране виден реальный итоговый интерфейс и компактный блок «Роль · Команда · Срок · Эффект».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Убраны декоративные фото стикеров, абстрактные круги Double Diamond и выдуманные персоны.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Разобраны минимум 2–3 реальные развилки: «рассматривали А и Б → почему отбросили А → что показала проверка».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Добавлен честный блок «Что пошло не так / какие ограничения приняли / что бы улучшил сейчас».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Проведено «60-секундное испытание»: знакомый дизайнер или PM пролистал кейс за минуту и смог пересказать суть и ваш вклад.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-45">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 45</div>
            <div class="widget-subtitle">Проверьте, что действительно работает при отборе в продуктовые команды</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset45">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer45"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. 60-Second Portfolio X-Ray Simulator */
    let caseMode = 'weak';
    let currentSec = 5;
    let timerId = null;

    const modeBtns = rootEl.querySelectorAll('#caseXray45 [data-cmode]');
    const timeBtns = rootEl.querySelectorAll('#xrayTimeBtns45 [data-sec]');
    const playBtn = rootEl.querySelector('#xrayPlayBtn45');
    const resetBtn = rootEl.querySelector('#xrayResetBtn45');
    const secLabel = rootEl.querySelector('#xraySecLabel45');
    const attLabel = rootEl.querySelector('#xrayAttentionLabel45');
    const barFill = rootEl.querySelector('#xrayBarFill45');
    const canvasEl = rootEl.querySelector('#xrayCaseCanvas45');
    const metricsEl = rootEl.querySelector('#xrayCaseMetrics45');

    function getPhase(sec) {
      if (sec <= 10) return 0;
      if (sec <= 25) return 1;
      if (sec <= 45) return 2;
      return 3;
    }

    const scenarios = {
      weak: [
        {
          section: 'Слайд 1 · Обложка под углом 45°',
          previewTitle: '«Редизайн мобильного приложения PayFast»',
          previewBody: 'Огромный 3D-рендер айфона в неоновом тумане, 10 тегов «UX / UI / Research / Figma / Miro». Ни слова о задаче, роли или результате.',
          thought: '«Ок, картинка вроде ровная, но я пока не понимаю: это реальный продукт или учебный макет? Листаю ниже».',
          attention: 75,
          status: 'Сканирует',
          statusColor: 'var(--amber)'
        },
        {
          section: 'Слайды 2–7 · Стена «процесса ради процесса»',
          previewTitle: '«Эмпатия → Персона Аня, 27 лет → Размытое фото стикеров Miro»',
          previewBody: 'Абзац «Мы применили методику Double Diamond». Вымышленная карточка: «Аня любит кофе и хочет быстро оплачивать покупки». Мелкий нечитаемый скриншот доски со 100 жёлтыми стикерами.',
          thought: '«Пролистываю... Опять шаблон с курсов. Где реальная проблема бизнеса? Где живой интерфейс? Времени нет — закрываю вкладку на 19-й секунде».',
          attention: 12,
          status: 'Вкладка закрыта!',
          statusColor: 'var(--rose)'
        },
        {
          section: 'Слайды 8–12 · Вы даже не дошли сюда',
          previewTitle: '«UI-кит с палитрой из 5 кружочков и шрифтом Inter»',
          previewBody: 'Нанимающий менеджер уже закрыл страницу. Даже если дальше лежали неплохие экраны, до них никто не долистал.',
          thought: '«Следующий кандидат, пожалуйста».',
          attention: 0,
          status: 'Отказ на скрининге',
          statusColor: 'var(--rose)'
        },
        {
          section: 'Слайд 15 · «Спасибо за внимание!»',
          previewTitle: '«Выводы: проект научил меня работать в команде»',
          previewBody: 'Ни цифр, ни компромиссов, ни ссылки на кликабельный прототип. Шанс получить приглашение — минимальный.',
          thought: '«Нет доказательств продуктового мышления».',
          attention: 0,
          status: 'Нет приглашения',
          statusColor: 'var(--rose)'
        }
      ],
      strong: [
        {
          section: '0–10 сек · Обложка с сутью и живым экраном',
          previewTitle: '«Сократил отказы на оплате на 18% и убрал 2 лишних шага чекаута»',
          previewBody: 'Крупный чистый фрагмент экрана «До → После» + плашка контекста: Lead Product Designer · 6 недель · iOS + Web · Проверили A/B на 42 000 сессий.',
          thought: '«Отлично! За 5 секунд понятно: реальный продукт, ясная роль, чистая типографика и ощутимый эффект. Читаю дальше».',
          attention: 92,
          status: 'Зацепило с порога',
          statusColor: 'var(--emerald)'
        },
        {
          section: '10–25 сек · Проблема в фактах, а не в стикерах',
          previewTitle: '«Почему 34% пользователей бросали оплату на шаге доставки»',
          previewBody: 'График воронки + 2 живые цитаты из 6 сессий («Я думал, с меня сразу спишут деньги до расчёта доставки») + ограничение бэкенда: API стоимости доставки отвечает 1.8 сек.',
          thought: '«Видно, что человек работал с реальными данными и ограничениями инженерии. Нет воды и фейковых персон».',
          attention: 95,
          status: 'Высокий интерес',
          statusColor: 'var(--emerald)'
        },
        {
          section: '25–45 сек · Ключевые развилки и отброшенные варианты',
          previewTitle: '«Развилка №2: один длинный экран vs аккордеон шагов»',
          previewBody: 'Показаны 2 варианта рядом. Вариант A провалился на мобильном тесте (пользователи теряли итог суммы). В Варианте B сделали липкое резюме заказа и Optimistic Skeleton под задержку 1.8 сек.',
          thought: '«Вот это уровень Senior: показал, что именно не сработало на тесте, и как учёл задержку сети».',
          attention: 98,
          status: 'Сильный сигнал грейда',
          statusColor: 'var(--emerald)'
        },
        {
          section: '45–60 сек · Живой прототип, метрики и честный провал',
          previewTitle: '«Эффект: +18% к завершению оплаты · Что пошло не так»',
          previewBody: 'Ссылка на интерактивный прототип в браузере + честный разбор: «На старых Android-экранах липкая плашка съела поле промокода — починили хотфиксом через 2 дня, теперь всегда проверяю 360px».',
          thought: '«Беру на интервью. На созвоне спрошу про компромисс с бэкендом и метрики возвратов».',
          attention: 100,
          status: 'Зовём на интервью ✓',
          statusColor: 'var(--emerald)'
        }
      ]
    };

    function renderXray() {
      if (!canvasEl || !metricsEl) return;
      const phaseIdx = getPhase(currentSec);
      const data = scenarios[caseMode][phaseIdx];
      const pct = Math.min(100, Math.round((currentSec / 60) * 100));

      if (secLabel) secLabel.textContent = `${currentSec} сек / 60 сек`;
      if (attLabel) {
        attLabel.textContent = `${data.status} · внимание ${data.attention}%`;
        attLabel.style.color = data.statusColor;
      }
      if (barFill) {
        barFill.style.width = `${pct}%`;
        barFill.style.background = caseMode === 'strong' ? 'var(--emerald)' : phaseIdx >= 1 ? 'var(--rose)' : 'var(--amber)';
      }

      timeBtns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === phaseIdx);
      });

      const borderCol = caseMode === 'strong' ? 'var(--emerald-border)' : phaseIdx >= 1 ? 'var(--rose-border)' : 'var(--border)';

      canvasEl.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
          <div style="background:var(--surface); border:1px solid ${borderCol}; border-radius:12px; padding:16px 18px;">
            <div style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">Что на экране кейса</div>
            <div style="font-size:12.5px; font-weight:700; color:var(--accent); margin-bottom:6px;">${data.section}</div>
            <div style="font-size:15px; font-weight:750; margin-bottom:8px; color:var(--text);">${data.previewTitle}</div>
            <p style="margin:0; font-size:13.5px; color:var(--text-secondary); line-height:1.52;">${data.previewBody}</p>
          </div>
          <div style="background:var(--surface); border:1px solid var(--border); border-left:4px solid ${data.statusColor}; border-radius:12px; padding:16px 18px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">Мысли нанимающего менеджера</div>
              <div style="font-size:14.5px; font-style:italic; line-height:1.55; color:var(--text);">${data.thought}</div>
            </div>
            <div style="margin-top:12px; padding-top:10px; border-top:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:12px; color:var(--text-muted);">Решение в эту секунду:</span>
              <strong style="font-size:13px; color:${data.statusColor};">${data.status}</strong>
            </div>
          </div>
        </div>
      `;

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Режим кейса</div>
          <div class="metric-card-val" style="font-size:15px; color:${caseMode === 'strong' ? 'var(--emerald)' : 'var(--rose)'};">${caseMode === 'strong' ? 'Продуктовый' : 'Шаблонный'}</div>
          <div class="metric-card-sub">${caseMode === 'strong' ? 'Перевёрнутая пирамида' : '15 слайдов без сути'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Остаток внимания</div>
          <div class="metric-card-val" style="color:${data.statusColor};">${data.attention}%</div>
          <div class="metric-card-sub">На отметке ${currentSec} сек</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Итог скрининга</div>
          <div class="metric-card-val" style="font-size:15px; color:${caseMode === 'strong' ? 'var(--emerald)' : 'var(--rose)'};">${caseMode === 'strong' ? 'Интервью' : 'Закрыто на 19с'}</div>
          <div class="metric-card-sub">${caseMode === 'strong' ? 'Ясны вклад и развилки' : 'Слишком долго до сути'}</div>
        </div>
      `;
    }

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      if (playBtn) playBtn.textContent = '▶ Запустить просмотр';
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (timerId) {
          stopTimer();
          return;
        }
        if (currentSec >= 60) currentSec = 0;
        playBtn.textContent = '⏸ Пауза';
        timerId = setInterval(() => {
          if (!document.body.contains(canvasEl)) {
            stopTimer();
            return;
          }
          currentSec += 3;
          if (currentSec >= 60) {
            currentSec = 60;
            stopTimer();
          }
          renderXray();
        }, 450);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stopTimer();
        currentSec = 5;
        renderXray();
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimer();
        caseMode = btn.dataset.cmode;
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        currentSec = 5;
        renderXray();
      });
    });

    timeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTimer();
        currentSec = Number(btn.dataset.sec);
        renderXray();
      });
    });

    renderXray();

    /* 2. NDA Matrix */
    let ndaType = 'bank';
    let ndaChan = 'public';
    const ndaTypeBtns = rootEl.querySelectorAll('#ndaTypeBtns45 [data-ntype]');
    const ndaChanBtns = rootEl.querySelectorAll('#ndaChannelBtns45 [data-nchan]');
    const ndaOutput = rootEl.querySelector('#ndaOutput45');

    const ndaRules = {
      bank: {
        title: 'Жёсткий Enterprise / Банковский NDA',
        bad: '«Всё под NDA, могу рассказать только словами на собеседовании».',
        good: '«Обезличенный кейс: заменил бренд на нейтральный UI, реальные имена и суммы — на синтетические данные, а вместо скриншотов бэк-офиса показал перерисованные вайрфреймы ключевых развилок».',
        channelNote: {
          public: 'На публичном сайте дайте сильный тизер: проблема, масштаб (например, «система для 1 200 операторов»), схема ключевого решения в нейтральной графике и кнопка «Полный разбор — на созвоне».',
          locked: 'Поставьте пароль (не сложный, напишите его прямо в резюме или сопроводительном письме). Уберите логотип и реальные PII-данные клиентов.',
          call: 'На живом экране (без отправки файла) покажите локальный презентационный дек с размытыми реальными реквизитами, делая упор на архитектуру сценария и принятые решения.'
        }
      },
      metrics: {
        title: 'Запрет на публикацию абсолютных бизнес-цифр',
        bad: '«Выручка выросла с 420 млн до 510 млн ₽ в месяц» (нарушение NDA) или вообще ничего про эффект.',
        good: '«Сократили время оформления заявки на 31% (относительное изменение), доля ошибок ввода упала вдвое, количество обращений в поддержку снизилось на четверть».',
        channelNote: {
          public: 'Используйте относительные проценты, порядки величин («десятки тысяч заказов в сутки») и качественные результаты юзабилити-тестов.',
          locked: 'Относительные проценты + относительный график воронки без подписей абсолютных сумм на оси Y — абсолютно безопасно и убедительно.',
          call: 'Объясните методику замера: какую метрику выбрали, какая была контрметрика и почему именно ваш дизайн сдвинул показатель.'
        }
      },
      internal: {
        title: 'Внутренний инструмент (CRM, логистика, админка)',
        bad: 'Прямые скриншоты с фамилиями сотрудников, телефонами, маршрутами и внутренними URL в адресной строке браузера.',
        good: 'Пересобранный компонент в Figma/коде с вымышленными данными («ООО Вектор», «Заказ #1042») + фокус на плотности таблиц, горячих клавишах и скорости работы оператора.',
        channelNote: {
          public: 'Внутренние B2B-инструменты ценятся очень высоко. Перерисуйте 3–4 ключевых экрана в нейтральной теме, убрав логотип компании и любые внутренние коды.',
          locked: 'Покажите полную карту сценария и таблицу состояний, заменив реальные данные на реалистичные синтетические.',
          call: 'Отлично заходит короткое 2-минутное видео прототипа, где видно, как оператор обрабатывает 20 строк за 15 секунд с клавиатуры.'
        }
      },
      killed: {
        title: 'Проект закрыли до релиза или сменили стратегию',
        bad: 'Стыдливо молчать про проект или делать вид, что он «вот-вот выйдет в продакшен».',
        good: '«Собрали кликабельный прототип за 5 дней, проверили на 8 B2B-клиентах и выяснили, что им нужен не новый портал, а интеграция в текущую ERP. Команда вовремя сменила курс и сэкономила квартал разработки».',
        channelNote: {
          public: 'Подайте проект как кейс продуктового Discovery и быстрой проверки гипотезы — дизайн-лиды обожают такую честность.',
          locked: 'Приложите таблицу находок юзабилити-теста и решение, которое приняли вместе с PM.',
          call: 'Расскажите, какие аргументы убедили бизнес остановить разработку — это прямой сигнал уровня Senior.'
        }
      }
    };

    function renderNda() {
      if (!ndaOutput) return;
      const r = ndaRules[ndaType];
      ndaOutput.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 20px;">
          <div style="font-weight:750; font-size:15.5px; margin-bottom:10px; color:var(--text);">${r.title}</div>
          <p style="margin:0 0 12px; font-size:14px;"><strong>Тактика для выбранного формата:</strong> ${r.channelNote[ndaChan]}</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
            <div style="padding:12px; border-radius:9px; background:var(--rose-soft); border:1px solid var(--rose-border); font-size:13px;">
              <strong style="color:var(--rose); display:block; margin-bottom:4px;">Как НЕ надо делать</strong>
              ${r.bad}
            </div>
            <div style="padding:12px; border-radius:9px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:13px;">
              <strong style="color:var(--emerald); display:block; margin-bottom:4px;">Безопасно и убедительно</strong>
              ${r.good}
            </div>
          </div>
        </div>
      `;
    }

    ndaTypeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        ndaType = b.dataset.ntype;
        ndaTypeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderNda();
      });
    });
    ndaChanBtns.forEach((b) => {
      b.addEventListener('click', () => {
        ndaChan = b.dataset.nchan;
        ndaChanBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderNda();
      });
    });
    renderNda();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 3. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer45'), rootEl.querySelector('#quizReset45'), [
      {
        q: '1. Что сильнее всего раздражает нанимающих дизайн-лидов при первичном просмотре портфолио за 60 секунд?',
        options: [
          'Наличие честного абзаца о том, какая гипотеза не сработала на тесте.',
          'Длинное шаблонное вступление со стикерами Miro, диаграммой Double Diamond и выдуманной персоной раньше самого продукта.',
          'Указание относительных процентов роста вместо абсолютной выручки.',
          'Наличие всего трёх кейсов вместо десяти.'
        ],
        answer: 1,
        explanation: 'На первом скрининге за 30–60 секунд менеджеру нужны суть проблемы, ваш вклад, сильный визуал и ключевые развилки. Декоративный «процесс ради процесса» съедает всё внимание.'
      },
      {
        q: '2. У вас сильный банковский проект, но подписан строгий NDA. Как поступить лучше всего?',
        options: [
          'Не добавлять проект вообще и оставить в портфолио только старые учебные работы.',
          'Выложить реальные скриншоты с данными клиентов в открытый доступ — никто не заметит.',
          'Обезличить бренд и данные, заменить абсолютные цифры на относительные, на сайте дать структурный тизер, а детали разобрать в закрытом деке на созвоне.',
          'Написать на странице заглушку «Под NDA, пишите на почту» без единой схемы или описания.'
        ],
        answer: 2,
        explanation: 'Пустая карточка «Под NDA» не даёт менеджеру повода позвать вас на интервью. Обезличенный разбор логики + закрытый дек решают задачу без нарушения договора.'
      },
      {
        q: '3. Как правильно показать результат редизайна, если у компании маленький трафик и A/B-тест не проводился?',
        options: [
          'Придумать правдоподобную цифру вроде «+24% конверсии», чтобы кейс выглядел солиднее.',
          'Привести честные прокси-данные: результаты юзабилити-тестов (время и успешность), снижение тикетов поддержки или ускорение разработки.',
          'Вообще не писать раздел «Итоги», ограничиться галереей экранов.',
          'Написать «Пользователям очень понравился новый дизайн».'
        ],
        answer: 1,
        explanation: 'Честные качественные и операционные метрики ценятся намного выше выдуманных процентов, которые разваливаются на первом уточняющем вопросе интервьюера.'
      },
      {
        q: '4. Зачем показывать в кейсе отброшенные варианты и неудачную первую итерацию?',
        options: [
          'Чтобы искусственно увеличить длину страницы.',
          'Это ошибка — в портфолио должен быть только безупречный финал, иначе вас сочтут неуверенным.',
          'Чтобы доказать, что итоговый интерфейс — не случайное попадание, а результат проверки гипотез и осознанных компромиссов.',
          'Чтобы показать, что вы умеете быстро рисовать много экранов в Figma.'
        ],
        answer: 2,
        explanation: 'На уровне Middle/Senior нанимают за качество решений в условиях неопределённости. Развилка «рассматривали А и Б → тест сломал А → выбрали Б» — самый сильный сигнал зрелости.'
      },
      {
        q: '5. Вы подаётесь на позицию Senior Product Designer. Сколько кейсов оптимально держать на главной странице портфолио?',
        options: [
          '12–15, включая все баннеры и лендинги за последние 7 лет.',
          '3–4 сильных, свежих и разных по типу задач кейса (плюс при желании короткая галерея визуального крафта).',
          'Только 1 кейс, чтобы не перегружать рекрутера.',
          'Ни одного — достаточно резюме и ссылки на профиль Dribbble.'
        ],
        answer: 1,
        explanation: '3–4 глубоких проекта позволяют показать широту навыков без размытия качества слабыми старыми работами.'
      },
      {
        q: '6. Какой элемент в 2026 году сильнее всего выделяет продуктовый кейс среди сотен одинаковых статичных страниц?',
        options: [
          'Анимация курсора со шлейфом и тяжёлый 3D-фон.',
          'Встроенный интерактивный прототип (живой HTML/React или короткое 30-секундное видео живого взаимодействия с крайними состояниями).',
          'Подробный список всех горячих клавиш Figma.',
          'Полный экспорт 40-страничной презентации в PDF без текста на сайте.'
        ],
        answer: 1,
        explanation: 'Возможность покликать реальный прототип с живыми данными, откликом и крайними состояниями мгновенно подтверждает и визуальный крафт, и инженерную культуру.'
      }
    ]);
  }
};
