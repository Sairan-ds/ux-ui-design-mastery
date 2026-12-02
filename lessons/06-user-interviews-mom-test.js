window.UX_LESSONS['06-user-interviews-mom-test'] = {
  lead: 'Если спросить человека «Вы бы пользовались таким приложением?», он почти всегда ответит «Да, крутая идея» — и никогда его не скачает. Осваиваем правила «Спроси маму», структуру интервью на 40 минут, защиту от искажений и чистый рекрутинг.',
  html: `
    <section class="lesson-section">
      <h2 id="mom-test-rules-06">Три правила «Спроси маму»: почему люди врут из вежливости</h2>
      <p>Роб Фитцпатрик в книге <em>The Mom Test</em> сформулировал простую истину: даже собственная мама соврёт вам о качестве вашей идеи, чтобы вас не расстроить. Респонденты на созвоне делают то же самое. Они хотят показаться вежливыми, умными и полезными, поэтому легко обещают «точно купить», «обязательно перейти» и «пользоваться каждый день».</p>
      <p>Чтобы не построить продукт на вежливых комплиментах, держите три правила:</p>
      <ul>
        <li><strong>Говорите о жизни респондента, а не о своей идее.</strong> Чем позже вы расскажете о собственном решении, тем честнее будут ответы.</li>
        <li><strong>Спрашивайте о конкретных событиях в прошлом, а не о гипотетическом будущем.</strong> «Когда в последний раз…» даёт факты, а «Вы бы стали…» даёт фантазии.</li>
        <li><strong>Меньше говорите и больше слушайте.</strong> Хорошее соотношение речи на интервью — 20% интервьюер и 80% респондент.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Тип ответа респондента</th>
              <th>Как звучит на созвоне</th>
              <th>Почему это ловушка</th>
              <th>Как перевести в факт</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Комплимент</strong></td>
              <td>«Ого, классная задумка! Мне точно пригодится».</td>
              <td>Ничего не стоит респонденту; защита ваших чувств.</td>
              <td>«Расскажите, когда в последний раз вы сталкивались с этой задачей и как её тогда закрыли?»</td>
            </tr>
            <tr>
              <td><strong>Обобщение («обычно / всегда»)</strong></td>
              <td>«Я обычно каждый вечер записываю расходы и слежу за бюджетом».</td>
              <td>Люди описывают идеальную версию себя, а не реальность.</td>
              <td>«Откроем прошлую неделю — что именно вы записывали во вторник или среду?»</td>
            </tr>
            <tr>
              <td><strong>Идеи и запросы фич</strong></td>
              <td>«Добавьте туда ещё экспорт в Telegram и тёмную тему».</td>
              <td>Запрос фичи скрывает настоящую боль, которую вы ещё не поняли.</td>
              <td>«Зачем вам эта выгрузка в Telegram? Что вы делаете с этими цифрами дальше?»</td>
            </tr>
            <tr>
              <td><strong>Твёрдый факт</strong></td>
              <td>«В марте забыл отменить триал за 2 490 ₽, написал в банк, 40 минут ждал чат и поставил напоминалку в календарь».</td>
              <td>Это золото: есть время, деньги, обходной путь и реальная боль.</td>
              <td>Копать глубже: «Какие ещё сервисы сейчас стоят в напоминалке? Сколько ушло за полгода?»</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="widget-card" id="momSimWidget06">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр «Спроси маму»: 5 раундов живого интервью</div>
            <div class="widget-subtitle">Кейс: вы исследуете идею сервиса контроля платных подписок. Выбирайте вопрос и смотрите реакцию респондента</div>
          </div>
          <span class="badge badge-accent" id="momProgressBadge06">Раунд 1 / 5</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="momStage06"></div>
          <div class="metrics-strip" id="momMetrics06"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="interview-structure-06">Структура интервью на 40 минут и пауза в 5 секунд</h2>
      <p>Интервью проваливается по двум противоположным причинам: либо оно превращается в сухой допрос по анкете из 25 закрытых вопросов, либо в хаотичную болтовню без выводов. Рабочий ритм — 35–40 минут по пяти фазам. Нажмите на каждый этап таймлайна ниже.</p>

      <div class="widget-card" id="interviewTimelineWidget06">
        <div class="widget-header">
          <div>
            <div class="widget-title">Таймлайн сильного интервью (40 минут)</div>
            <div class="widget-subtitle">Кликайте по фазам: цели, рабочие фразы и частые срывы</div>
          </div>
          <span class="badge badge-emerald">Полевой скрипт</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="interviewTrack06"></div>
          <div class="timeline-detail" id="interviewDetail06"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Два секретных оружия Senior-исследователя: пауза и артефакты</div>
        <p><strong>1. Выдерживайте тишину 4–6 секунд</strong> после того, как респондент замолчал. Новички пугаются паузы и сразу подкидывают следующий вопрос или подсказку. А именно на четвёртой секунде тишины человек вспоминает самое важное: «А, кстати, ещё бесит, что…».<br />
        <strong>2. Просите показать реальные артефакты.</strong> Попросите расшарить экран или показать таблицу в Excel, заметки в телефоне, папку «Скриншоты» или историю чата. То, что люди <em>делают</em> своими руками, в пять раз точнее того, что они <em>рассказывают</em> о себе.</p>
      </div>

      <p>Чтобы дойти до корневой причины, используйте мягкую версию «5 почему». Не повторяйте механически «Почему?» как следователь — это вызывает защитную реакцию. Заменяйте на спокойные связки: <em>«А что происходило дальше?»</em>, <em>«Что именно в этом моменте оказалось сложным?»</em>, <em>«Что случится, если этого не сделать?»</em>.</p>
    </section>

    <section class="lesson-section">
      <h2 id="interviewer-biases-06">Детектор когнитивных искажений интервьюера</h2>
      <p>Даже опытный дизайнер незаметно подсказывает респонденту «правильный» ответ, когда влюблён в свой макет или хочет быстрее подтвердить гипотезу PM. В тренажёре ниже — 6 реальных фраз из записей интервью. Определите, какое искажение сломало вопрос, и посмотрите чистую замену.</p>

      <div class="widget-card" id="biasDetectorWidget06">
        <div class="widget-header">
          <div>
            <div class="widget-title">Детектор искажений интервьюера</div>
            <div class="widget-subtitle">Прочитайте фразу из транскрипта и выберите тип ловушки</div>
          </div>
          <span class="badge badge-violet" id="biasScoreBadge06">Разобрано: 0 / 6</span>
        </div>
        <div class="widget-body">
          <div class="studio-canvas" id="biasStage06"></div>
          <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span style="font-size:12.5px; color:var(--text-muted);" id="biasHint06">Выберите искажение, чтобы увидеть чистую переформулировку</span>
            <button type="button" class="btn btn-sm btn-secondary" id="biasResetBtn06">Пройти детектор заново</button>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="recruiting-screeners-06">Рекрутинг, скринеры и защита от «профессиональных тестировщиков»</h2>
      <p>Идеальный скрипт не спасёт, если вы позвали на созвон не тех людей. В 2026 году на биржах респондентов полно «профессиональных участников», которые проходят по 10 интервью в неделю ради подарочных сертификатов и мгновенно угадывают, какой ответ откроет им дверь на оплачиваемый звонок.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Плохой вопрос скринера (легко обмануть)</th>
              <th>Почему ломает выборку</th>
              <th>Сильный поведенческий фильтр</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>«Вы покупаете товары в интернет-магазинах? (Да / Нет)»</td>
              <td>Очевидно, что нужно нажать «Да». Пройдёт любой.</td>
              <td>«Какие из этих действий вы совершали за последние 14 дней?» (список из 7 вариантов, где целевой спрятан среди нейтральных).</td>
            </tr>
            <tr>
              <td>«Вы пользуетесь сервисом учёта финансов?»</td>
              <td>«Профи-респондент» ответит «Да», даже если открывал его раз в 2022 году.</td>
              <td>«Каким инструментом вы проверяли расходы на прошлой неделе? Напишите название и последнюю задачу, которую там делали» (открытое поле).</td>
            </tr>
            <tr>
              <td>«Вам интересны AI-инструменты для работы?»</td>
              <td>Проверяет мнение, а не реальный опыт.</td>
              <td>«Сколько платных сервисов для работы вы оплатили за последний квартал? Укажите один пример» (отсеивает выдумщиков за 10 секунд).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="accordion" id="interviewHygieneAcc06">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Сколько человек звать на одну серию интервью?</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Для одного однородного сегмента обычно хватает <strong>5–8 глубинных интервью</strong>: к шестому разговору паттерны начинают повторяться (насыщение выборки). Если у вас два принципиально разных сегмента — например, «малый бизнес до 5 человек» и «корпоративный отдел на 200 человек» — набирайте по 5–6 человек в каждую группу, а не 5 в сумме.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Правило двух ролей: ведущий и ноуттейкер</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Не пытайтесь одновременно держать зрительный контакт, придумывать следующий вопрос и строчить конспект. Зовите на звонок коллегу (PM или инженера) в роли тихого наблюдателя — он фиксирует цитаты с таймкодами и кидает уточняющие вопросы вам в личный чат. После звонка уделите ровно 10 минут совместному разбору, пока память свежа.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Разделяйте факты и интерпретации в заметках</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Ведите две колонки: в левой — только прямые цитаты и наблюдаемые действия («Открыл вкладку “Отчёты”, 18 секунд искал фильтр по дате, сказал: “А где тут прошлый месяц?”»), в правой — ваши гипотезы («Не заметил иконку календаря справа сверху»). Когда эти два слоя не перемешаны, команда не спорит с вашими выводами.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Где быстро искать реальных респондентов в 2026 году</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Лучший источник — ваша собственная база: недавние отменившие подписку (churn), люди из тикетов поддержки за последние 7 дней, новички, которые застряли на онбординге. Внутри продукта работает короткий перехват (in-app intercept) с записью в слот календаря и честным вознаграждением (подписка на 3 месяца или подарочная карта). Для нового рынка — профильные чаты и рекрутинговые панели с жёстким открытым скринером.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-06">Практическое задание: соберите чистый скрипт интервью</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 06 · 30–40 минут</div>
        <h3 style="margin-top:0;">Подготовьте скрипт на 40 минут и очистите 5 наводящих вопросов</h3>
        <p>Представьте, что вы исследуете, как люди контролируют личные расходы и регулярные подписки. Откройте конспект (<kbd>N</kbd>) и соберите рабочий гайд интервью + скринер, сверяясь с чек-листом ниже.</p>

        <ul class="checklist" data-checklist-id="l06-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сформулированы 2–3 главные цели исследования (какое продуктовое решение зависит от этих интервью).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Написаны 3 поведенческих вопроса скринера, в которых невозможно угадать «нужный» ответ.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Составлены 8 открытых вопросов по правилам «Спроси маму»: о прошлом опыте, деньгах, времени и обходных путях.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>В скрипте нет ни одного вопроса вида «Вы бы пользовались…», «Вам нравится…» и «Правда же, удобно…».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Добавлен блок показа артефактов (банковское приложение, заметки, таблица) и финальный вопрос «О чём я забыл спросить?».</span></li>
        </ul>

        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice06">Открыть конспект для скрипта</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-06">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 06</div>
            <div class="widget-subtitle">Проверьте умение добывать факты вместо вежливых комплиментов</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset06">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer06"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Mom Test Dialog Simulator */
    const momRounds06 = [
      {
        context: 'Начало разговора. Респондент Алексей (31 год) упомянул, что у него есть несколько платных подписок (музыка, облако, кино, фитнес). Как вы начнёте копать?',
        options: [
          {
            text: '«Мы делаем крутое приложение, которое само находит забытые подписки и экономит деньги. Вы бы им пользовались?»',
            quality: 'bad',
            reply: '«О, звучит очень полезно! Конечно пользовался бы, тема супер актуальная!»',
            analysis: 'Ложный позитив. Вы рассказали про идею на первой минуте — Алексей просто проявил вежливость. Вы не узнали, терял ли он вообще деньги и как сейчас решает задачу.'
          },
          {
            text: '«Вспомните последний случай, когда с вас списали деньги за подписку неожиданно — что тогда произошло?»',
            quality: 'good',
            reply: '«В феврале списали 2 990 ₽ за годовой редактор фото, я его ставил на один проект осенью. Заметил только через три дня по пушу банка, психовал и полчаса искал, где отменить в настройках Apple».',
            analysis: 'Сильный вопрос про конкретное прошлое событие. За 20 секунд вы получили сумму (2 990 ₽), канал обнаружения (пуш банка), эмоцию и реальную точку трения.'
          },
          {
            text: '«Вам обычно тяжело следить за всеми подписками?»',
            quality: 'weak',
            reply: '«Да в целом нет, я стараюсь всё держать в голове, иногда проверяю выписку».',
            analysis: 'Слишком общий и закрытый вопрос со словом «обычно». Люди автоматически дают идеализированный ответ, пока вы не привяжете вопрос к конкретной дате.'
          }
        ]
      },
      {
        context: 'Алексей рассказал про неожиданное списание 2 990 ₽ в феврале. Что спросите дальше?',
        options: [
          {
            text: '«А если бы наше приложение прислало уведомление за 3 дня до списания, это решило бы проблему?»',
            quality: 'bad',
            reply: '«Да, сто процентов! Уведомление за 3 дня — это прямо то, что нужно».',
            analysis: 'Снова гипотетическое будущее и наводка на готовое решение. Вы не проверили, читает ли Алексей вообще пуши и что он реально сделал после того случая.'
          },
          {
            text: '«Что вы сделали после того списания, чтобы история не повторилась?»',
            quality: 'good',
            reply: '«Сразу зашёл в заметки на телефоне и выписал 6 своих подписок с датами, а две самые дорогие поставил в календарь. Правда, с марта список уже не обновлял».',
            analysis: 'Отлично! Вы нашли реальный обходной путь (заметки + календарь) и сразу увидели его слабое место: ручной список умирает через месяц.'
          },
          {
            text: '«Сколько вы готовы платить в месяц за сервис, который защитит от таких списаний?»',
            quality: 'weak',
            reply: '«Ну, рублей 300–400 в месяц, наверное, отдал бы спокойно».',
            analysis: 'Вопрос «сколько готовы платить» почти всегда завышает цену в 2–3 раза: обещать бесплатно легко. Готовность платить проверяют прошлыми тратами или реальным предзаказом.'
          }
        ]
      },
      {
        context: 'Вы узнали про заметку в телефоне с подписками. Как глубже понять контекст без догадок?',
        options: [
          {
            text: '«Можете открыть эту заметку или список подписок в телефоне и показать, как он сейчас выглядит?»',
            quality: 'good',
            reply: '«Вот смотрите: тут название, примерная сумма и "отменить до 15-го". А вот это "Yandex / Cloud" — я даже не помню, за какой аккаунт оно списывается, рабочий или личный».',
            analysis: 'Золотой ход с артефактом! Вживую вскрылась скрытая проблема, о которой Алексей сам бы не вспомнил: путаница между несколькими аккаунтами и картами.'
          },
          {
            text: '«То есть заметки неудобные, потому что там нет автосинхронизации с банком, верно?»',
            quality: 'bad',
            reply: '«Ну да, автосинхронизация была бы удобнее».',
            analysis: 'Наводящий вопрос с подсказкой в конце («верно?»). Вы вложили свою гипотезу в рот респонденту — и он с вами согласился, чтобы не спорить.'
          },
          {
            text: '«А вы пробовали какие-нибудь другие трекеры подписок из App Store?»',
            quality: 'weak',
            reply: '«Нет, как-то не искал даже».',
            analysis: 'Неплохой уточняющий вопрос, но закрытый («да/нет») и уводит от реального артефакта. Лучше сначала посмотреть живой инструмент человека, а потом уточнять альтернативы.'
          }
        ]
      },
      {
        context: 'Алексей внезапно говорит: «О, сделайте в вашем сервисе ещё семейный бюджет и сканер чеков из супермаркета!». Ваша реакция?',
        options: [
          {
            text: '«Супер, записываю в бэклог! А какие категории чеков вам нужнее?»',
            quality: 'bad',
            reply: '«Продукты, кафе, такси — ну, как обычно, чтобы графики красивые были».',
            analysis: 'Вы попались на запрос фичи. Респонденты обожают придумывать функции, которыми потом не пользуются. Нужно выяснять не «какие графики», а зачем это ему сейчас.'
          },
          {
            text: '«Интересно, а как вы сейчас ведёте общие траты с семьёй? Когда последний раз считали чеки?»',
            quality: 'good',
            reply: '«Честно? Чеки вообще не сканировал ни разу. Просто с женой в конце месяца скидываем друг другу скрины переводов, потому что у нас две разные карты и непонятно, кто за коммуналку заплатил».',
            analysis: 'Вы вскрыли правду за запросом фичи: сканер чеков не нужен вообще, настоящая боль — прозрачность общих регулярных платежей на двух картах.'
          },
          {
            text: '«Мы пока делаем только подписки, но в будущем обязательно добавим!»',
            quality: 'weak',
            reply: '«Понял, ну окей».',
            analysis: 'Вы переключились в режим презентации продукта и закрыли ветку разговора, упустив реальную семейную задачу.'
          }
        ]
      },
      {
        context: 'До конца созвона 4 минуты. Вы получили много фактов про карты, забытые триалы и заметки. Как завершить интервью?',
        options: [
          {
            text: '«Спасибо! Напомните, в целом вам наша идея понравилась по шкале от 1 до 10?»',
            quality: 'bad',
            reply: '«Девять из десяти! Удачи вам с запуском!»',
            analysis: 'Бесполезная оценка из вежливости. Десять таких «9 из 10» создадут в команде опасную иллюзию гарантированного успеха.'
          },
          {
            text: '«Мы много обсудили про списания и заметки. О чём важном в этой теме я забыл вас спросить?»',
            quality: 'good',
            reply: '«Кстати, забыл сказать: банковский пароль я бы стороннему сервису точно не дал — боюсь утечки. Вот если бы просто пересылать квитанции с почты или вручную раз отметить, тогда другое дело».',
            analysis: '«Волшебный последний вопрос» часто приносит главную находку всего разговора! Здесь всплыл критический барьер доверия (Anxiety), который поменяет архитектуру продукта.'
          },
          {
            text: '«У меня вопросы закончились, спасибо за время, хорошего дня!»',
            quality: 'weak',
            reply: '«Вам спасибо, до свидания».',
            analysis: 'Вежливо, но вы потеряли шанс услышать то, что не поместилось в ваши заранее заготовленные гипотезы.'
          }
        ]
      }
    ];

    let momIdx06 = 0;
    let momChosen06 = null;
    let momFacts06 = 0;
    let momFluff06 = 0;
    let momFinished06 = false;

    const momStage06 = rootEl.querySelector('#momStage06');
    const momMetrics06 = rootEl.querySelector('#momMetrics06');
    const momBadge06 = rootEl.querySelector('#momProgressBadge06');

    function renderMomSim06() {
      if (!momStage06 || !momMetrics06 || !momBadge06) return;

      if (momFinished06) {
        momBadge06.textContent = 'Завершено: 5 / 5';
        momBadge06.className = `badge ${momFacts06 >= 4 ? 'badge-emerald' : 'badge-amber'}`;
        const verdictTitle =
          momFacts06 >= 4
            ? 'Профиль: сильный интервьюер (добывает факты, а не комплименты)'
            : momFacts06 >= 2
            ? 'Профиль: смешанный (часть фактов добыта, но есть ложные комплименты)'
            : 'Профиль: ловушка вежливости (много комплиментов, мало реальных данных)';

        momStage06.innerHTML = `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:20px; text-align:left;">
            <div style="font-weight:800; font-size:16px; margin-bottom:8px;">${verdictTitle}</div>
            <p style="margin:0 0 14px; font-size:14px; color:var(--text-secondary);">Вы добыли <strong>${momFacts06} из 5</strong> твёрдых фактов о прошлом поведении, обходных путях и реальных страхах респондента. Именно такие находки ложатся в Opportunity Solution Tree и экономят месяцы разработки.</p>
            <button type="button" class="btn btn-sm btn-primary" id="momRestartBtn06">Пройти симулятор ещё раз</button>
          </div>
        `;
        const restartBtn = momStage06.querySelector('#momRestartBtn06');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => {
            momIdx06 = 0;
            momChosen06 = null;
            momFacts06 = 0;
            momFluff06 = 0;
            momFinished06 = false;
            renderMomSim06();
          });
        }
      } else {
        const cur = momRounds06[momIdx06];
        momBadge06.textContent = `Раунд ${momIdx06 + 1} / ${momRounds06.length}`;
        momBadge06.className = 'badge badge-accent';

        const optsHtml = cur.options
          .map((opt, idx) => {
            let border = 'var(--border)';
            let bg = 'var(--surface)';
            if (momChosen06 !== null) {
              if (idx === momChosen06) {
                border = opt.quality === 'good' ? 'var(--emerald)' : opt.quality === 'weak' ? 'var(--amber)' : 'var(--rose)';
                bg = opt.quality === 'good' ? 'var(--emerald-soft)' : opt.quality === 'weak' ? 'var(--amber-soft)' : 'var(--rose-soft)';
              } else if (opt.quality === 'good') {
                border = 'var(--emerald-border)';
              }
            }
            return `
              <button type="button" data-opt="${idx}" ${momChosen06 !== null ? 'disabled' : ''} style="width:100%; text-align:left; padding:11px 13px; border-radius:9px; border:1px solid ${border}; background:${bg}; color:var(--text); font-size:13.5px; line-height:1.45; cursor:${momChosen06 === null ? 'pointer' : 'default'}; transition:all 0.14s;">
                ${opt.text}
              </button>
            `;
          })
          .join('');

        let feedbackHtml = '';
        if (momChosen06 !== null) {
          const picked = cur.options[momChosen06];
          const tagCls = picked.quality === 'good' ? 'badge-emerald' : picked.quality === 'weak' ? 'badge-amber' : 'badge-rose';
          const tagTxt = picked.quality === 'good' ? 'Добыт твёрдый факт' : picked.quality === 'weak' ? 'Слабый сигнал' : 'Ложный комплимент / шум';
          feedbackHtml = `
            <div style="margin-top:14px; padding:14px; border-radius:10px; background:var(--surface); border:1px solid var(--border-strong);">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
                <span class="mono" style="font-size:11px; font-weight:700; color:var(--text-muted);">Ответ респондента Алексея:</span>
                <span class="badge ${tagCls}">${tagTxt}</span>
              </div>
              <div style="font-style:italic; font-size:14px; color:var(--text); margin-bottom:10px; padding-left:10px; border-left:3px solid var(--accent);">${picked.reply}</div>
              <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;"><strong>Разбор:</strong> ${picked.analysis}</div>
              <button type="button" class="btn btn-sm btn-primary" id="momNextBtn06">${momIdx06 < momRounds06.length - 1 ? 'Следующий раунд →' : 'Показать итог интервью'}</button>
            </div>
          `;
        }

        momStage06.innerHTML = `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:13px 15px; margin-bottom:12px; font-size:14px;">
            <strong style="color:var(--accent);">Контекст:</strong> ${cur.context}
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">${optsHtml}</div>
          ${feedbackHtml}
        `;

        momStage06.querySelectorAll('button[data-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (momChosen06 !== null) return;
            momChosen06 = Number(btn.dataset.opt);
            const q = cur.options[momChosen06].quality;
            if (q === 'good') momFacts06 += 1;
            else momFluff06 += 1;
            renderMomSim06();
          });
        });

        const nextBtn = momStage06.querySelector('#momNextBtn06');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (momIdx06 < momRounds06.length - 1) {
              momIdx06 += 1;
              momChosen06 = null;
            } else {
              momFinished06 = true;
            }
            renderMomSim06();
          });
        }
      }

      momMetrics06.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Твёрдые факты</div>
          <div class="metric-card-val" style="color:var(--emerald);">${momFacts06}</div>
          <div class="metric-card-sub">Прошлое поведение и артефакты</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Шум и комплименты</div>
          <div class="metric-card-val" style="color:var(--rose);">${momFluff06}</div>
          <div class="metric-card-sub">Обещания и наводки</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Качество данных</div>
          <div class="metric-card-val" style="color:var(--accent);">${momFacts06 + momFluff06 === 0 ? '—' : Math.round((momFacts06 / (momFacts06 + momFluff06)) * 100) + '%'}</div>
          <div class="metric-card-sub">Доля полезных ответов</div>
        </div>
      `;
    }
    renderMomSim06();

    /* 2. Interview Structure Timeline */
    const interviewPhases06 = [
      {
        num: '0–4 мин',
        name: 'Разогрев и правила',
        goal: 'Снять напряжение, получить согласие на запись и убрать ощущение «экзамена».',
        phrases: '«Здесь нет правильных ответов — мы проверяем, как устроена задача в жизни. Если что-то покажется неудобным или лишним, говорите прямо, я сам этот экран не рисовал».',
        mistake: 'Начать с презентации своей компании или сразу сыпать сложными вопросами про боли.'
      },
      {
        num: '4–12 мин',
        name: 'Контекст и роль',
        goal: 'Понять обычную неделю человека, его ограничения, инструменты и окружение.',
        phrases: '«Расскажите, как в целом проходит ваш рабочий день? Какие 3 инструмента у вас открыты с самого утра?»',
        mistake: 'Застрять на биографии на 25 минут и не успеть дойти до главного сценария.'
      },
      {
        num: '12–28 мин',
        name: 'Последний реальный случай',
        goal: 'Восстановить по шагам конкретный эпизод из недавнего прошлого (метод критического инцидента) + посмотреть артефакты.',
        phrases: '«Вспомните самый последний раз, когда вы делали [задачу]. С чего всё началось? Можете показать таблицу / чат / приложение, где вы это делали?»',
        mistake: 'Удовлетвориться общим ответом «Ну я обычно быстро всё нахожу» без конкретной даты и шагов.'
      },
      {
        num: '28–36 мин',
        name: 'Глубина и обходные пути',
        goal: 'Выяснить цену проблемы (время, деньги, нервы), что уже пробовали и почему бросили.',
        phrases: '«Сколько времени это заняло? А что вы пробовали до этого? Что случилось бы, если бы вы вообще не стали решать эту задачу?»',
        mistake: 'Перебивать паузы и подсказывать свои варианты ответа вместо ожидания 4–6 секунд.'
      },
      {
        num: '36–40 мин',
        name: 'Итог и слепые зоны',
        goal: 'Поймать то, что не вошло в скрипт, и закрыть созвон с уважением ко времени человека.',
        phrases: '«Если бы вы могли взмахнуть волшебной палочкой и убрать одну самую нудную часть этого процесса — что бы убрали? О чём важном я забыл спросить?»',
        mistake: 'В конце спрашивать «Вам понравилась наша идея?» ради самоуспокоения.'
      }
    ];

    let activePhase06 = 0;
    const track06 = rootEl.querySelector('#interviewTrack06');
    const detail06 = rootEl.querySelector('#interviewDetail06');

    function renderTimeline06() {
      if (!track06 || !detail06) return;
      track06.innerHTML = interviewPhases06
        .map(
          (p, idx) => `
          <button type="button" class="timeline-step ${idx === activePhase06 ? 'active' : ''}" data-idx="${idx}">
            <div class="timeline-step-num">${p.num}</div>
            <div class="timeline-step-name">${p.name}</div>
          </button>`
        )
        .join('');

      const cur = interviewPhases06[activePhase06];
      detail06.innerHTML = `
        <div style="font-weight:750; font-size:15.5px; margin-bottom:10px;">${cur.num} · ${cur.name}</div>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Цель фазы:</strong> ${cur.goal}</p>
        <p style="margin:0 0 8px; font-size:14px;"><strong>Рабочие формулировки:</strong> <span style="color:var(--text-secondary);">${cur.phrases}</span></p>
        <p style="margin:0; font-size:14px; color:var(--rose);"><strong>Типичный срыв:</strong> ${cur.mistake}</p>
      `;

      track06.querySelectorAll('.timeline-step').forEach((btn) => {
        btn.addEventListener('click', () => {
          activePhase06 = Number(btn.dataset.idx);
          renderTimeline06();
        });
      });
    }
    renderTimeline06();

    /* 3. Interviewer Bias Detector */
    const biasCases06 = [
      {
        quote: '«Правда же, этот экран фильтров слишком перегруженный и путает?»',
        answer: 'leading',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'Слова «правда же» и оценочный ярлык «перегруженный» подталкивают респондента согласиться с вашим мнением.',
        clean: '«Расскажите, как вы в последний раз искали нужную позицию на этом экране — на чём остановились?»'
      },
      {
        quote: '«Если мы добавим автозаполнение по ИНН, вы будете пользоваться сервисом каждую неделю?»',
        answer: 'future',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'Люди не умеют точно предсказывать своё будущее поведение — они отвечают из вежливости или оптимизма.',
        clean: '«Сколько раз за прошлый месяц вы заводили нового контрагента и откуда брали его реквизиты?»'
      },
      {
        quote: '«Как часто вы сверяете остатки на складе и удобно ли вам делать это с телефона?»',
        answer: 'double',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'В одной фразе склеены два разных вопроса. Респондент ответит только на последний (самый свежий в памяти), а первый потеряется.',
        clean: 'Разбить на два шага: 1) «Когда вы последний раз проверяли остатки?» 2) «С какого устройства вы это делали?»'
      },
      {
        quote: 'Респондент 3 минуты хвалил простоту таблицы и один раз вскользь упомянул тёмную тему. Интервьюер записал в итог только: «Запрос на тёмную тему подтверждён!»',
        answer: 'confirm',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'Предвзятость подтверждения (Confirmation Bias): мы выхватываем только те фразы, которые совпадают с нашей заранее любимой гипотезой, и игнорируем остальной контекст.',
        clean: 'Фиксировать в протоколе все факты с таймкодами и отдельно отмечать, какие сигналы противоречат вашей исходной идее.'
      },
      {
        quote: '«Когда платёж не прошёл с первого раза, вы разозлились на банк?»',
        answer: 'leading',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'Вы сами подсказали эмоцию («разозлились») и виновника («банк»). Возможно, человек вообще подумал, что ошибся сам или сломался ваш сайт.',
        clean: '«Что вы подумали и сделали в первые 10 секунд, когда увидели отказ платежа?»'
      },
      {
        quote: '«А если бы подписка стоила 490 ₽ вместо 990 ₽, вы бы сразу оплатили год?»',
        answer: 'future',
        options: [
          { id: 'leading', label: 'Наводящий вопрос (Leading)' },
          { id: 'future', label: 'Гипотетическое будущее' },
          { id: 'double', label: 'Двойной вопрос' },
          { id: 'confirm', label: 'Избирательное подтверждение' }
        ],
        why: 'Условный вопрос о цене без реального доставания карты даёт фантазийный ответ. На словах все готовы купить со скидкой.',
        clean: '«За какие похожие рабочие инструменты вы уже платите из своего кармана или бюджета команды прямо сейчас?»'
      }
    ];

    const biasAnswers06 = {};
    let biasCurIdx06 = 0;
    const biasStage06 = rootEl.querySelector('#biasStage06');
    const biasBadge06 = rootEl.querySelector('#biasScoreBadge06');
    const biasHint06 = rootEl.querySelector('#biasHint06');
    const biasResetBtn06 = rootEl.querySelector('#biasResetBtn06');

    function renderBiasDetector06() {
      if (!biasStage06 || !biasBadge06) return;
      const answeredCount = Object.keys(biasAnswers06).length;
      const correctCount = Object.entries(biasAnswers06).filter(([i, val]) => biasCases06[Number(i)].answer === val).length;

      biasBadge06.textContent = `Верно: ${correctCount} / ${biasCases06.length}`;
      biasBadge06.className = `badge ${answeredCount === biasCases06.length ? 'badge-emerald' : 'badge-violet'}`;

      const item = biasCases06[biasCurIdx06];
      const chosen = biasAnswers06[biasCurIdx06];
      const isAnswered = chosen !== undefined;
      const isCorrect = chosen === item.answer;

      const navPills = biasCases06
        .map((_, idx) => {
          const st = biasAnswers06[idx];
          let cls = 'pill-toggle';
          if (idx === biasCurIdx06) cls += ' active';
          const mark = st === undefined ? '' : st === biasCases06[idx].answer ? ' ✓' : ' ✕';
          return `<button type="button" class="${cls}" data-bnav="${idx}">Кейс ${idx + 1}${mark}</button>`;
        })
        .join('');

      const optsHtml = item.options
        .map((o) => {
          let bg = 'var(--surface)';
          let border = 'var(--border)';
          if (isAnswered) {
            if (o.id === item.answer) {
              bg = 'var(--emerald-soft)';
              border = 'var(--emerald)';
            } else if (o.id === chosen) {
              bg = 'var(--rose-soft)';
              border = 'var(--rose)';
            }
          }
          return `
            <button type="button" data-bopt="${o.id}" ${isAnswered ? 'disabled' : ''} style="padding:10px 12px; border-radius:8px; border:1px solid ${border}; background:${bg}; color:var(--text); font-size:13px; font-weight:600; text-align:left; cursor:${isAnswered ? 'default' : 'pointer'};">
              ${o.label}
            </button>
          `;
        })
        .join('');

      const resultBox = isAnswered
        ? `
          <div style="margin-top:14px; padding:13px 15px; border-radius:10px; background:var(--surface); border:1px solid ${isCorrect ? 'var(--emerald-border)' : 'var(--rose-border)'};">
            <div style="font-weight:750; font-size:14px; color:${isCorrect ? 'var(--emerald)' : 'var(--rose)'}; margin-bottom:6px;">
              ${isCorrect ? 'Точно в цель!' : 'Не совсем — посмотрите на механику ошибки:'}
            </div>
            <p style="margin:0 0 8px; font-size:13.5px; color:var(--text-secondary);">${item.why}</p>
            <div style="padding:9px 12px; border-radius:8px; background:var(--emerald-soft); border-left:3px solid var(--emerald); font-size:13.5px; color:var(--text);">
              <strong>Чистая формулировка:</strong> ${item.clean}
            </div>
          </div>
        `
        : '';

      biasStage06.innerHTML = `
        <div class="pill-toggle-group" style="margin-bottom:14px;">${navPills}</div>
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px; font-size:15px; font-weight:650; margin-bottom:12px;">
          ${item.quote}
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:8px;">
          ${optsHtml}
        </div>
        ${resultBox}
      `;

      if (biasHint06) {
        biasHint06.textContent =
          answeredCount === biasCases06.length
            ? `Готово! Разобраны все 6 кейсов (${correctCount} из 6 с первой попытки).`
            : `Разобрано кейсов: ${answeredCount} из ${biasCases06.length}`;
      }

      biasStage06.querySelectorAll('[data-bnav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          biasCurIdx06 = Number(btn.dataset.bnav);
          renderBiasDetector06();
        });
      });

      biasStage06.querySelectorAll('[data-bopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          biasAnswers06[biasCurIdx06] = btn.dataset.bopt;
          renderBiasDetector06();
        });
      });
    }

    if (biasResetBtn06) {
      biasResetBtn06.addEventListener('click', () => {
        Object.keys(biasAnswers06).forEach((k) => delete biasAnswers06[k]);
        biasCurIdx06 = 0;
        renderBiasDetector06();
      });
    }
    renderBiasDetector06();

    /* 4. Accordions & Checklists */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    const notesBtn06 = rootEl.querySelector('#openNotesFromPractice06');
    if (notesBtn06) {
      notesBtn06.addEventListener('click', () => helpers.openNotes());
    }

    /* 5. Quiz */
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer06'),
      rootEl.querySelector('#quizReset06'),
      [
        {
          q: '1. Вы рассказываете респонденту про новую фичу и спрашиваете: «Вы бы пользовались такой штукой за 390 ₽ в месяц?». Он отвечает: «Да, обязательно!». Какой вывод можно сделать?',
          options: [
            'Спрос доказан, можно запускать разработку на 2 месяца',
            'Вывод сделать нельзя — это вежливый комплимент о гипотетическом будущем без подтверждения прошлым поведением',
            'Нужно сразу поднять цену до 790 ₽',
            'Респондент точно войдёт в первые 100 платящих клиентов'
          ],
          answer: 1,
          explanation: 'По правилам «Спроси маму» обещания в будущем времени ничего не стоят. Надёжные данные — это прошлые траты, реальные обходные пути и конкретные эпизоды.'
        },
        {
          q: '2. Во время интервью респондент закончил фразу и замолчал. Что лучше всего сделать в первые 4–5 секунд?',
          options: [
            'Сразу переходить к следующему вопросу из списка, чтобы не было неловко',
            'Спокойно выдержать паузу и кивнуть: часто после короткой тишины человек вспоминает самую честную деталь',
            'Подсказать ему два варианта ответа на выбор',
            'Показать свой макет в Figma и спросить оценку'
          ],
          answer: 1,
          explanation: 'Молчаливая пауза даёт человеку пространство додумать мысль. Именно после паузы всплывают скрытые неудобства и неочевидные причины.'
        },
        {
          q: '3. Респондент просит: «Добавьте выгрузку таблицы в PDF с тремя графиками!». Какой следующий вопрос самый сильный?',
          options: [
            '«А какие цвета графиков вам больше нравятся?»',
            '«Расскажите, что вы потом делаете с таким отчётом и кому его показываете? Как вы собирали его в прошлый раз?»',
            '«Согласны подождать эту функцию до следующего квартала?»',
            '«Нужен ли экспорт ещё и в PowerPoint?»'
          ],
          answer: 1,
          explanation: 'Запрос фичи — это симптом. Нужно раскопать реальную задачу за ним: возможно, человеку вообще не нужен PDF, а достаточно одной публичной ссылки для директора.'
        },
        {
          q: '4. Какой вопрос скринера лучше всего отсеет «профессиональных тестировщиков», которые просто хотят получить вознаграждение?',
          options: [
            '«Вы пользуетесь доставкой продуктов? (Да / Нет)»',
            '«Вам нравится пробовать новые приложения?»',
            '«Какие из перечисленных действий вы делали за последние 7 дней?» + открытый вопрос о названии сервиса и последней покупке',
            '«Готовы ли вы честно отвечать на вопросы 30 минут?»'
          ],
          answer: 2,
          explanation: 'Множественный выбор с нейтральными вариантами плюс открытое поле о конкретном недавнем опыте не дают угадать «проходной» ответ.'
        },
        {
          q: '5. Зачем на интервью просить человека показать реальный экран, Excel-таблицу или заметки в телефоне?',
          options: [
            'Чтобы проверить, какой у него размер монитора',
            'Потому что люди неосознанно приукрашивают свой процесс на словах, а живой артефакт показывает реальные обходные пути и точки трения',
            'Чтобы занять лишние 10 минут звонка',
            'Это нужно только для юзабилити-тестов, но не для глубинных интервью'
          ],
          answer: 1,
          explanation: 'Наблюдение за реальными артефактами и текущими инструментами снимает искажение памяти и открывает детали, о которых респондент сам бы не вспомнил.'
        },
        {
          q: '6. Вы провели интервью и перечитываете свои заметки. Какая запись сделана профессионально?',
          options: [
            '«Клиенту интерфейс не понравился, нужна новая навигация»',
            '«[14:22] Респондент открыл “Заказы”, 20 сек искал кнопку возврата, сказал: “Я бы уже позвонил в поддержку, непонятно, куда жать” | Гипотеза: пункт возврата спрятан в меню из трёх точек»',
            '«Респондент сказал, что наш продукт отличный, но надо доработать дизайн»',
            '«По ощущениям, человек устал, поэтому плохо отвечал»'
          ],
          answer: 1,
          explanation: 'Отделение наблюдаемого факта и прямой цитаты с таймкодом от вашей интерпретации защищает команду от искажений и экономит часы на спорах.'
        }
      ]
    );
  }
};
