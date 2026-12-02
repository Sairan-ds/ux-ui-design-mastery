window.UX_LESSONS['44-design-critique-stakeholders'] = {
  lead: 'Даже сильный макет умирает на созвоне, если дизайнер защищает его вкусом, а не логикой продукта. Учимся снимать правки уровня «сделай кнопку красной», управлять дизайн-критикой и договариваться со стейкхолдерами на языке рисков и метрик.',
  html: `
    <section class="lesson-section">
      <h2 id="critique-anatomy">Почему дизайн-ревью превращается в спор о вкусах</h2>
      <p>Большинство конфликтов вокруг макетов начинается ещё до того, как кто-то открыл рот. Дизайнер кидает в чат ссылку на Figma с подписью «Посмотрите, пожалуйста, как вам?». В ответ прилетает: «Скучновато», «Сделай кнопку ярче», «А давайте сюда баннер акции поставим». Виноват в таком фидбэке почти всегда не стейкхолдер, а отсутствие рамки обсуждения.</p>
      <p>Когда участникам встречи не задали критерии оценки, они опираются на единственное, что у них под рукой, — личный вкус и привычки из других приложений. Чтобы разговор шёл о продукте, нужно понимать, за какие цели отвечает каждый человек за столом.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Участник</th>
              <th>За что отвечает и чего боится</th>
              <th>Как звучит его тревога</th>
              <th>На какой язык переводить макет</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Продакт-менеджер (PM)</strong></td>
              <td>Сроки квартала, целевые метрики, скоуп релиза. Боится сорвать дедлайн или выкатить фичу без эффекта.</td>
              <td>«Давайте добавим всё сразу» или «Слишком сложно, обрежь половину».</td>
              <td>Влияние на воронку, стоимость проверки гипотезы, план поэтапного релиза (MVP → V2).</td>
            </tr>
            <tr>
              <td><strong>Маркетинг / Рост</strong></td>
              <td>Конверсия из трафика, заметность акций, узнаваемость бренда. Боится, что оффер потеряется.</td>
              <td>«Сделай кнопку больше и красной», «Добавь поп-ап со скидкой на входе».</td>
              <td>Визуальная иерархия, контраст, влияние на удержание (LTV) и отток, A/B-проверка.</td>
            </tr>
            <tr>
              <td><strong>Разработка (Tech Lead)</strong></td>
              <td>Архитектура, техдолг, производительность, предсказуемость сроков. Боится скрытой сложности.</td>
              <td>«Это кастомный компонент, будем пилить две недели».</td>
              <td>Повторное использование токенов и компонентов, чёткие крайние состояния, поэтапная доставка.</td>
            </tr>
            <tr>
              <td><strong>Юристы / Безопасность</strong></td>
              <td>Соответствие законам (GDPR, DSA, 152-ФЗ), отсутствие претензий регулятора и мошенничества.</td>
              <td>«Нужно вывести полный текст оферты прямо над кнопкой оплаты».</td>
              <td>Юридически значимое согласие без перегрузки экрана: чёткое резюме + доступный документ в один клик.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило «Перевода за фасадом» (Tom Greever)</div>
        <p>Когда стейкхолдер предлагает конкретное UI-решение («перекрась в красный», «добавь выпадающий список»), почти всегда он на самом деле сообщает о <strong>незакрытой проблеме или страхе</strong>. Задача дизайнера — не спорить с предложенным решением и не исполнять его слепо, а вытащить наружу исходную тревогу и предложить более точный способ её закрыть.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="stakeholder-simulator">Тренажёр ответов стейкхолдерам: 5 жёстких фраз</h2>
      <p>Проходите пять реальных ситуаций с созвонов. Выберите реакцию и посмотрите, как она влияет на доверие к вам и качество продукта. Попробуйте разные варианты, чтобы почувствовать разницу между защитной позицией, слепым согласием и продуктовой аргументацией.</p>

      <div class="widget-card" id="stakeholderSim44">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор переговоров на дизайн-ревью</div>
            <div class="widget-subtitle">Выберите кейс и проверьте, какая формулировка переводит спор в конструктив</div>
          </div>
          <span class="badge badge-violet" id="simScoreBadge44">Пройдено: 0 / 5</span>
        </div>
        <div class="widget-body">
          <div class="pill-toggle-group" id="simCaseTabs44" style="margin-bottom:16px;"></div>
          <div class="studio-canvas" id="simStage44"></div>
          <div class="metrics-strip" id="simMetrics44"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="prep-frame">Как готовить презентацию макета, чтобы не ловить шум</h2>
      <p>Сильная дизайн-критика начинается с двухминутной вводной от автора. Если сразу открыть Figma и начать водить курсором по кнопкам, аудитория начнёт критиковать мелочи вроде оттенка иконки, пока сама логика сценария ещё не проверена.</p>
      <p>Настройте ниже стадию готовности макета и состав встречи — конструктор соберёт точную структуру вводной речи, список вопросов к залу и список тем, которые стоит вежливо «припарковать» до следующего этапа.</p>

      <div class="widget-card" id="critiquePrep44">
        <div class="widget-header">
          <div>
            <div class="widget-title">Конструктор рамки дизайн-критики</div>
            <div class="widget-subtitle">Подстройте подачу под стадию макета и аудиторию встречи</div>
          </div>
          <span class="badge badge-accent">Структура 3 минут</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>1. Стадия работы</span></div>
              <div class="pill-toggle-group" id="prepStageBtns44">
                <button type="button" class="pill-toggle active" data-stage="concept">Концепт / Вайрфрейм</button>
                <button type="button" class="pill-toggle" data-stage="flow">Сценарий и состояния</button>
                <button type="button" class="pill-toggle" data-stage="craft">Финальный UI-крафт</button>
                <button type="button" class="pill-toggle" data-stage="handoff">Перед релизом</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>2. Кто на встрече</span></div>
              <div class="pill-toggle-group" id="prepAudienceBtns44">
                <button type="button" class="pill-toggle active" data-aud="design">Дизайн-команда</button>
                <button type="button" class="pill-toggle" data-aud="squad">Продуктовый сквад (PM + Dev)</button>
                <button type="button" class="pill-toggle" data-aud="exec">Руководство / Бизнес</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="prepOutput44"></div>
        </div>
      </div>

      <h3>Как самому давать сильную дизайн-критику</h3>
      <p>Рост до Senior и Staff оценивают не только по вашим макетам, но и по тому, как вы разбираете чужие. Директивные советы («передвинь кнопку влево», «тут шрифт мелкий») закрывают автора и отучают его думать. Рабочая формула критики состоит из трёх шагов:</p>
      <ul>
        <li><strong>Наблюдение (без оценки):</strong> «Я вижу, что фильтр по дате и кнопка экспорта стоят рядом в одном визуальном весе».</li>
        <li><strong>Риск для пользователя или цели:</strong> «Новому диспетчеру легко случайно нажать экспорт вместо сброса фильтра, а при 50 000 строк это подвесит вкладку».</li>
        <li><strong>Открытый вопрос:</strong> «Как ты думаешь, если развести действия по смыслу или убрать экспорт во вторичное меню, не потеряем ли мы скорость для опытных операторов?»</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="async-critique">Асинхронные ревью и распределённые команды</h2>
      <p>В 2026 году большинство продуктовых команд работает гибридно или по разным часовым поясам. Собирать шестерых человек на часовой созвон ради каждого экрана дорого. При этом сухой скриншот в Slack провоцирует самые поверхностные правки. Решение — структурированное асинхронное ревью.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Формат</th>
              <th>Когда подходит</th>
              <th>Оптимальный объём</th>
              <th>Обязательный элемент</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Loom / Короткое видео</strong></td>
              <td>Интерактивный прототип, сложный сценарий, анимации, живой код в браузере.</td>
              <td>2–4 минуты (не больше 5).</td>
              <td>Таймкоды в тексте сообщения + 2 конкретных вопроса и дедлайн ответа.</td>
            </tr>
            <tr>
              <td><strong>Figma-фрейм с контекстом</strong></td>
              <td>Сравнение 2–3 вариантов экрана, проверка текстов и состояний.</td>
              <td>1 обзорная доска + стикеры с плюсами и минусами.</td>
              <td>Явная пометка рекомендуемого варианта («Рекомендую Вариант B, потому что...»).</td>
            </tr>
            <tr>
              <td><strong>Мини-RFC (Notion / Linear)</strong></td>
              <td>Кросс-командные изменения, спорные продуктовые развилки, архитектурные решения.</td>
              <td>1 страница текста + ссылки на макеты.</td>
              <td>Секция «Отброшенные варианты» и явный срок: «Если возражений нет до четверга 16:00, берём в работу Вариант B».</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="accordion" id="critiqueTraps44">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 1. Показывать только один «идеальный» вариант</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Когда вы приносите один макет, стейкхолдер подсознательно чувствует, что его поставили перед фактом, и начинает придумывать альтернативы на ходу. Показывайте 2–3 осмысленных варианта (например, быстрый безопасный и более смелый), объясните компромиссы каждого и чётко назовите свою рекомендацию.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 2. Идти на большую встречу без предварительного согласования</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Сюрпризы на ревью у директора почти всегда заканчиваются откатом. Сильные дизайнеры делают «тихий прогон» (pre-alignment) за день до общей встречи: 10 минут с техлидом на проверку реализуемости и 10 минут с главным скептиком. Тогда на общем ревью у вас уже есть союзники.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 3. Спорить в реальном времени вместо фиксации гипотез</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если аргументы с обеих сторон упёрлись в предположения («клиенты не заметят» против «клиенты испугаются»), спор бессмыслен. Остановите перепалку фразой: «У нас две сильные гипотезы и нет данных. Давайте завтра за 2 часа прогоним оба прототипа на пяти пользователях или заведём A/B на 10% трафика».
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Ловушка 4. Забыть зафиксировать итоги письменно</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Через неделю никто не помнит, почему отказались от выпадающего меню, и обсуждение начинается по кругу. После каждой критичной встречи отправляйте короткое резюме в тред: что решили, какие риски приняли, что отложили в бэклог и кто за что отвечает.
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-44">Практическое задание: питч дизайн-решения за 5 минут</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 44 · 35–45 минут</div>
        <h3 style="margin-top:0;">Подготовьте защиту одного спорного решения и асинхронный пост</h3>
        <p>Возьмите реальный экран из вашего рабочего или учебного проекта, по которому легко представить возражения маркетинга или разработки. Соберите короткую презентацию или Loom-скрипт на 3–5 минут и проверьте его по чек-листу.</p>
        <ul class="checklist" data-checklist-id="l44-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Первые 30 секунд содержат контекст: бизнес-цель, боль пользователя и ограничения (сроки, API, платформа).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Показаны минимум 2 альтернативных подхода с честными плюсами и минусами каждого.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Явно названа рекомендация дизайнера и обоснована через сценарий, данные или законы восприятия (без «мне кажется»).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Сформулированы 2 конкретных вопроса к аудитории и обозначено, по каким мелочам фидбэк сейчас НЕ нужен.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Заранее заготовлены 2 спокойных ответа на вероятные жёсткие возражения стейкхолдеров.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Написан шаблон короткого резюме итогов встречи (Decision Log) на 5 строк.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-44">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 44</div>
            <div class="widget-subtitle">Отработайте реакцию на сложные разговоры в продуктовой команде</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset44">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer44"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Stakeholder Response Simulator */
    const cases = [
      {
        id: 'red-btn',
        short: '1. Красная кнопка',
        speaker: 'Директор по маркетингу',
        quote: '«Кнопка оплаты какая-то незаметная. Сделай её в полтора раза больше и ярко-красной, чтобы конверсия выросла!»',
        hiddenFear: 'Боится, что пользователь проскочит главное действие и квартальный план по продажам не выполнится.',
        options: [
          {
            type: 'bad',
            label: 'Защититься стандартами',
            text: '«У нас в дизайн-системе красный зарезервирован под ошибки и удаление. По WCAG и гайдлайнам так делать нельзя, я не буду ломать систему».',
            trust: -25,
            quality: 5,
            verdict: 'Разжигает конфликт',
            why: 'Маркетолог слышит: «Тебе важнее твои красивые правила, чем выручка компании». Он пойдёт эскалировать спор через руководство.'
          },
          {
            type: 'weak',
            label: 'Сразу согласиться',
            text: '«Хорошо, сейчас перекрашу в красный и увеличу высоту до 64px, к вечеру скину макет».',
            trust: 5,
            quality: -30,
            verdict: 'Потеря субъектности',
            why: 'Красная кнопка оплаты часто воспринимается как сигнал опасности или отмены, а вы закрепили роль «исполнителя правок по вкусу».'
          },
          {
            type: 'best',
            label: 'Выявить цель + предложить решение',
            text: '«Понял опасение — важно, чтобы пользователь сразу считывал главный шаг оплаты. Красный у нас означает ошибку и на чекауте иногда пугает людей, но мы можем усилить контраст кнопки, убрать конкурирующий баннер рядом и проверить заметность на 5 людях или в A/B. Сравним оба варианта?»',
            trust: 30,
            quality: 30,
            verdict: 'Конструктив и партнёрство',
            why: 'Вы поддержали бизнес-цель собеседника, объяснили риск красного цвета языком поведения покупателя и предложили измеримое решение.'
          }
        ]
      },
      {
        id: 'dont-like',
        short: '2. «Мне не нравится»',
        speaker: 'Основатель продукта',
        quote: '«Посмотрел новый дашборд. Честно — мне вообще не нравится этот стиль, выглядит как-то сухо и безжизненно».',
        hiddenFear: 'Переживает, что продукт выглядит дешевле конкурентов и не производит впечатление технологичного на демо инвесторам и клиентам.',
        options: [
          {
            type: 'bad',
            label: 'Спорить о вкусах',
            text: '«Это современный минимализм как у Linear и Stripe. B2B-пользователям не нужны весёлые картинки, им нужны цифры».',
            trust: -20,
            quality: 0,
            verdict: 'Тупиковый спор',
            why: 'Ссылки на тренды и чужие бренды не снимают эмоциональную тревогу основателя. Спор переходит в «кто лучше разбирается в дизайне».'
          },
          {
            type: 'weak',
            label: 'Угадывать вслепую',
            text: '«Ок, понял, сделаю поярче: добавлю градиенты, иллюстрации и принесу три новых стиля завтра».',
            trust: 0,
            quality: -25,
            verdict: 'Бесконечные перерисовки',
            why: 'Вы не узнали, что именно кажется «сухим»: пустой первый экран, блеклые графики или отсутствие фирменного акцента. Завтра снова «не понравится».'
          },
          {
            type: 'best',
            label: 'Декомпозировать ощущение',
            text: '«Спасибо за честную реакцию — давайте разберём точнее, чтобы не гадать. Если смотреть на экран глазами клиента на первом демо, где именно пропадает ощущение сильного продукта: в типографике, подаче графиков или не хватает фирменного акцента? Покажите один экран, который вызывает нужное ощущение».',
            trust: 30,
            quality: 25,
            verdict: 'Перевод вкуса в критерии',
            why: 'Вы перевели размытое «не нравится» в конкретные визуальные оси и контекст использования, сохранив уважительный тон.'
          }
        ]
      },
      {
        id: 'add-all',
        short: '3. Всё в первый релиз',
        speaker: 'Продакт-менеджер',
        quote: '«Давай в первый релиз фильтрации добавим сразу сохранение пресетов, массовое редактирование, экспорт в Excel и сравнение периодов — иначе клиенты не оценят».',
        hiddenFear: 'Хочет впечатлить крупных корпоративных клиентов и боится, что минимальная версия покажется слишком простой.',
        options: [
          {
            type: 'bad',
            label: 'Категорически отказать',
            text: '«Нет, это перегрузит интерфейс по закону Хика. Либо делаем чисто, либо я не подписываюсь под этим макетом».',
            trust: -25,
            quality: 5,
            verdict: 'Эскалация и потеря влияния',
            why: 'Ультиматум без понимания бизнес-давления выставляет дизайнера оторванным от реальности и мешает совместному планированию.'
          },
          {
            type: 'weak',
            label: 'Впихнуть всё на экран',
            text: '«Ладно, как скажешь, сейчас распихаю все кнопки в шапку таблицы».',
            trust: 5,
            quality: -30,
            verdict: 'Срыв сроков и хаос в UI',
            why: 'Релиз растянется с двух недель до двух месяцев, а интерфейс превратится в кабину самолёта ещё до того, как вы проверили базовую ценность.'
          },
          {
            type: 'best',
            label: 'Развести на фазы + показать цену',
            text: '«Понимаю, почему эти функции важны для крупных клиентов. Если заложить архитектуру шапки сразу под все четыре сценария, но в релиз 1.0 выкатить фильтры и экспорт за 2 недели (они закрывают 80% тикетов поддержки), а пресеты и массовые правки — в 1.1 через спринт, мы и интерфейс не сломаем, и быстрее получим обратную связь. Посмотрим с техлидом оценку обоих планов?»',
            trust: 30,
            quality: 30,
            verdict: 'Мышление Senior/Staff',
            why: 'Вы показали, что архитектура поддерживает будущий рост, но защитили сроки и простоту первого релиза аргументом из данных и совместной оценки.'
          }
        ]
      },
      {
        id: 'no-tests',
        short: '4. Зачем тесты?',
        speaker: 'Руководитель направления',
        quote: '«Какие ещё юзабилити-тесты? У нас релиз через три недели, мы сами на этом рынке пять лет и отлично знаем, что нужно пользователям».',
        hiddenFear: 'Считает исследования долгой академической бюрократией, которая заморозит разработку на месяц.',
        options: [
          {
            type: 'bad',
            label: 'Читать лекцию о UX',
            text: '«По исследованиям NN/g вы — не пользователь, у вас эффект ложного консенсуса. Без тестов делать продукт непрофессионально».',
            trust: -30,
            quality: 0,
            verdict: 'Удар по эго руководителя',
            why: 'Обесценивание пятилетнего опыта стейкхолдера гарантирует, что бюджет и время на тесты вам больше не дадут.'
          },
          {
            type: 'weak',
            label: 'Отказаться от проверки',
            text: '«Хорошо, тогда отдаю сразу в разработку, но если конверсия упадёт — я предупреждал».',
            trust: -10,
            quality: -25,
            verdict: 'Пассивная агрессия и риск бага',
            why: 'Цена переделки уже написанного кода в 5–10 раз выше, чем один день проверки прототипа. Фраза «я предупреждал» никого не спасает.'
          },
          {
            type: 'best',
            label: 'Снять страх сроков + сузить риск',
            text: '«Ваш опыт сильно экономит нам время на старте. Я не предлагаю долгое исследование: давайте я за 1 день покажу кликабельный прототип пяти клиентам из нашей базы, пока бэкенд настраивает API. Мы не сдвинем релиз ни на час, но проверим два самых рискованных шага оплаты до вёрстки».',
            trust: 30,
            quality: 30,
            verdict: 'Быстрая валидация без задержки',
            why: 'Вы признали экспертизу руководителя, убрали страх потери сроков (параллельная проверка за 1 день) и сфокусировались на снижении риска.'
          }
        ]
      },
      {
        id: 'competitor',
        short: '5. У конкурента круче',
        speaker: 'Коммерческий директор',
        quote: '«Посмотри, какой классный онбординг выкатил Конкурент Х на 8 шагов с анкетой и квизом. Давай скопируем один в один!»',
        hiddenFear: 'Видит яркий кейс на рынке и боится отстать по конверсии или показаться устаревшим.',
        options: [
          {
            type: 'bad',
            label: 'Обвинить в копировании',
            text: '«Мы не должны тупо воровать чужие интерфейсы, у нас должна быть своя уникальная дизайн-концепция».',
            trust: -15,
            quality: 0,
            verdict: 'Слабый аргумент',
            why: 'Бизнесу важен результат, а не «уникальность ради уникальности». Простой запрет копировать не объясняет, почему чужой паттерн может не сработать.'
          },
          {
            type: 'weak',
            label: 'Скопировать не глядя',
            text: '«Ок, сейчас сниму все 8 экранов конкурента и перенесу в наш стиль».',
            trust: 5,
            quality: -25,
            verdict: 'Карго-культ',
            why: 'Вы не знаете, сработала ли эта анкета у конкурента — возможно, через неделю он её откатит из-за падения регистраций на 40%.'
          },
          {
            type: 'best',
            label: 'Разобрать гипотезу за решением',
            text: '«Интересный пример, давайте разберём, какую задачу решает их анкета: они собирают сегмент для персонализации ленты. У нас в продукте персонализация пока не готова, поэтому 8 шагов просто добавят трение и уронят доходимость. Предлагаю забрать саму идею — спросить 1 главный вопрос на старте, сразу дать ценность под ответ и замерить активацию».',
            trust: 30,
            quality: 30,
            verdict: 'Разбор механики вместо копирования',
            why: 'Вы уважительно отнеслись к наблюдению коллеги, отделили форму от бизнес-механики и адаптировали идею под реальные возможности вашего продукта.'
          }
        ]
      }
    ];

    const chosenMap = {};
    let activeCaseIdx = 0;
    const tabsEl = rootEl.querySelector('#simCaseTabs44');
    const stageEl = rootEl.querySelector('#simStage44');
    const metricsEl = rootEl.querySelector('#simMetrics44');
    const badgeEl = rootEl.querySelector('#simScoreBadge44');

    function renderSim() {
      if (!tabsEl || !stageEl || !metricsEl) return;
      const cur = cases[activeCaseIdx];
      const chosenIdx = chosenMap[cur.id];

      tabsEl.innerHTML = cases
        .map((c, idx) => {
          const doneBest = chosenMap[c.id] !== undefined && c.options[chosenMap[c.id]].type === 'best';
          const mark = doneBest ? ' ✓' : '';
          return `<button type="button" class="pill-toggle ${idx === activeCaseIdx ? 'active' : ''}" data-cidx="${idx}">${c.short}${mark}</button>`;
        })
        .join('');

      const optionsHTML = cur.options
        .map((opt, oIdx) => {
          const isSelected = chosenIdx === oIdx;
          let borderStyle = 'border:1px solid var(--border); background:var(--surface);';
          if (isSelected) {
            if (opt.type === 'best') borderStyle = 'border:2px solid var(--emerald); background:var(--emerald-soft);';
            else if (opt.type === 'weak') borderStyle = 'border:2px solid var(--amber); background:var(--amber-soft);';
            else borderStyle = 'border:2px solid var(--rose); background:var(--rose-soft);';
          }
          return `
            <button type="button" data-oidx="${oIdx}" style="width:100%; text-align:left; padding:13px 15px; border-radius:10px; cursor:pointer; color:var(--text); ${borderStyle} transition:all 0.15s;">
              <div style="font-size:12px; font-weight:750; color:var(--text-muted); margin-bottom:4px; text-transform:uppercase; letter-spacing:0.04em;">Вариант ${oIdx + 1} · ${opt.label}</div>
              <div style="font-size:13.5px; line-height:1.5;">${opt.text}</div>
            </button>
          `;
        })
        .join('');

      let feedbackHTML = `
        <div style="margin-top:14px; padding:12px 14px; border-radius:9px; background:var(--bg-subtle); font-size:13px; color:var(--text-muted);">
          Выберите один из трёх ответов выше, чтобы увидеть разбор скрытого опасения и эффект на встречу.
        </div>
      `;

      if (chosenIdx !== undefined) {
        const picked = cur.options[chosenIdx];
        const toneColor = picked.type === 'best' ? 'var(--emerald)' : picked.type === 'weak' ? 'var(--amber)' : 'var(--rose)';
        feedbackHTML = `
          <div style="margin-top:16px; padding:15px 16px; border-radius:10px; background:var(--surface); border:1px solid var(--border); border-left:4px solid ${toneColor};">
            <div style="font-weight:750; font-size:14.5px; color:${toneColor}; margin-bottom:6px;">Вердикт: ${picked.verdict}</div>
            <p style="margin:0 0 8px; font-size:13.5px;"><strong>Что произошло:</strong> ${picked.why}</p>
            <p style="margin:0; font-size:13.5px; color:var(--text-secondary);"><strong>Скрытое опасение стейкхолдера:</strong> ${cur.hiddenFear}</p>
          </div>
        `;
      }

      stageEl.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 18px; margin-bottom:14px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <span class="badge badge-rose">${cur.speaker}</span>
            <span class="mono" style="font-size:11.5px; color:var(--text-muted);">Ситуация ${activeCaseIdx + 1} из ${cases.length}</span>
          </div>
          <div style="font-size:15.5px; font-weight:700; line-height:1.45; color:var(--text);">${cur.quote}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">${optionsHTML}</div>
        ${feedbackHTML}
      `;

      let totalTrust = 50;
      let totalQuality = 50;
      let solvedBest = 0;
      Object.entries(chosenMap).forEach(([cid, oIdx]) => {
        const c = cases.find((x) => x.id === cid);
        if (!c) return;
        const opt = c.options[oIdx];
        totalTrust += opt.trust / 3;
        totalQuality += opt.quality / 3;
        if (opt.type === 'best') solvedBest += 1;
      });
      totalTrust = Math.max(0, Math.min(100, Math.round(totalTrust)));
      totalQuality = Math.max(0, Math.min(100, Math.round(totalQuality)));

      if (badgeEl) badgeEl.textContent = `Сильных ответов: ${solvedBest} / ${cases.length}`;

      const tCol = totalTrust >= 70 ? 'var(--emerald)' : totalTrust < 40 ? 'var(--rose)' : 'var(--amber)';
      const qCol = totalQuality >= 70 ? 'var(--emerald)' : totalQuality < 40 ? 'var(--rose)' : 'var(--amber)';

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Доверие стейкхолдеров</div>
          <div class="metric-card-val" style="color:${tCol};">${totalTrust}%</div>
          <div class="metric-card-sub">Готовность слушать вас дальше</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Качество продукта</div>
          <div class="metric-card-val" style="color:${qCol};">${totalQuality}%</div>
          <div class="metric-card-sub">Защита UX от случайных правок</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Пройдено кейсов</div>
          <div class="metric-card-val">${Object.keys(chosenMap).length} / ${cases.length}</div>
          <div class="metric-card-sub">Попробуйте сравнить все ответы</div>
        </div>
      `;

      tabsEl.querySelectorAll('[data-cidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCaseIdx = Number(btn.dataset.cidx);
          renderSim();
        });
      });

      stageEl.querySelectorAll('[data-oidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          chosenMap[cur.id] = Number(btn.dataset.oidx);
          renderSim();
        });
      });
    }
    renderSim();

    /* 2. Critique Framing Constructor */
    let prepStage = 'concept';
    let prepAud = 'design';
    const prepOutput = rootEl.querySelector('#prepOutput44');
    const stageBtns = rootEl.querySelectorAll('#prepStageBtns44 [data-stage]');
    const audBtns = rootEl.querySelectorAll('#prepAudienceBtns44 [data-aud]');

    const stageData = {
      concept: {
        title: 'Концепт и вайрфреймы (ранняя развилка)',
        focus: 'Направление решения, информационная архитектура, выбор между 2–3 подходами.',
        ask: '«Какой из двух подходов лучше закрывает задачу и какие слепые зоны вы видите в логике?»',
        park: 'Цвета, иконки, отступы, точные микротексты и анимации (они ещё поменяются).'
      },
      flow: {
        title: 'Сценарий и крайние состояния (середина работы)',
        focus: 'Полнота шагов, пустые экраны, ошибки, длинные данные, ограничения API и ролей.',
        ask: '«Где в этом пути пользователь может застрять или получить непонятную ошибку? Что дорого реализовать?»',
        park: 'Пересмотр самой бизнес-гипотезы (если нет нового критичного факта) и финальная полировка теней.'
      },
      craft: {
        title: 'Финальный UI-крафт (перед передачей)',
        focus: 'Иерархия, контраст WCAG/APCA, соответствие дизайн-системе, микротексты, отклик состояний.',
        ask: '«Читается ли главный акцент за 2 секунды? Нет ли визуального шума или расхождения с токенами?»',
        park: 'Полная перестройка флоу без критических оснований — для этого время было на этапе концепта.'
      },
      handoff: {
        title: 'Ревью перед релизом (Design QA)',
        focus: 'Расхождения живого билда с макетом, поведение на узких экранах, фокус с клавиатуры, тексты ошибок.',
        ask: '«Какие дефекты блокируют релиз, а какие заводим в быстрый фикс на следующий спринт?»',
        park: 'Новые идеи фич — сразу фиксируем в бэклог следующей итерации.'
      }
    };

    const audData = {
      design: {
        angle: 'Фокус на паттернах системы, ясности иерархии, крайних случаях и доступности.',
        opener: '«Задача: сократить время создания отчёта с 4 минут до 1. Показываю два варианта в черновой графике — помогите проверить иерархию и крайние состояния, на тексты пока не смотрим».'
      },
      squad: {
        angle: 'Фокус на сроках, ограничениях API, переиспользовании компонентов и разбиении на этапы релиза.',
        opener: '«Вот сценарий под нашу квартальную цель по активации. Вариант A переиспользует текущие компоненты и идёт в 1 спринт; Вариант B даёт более мягкий UX, но требует новой ручки. Давайте оценим цену и выберем оптимальный».'
      },
      exec: {
        angle: 'Фокус на бизнес-метриках, рисках, деньгах и влиянии на стратегию — минимум дизайн-жаргона.',
        opener: '«Мы теряем 24% новых клиентов на этапе настройки биллинга. Новое решение убирает два лишних шага и прозрачно показывает цену. Ожидаемый эффект — +6–8 п.п. к оплате; риски закрываем A/B-тестом на 15% трафика».'
      }
    };

    function renderPrep() {
      if (!prepOutput) return;
      const st = stageData[prepStage];
      const au = audData[prepAud];
      prepOutput.innerHTML = `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 20px;">
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <span class="badge badge-accent">${st.title}</span>
            <span class="badge badge-emerald">Готовая рамка речи</span>
          </div>
          <p style="margin:0 0 10px; font-size:14px;"><strong>Вводная фраза (первые 30 секунд):</strong><br /><span style="color:var(--text-secondary);">${au.opener}</span></p>
          <p style="margin:0 0 10px; font-size:14px;"><strong>Угол подачи для аудитории:</strong> ${au.angle}</p>
          <p style="margin:0 0 10px; font-size:14px;"><strong>На чём держим фокус:</strong> ${st.focus}</p>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-top:12px;">
            <div style="padding:12px; border-radius:9px; background:var(--emerald-soft); border:1px solid var(--emerald-border); font-size:13px;">
              <strong style="color:var(--emerald); display:block; margin-bottom:4px;">Что спрашиваем у зала</strong>
              ${st.ask}
            </div>
            <div style="padding:12px; border-radius:9px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:13px;">
              <strong style="color:var(--amber); display:block; margin-bottom:4px;">Что вежливо «паркуем»</strong>
              ${st.park}
            </div>
          </div>
        </div>
      `;
    }

    stageBtns.forEach((b) => {
      b.addEventListener('click', () => {
        prepStage = b.dataset.stage;
        stageBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderPrep();
      });
    });
    audBtns.forEach((b) => {
      b.addEventListener('click', () => {
        prepAud = b.dataset.aud;
        audBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderPrep();
      });
    });
    renderPrep();

    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);

    /* 3. Quiz */
    helpers.mountQuiz(rootEl.querySelector('#quizContainer44'), rootEl.querySelector('#quizReset44'), [
      {
        q: '1. Вы принесли черновой вайрфрейм, чтобы обсудить логику шагов, но на второй минуте стейкхолдер начинает критиковать оттенок серого и иконки. Как лучше поступить?',
        options: [
          'Сразу начать менять цвет прямо на экране, чтобы не спорить.',
          'Спокойно напомнить рамку встречи: зафиксировать замечание в парковку на этап UI и вернуть разговор к логике сценария.',
          'Сказать, что визуал ещё не готов, и перенести встречу на следующую неделю.',
          'Объяснить теорию цвета OKLCH и почему выбран именно этот серый.'
        ],
        answer: 1,
        explanation: 'Вежливая парковка («записал на этап визуальной полировки, а сейчас помогите проверить, не потеряем ли мы данные на шаге 2») уважает комментарий и бережёт время команды.'
      },
      {
        q: '2. Зачем показывать на дизайн-ревью 2–3 варианта решения, если вы уже уверены, какой вариант лучший?',
        options: [
          'Чтобы стейкхолдер сам выбрал понравившуюся картинку, а дизайнер снял с себя ответственность.',
          'Чтобы показать объём проделанной работы и обосновать зарплату.',
          'Чтобы сделать компромиссы видимыми, избежать эффекта «меня поставили перед фактом» и подкрепить свою рекомендацию сравнением.',
          'Это пережиток старых агентств, в продуктовых командах всегда показывают один экран.'
        ],
        answer: 2,
        explanation: 'Сравнение 2–3 осмысленных вариантов с чёткой рекомендацией автора показывает глубину проработки и переводит разговор из «нравится/не нравится» в выбор компромиссов.'
      },
      {
        q: '3. Маркетинг просит поставить на первый экран всплывающее окно со скидкой 10% сразу при входе. Вы уверены, что это ухудшит UX. Какой аргумент сработает лучше всего?',
        options: [
          '«Всплывающие окна бесят людей, об этом пишут на всех UX-сайтах».',
          '«Входной поп-ап перекрывает поиск товара и бьёт по возвратам. Давайте покажем оффер после просмотра 2 карточек или в корзине и сравним конверсию и отток в A/B-тесте».',
          '«Сначала пусть маркетинг проведёт 20 глубинных интервью».',
          'Молча не добавлять окно и надеяться, что забудут.'
        ],
        answer: 1,
        explanation: 'Перевод на язык метрик (конверсия + удержание) и предложение контекстной альтернативы с проверкой в эксперименте работают намного сильнее вкусовых ссылок на статьи.'
      },
      {
        q: '4. Какая формулировка дизайн-критики коллеге наиболее конструктивна?',
        options: [
          '«Эта карточка выглядит грязно, убери рамку и увеличь заголовок на 4 пикселя».',
          '«В целом симпатично, мне нравится, можно отдавать в разработку».',
          '«В карточке три элемента спорят за внимание на одном уровне веса — есть риск, что пользователь не сразу найдёт цену. Как ты смотришь на то, чтобы ослабить второстепенные теги?»',
          '«Почему ты снова не использовал автолейаут по гайду?»'
        ],
        answer: 2,
        explanation: 'Формула «наблюдение → риск для пользователя → открытый вопрос» сохраняет психологическую безопасность и развивает мышление автора.'
      },
      {
        q: '5. Вы работаете в распределённой команде и хотите получить качественный асинхронный фидбэк по новому сценарию в Slack/Loom. Что обязательно добавить в сообщение?',
        options: [
          'Только ссылку на Figma и короткое «Посмотрите, плиз».',
          '40-минутную запись всего рабочего процесса с первого наброска.',
          'Контекст задачи, 3-минутный Loom, рекомендованный вариант, 2 конкретных вопроса и явный дедлайн ответа.',
          'Список всех компонентов дизайн-системы, использованных на странице.'
        ],
        answer: 2,
        explanation: 'Асинхронное ревью работает только с коротким контекстом, фокусом вопросов и понятным дедлайном: «если нет критичных возражений до четверга, идём с вариантом B».'
      },
      {
        q: '6. За день до важного ревью с директором продукта вы знаете, что техлид сомневается в реализуемости одного экрана. Что сделает зрелый дизайнер?',
        options: [
          'Не звать техлида на встречу, чтобы сначала «продать» идею директору.',
          'Созвониться с техлидом на 10 минут заранее, обсудить ограничения и прийти на общее ревью с согласованным поэтапным планом.',
          'Спорить с техлидом прямо перед директором, доказывая, что фронтенд просто ленится.',
          'Убрать всю сложную часть макета без обсуждения с продактом.'
        ],
        answer: 1,
        explanation: 'Предварительное выравнивание (pre-alignment) снимает неожиданные конфликты на общем ревью и превращает инженера в вашего союзника.'
      }
    ]);
  }
};
