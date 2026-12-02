window.UX_LESSONS['46-whiteboard-app-critique'] = {
  lead: 'На продуктовом интервью оценивают не скорость рисования в Figma, а то, как вы рассуждаете вслух при нехватке данных. Разбираем пошаговый фреймворк 45-минутного Whiteboard Challenge, 5 слоёв App Critique и поведенческие вопросы STAR.',
  html: `
    <section class="lesson-section">
      <h2 id="interview-signals">За что нанимают Senior/Staff, а за что отказывают с красивым портфолио</h2>
      <p>Сильные кандидаты регулярно проваливают собеседования по одной причине: воспринимают Whiteboard и App Critique как «экзамен на правильный ответ». На самом деле интервьюер проверяет, <strong>каково с вами работать в одной команде в понедельник утром</strong> — умеете ли вы структурировать хаос, задавать острые вопросы, вовремя сужать задачу и слышать обратную связь.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Секция интервью</th>
              <th>Сигнал уровня Middle</th>
              <th>Сигнал уровня Senior / Staff</th>
              <th>Почему чаще всего отказывают</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Защита портфолио (45–60 мин)</strong></td>
              <td>Понятно рассказывает свой процесс и показывает аккуратные экраны.</td>
              <td>Связывает дизайн с бизнес-целью, честно разбирает развилки, провалы и влияние на команду.</td>
              <td>Читает текст со слайдов 40 минут без пауз на вопросы и путается в своём личном вкладе.</td>
            </tr>
            <tr>
              <td><strong>App Critique (30–45 мин)</strong></td>
              <td>Подмечает проблемы контраста, отступов, иконок и текстов на экране.</td>
              <td>Смотрит на экран через 5 слоёв: бизнес-модель → аудитория → сценарий → иерархия → риски и компромиссы.</td>
              <td>Сводит разбор к вкусовщине («кнопка некрасивая, я бы перерисовал») без гипотезы «почему команда сделала именно так».</td>
            </tr>
            <tr>
              <td><strong>Whiteboard Challenge (45 мин)</strong></td>
              <td>Собирает логичный экран после наводящих подсказок интервьюера.</td>
              <td>Сам управляет временем, задаёт уточняющие вопросы, фиксирует допущения, сужает скоуп и проверяет метрики.</td>
              <td>Молча бросается рисовать интерфейс на 3-й минуте, не выяснив цель и ограничения.</td>
            </tr>
            <tr>
              <td><strong>Behavioral / STAR (45 мин)</strong></td>
              <td>Приводит аккуратные примеры успешных релизов.</td>
              <td>Честно рассказывает про жёсткий конфликт, провал в проде и влияние на решение без административной власти.</td>
              <td>Уходит в абстракции («мы обычно договариваемся») вместо конкретных ситуаций, цифр и личных действий.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="whiteboard-lab">Интерактивный таймер и фреймворк 45-минутного Whiteboard Challenge</h2>
      <p>Главная ошибка на Whiteboard — зависнуть на 25 минут в обсуждении аудитории, а потом в панике рисовать один кривой экран за оставшиеся три минуты. Заранее распределите 45 минут по шести блокам и запишите бюджет времени в углу доски — интервьюеры мгновенно считывают эту дисциплину.</p>
      <p>Выберите тренировочный кейс, кликайте по 6 этапам или запустите живой таймер (ускоренный шаг «+5 мин» поможет быстро прогнать весь таймлайн).</p>

      <div class="widget-card" id="whiteboardLab46">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр 45-минутного Whiteboard Challenge</div>
            <div class="widget-subtitle">6 этапов рассуждения вслух + живой контроль тайминга</div>
          </div>
          <span class="badge badge-accent mono" id="wbClockBadge46">00:00 / 45:00</span>
        </div>
        <div class="widget-body">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:14px;">
            <div class="pill-toggle-group" id="wbPromptBtns46">
              <button type="button" class="pill-toggle active" data-prompt="airport">Кейс: Парковка в аэропорту</button>
              <button type="button" class="pill-toggle" data-prompt="split">Кейс: Бюджет соседей по квартире</button>
              <button type="button" class="pill-toggle" data-prompt="meds">Кейс: Приём лекарств (65+)</button>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              <button type="button" class="btn btn-sm btn-primary" id="wbStartBtn46">▶ Старт</button>
              <button type="button" class="btn btn-sm btn-secondary" id="wbJumpBtn46">+5 мин</button>
              <button type="button" class="btn btn-sm btn-secondary" id="wbResetBtn46">Сброс</button>
            </div>
          </div>

          <div class="timeline-track" id="wbTrack46"></div>
          <div class="timeline-detail" id="wbDetail46"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Золотое правило Whiteboard: сужайте скоуп вслух</div>
        <p>За 45 минут невозможно спроектировать «весь сервис целиком». На 15-й минуте прямо скажите интервьюеру: <em>«У нас есть три сегмента и четыре сценария. Чтобы дойти до глубокого решения, я сфокусируюсь на самом болезненном сценарии — водителе, который опаздывает на рейс, а остальные два запишу в парковку. Подходит?»</em> Интервьюер почти всегда поддержит или мягко скорректирует фокус.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="app-critique-sim">Симулятор App Critique: разбор незнакомого экрана по 5 слоям</h2>
      <p>На App Critique вам предлагают открыть известное приложение (Spotify, Airbnb, карты, банковский экран) и 20–30 минут разбирать его вслух. Слабые кандидаты скачут от цвета иконки к шрифту в шапке. Сильные идут системно сверху вниз — от бизнес-модели до крайних случаев, всегда предполагая, <strong>какую задачу и ограничение решала команда продукта</strong>.</p>
      <p>Перед вами экран мобильного сервиса зарядки электромобилей <strong>VoltGo</strong>. Переключайте 5 слоёв анализа, чтобы увидеть подсветку нужных зон экрана и разницу между поверхностным и зрелым комментарием.</p>

      <div class="widget-card" id="appCritique46">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный App Critique по 5 слоям</div>
            <div class="widget-subtitle">Кликайте по слоям — изучайте зоны макета и глубину аргументации</div>
          </div>
          <span class="badge badge-violet">5 слоёв разбора</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="critiqueLayerBtns46" style="margin-bottom:16px;">
            <button type="button" class="pill-toggle active" data-layer="business">1. Бизнес</button>
            <button type="button" class="pill-toggle" data-layer="flow">2. Сценарий</button>
            <button type="button" class="pill-toggle" data-layer="hierarchy">3. Иерархия</button>
            <button type="button" class="pill-toggle" data-layer="visual">4. Визуал</button>
            <button type="button" class="pill-toggle" data-layer="risks">5. Риски</button>
          </div>

          <div class="studio-canvas" id="critiqueStage46"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="star-behavioral">Поведенческое интервью (STAR): 5 жёстких вопросов</h2>
      <p>На секции Behavioral проверяют зрелость характера: как вы ведёте себя под давлением, когда ошибаетесь, когда не хватает данных и когда коллега не согласен. Формула <strong>STAR</strong> (Situation → Task → Action → Result) работает, только если 60% времени занимает <strong>ваше конкретное действие (Action)</strong> и <strong>измеримый вывод (Result)</strong>, а не пятиминутный пересказ контекста.</p>

      <div class="accordion" id="starAccordion46">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. «Расскажите о решении, которое провалилось в продакшене»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Чего ждут:</strong> честного признания своей ошибки без перекладывания вины на PM или фронтенд, скорости обнаружения проблемы и системного вывода. <strong>Сильный ход:</strong> «Мы спрятали фильтры в шторку ради чистоты, и поиск упал на 14%. За два дня откатили по фича-флагу, вернули 3 главных фильтра наверх, а в команду завели правило проверять частоту кликов до скрытия контролов».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. «Вспомните жёсткий спор с продактом или техлидом, когда вы не сошлись»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Чего ждут:</strong> способности перевести конфликт в данные и прототип. <strong>Сильный ход:</strong> покажите, как вы выслушали ограничение оппонента, собрали быстрый прототип двух вариантов и проверили их на пяти реальных пользователях — или нашли компромисс, который закрыл обе цели.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. «Как вы принимали решение при острой нехватке времени и данных?»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Чего ждут:</strong> оценки обратимости решения (One-way vs Two-way door). <strong>Сильный ход:</strong> объясните, что вы разделили риски — обратимый UI-блок выкатили быстро под фича-флагом с трекингом событий, а необратимую модель данных проверили коридорным тестом за один вечер.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. «Приведите пример, когда вы повлияли на решение без формальной власти»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Чего ждут:</strong> лидерства уровня Senior/Staff. <strong>Сильный ход:</strong> расскажите, как вы заметили системную проблему (например, расхождение форм в трёх командах), собрали доказательства из тикетов поддержки, сделали рабочий прототип в коде/Figma и добровольно выровняли три команды вокруг общего решения.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. «Как изменился ваш рабочий процесс с появлением AI в 2025–2026 годах?»</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <strong>Чего ждут:</strong> трезвого практического опыта без крайностей («AI заменит всех» или «я принципиально не пользуюсь»). <strong>Сильный ход:</strong> опишите конкретный конвейер: расшифровка и тегирование интервью с опорой на прямые цитаты, быстрая сборка живых HTML/React-прототипов для юзабилити-тестов, но при этом жёсткий ручной контроль иерархии, доступности и валидация только на живых пользователях.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-46">Практическое задание: 30-минутный App Critique вслух</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 46 · 30–40 минут</div>
        <h3 style="margin-top:0;">Запишите свой голосовой разбор незнакомого приложения</h3>
        <p>Откройте приложение, которым вы редко пользуетесь (агрегатор билетов, каршеринг, маркетплейс, фитнес-трекер). Поставьте таймер на 30 минут, включите диктофон и проведите разбор по 5 слоям. Затем прослушайте запись и проверьте себя по чек-листу.</p>
        <ul class="checklist" data-checklist-id="l46-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Первые 4 минуты посвящены бизнес-модели: на чём сервис зарабатывает и какую цель решает выбранный экран.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Сформулированы 2–3 гипотезы, почему команда выбрала именно такое решение (без обесценивания «они просто не умеют»).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проведён разбор сценария (User Flow), визуальной иерархии, типографики и контраста.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Названы минимум 3 неочевидных крайних состояния (слабая сеть, отмена, длинные данные, отказ оплаты).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Предложены 2 конкретных улучшения с указанием метрики и контрметрики для проверки.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Прослушана запись: убраны слова-паразиты, неструктурированные скачки и паузы без пояснения хода мысли.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-46">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 46</div>
            <div class="widget-subtitle">Проверьте готовность к Whiteboard, App Critique и Behavioral-интервью</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset46">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer46"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. 45-Minute Whiteboard Challenge Timer & Framework */
    const wbStages = [
      {
        num: '01',
        name: 'Цель (5 мин)',
        startMin: 0,
        endMin: 5,
        ask: '«Зачем бизнесу эта задача? Мы запускаем новый продукт, снижаем отток или сокращаем время операции? Какие есть жёсткие ограничения (платформа, бюджет, сроки)?»',
        pitfall: 'Сразу прыгнуть в рисование экрана, не согласовав цель и успех задачи.',
        prompts: {
          airport: 'Цель: сократить время от въезда на парковку до выхода к терминалу и убрать страх «потерял машину по прилёте». Ограничение: подземный паркинг с плохим LTE.',
          split: 'Цель: убрать неловкие напоминания о долгах за коммуналку и продукты между 3–4 соседями. Ограничение: у всех разные банки.',
          meds: 'Цель: снизить пропуски жизненно важных лекарств у людей 65+ и дать спокойствие их взрослым детям. Ограничение: слабое зрение и недоверие к сложным меню.'
        }
      },
      {
        num: '02',
        name: 'Пользователи (5 мин)',
        startMin: 5,
        endMin: 10,
        ask: '«Какие 2–3 группы пользователей задействованы? На ком сфокусируемся в первую очередь, чтобы дать наибольший эффект?»',
        pitfall: 'Пытаться угодить всем сегментам сразу — сценарий развалится на противоречиях.',
        prompts: {
          airport: 'Сегменты: (1) Бизнес-путешественник в спешке — фокус; (2) Семья на 2 недели с багажом; (3) Встречающий на 40 минут.',
          split: 'Сегменты: (1) «Ответственный за счета» (платит за всех, потом собирает) — фокус; (2) Пассивный сосед, который просто хочет нажать «Оплатить долю».',
          meds: 'Сегменты: (1) Пожилой человек с 4–6 препаратами в день — фокус; (2) Родственник-опекун, который настраивает расписание удалённо.'
        }
      },
      {
        num: '03',
        name: 'Контекст и боли (7 мин)',
        startMin: 10,
        endMin: 17,
        ask: '«Где и в каком эмоциональном состоянии человек решает задачу? В какой точке пути боль максимальна?»',
        pitfall: 'Описывать идеальную тихую комнату вместо реального стресса, темноты, спешки и одной свободной руки.',
        prompts: {
          airport: 'Контекст: водитель за рулём, до конца регистрации 45 минут, плохой свет, чемодан в руке. Главная боль: 15 минут кружит в поиске места, а через неделю не помнит сектор и этаж.',
          split: 'Контекст: конец месяца, 8 разных чеков и счетов за свет/интернет. Боль: неудобно требовать деньги с друзей, легко запутаться в «кто кому уже перевёл».',
          meds: 'Контекст: утро, несколько похожих белых таблеток, усталость. Боль: «Выпил я сегодня таблетку от давления или нет?» — риск двойной дозы.'
        }
      },
      {
        num: '04',
        name: 'Идеи и развилка (8 мин)',
        startMin: 17,
        endMin: 25,
        ask: '«Набросаю 3 разных подхода — от минимального до смелого — и сравню их по ценности и стоимости реализации».',
        pitfall: 'Влюбиться в первую пришедшую в голову идею и не обсудить альтернативы.',
        prompts: {
          airport: 'Идеи: (A) Ручной выбор места на карте — не работает за рулём; (B) Камера считывает номер при въезде + автофиксация сектора по BLE-маяку — сильный баланс; (C) Валет-паркинг — дорого операционно.',
          split: 'Идеи: (A) Общий чат с таблицей — хаос; (B) Единый месячный взаимозачёт (1 перевод вместо 12) + авто-скан чека — выбираем; (C) Совместная банковская карта — сложно юридически.',
          meds: 'Идеи: (A) Обычный будильник — не фиксирует факт приёма; (B) Крупный экран «Сейчас 09:00 · Выпить 1 синюю таблетку» + 1 кнопка подтверждения + мягкий алерт опекуну через 30 мин — выбираем.'
        }
      },
      {
        num: '05',
        name: 'Сценарий и наброски (14 мин)',
        startMin: 25,
        endMin: 39,
        ask: '«Прорисую 3–4 ключевых экрана выбранного пути и обязательно обозначу крайний случай: нет сети или ошибка».',
        pitfall: 'Вырисовывать ровные иконки и пиксели вместо крупной логики переходов, иерархии и состояний.',
        prompts: {
          airport: 'Экраны: (1) Авто-старт парковки без тапов при въезде + подсказка ближайшего свободного ряда; (2) Экран «Машина на B2-14» с фото столба и оффлайн-кэшем; (3) Оплата в 1 тап до подхода к шлагбауму.',
          split: 'Экраны: (1) Сканирование чека → авто-деление на 3; (2) Итог месяца: «Ты переводишь только Ане 4 200 ₽» (упрощение графа долгов); (3) Статус оплаты без неловких переписок.',
          meds: 'Экраны: (1) Крупная карточка приёма с фото реальной таблетки и дозировкой (контраст APCA ≥ 90); (2) Состояние «Уже принято в 09:04» против двойной дозы; (3) Экран опекуна со спокойным статусом.'
        }
      },
      {
        num: '06',
        name: 'Метрики и риски (6 мин)',
        startMin: 39,
        endMin: 45,
        ask: '«Как поймём, что решение сработало, что может пойти не так и какую гипотезу проверим самой первой?»',
        pitfall: 'Замолчать после последнего экрана, забыв про метрики успеха, контрметрики и риски.',
        prompts: {
          airport: 'Метрика: время поиска машины при возврате и доля бесконтактных выездов. Контрметрика: очереди у шлагбаума. Риск: BLE-маяк ошибся этажом → даём быстрое фото таблички как страховку.',
          split: 'Метрика: доля закрытых расчётов в срок за 48 часов. Контрметрика: споры по суммам. Риск: ошибка OCR в чеке → прозрачная проверка позиций до отправки.',
          meds: 'Метрика: доля своевременных приёмов за 30 дней. Контрметрика: ложная тревога родственникам (вызывает стресс). Риск: нажали «Выпил» случайно → явная кнопка «Отменить» и задержка алерта.'
        }
      }
    ];

    let activePrompt = 'airport';
    let activeWbIdx = 0;
    let elapsedSec = 0;
    let wbTimer = null;

    const wbTrack = rootEl.querySelector('#wbTrack46');
    const wbDetail = rootEl.querySelector('#wbDetail46');
    const wbClockBadge = rootEl.querySelector('#wbClockBadge46');
    const wbPromptBtns = rootEl.querySelectorAll('#wbPromptBtns46 [data-prompt]');
    const wbStartBtn = rootEl.querySelector('#wbStartBtn46');
    const wbJumpBtn = rootEl.querySelector('#wbJumpBtn46');
    const wbResetBtn = rootEl.querySelector('#wbResetBtn46');

    function formatClock(totalSec) {
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} / 45:00`;
    }

    function stageIndexByMinutes(mins) {
      for (let i = 0; i < wbStages.length; i++) {
        if (mins < wbStages[i].endMin) return i;
      }
      return wbStages.length - 1;
    }

    function renderWb() {
      if (!wbTrack || !wbDetail) return;
      if (wbClockBadge) wbClockBadge.textContent = formatClock(elapsedSec);

      wbTrack.innerHTML = wbStages
        .map(
          (st, idx) => `
          <button type="button" class="timeline-step ${idx === activeWbIdx ? 'active' : ''}" data-wbidx="${idx}">
            <div class="timeline-step-num">${st.num} · ${st.startMin}–${st.endMin} мин</div>
            <div class="timeline-step-name">${st.name.split(' (')[0]}</div>
          </button>`
        )
        .join('');

      const cur = wbStages[activeWbIdx];
      wbDetail.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <strong style="font-size:16px;">Этап ${cur.num}. ${cur.name}</strong>
          <span class="badge badge-emerald">Окно времени: ${cur.startMin}–${cur.endMin} мин</span>
        </div>
        <p style="margin:0 0 10px;"><strong>Что фиксируем на доске по выбранному кейсу:</strong> ${cur.prompts[activePrompt]}</p>
        <p style="margin:0 0 10px;"><strong>Что спросить у интервьюера вслух:</strong> <em style="color:var(--text-secondary);">${cur.ask}</em></p>
        <p style="margin:0; color:var(--rose);"><strong>Типичная ошибка этапа:</strong> ${cur.pitfall}</p>
      `;

      wbTrack.querySelectorAll('[data-wbidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeWbIdx = Number(btn.dataset.wbidx);
          renderWb();
        });
      });
    }

    function stopWbTimer() {
      if (wbTimer) {
        clearInterval(wbTimer);
        wbTimer = null;
      }
      if (wbStartBtn) wbStartBtn.textContent = '▶ Старт';
    }

    if (wbStartBtn) {
      wbStartBtn.addEventListener('click', () => {
        if (wbTimer) {
          stopWbTimer();
          return;
        }
        wbStartBtn.textContent = '⏸ Пауза';
        wbTimer = setInterval(() => {
          if (!document.body.contains(wbTrack)) {
            stopWbTimer();
            return;
          }
          elapsedSec += 1;
          if (elapsedSec >= 45 * 60) {
            elapsedSec = 45 * 60;
            stopWbTimer();
          }
          activeWbIdx = stageIndexByMinutes(elapsedSec / 60);
          renderWb();
        }, 1000);
      });
    }

    if (wbJumpBtn) {
      wbJumpBtn.addEventListener('click', () => {
        elapsedSec = Math.min(45 * 60, elapsedSec + 5 * 60);
        activeWbIdx = stageIndexByMinutes(elapsedSec / 60);
        renderWb();
      });
    }

    if (wbResetBtn) {
      wbResetBtn.addEventListener('click', () => {
        stopWbTimer();
        elapsedSec = 0;
        activeWbIdx = 0;
        renderWb();
      });
    }

    wbPromptBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activePrompt = btn.dataset.prompt;
        wbPromptBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderWb();
      });
    });
    renderWb();

    /* 2. 5-Layer App Critique Simulator */
    let activeLayer = 'business';
    const layerBtns = rootEl.querySelectorAll('#critiqueLayerBtns46 [data-layer]');
    const critiqueStage = rootEl.querySelector('#critiqueStage46');

    const layersData = {
      business: {
        title: 'Слой 1 · Бизнес-модель и монетизация',
        highlight: 'tariff',
        junior: '«Здесь два тарифа — обычный и быстрый. Наверное, быстрый просто для тех, кто спешит».',
        senior: '«Сервис зарабатывает на обороте розетки (рубли/кВт·ч) и простое станции. Подсветка тарифа "Быстрая 150 кВт" с бейджем экономии времени напрямую поднимает оборачиваемость коннектора в час пик. При этом отсутствие штрафа за простой на видном месте — либо сознательное смягчение входа, либо скрытый риск жалоб после списания».',
        questions: [
          'Какая главная метрика бизнеса на этом экране: старт первой зарядки или средний чек?',
          'Почему кнопка подписки «VoltGo+» не вынесена в главный CTA — чтобы не ронять конверсию первичного старта?'
        ]
      },
      flow: {
        title: 'Слой 2 · Контекст и сценарий (User Flow)',
        highlight: 'header',
        junior: '«Нужно выбрать разъём, нажать начать, потом зарядиться — всё просто».',
        senior: '«Водитель стоит на улице у столбика (возможно, под дождём или в перчатках). Самый частый сбой в жизни — выбрать в приложении не тот номер коннектора (#2 вместо #1) и оплатить зарядку соседа. Здесь номер "Порт #2 · CCS2" вынесен в шапку, но не хватает быстрой проверки по QR прямо с экрана».',
        questions: [
          'Как пользователь попадает сюда: через карту или сканирование QR на самой станции?',
          'Что происходит в следующие 10 секунд после нажатия «Начать зарядку» (рукопожатие кабеля занимает 15–30 сек)?'
        ]
      },
      hierarchy: {
        title: 'Слой 3 · Информационная иерархия и сканирование',
        highlight: 'cta',
        junior: '«Заголовок крупный, кнопка зелёная — вроде всё понятно».',
        senior: '«Взгляд за 1 секунду схватывает статус "Свободен", цену "22 ₽/кВт·ч" и нижнюю кнопку. Однако рядом с главной кнопкой стоит вторичный блок баланса с мелкой ссылкой "Пополнить" — если баланс ниже порога заморозки (500 ₽), пользователь узнает об этом только после клика, потеряв ритм».',
        questions: [
          'Совпадает ли главная точка внимания с главным действием водителя?',
          'Какие второстепенные данные (адрес, рейтинг) можно ослабить, чтобы не спорить с ценой и мощностью?'
        ]
      },
      visual: {
        title: 'Слой 4 · Визуальный крафт, доступность и эргономика',
        highlight: 'metrics',
        junior: '«Красивые скругления и приятный шрифт, мне нравится стиль».',
        senior: '«На улице при ярком солнце бледный серый текст параметров (4.0:1) будет нечитаемым — здесь нужен запас контраста минимум APCA Lc ≥ 75. Размер кнопки старта 52px хорош для нажатия в перчатке (закон Фиттса), но переключатели тарифа высотой 32px слишком тесные для холодных рук».',
        questions: [
          'Читаются ли цифры мощности и цены в движении или под прямым солнцем (tabular-nums + контраст)?',
          'Выдержаны ли зоны попадания (≥ 48px) для использования одной рукой у машины?'
        ]
      },
      risks: {
        title: 'Слой 5 · Риски, крайние случаи и компромиссы',
        highlight: 'edge',
        junior: '«А вдруг интернета не будет? Ну, тогда покажется ошибка».',
        senior: '«Подземные парковки — главный враг EV-приложений. Если связь оборвалась сразу после нажатия "Начать", клиент боится двойного списания и не знает, как остановить зарядку. Нужен идемпотентный запрос, понятный статус "Проверяем связь со станцией" и кнопка экстренной остановки по Bluetooth или телефону поддержки».',
        questions: [
          'Что увидит водитель, если разъём #2 заняли за секунду до его нажатия?',
          'Как обрабатывается предблокировка депозита на карте, если кабель не подключился?'
        ]
      }
    };

    function renderCritique() {
      if (!critiqueStage) return;
      const cur = layersData[activeLayer];
      const hl = (zone) =>
        cur.highlight === zone
          ? 'outline:2px solid var(--accent); outline-offset:3px; background:var(--accent-soft);'
          : 'border:1px solid var(--border); background:var(--bg);';

      critiqueStage.innerHTML = `
        <div style="display:grid; grid-template-columns:minmax(230px, 285px) 1fr; gap:18px; align-items:start;">
          <!-- Mock Mobile Screen -->
          <div style="background:var(--surface); border:1px solid var(--border-strong); border-radius:18px; padding:14px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted); margin-bottom:10px;">
              <span class="mono">VoltGo · 14:22</span>
              <span class="badge badge-emerald" style="padding:1px 7px; font-size:10px;">Свободен</span>
            </div>

            <div style="border-radius:10px; padding:10px; margin-bottom:10px; ${hl('header')}">
              <div style="font-size:14px; font-weight:750;">Станция «Атриум» · Порт #2</div>
              <div style="font-size:11.5px; color:var(--text-muted);">Разъём CCS2 · Подземный уровень −1</div>
            </div>

            <div style="border-radius:10px; padding:10px; margin-bottom:10px; display:grid; grid-template-columns:1fr 1fr; gap:8px; ${hl('metrics')}">
              <div>
                <div style="font-size:10.5px; color:var(--text-muted);">Мощность</div>
                <div class="mono" style="font-size:14px; font-weight:750;">150 кВт</div>
              </div>
              <div>
                <div style="font-size:10.5px; color:var(--text-muted);">До 80%</div>
                <div class="mono" style="font-size:14px; font-weight:750;">~24 мин</div>
              </div>
            </div>

            <div style="border-radius:10px; padding:10px; margin-bottom:10px; ${hl('tariff')}">
              <div style="font-size:11px; font-weight:700; color:var(--text-secondary); margin-bottom:6px;">Тариф зарядки</div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:11.5px;">
                <div style="padding:6px; border-radius:7px; border:1px solid var(--border); text-align:center;">Обычный<br/><strong>16 ₽/кВт</strong></div>
                <div style="padding:6px; border-radius:7px; border:2px solid var(--accent); text-align:center;">Быстрый<br/><strong>22 ₽/кВт</strong></div>
              </div>
            </div>

            <div style="border-radius:10px; padding:8px 10px; margin-bottom:10px; font-size:11.5px; color:var(--text-secondary); ${hl('edge')}">
              ⚡ Холд 500 ₽ на карте · Сигнал сети: 1 деление
            </div>

            <div style="border-radius:10px; padding:6px; ${hl('cta')}">
              <div style="text-align:center; padding:11px; border-radius:9px; background:var(--emerald); color:#fff; font-weight:750; font-size:13px;">Начать зарядку · 22 ₽/кВт·ч</div>
              <div style="text-align:center; font-size:11px; color:var(--text-muted); margin-top:5px;">Баланс: 340 ₽ · <span style="text-decoration:underline;">Пополнить</span></div>
            </div>
          </div>

          <!-- Critique Analysis Panel -->
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 18px;">
            <div style="font-size:16px; font-weight:750; margin-bottom:12px; color:var(--text);">${cur.title}</div>

            <div style="padding:11px 13px; border-radius:9px; background:var(--amber-soft); border:1px solid var(--amber-border); margin-bottom:10px; font-size:13.5px;">
              <strong style="color:var(--amber); display:block; margin-bottom:3px;">Уровень Junior / Middle (поверхностно)</strong>
              ${cur.junior}
            </div>

            <div style="padding:11px 13px; border-radius:9px; background:var(--emerald-soft); border:1px solid var(--emerald-border); margin-bottom:12px; font-size:13.5px;">
              <strong style="color:var(--emerald); display:block; margin-bottom:3px;">Уровень Senior / Staff (системный разбор)</strong>
              ${cur.senior}
            </div>

            <div style="font-size:12.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:6px;">Сильные вопросы, которые стоит задать вслух</div>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; color:var(--text-secondary);">
              ${cur.questions.map((q) => `<li style="margin-bottom:5px;">${q}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }

    layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLayer = btn.dataset.layer;
        layerBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCritique();
      });
    });
    renderCritique();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 3. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer46'), rootEl.querySelector('#quizReset46'), [
      {
        q: '1. Интервьюер дал размытую задачу на Whiteboard: «Спроектируй сервис для поиска спортивных площадок». Что лучше сделать в первые 5 минут?',
        options: [
          'Молча начать рисовать карту с пинами и фильтры на доске, чтобы успеть больше экранов.',
          'Зафиксировать план по времени (45 мин), уточнить бизнес-цель, платформу и ограничения, затем выделить 2–3 сегмента пользователей.',
          'Попросить интервьюера самому назвать правильный ответ и требования.',
          'Сначала расписать 15 экранов регистрации и восстановления пароля.'
        ],
        answer: 1,
        explanation: 'На Whiteboard проверяют структурность в неопределённости: тайминг + уточнение цели и ограничений защищают от решения не той задачи.'
      },
      {
        q: '2. На 15-й минуте Whiteboard вы видите, что у продукта три разных типа пользователей и шесть возможных сценариев. Как поступить?',
        options: [
          'Попытаться бегло нарисовать все шесть сценариев, чтобы показать охват.',
          'Вслух сузить скоуп до 1 главного сегмента и самого болезненного сценария, согласовав выбор с интервьюером, а остальное записать в парковку.',
          'Выбрать самый простой сценарий входа по паролю.',
          'Сказать, что без полноценного исследования выбрать невозможно.'
        ],
        answer: 1,
        explanation: 'Осознанное сужение скоупа с объяснением приоритета — один из главных сигналов уровня Senior.'
      },
      {
        q: '3. На App Critique вы открываете экран чужого приложения и видите элемент, который кажется вам перегруженным. Какая формулировка покажет зрелое мышление?',
        options: [
          '«Тут всё перегружено, их дизайнер явно не знает про минимализм. Я бы половину удалил».',
          '«Предположу, что команда вынесла этот блок ради бизнес-метрики X или юридического требования; компромисс в том, что страдает сканируемость цены. Я бы проверил вариант с прогрессивным раскрытием».',
          '«Не знаю, зачем они так сделали, давайте перейдём на следующий экран».',
          '«Мне больше нравится стиль Apple, поэтому этот экран слабый».'
        ],
        answer: 1,
        explanation: 'Эмпатия к ограничениям другой команды и анализ компромиссов (trade-offs) отличают продуктового дизайнера от критика по вкусу.'
      },
      {
        q: '4. На Behavioral-интервью вас просят рассказать о неудачном решении. Какой ответ сработает лучше всего?',
        options: [
          '«Честно говоря, у меня не было провалов — я всегда всё тестирую заранее».',
          '«Провал был, но только потому, что продакт настоял на своей идее и не послушал меня».',
          'Честная история по STAR: какую ошибку допустили вы, как быстро увидели падение метрик, как исправили и какое правило завели, чтобы не повторять.',
          'Шутливый ответ про то, что однажды выбрали не тот оттенок кнопки.'
        ],
        answer: 2,
        explanation: 'Интервьюеры ищут способность к рефлексии и росту, а не «безупречного» кандидата, который не признаёт ошибок или винит коллег.'
      },
      {
        q: '5. Что обязательно сделать в последние 5–6 минут Whiteboard Challenge?',
        options: [
          'Раскрасить все кнопки на доске и добавить декоративные иконки.',
          'Назвать 1–2 целевые метрики, контрметрику, главные риски/крайние случаи и первый шаг проверки прототипа.',
          'Просто сказать «У меня всё» и ждать вопросов.',
          'Начать рисовать тёмную тему для тех же экранов.'
        ],
        answer: 1,
        explanation: 'Замыкание петли на метрики, риски и план валидации показывает, что вы мыслите продуктом, а не картинкой.'
      },
      {
        q: '6. Как лучше реагировать, если на Whiteboard интервьюер мягко оспаривает ваше допущение («А что, если у водителя нет интернета на парковке?»)?',
        options: [
          'Спорить и доказывать, что в 2026 году интернет есть везде.',
          'Растеряться и начать перечёркивать всю доску.',
          'Поблагодарить за важное ограничение, зафиксировать его на доске и адаптировать сценарий (кэш, офлайн-состояние, ручной фолбэк).',
          'Кивнуть и проигнорировать замечание, продолжая свой план.'
        ],
        answer: 2,
        explanation: 'Такие вбросы — намеренная проверка на гибкость и умение сотрудничать в реальном времени.'
      }
    ]);
  }
};
