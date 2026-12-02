window.UX_LESSONS['14-ux-writing-microcopy'] = {
  lead: 'Интерфейс на 70% состоит из слов, и одна неточная кнопка или канцелярская ошибка способны обнулить недели визуальной работы. Учимся писать ясные тексты без воды, управлять тоном продукта и верстать так, чтобы немецкий (+35% длины) и арабский (RTL) не ломали кнопки.',
  html: `
    <section class="lesson-section">
      <h2 id="words-are-ui-14">Слова — это тоже интерфейс: три опоры сильного UX-текста</h2>
      <p>Уберите с экрана цвета, тени и иконки — человек всё равно поймёт, как перевести деньги или отменить подписку, если подписи точные. Уберите слова и оставьте только графику — интерфейс превратится в ребус. Поэтому UX-текст (microcopy) проектируют одновременно со сценарием, а не «дописывают перед релизом».</p>
      <p>Три рабочих правила, которые мгновенно чистят любой макет:</p>
      <ol>
        <li><strong>Кнопки-глаголы вместо «ОК / Да / Нет»:</strong> люди читают кнопки раньше, чем текст диалога. Пара <code>Отмена / ОК</code> в окне удаления заставляет перечитывать абзац трижды. Пара <code>Оставить / Удалить проект</code> снимает сомнения за полсекунды.</li>
        <li><strong>Трёхчастная формула ошибки:</strong> <em>что случилось</em> + <em>почему</em> + <em>как исправить</em>. Никакого обвинения пользователя («Вы неверно ввели») и никаких сырых кодов бэкенда без перевода на человеческий язык.</li>
        <li><strong>Тест на сокращение вдвое:</strong> уберите вводные «Пожалуйста, обратите внимание на то, что», пассивный залог («данные были успешно сохранены» → «Сохранили») и повторы заголовка в подзаголовке.</li>
      </ol>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Элемент</th>
              <th>Канцелярит / шум</th>
              <th>Рабочий UX-текст</th>
              <th>Почему работает лучше</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Кнопка подтверждения</strong></td>
              <td><code>ОК</code> / <code>Подтвердить</code></td>
              <td><code>Оплатить 2 490 ₽</code></td>
              <td>Видно точное действие и сумму до списания.</td>
            </tr>
            <tr>
              <td><strong>Отмена подписки</strong></td>
              <td><code>Вы уверены? [Да] [Нет]</code></td>
              <td><code>[Оставить подписку] [Отменить]</code></td>
              <td>Исчезает путаница «Да — отменить» или «Да — оставить».</td>
            </tr>
            <tr>
              <td><strong>Ошибка валидации</strong></td>
              <td><code>Некорректный ввод данных</code></td>
              <td><code>Укажите дату в формате ДД.ММ.ГГГГ</code></td>
              <td>Человек сразу видит, как починить поле.</td>
            </tr>
            <tr>
              <td><strong>Успешное действие</strong></td>
              <td><code>Операция успешно осуществлена</code></td>
              <td><code>Счёт отправлен на почту</code></td>
              <td>Конкретный факт вместо пустого штампа.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="before-after-copy-lab-14">Лаборатория: редактор UX-текстов «Было → Стало»</h2>
      <p>Выберите один из пяти реальных интерфейсных сценариев, переключите состояние «Было / Стало» и включите разбор проблем, чтобы увидеть, какие именно слова создавали трение, страх ошибки или лишние звонки в поддержку.</p>

      <div class="widget-card" id="copyLabWidget14">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный разбор 5 реальных экранов «Было → Стало»</div>
            <div class="widget-subtitle">Сравните канцелярит с ясным UX-текстом и проверьте метрики читаемости</div>
          </div>
          <div class="pill-toggle-group" id="copyVersionToggle14">
            <button type="button" class="pill-toggle active" data-ver="before">Было (канцелярит)</button>
            <button type="button" class="pill-toggle" data-ver="after">Стало (UX-текст)</button>
            <button type="button" class="pill-toggle" id="copyInspectBtn14">Разбор: выкл</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="copyCaseTabs14" role="tablist">
            <button type="button" class="tab-btn active" data-case="delete">1. Удаление</button>
            <button type="button" class="tab-btn" data-case="payment">2. Ошибка оплаты</button>
            <button type="button" class="tab-btn" data-case="empty">3. Пустой экран</button>
            <button type="button" class="tab-btn" data-case="form">4. Ошибка формы</button>
            <button type="button" class="tab-btn" data-case="push">5. Запрос прав</button>
          </div>

          <div class="studio-canvas" id="copyPreviewCanvas14"></div>
          <div class="metrics-strip" id="copyMetrics14"></div>
          <div class="level-verdict" id="copyNotes14"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="tone-spectrum-14">Голос постоянен, тон меняется по ситуации (Voice vs Tone)</h2>
      <p><strong>Голос продукта (Voice)</strong> — это характер бренда: спокойный эксперт, дружелюбный помощник или лаконичный инженерный инструмент. Он одинаков на лендинге, в письмах и в настройках. <strong>Тон (Tone)</strong> — эмоциональная интонация, которая подстраивается под состояние человека прямо сейчас.</p>
      <p>Самая болезненная ошибка — тащить «игривый» тон из маркетинга в критический сбой. Фраза <em>«Упси! Денежки куда-то улетели 🙈»</em> на экране зависшего перевода вызывает ярость, а не улыбку.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ситуация пользователя</th>
              <th>Эмоция человека</th>
              <th>Подходящий тон</th>
              <th>Пример формулировки</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Первая победа / завершение</strong></td>
              <td>Облегчение, радость</td>
              <td>Тёплый, бодрый, короткий</td>
              <td>«Готово! Первый отчёт собран — можно делиться с командой».</td>
            </tr>
            <tr>
              <td><strong>Ежедневная рутина</strong></td>
              <td>Фокус на скорости</td>
              <td>Нейтральный, максимально сжатый</td>
              <td>«Черновик сохранён · 14:22».</td>
            </tr>
            <tr>
              <td><strong>Предупреждение о риске</strong></td>
              <td>Нужна внимательность</td>
              <td>Спокойный, точный, без паники</td>
              <td>«У 3 участников пропадёт доступ к проекту после смены тарифа».</td>
            </tr>
            <tr>
              <td><strong>Сбой оплаты / потеря данных</strong></td>
              <td>Тревога, раздражение</td>
              <td>Прямой, уважительный, без шуток</td>
              <td>«Платёж не прошёл — деньги не списались. Проверьте лимит по карте или попробуйте СБП».</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="i18n-lab-14">Лаборатория: локализация (i18n), немецкий +35% и арабский RTL</h2>
      <p>Когда продукт выходит на международный рынок, «идеальные» кнопки с фиксированной шириной ломаются в первый же день. Английские надписи почти всегда самые короткие (<code>Save</code>, <code>Edit</code>, <code>Pay</code>). При переводе на русский длина растёт на 15–25%, а на немецкий — на <strong>30–40%</strong>, причём за счёт длинных составных слов без пробелов (<code>Datenschutzeinstellungen</code>, <code>Bestellübersicht</code>).</p>
      <p>Две другие ловушки локализации: <strong>плюрализация</strong> (в английском 2 формы числа, в русском — 3: <em>1 заказ / 2 заказа / 5 заказов</em>, в арабском — 6!) и <strong>зеркальное направление RTL</strong> (Right-to-Left для арабского и иврита), где стрелка «Назад» и все отступы <code>margin-left</code> обязаны отражаться через логические свойства CSS (<code>margin-inline-start</code>, <code>padding-inline</code>).</p>
      <p>Переключайте языки, двигайте счётчик элементов и сравните «Хрупкую вёрстку» с «Готовой к i18n» прямо на живой карточке ниже.</p>

      <div class="widget-card" id="i18nLabWidget14">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор локализации: RU / EN / DE (+35%) / AR (RTL)</div>
            <div class="widget-subtitle">Проверьте переполнение кнопок, плюрализацию, валюты и зеркалирование RTL</div>
          </div>
          <div class="pill-toggle-group" id="i18nLangGroup14">
            <button type="button" class="pill-toggle active" data-lang="ru">RU (Русский)</button>
            <button type="button" class="pill-toggle" data-lang="en">EN (English)</button>
            <button type="button" class="pill-toggle" data-lang="de">DE (Deutsch +35%)</button>
            <button type="button" class="pill-toggle" data-lang="ar">AR (العربية · RTL)</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Качество вёрстки</span></div>
              <div class="pill-toggle-group" id="i18nLayoutGroup14">
                <button type="button" class="pill-toggle active" data-layout="fragile">Хрупкая (fixed width, left/right)</button>
                <button type="button" class="pill-toggle" data-layout="ready">Готовая к i18n (logical CSS, wrap)</button>
              </div>
            </div>
            <div class="control-group">
              <label class="control-label" for="i18nCountRange14">
                <span>Счётчик элементов (плюрализация)</span>
                <span class="control-value" id="i18nCountVal14">2</span>
              </label>
              <input type="range" id="i18nCountRange14" min="0" max="25" value="2" />
            </div>
          </div>

          <div class="studio-canvas" id="i18nCanvas14"></div>
          <div class="metrics-strip" id="i18nMetrics14"></div>
          <div class="level-verdict" id="i18nVerdict14"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="writing-ai-2026-14">Словарь терминов, Figma String Variables и AI в 2026 году</h2>
      <p>В растущей команде главная проблема текстов — разнобой: на одном экране сущность называется «Заказ», в письме — «Заявка», в кнопке — «Отправление». Заведите короткий <strong>глоссарий продукта</strong> на одну страницу (1 термин = 1 объект) и привяжите строки в Figma через <strong>String Variables</strong> с режимами локалей (<code>RU</code>, <code>EN</code>, <code>DE</code>, <code>Pseudo-loc +35%</code>). Так вы увидите сломанную немецкую кнопку прямо на макете за месяц до релиза.</p>

      <div class="callout callout-ai">
        <div class="callout-title">Как использовать LLM для редактуры UX-текстов без потери живого голоса</div>
        <p>Нейросети по умолчанию склонны к вежливому канцеляриту («Пожалуйста, убедитесь, что ваши данные корректны»). Чтобы AI реально помогал, передавайте ему три вещи: <strong>роль и тон бренда</strong>, <strong>ограничение по символам</strong> (например, «кнопка до 18 символов») и <strong>запрещённый список слов</strong> («осуществить», «данный», «является», «корректно»). Просите 3 варианта: максимально короткий, нейтральный и с объяснением причины — затем выбирайте и дорабатывайте руками.</p>
      </div>

      <div class="accordion" id="copyTrapsAccordion14">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Обвинение пользователя в тексте ошибки</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Формулировки «Вы ввели неверный пароль» или «Вы не заполнили обязательное поле» звучат как отчитывание. Мягче и точнее говорить про сам объект: «Пароль не подходит — проверьте раскладку или сбросьте его».
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Двойное отрицание в переключателях и диалогах</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Чекбокс «Не отправлять мне письма об отмене уведомлений» или диалог «Отменить удаление? [Отмена] [ОК]» взрывает рабочую память. Всегда формулируйте чекбоксы утвердительно: «Присылать новости на почту».
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Склеивание переводимых строк в коде (конкатенация)</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Если разработчик собирает строку как <code>"Удалить " + count + " файл"</code>, на русском и арабском падежи сломаются, а в японском или немецком порядок слов в предложении вообще другой. Всегда передавайте в локализацию целые шаблоны ICU MessageFormat (<code>{count, plural, one {# файл} few {# файла} other {# файлов}}</code>).
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-14">Практическое задание: редактура 10 интерфейсных сообщений</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 14 · 30–40 минут</div>
        <h3 style="margin-top:0;">Очистите 10 реальных сообщений от канцелярита и проверьте их на i18n</h3>
        <p>Соберите 10 скриншотов или текстов из одного реального сервиса (ошибки форм, диалоги удаления, пустые экраны, кнопки оплаты) и перепишите их по правилам урока.</p>
        <ul class="checklist" data-checklist-id="l14-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Собраны 10 реальных текстов (минимум 3 ошибки, 2 диалога подтверждения, 2 пустых состояния, 3 кнопки/тоста).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Все кнопки переписаны в конкретные глаголы (убраны «ОК», «Да», «Отправить» там, где нужен точный смысл).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Каждая ошибка отвечает на три вопроса: что случилось, почему и как исправить.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Вычищен канцелярит, пассивный залог и двойные отрицания; длина текстов сокращена на 25–40%.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Минимум 2 кнопки и 1 карточка проверены псевдо-переводом (+35% длины текста) на отсутствие обрезаний и наложений.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Составлен мини-глоссарий из 5 терминов продукта (единое название каждой сущности на всех экранах).</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice14">Открыть конспект для редактуры «Было → Стало»</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-14">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 14</div>
            <div class="widget-subtitle">Проверьте вкус к ясным UX-текстам, тону и локализации</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset14">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer14"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       1. Interactive UX Copy Editor (Before -> After, 5 cases)
       ====================================================================== */
    const copyCases14 = {
      delete: {
        label: 'Диалог удаления проекта',
        before: {
          title: 'Подтверждение действия',
          body: 'Вы действительно уверены, что хотите осуществить удаление данного проекта? Все данные будут безвозвратно утеряны.',
          btnSecondary: 'Нет',
          btnPrimary: 'Да',
          words: 19,
          clarity: 'Низкая',
          issues: [
            '«Подтверждение действия» — пустой заголовок, ничего не говорит о последствии.',
            'Канцелярит: «осуществить удаление данного проекта».',
            'Кнопки «Да / Нет» заставляют перечитывать вопрос, чтобы не ошибиться.'
          ]
        },
        after: {
          title: 'Удалить проект «Редизайн 2026»?',
          body: 'Макеты, комментарии и история версий исчезнут у всех 4 участников. Восстановить их не получится.',
          btnSecondary: 'Оставить',
          btnPrimary: 'Удалить навсегда',
          primaryDanger: true,
          words: 15,
          clarity: 'Мгновенная',
          notes: 'В заголовке назван конкретный объект, описан радиус последствий (4 участника), а кнопки-глаголы исключают случайный клик.'
        }
      },
      payment: {
        label: 'Ошибка при оплате',
        before: {
          title: 'Ошибка проведения транзакции #402',
          body: 'В процессе выполнения операции произошёл сбой. Оплата не была осуществлена. Пожалуйста, повторите попытку позже.',
          btnSecondary: 'Закрыть',
          btnPrimary: 'ОК',
          words: 17,
          clarity: 'Тупик',
          issues: [
            'Технический код #402 и пассивный залог «не была осуществлена».',
            'Нет причины сбоя и нет ответа на главный страх: списались ли деньги?',
            'Кнопка «ОК» не предлагает реального выхода — клиент уходит к конкуренту.'
          ]
        },
        after: {
          title: 'Банк отклонил оплату',
          body: 'На карте •• 4821 не хватает средств или стоит лимит на онлайн-покупки. Деньги не списались.',
          btnSecondary: 'Выбрать другую карту',
          btnPrimary: 'Попробовать снова',
          words: 17,
          clarity: 'Высокая',
          notes: 'Снята главная тревога («деньги не списались»), названа вероятная причина и сразу даны два рабочих пути завершения покупки.'
        }
      },
      empty: {
        label: 'Пустой экран списка задач',
        before: {
          title: 'Список пуст',
          body: 'На данный момент активные задачи в текущем разделе отсутствуют.',
          btnSecondary: '',
          btnPrimary: 'Обновить',
          words: 11,
          clarity: 'Сухо',
          issues: [
            'Канцелярское «на данный момент… отсутствуют».',
            'Кнопка «Обновить» на пустом новом аккаунте бесполезна — задачи сами не появятся.'
          ]
        },
        after: {
          title: 'Задач пока нет',
          body: 'Создайте первую задачу для спринта или импортируйте готовый список из CSV.',
          btnSecondary: 'Импорт CSV',
          btnPrimary: 'Создать задачу',
          words: 13,
          clarity: 'Высокая',
          notes: 'Короткий человеческий заголовок и два конкретных способа наполнить экран за 10 секунд.'
        }
      },
      form: {
        label: 'Ошибка в поле пароля',
        before: {
          title: 'Некорректный формат ввода',
          body: 'Введённое вами значение не соответствует требованиям политики безопасности системы.',
          btnSecondary: '',
          btnPrimary: 'Понятно',
          words: 13,
          clarity: 'Раздражает',
          issues: [
            'Обвинительная интонация «введённое вами значение».',
            'Ни слова о том, какие именно требования нарушены — человек вынужден гадать.'
          ]
        },
        after: {
          title: 'Пароль слишком короткий',
          body: 'Добавьте ещё минимум 2 символа и хотя бы одну цифру, например «Весна2026».',
          btnSecondary: '',
          btnPrimary: 'Сгенерировать надёжный',
          words: 14,
          clarity: 'Мгновенная',
          notes: 'Точно указано, чего не хватает прямо сейчас, дан живой пример и кнопка быстрого решения.'
        }
      },
      push: {
        label: 'Запрос доступа к уведомлениям',
        before: {
          title: 'Разрешить push-уведомления?',
          body: 'Приложение запрашивает разрешение на отправку системных и информационных уведомлений на ваше устройство.',
          btnSecondary: 'Запретить',
          btnPrimary: 'Разрешить',
          words: 15,
          clarity: 'Отказ ~75%',
          issues: [
            'Системный жаргон «информационных уведомлений» звучит как обещание спама.',
            'Не объяснена польза для самого человека, поэтому большинство сразу жмёт «Запретить».'
          ]
        },
        after: {
          title: 'Сообщим, когда курьер будет рядом',
          body: 'Пришлём только статус заказа и звонок за 10 минут до приезда. Без рекламы — отключить можно в любой момент.',
          btnSecondary: 'Не сейчас',
          btnPrimary: 'Включить уведомления',
          words: 22,
          clarity: 'Согласие ~60%',
          notes: 'Пре-промпт объясняет конкретную пользу и снимает страх спама; кнопка «Не сейчас» не сжигает системное разрешение iOS/Android навсегда.'
        }
      }
    };

    const copyState = { curCase: 'delete', ver: 'before', inspect: false };
    const copyCanvas = rootEl.querySelector('#copyPreviewCanvas14');
    const copyMetrics = rootEl.querySelector('#copyMetrics14');
    const copyNotes = rootEl.querySelector('#copyNotes14');
    const copyInspectBtn = rootEl.querySelector('#copyInspectBtn14');
    const copyCaseBtns = rootEl.querySelectorAll('#copyCaseTabs14 [data-case]');
    const copyVerBtns = rootEl.querySelectorAll('#copyVersionToggle14 [data-ver]');

    function renderCopyLab() {
      if (!copyCanvas) return;
      const item = copyCases14[copyState.curCase];
      const data = item[copyState.ver];
      const isBefore = copyState.ver === 'before';

      const highlightBox = copyState.inspect
        ? isBefore
          ? 'outline:2px dashed var(--rose); outline-offset:3px;'
          : 'outline:2px dashed var(--emerald); outline-offset:3px;'
        : '';

      copyCanvas.innerHTML = `
        <div style="max-width:440px; margin:0 auto; background:var(--surface); border:1px solid ${isBefore ? 'var(--border-strong)' : 'var(--emerald-border)'}; border-radius:14px; padding:20px; box-shadow:var(--shadow-sm);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="badge ${isBefore ? 'badge-rose' : 'badge-emerald'}">${isBefore ? 'Было' : 'Стало'} · ${item.label}</span>
          </div>
          <div style="${highlightBox} border-radius:6px; padding:2px 4px; margin-bottom:8px;">
            <div style="font-size:16.5px; font-weight:750; color:var(--text);">${data.title}</div>
          </div>
          <div style="${highlightBox} border-radius:6px; padding:2px 4px; margin-bottom:16px; font-size:13.5px; color:var(--text-secondary); line-height:1.55;">
            ${data.body}
          </div>
          <div style="display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap;">
            ${data.btnSecondary ? `<button type="button" class="btn btn-sm btn-secondary" style="cursor:default;">${data.btnSecondary}</button>` : ''}
            <button type="button" class="btn btn-sm ${data.primaryDanger ? '' : 'btn-primary'}" style="cursor:default; ${data.primaryDanger ? 'background:var(--rose); color:#fff;' : ''}">${data.btnPrimary}</button>
          </div>
        </div>
      `;

      if (copyMetrics) {
        copyMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Слов в сообщении</div><div class="metric-card-val">${data.words}</div><div class="metric-card-sub">Коротко и по делу</div></div>
          <div class="metric-card"><div class="metric-card-label">Ясность действия</div><div class="metric-card-val" style="font-size:16px; color:${isBefore ? 'var(--rose)' : 'var(--emerald)'};">${data.clarity}</div><div class="metric-card-sub">${isBefore ? 'Требует перечитывать' : 'Понятно за 1 секунду'}</div></div>
          <div class="metric-card"><div class="metric-card-label">Главная кнопка</div><div class="metric-card-val" style="font-size:14.5px;">«${data.btnPrimary}»</div><div class="metric-card-sub">${isBefore ? 'Абстрактный ярлык' : 'Точный глагол'}</div></div>
        `;
      }

      if (copyNotes) {
        copyNotes.style.borderLeftColor = isBefore ? 'var(--rose)' : 'var(--emerald)';
        if (isBefore) {
          copyNotes.innerHTML = `<strong>Что мешает пользователю:</strong><ul style="margin:6px 0 0; padding-left:18px;">${data.issues
            .map((x) => `<li style="margin-bottom:4px;">${x}</li>`)
            .join('')}</ul>`;
        } else {
          copyNotes.innerHTML = `<strong>Почему «Стало» работает:</strong> ${data.notes}`;
        }
      }
    }

    copyCaseBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        copyState.curCase = btn.dataset.case;
        copyCaseBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCopyLab();
      });
    });

    copyVerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        copyState.ver = btn.dataset.ver;
        copyVerBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCopyLab();
      });
    });

    if (copyInspectBtn) {
      copyInspectBtn.addEventListener('click', () => {
        copyState.inspect = !copyState.inspect;
        copyInspectBtn.classList.toggle('active', copyState.inspect);
        copyInspectBtn.textContent = copyState.inspect ? 'Разбор: вкл' : 'Разбор: выкл';
        renderCopyLab();
      });
    }

    renderCopyLab();

    /* ======================================================================
       2. Localization (i18n) & RTL Layout Stress Simulator
       ====================================================================== */
    function pluralRu(n) {
      const m10 = n % 10;
      const m100 = n % 100;
      if (n === 0) return 'Нет товаров';
      if (m10 === 1 && m100 !== 11) return `${n} товар`;
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} товара`;
      return `${n} товаров`;
    }
    function pluralEn(n) {
      if (n === 0) return 'No items';
      return n === 1 ? '1 item' : `${n} items`;
    }
    function pluralDe(n) {
      if (n === 0) return 'Keine Artikel';
      return n === 1 ? '1 Artikel' : `${n} Artikel`;
    }
    function pluralAr(n) {
      if (n === 0) return 'لا توجد منتجات';
      if (n === 1) return 'منتج واحد';
      if (n === 2) return 'منتجان';
      if (n >= 3 && n <= 10) return `${n} منتجات`;
      return `${n} منتجاً`;
    }

    const i18nLocales = {
      ru: {
        dir: 'ltr',
        badge: 'В пути',
        title: 'Оформление доставки',
        date: '14 марта 2026',
        price: '12 490 ₽',
        btnPrimary: 'Подтвердить заказ',
        btnSecondary: 'Настройки приватности',
        expansion: '+18%',
        pluralForms: '3 формы (1 / 2 / 5)',
        pluralFn: pluralRu,
        note: 'Русский длиннее английского в среднем на 15–25% и требует 3 формы множественного числа (1 товар / 2 товара / 5 товаров).'
      },
      en: {
        dir: 'ltr',
        badge: 'In transit',
        title: 'Delivery checkout',
        date: 'Mar 14, 2026',
        price: '$139.00',
        btnPrimary: 'Confirm order',
        btnSecondary: 'Privacy settings',
        expansion: 'База (0%)',
        pluralForms: '2 формы (1 / other)',
        pluralFn: pluralEn,
        note: 'Английский — самый компактный из популярных языков. Если проектировать кнопки впритык по английскому макету, почти все остальные языки сломают вёрстку.'
      },
      de: {
        dir: 'ltr',
        badge: 'Unterwegs',
        title: 'Versandbestätigung',
        date: '14. März 2026',
        price: '129,00 €',
        btnPrimary: 'Zahlungspflichtig bestellen',
        btnSecondary: 'Datenschutzeinstellungen',
        expansion: '+35–42%',
        pluralForms: '2 формы (1 / other)',
        pluralFn: pluralDe,
        note: 'Немецкие составные слова без пробелов (Datenschutzeinstellungen, Zahlungspflichtig bestellen) на 35–40% длиннее английских. В жёсткой кнопке текст вылезает наружу — спасает только гибкая ширина, перенос и запас 30%+.'
      },
      ar: {
        dir: 'rtl',
        badge: 'في الطريق',
        title: 'تأكيد توصيل الطلب',
        date: '١٤ مارس ٢٠٢٦',
        price: '520 ر.س',
        btnPrimary: 'تأكيد الطلب الآن',
        btnSecondary: 'إعدادات الخصوصية',
        expansion: '+10% · RTL',
        pluralForms: '6 форм (0/1/2/3–10/11+)',
        pluralFn: pluralAr,
        note: 'Арабский читается справа налево (RTL). Хрупкая вёрстка с жёсткими left/right оставляет стрелки и выравнивание в обратную сторону. В готовой к i18n вёрстке направление задаётся через dir="rtl" и логические свойства CSS (inline-start / inline-end).'
      }
    };

    const i18nState = { lang: 'ru', layout: 'fragile', count: 2 };
    const i18nCanvas = rootEl.querySelector('#i18nCanvas14');
    const i18nMetrics = rootEl.querySelector('#i18nMetrics14');
    const i18nVerdict = rootEl.querySelector('#i18nVerdict14');
    const i18nCountRange = rootEl.querySelector('#i18nCountRange14');
    const i18nCountVal = rootEl.querySelector('#i18nCountVal14');
    const i18nLangBtns = rootEl.querySelectorAll('#i18nLangGroup14 [data-lang]');
    const i18nLayoutBtns = rootEl.querySelectorAll('#i18nLayoutGroup14 [data-layout]');

    function renderI18nLab() {
      if (!i18nCanvas) return;
      const loc = i18nLocales[i18nState.lang];
      const isFragile = i18nState.layout === 'fragile';
      const isRtl = loc.dir === 'rtl';
      const effectiveDir = isFragile ? 'ltr' : loc.dir;
      const countText = loc.pluralFn(i18nState.count);
      const arrow = !isFragile && isRtl ? '←' : '→';

      const cardWidth = isFragile ? '310px' : '380px';
      const btnRowStyle = isFragile
        ? 'display:flex; gap:8px; overflow:visible;'
        : 'display:flex; flex-wrap:wrap; gap:8px;';
      const fragileBtnStyle = isFragile
        ? 'width:130px; flex-shrink:0; white-space:nowrap; overflow:hidden; text-overflow:clip; border:1px solid var(--rose);'
        : 'flex:1 1 auto; min-width:120px; white-space:normal; line-height:1.25;';

      const overflowWarning =
        isFragile && (i18nState.lang === 'de' || i18nState.lang === 'ru')
          ? `<div style="margin-top:10px; font-size:12px; color:var(--rose); font-weight:650;">⚠ Кнопки фиксированной ширины 130px обрезали текст! Переключите на «Готовая к i18n».</div>`
          : isFragile && isRtl
          ? `<div style="margin-top:10px; font-size:12px; color:var(--rose); font-weight:650;">⚠ Направление dir="ltr" сломало арабский интерфейс: заголовок, стрелка и кнопки прилипли к левому краю!</div>`
          : '';

      i18nCanvas.innerHTML = `
        <div dir="${effectiveDir}" style="max-width:${cardWidth}; margin:0 auto; background:var(--surface); border:1px solid ${isFragile && i18nState.lang !== 'en' ? 'var(--rose-border)' : 'var(--border)'}; border-radius:12px; padding:16px; box-shadow:var(--shadow-sm); text-align:${effectiveDir === 'rtl' ? 'right' : 'left'};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <strong style="font-size:15px;">${loc.title}</strong>
            <span class="badge badge-emerald">${loc.badge}</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid var(--border); font-size:13px; color:var(--text-secondary);">
            <span>${countText} · ${loc.date}</span>
            <strong class="mono" style="font-size:15px; color:var(--text);">${loc.price}</strong>
          </div>
          <div style="${btnRowStyle}">
            <button type="button" class="btn btn-sm btn-secondary" style="cursor:default; ${fragileBtnStyle}">${loc.btnSecondary}</button>
            <button type="button" class="btn btn-sm btn-primary" style="cursor:default; ${fragileBtnStyle}">${loc.btnPrimary} ${arrow}</button>
          </div>
          ${overflowWarning}
        </div>
      `;

      if (i18nMetrics) {
        i18nMetrics.innerHTML = `
          <div class="metric-card"><div class="metric-card-label">Прирост длины к EN</div><div class="metric-card-val" style="color:${i18nState.lang === 'de' ? 'var(--amber)' : 'var(--accent)'};">${loc.expansion}</div><div class="metric-card-sub">Запас ширины контейнера</div></div>
          <div class="metric-card"><div class="metric-card-label">Плюрализация (${i18nState.count})</div><div class="metric-card-val" style="font-size:15px;">${countText}</div><div class="metric-card-sub">${loc.pluralForms}</div></div>
          <div class="metric-card"><div class="metric-card-label">Направление потока</div><div class="metric-card-val">${loc.dir.toUpperCase()}</div><div class="metric-card-sub">${isFragile ? 'Жёсткие left/right' : 'CSS logical properties'}</div></div>
        `;
      }

      if (i18nVerdict) {
        i18nVerdict.style.borderLeftColor = isFragile && i18nState.lang !== 'en' ? 'var(--rose)' : 'var(--emerald)';
        i18nVerdict.innerHTML = `<strong>Наблюдение (${i18nState.lang.toUpperCase()}):</strong> ${loc.note}`;
      }
    }

    i18nLangBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        i18nState.lang = btn.dataset.lang;
        i18nLangBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderI18nLab();
      });
    });

    i18nLayoutBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        i18nState.layout = btn.dataset.layout;
        i18nLayoutBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderI18nLab();
      });
    });

    if (i18nCountRange) {
      i18nCountRange.addEventListener('input', (e) => {
        i18nState.count = Number(e.target.value);
        if (i18nCountVal) i18nCountVal.textContent = String(i18nState.count);
        renderI18nLab();
      });
    }

    renderI18nLab();

    /* ======================================================================
       3. Helpers & Quiz
       ====================================================================== */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    const openNotesBtn = rootEl.querySelector('#openNotesFromPractice14');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer14'),
      rootEl.querySelector('#quizReset14'),
      [
        {
          q: '1. В окне отмены подписки написано: «Отменить ежемесячное продление?» и две кнопки «Отмена» и «ОК». Почему пользователи постоянно путаются?',
          options: [
            'Слишком крупный шрифт',
            'Слово «Отмена» конфликтует с глаголом «Отменить» в вопросе — непонятно, какая кнопка отменяет подписку, а какая закрывает окно',
            'В диалогах нельзя использовать две кнопки',
            'Нужно перевести кнопки на английский'
          ],
          answer: 1,
          explanation: 'Конкретные глаголы «Оставить подписку» и «Отменить подписку» полностью снимают двусмысленность даже без чтения основного текста.'
        },
        {
          q: '2. Какие три части должна содержать полезная ошибка платежа или формы?',
          options: [
            'Код HTTP, стек вызовов и контакт системного администратора',
            'Извинение, шутку для разрядки и кнопку «ОК»',
            'Что случилось + почему это произошло + как пользователю исправить ситуацию',
            'Только красный восклицательный знак'
          ],
          answer: 2,
          explanation: 'Трёхчастная формула даёт ясность, снимает тревогу и сразу переводит человека к действию.'
        },
        {
          q: '3. У бренда дружелюбный и лёгкий голос (Voice). Как должен измениться тон (Tone) на экране, где у клиента завис крупный банковский перевод?',
          options: [
            'Остаться максимально шутливым со смайликами, чтобы сохранить брендбук',
            'Стать прямым, спокойным и уважительным без шуток: объяснить статус денег и дать чёткий план действий',
            'Перейти на сухой юридический канцелярит с номерами статей',
            'Скрыть текст и оставить только номер телефона'
          ],
          answer: 1,
          explanation: 'Голос бренда остаётся прежним, но тон всегда подстраивается под стресс и ставки текущей ситуации.'
        },
        {
          q: '4. При локализации приложения с английского на немецкий кнопки перестали вмещать подписи. Какой запас длины и какой принцип вёрстки закладывают заранее?',
          options: [
            'Запас 5% и фиксированная ширина кнопок в пикселях',
            'Запас 30–40% ширины, гибкий контейнер (Hug / flex-wrap) и проверка псевдо-локализацией на этапе Figma',
            'Уменьшение шрифта кнопки до 8px',
            'Сокращение немецких слов до первых трёх букв'
          ],
          answer: 1,
          explanation: 'Немецкие составные слова на 30–40% длиннее английских; Auto Layout с Hug/Wrap и Figma String Variables позволяют поймать переполнение до кода.'
        },
        {
          q: '5. Что нужно заложить в CSS и дизайн-токены, если продукт выходит на арабский рынок (RTL)?',
          options: [
            'Только выравнивание текста по центру',
            'Логические свойства (margin-inline-start/end вместо left/right), dir="rtl" и зеркалирование направленных иконок (стрелки вперёд/назад)',
            'Перевернуть логотип и фотографии товара',
            'Оставить интерфейс LTR, переведя только текст'
          ],
          answer: 1,
          explanation: 'Логические свойства CSS и корректное зеркалирование направленных стрелок автоматически адаптируют вёрстку под RTL без дублирования стилей.'
        },
        {
          q: '6. Почему нельзя собирать локализуемые фразы со счётчиками склейкой строк вроде "Выбрано " + n + " файлов"?',
          options: [
            'JavaScript не умеет складывать строки',
            'В русском 3 формы множественного числа (1 файл / 2 файла / 5 файлов), в арабском — 6, а в разных языках меняется ещё и порядок слов',
            'Строки станут слишком короткими',
            'Это замедляет загрузку шрифтов'
          ],
          answer: 1,
          explanation: 'Целые шаблоны формата ICU MessageFormat позволяют переводчикам задавать точные грамматические формы и естественный порядок слов для каждого языка.'
        }
      ]
    );
  }
};
