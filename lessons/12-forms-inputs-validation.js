window.UX_LESSONS['12-forms-inputs-validation'] = {
  lead: 'Форма — последний метр до оплаты, регистрации или заявки, и именно здесь продукты чаще всего теряют деньги. Разбираем, почему одна колонка быстрее двух, как работает валидация «reward early, punish late» и как без ошибок подбирать контролы под задачу.',
  html: `
    <section class="lesson-section">
      <h2 id="single-col-anatomy-12">Анатомия формы, которую доходят до конца</h2>
      <p>Люди не любят заполнять формы — это неизбежная плата за нужный результат. Каждое лишнее поле, непонятный формат или прыгающая подпись откусывают процент конверсии. В исследованиях Baymard Institute по чекаутам средняя форма содержит 12–14 полей, хотя реальная потребность бизнеса укладывается в 7–8.</p>
      <p>Пять базовых правил, которые закрывают 80% проблем в любой форме:</p>
      <ul>
        <li><strong>Одна колонка для линейного ввода:</strong> в двухколоночной форме взгляд мечется зигзагом, а люди пропускают правые поля. Исключение — тесно связанные микропары вроде «Срок действия / CVC» или «Дом / Квартира».</li>
        <li><strong>Постоянная подпись сверху, а не плейсхолдер внутри:</strong> как только пользователь ставит курсор, плейсхолдер исчезает, и человек забывает, нужно ли было вводить фамилию или код страны.</li>
        <li><strong>Подписывайте необязательные поля, а не обязательные:</strong> если 8 из 9 полей обязательны, не ставьте 8 красных звёздочек — напишите рядом с одним полем спокойное <em>«Промокод (необязательно)»</em>.</li>
        <li><strong>Помогайте браузеру и клавиатуре:</strong> HTML-атрибуты <code>autocomplete="email"</code>, <code>autocomplete="tel"</code>, <code>inputmode="numeric"</code> и <code>enterkeyhint="next"</code> экономят десятки нажатий на смартфоне.</li>
        <li><strong>Принимайте любой разумный формат:</strong> не заставляйте вводить телефон «строго без пробелов и скобок». Автоматически чистите лишние символы при вставке из буфера обмена.</li>
      </ul>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Поле ввода</th>
              <th>Правильный тип / inputmode</th>
              <th>autocomplete</th>
              <th>Что бесит пользователей</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Телефон</strong></td>
              <td><code>type="tel"</code></td>
              <td><code>tel</code></td>
              <td>Ломается при вставке «8 (999)...» вместо «+7».</td>
            </tr>
            <tr>
              <td><strong>Код из СМС</strong></td>
              <td><code>inputmode="numeric"</code></td>
              <td><code>one-time-code</code></td>
              <td>Четыре отдельных поля, куда нельзя вставить код из буфера.</td>
            </tr>
            <tr>
              <td><strong>Email</strong></td>
              <td><code>type="email"</code></td>
              <td><code>email</code></td>
              <td>Отклоняет адреса с <code>+</code> (<code>ivan+work@mail.ru</code>).</td>
            </tr>
            <tr>
              <td><strong>Номер карты</strong></td>
              <td><code>inputmode="numeric"</code></td>
              <td><code>cc-number</code></td>
              <td>Нет визуальной разбивки по 4 цифры (4276 3800 ...).</td>
            </tr>
            <tr>
              <td><strong>Сумма / индекс</strong></td>
              <td><code>inputmode="decimal"</code> / <code>numeric</code></td>
              <td><code>postal-code</code></td>
              <td>Использование <code>type="number"</code> со стрелками, которые случайно крутят скроллом мыши.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="validation-lab-12">Лаборатория: 3 режима валидации («Reward early, punish late»)</h2>
      <p>Самая частая жалоба в юзабилити-тестах форм — <strong>преждевременная ошибка</strong>. Человек успел набрать три буквы своего email <code>ale</code>, а поле уже вспыхнуло красным: «Неверный формат почты!». Мозг воспринимает это как крик под руку. Обратная крайность — молчать до самой кнопки «Отправить», заставляя пользователя искать ошибки по длинной анкете.</p>
      <p>Золотой стандарт — правило <strong>Reward early, punish late</strong> (хвали рано, наказывай поздно): пока человек впервые печатает в поле, система не мешает; если он ушёл из поля (<code>blur</code>) с ошибкой — спокойно объясняет, что исправить; а как только он начал чинить ошибку — <strong>убирает красный цвет и подтверждает успех мгновенно</strong>, не дожидаясь нового ухода фокуса.</p>
      <p>Протестируйте все три режима на одной живой форме ниже — начните печатать в поле Email и Пароль, потом переключите режим и почувствуйте разницу руками.</p>

      <div class="widget-card" id="valLabWidget12">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живая форма: сравнение стратегий валидации</div>
            <div class="widget-subtitle">Попробуйте ввести Email, телефон и пароль в каждом из трёх режимов</div>
          </div>
          <div class="pill-toggle-group" id="valModeGroup12">
            <button type="button" class="pill-toggle" data-vmode="aggressive">Агрессивная (с 1-го символа)</button>
            <button type="button" class="pill-toggle active" data-vmode="smart">Reward early, punish late</button>
            <button type="button" class="pill-toggle" data-vmode="submit">Только после Submit</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <form id="demoForm12" novalidate style="max-width:440px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:20px; box-shadow:var(--shadow-sm);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
                <strong style="font-size:15.5px;">Регистрация рабочего аккаунта</strong>
                <span class="badge badge-accent" id="valModeTag12">Smart UX</span>
              </div>

              <div id="valSummary12" style="display:none; margin-bottom:14px; padding:10px 12px; border-radius:8px; background:var(--rose-soft); border:1px solid var(--rose-border); color:var(--rose); font-size:12.5px;"></div>

              <!-- Email -->
              <div style="margin-bottom:13px;">
                <label for="fEmail12" style="display:block; font-size:13px; font-weight:650; margin-bottom:4px;">Рабочий email</label>
                <input id="fEmail12" type="email" autocomplete="email" placeholder="name@company.ru" style="width:100%; height:40px; padding:0 12px; border-radius:8px; border:1.5px solid var(--border-strong); background:var(--bg); color:var(--text); font-size:14px;" />
                <div id="fEmailMsg12" style="font-size:12px; margin-top:4px; min-height:17px;"></div>
              </div>

              <!-- Phone -->
              <div style="margin-bottom:13px;">
                <label for="fPhone12" style="display:block; font-size:13px; font-weight:650; margin-bottom:4px;">Телефон для подтверждения</label>
                <input id="fPhone12" type="tel" inputmode="tel" placeholder="+7 999 123-45-67" style="width:100%; height:40px; padding:0 12px; border-radius:8px; border:1.5px solid var(--border-strong); background:var(--bg); color:var(--text); font-size:14px;" />
                <div id="fPhoneMsg12" style="font-size:12px; margin-top:4px; min-height:17px; color:var(--text-muted);">Можно вставить в любом формате — пробелы и скобки уберём сами</div>
              </div>

              <!-- Password -->
              <div style="margin-bottom:13px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <label for="fPass12" style="font-size:13px; font-weight:650;">Пароль</label>
                  <button type="button" id="fPassToggle12" style="border:none; background:transparent; color:var(--accent); font-size:12px; font-weight:600; cursor:pointer; padding:0;">Показать</button>
                </div>
                <input id="fPass12" type="password" placeholder="Минимум 8 символов и 1 цифра" style="width:100%; height:40px; padding:0 12px; border-radius:8px; border:1.5px solid var(--border-strong); background:var(--bg); color:var(--text); font-size:14px;" />
                <div id="fPassRules12" style="display:flex; gap:10px; flex-wrap:wrap; font-size:11.5px; margin-top:5px; color:var(--text-muted);">
                  <span id="ruleLen12">○ 8+ символов</span>
                  <span id="ruleDigit12">○ Хотя бы 1 цифра</span>
                </div>
                <div id="fPassMsg12" style="font-size:12px; margin-top:3px; min-height:17px;"></div>
              </div>

              <!-- Optional promo -->
              <div style="margin-bottom:16px;">
                <label for="fPromo12" style="display:block; font-size:13px; font-weight:650; margin-bottom:4px;">Промокод <span style="font-weight:400; color:var(--text-muted);">(необязательно)</span></label>
                <input id="fPromo12" type="text" placeholder="Например, DESIGN26" style="width:100%; height:40px; padding:0 12px; border-radius:8px; border:1.5px solid var(--border-strong); background:var(--bg); color:var(--text); font-size:14px;" />
              </div>

              <div style="display:flex; gap:8px;">
                <button type="submit" class="btn btn-primary" style="flex:1;">Создать аккаунт</button>
                <button type="button" class="btn btn-secondary" id="fResetBtn12">Очистить</button>
              </div>
            </form>
          </div>

          <div class="metrics-strip" id="valMetrics12"></div>
          <div class="level-verdict" id="valVerdict12"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="control-picker-lab-12">Лаборатория: подбор правильного UI-контрола</h2>
      <p>Неудачный выбор контрола замедляет заполнение формы в два раза. Классический антипаттерн — прятать два варианта («Физическое лицо» / «Юридическое лицо») в выпадающий список Select: вместо одного клика человек тратит два, и до открытия списка вообще не видит альтернатив. Или другая крайность — ставить Switch (тумблер) внутрь формы с кнопкой «Сохранить», хотя Switch по ментальной модели iOS и веба должен применяться мгновенно.</p>
      <p>Задайте характеристики вашего выбора ниже и посмотрите рекомендованный контрол в действии.</p>

      <div class="widget-card" id="ctrlPickerWidget12">
        <div class="widget-header">
          <div>
            <div class="widget-title">Мастер выбора UI-контрола под задачу</div>
            <div class="widget-subtitle">Ответьте на 3 вопроса — получите живой компонент и список частых ошибок</div>
          </div>
          <span class="badge badge-emerald" id="cpResultBadge12">Radio Group</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Тип выбора</span></div>
              <div class="pill-toggle-group" id="cpType12">
                <button type="button" class="pill-toggle active" data-val="single">Один вариант</button>
                <button type="button" class="pill-toggle" data-val="multi">Несколько</button>
                <button type="button" class="pill-toggle" data-val="bool">Вкл / Выкл</button>
              </div>
            </div>
            <div class="control-group" id="cpCountWrap12">
              <div class="control-label"><span>Количество опций</span></div>
              <div class="pill-toggle-group" id="cpCount12">
                <button type="button" class="pill-toggle active" data-val="small">2–4</button>
                <button type="button" class="pill-toggle" data-val="medium">5–12</button>
                <button type="button" class="pill-toggle" data-val="large">15+ (список)</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label"><span>Когда применяется?</span></div>
              <div class="pill-toggle-group" id="cpTiming12">
                <button type="button" class="pill-toggle active" data-val="submit">По кнопке «Сохранить»</button>
                <button type="button" class="pill-toggle" data-val="instant">Мгновенно без кнопки</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas" id="cpPreviewCanvas12"></div>
          <div class="level-verdict" id="cpExplain12"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="wizards-checkout-12">Многошаговые формы (визарды) и чекаут без потерь</h2>
      <p>Разбивать форму на шаги имеет смысл не ради красоты, а когда на одном экране собирается больше 8–10 разнородных полей или последующие вопросы зависят от предыдущего ответа (например, доставка курьером против самовывоза). В короткой форме из 4 полей визард только добавляет лишние клики.</p>

      <div class="accordion" id="checkoutAccordion12">
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>1. Гостевой чекаут против принудительной регистрации</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Около 24% покупателей бросают корзину, если магазин требует создать аккаунт и придумать пароль до оплаты. Позволяйте оформить заказ по телефону или почте без пароля, а на экране «Спасибо за заказ» предлагайте в один клик сохранить профиль для отслеживания доставки.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Скрытое поле промокода вместо громкого инпута</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Огромное пустое поле «Введите промокод» на самом видном месте чекаута заставляет 30% клиентов уйти в поисковик за скидкой — и часть из них не возвращается. Прячьте поле под аккуратную ссылку «У меня есть промокод», которая раскрывает инпут по клику.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Сохранение черновика и резюме заказа на каждом шаге</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            В B2B-заявках, страховках и кредитах пользователь часто отвлекается искать скан паспорта или ИНН. Сохраняйте черновик автоматически в <code>localStorage</code> или на сервере, а в чекауте всегда держите на виду итоговую сумму вместе с доставкой — скрытая стоимость доставки на последнем шаге остаётся причиной №1 брошенных корзин.
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Запрет на отключение кнопки Submit без объяснения</span>
            <svg class="accordion-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            Серая неактивная кнопка «Продолжить» (<code>disabled</code>) часто ставит человека в тупик: он смотрит на длинную форму и не понимает, какое именно поле забыл заполнить. В большинстве форм лучше оставлять кнопку активной, а при клике с незаполненными полями плавно прокручивать к первой ошибке и фокусировать курсор прямо в неё.
          </div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Чек-ин с разработкой в 2026: HTML5, Passkeys и WebAuthn</div>
        <p>В формах входа и оплаты в 2026 году всё больше трафика уходит от ручного ввода к <strong>Passkeys</strong> (Face ID / Touch ID), <strong>Apple Pay / Google Pay / СБП</strong> и автоподстановке СМС-кода. Лучшая форма — та, где половину полей пользователь вообще не печатает руками.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-12">Практическое задание: редизайн проблемной формы</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 12 · 35–45 минут</div>
        <h3 style="margin-top:0;">Перепроектируйте сложную форму доставки или заявки</h3>
        <p>Найдите длинную неудобную форму на реальном сайте (доставка, запись к врачу, анкета на кредит или B2B-заявка) и соберите её чистую одноколоночную версию со спецификацией валидации.</p>
        <ul class="checklist" data-checklist-id="l12-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Проведён аудит полей: убраны минимум 2 лишних поля (или объединены «Имя + Фамилия», убрано дублирование пароля).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Перестроена вёрстка в одну колонку с постоянными подписями сверху и пометкой «(необязательно)» вместо лишних звёздочек.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Проверен каждый контрол: 2–4 варианта вынесены из Select в Radio / Segmented Control, а списки 15+ получили поиск (Combobox).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Для каждого поля прописаны <code>inputmode</code>, <code>autocomplete</code> и поведение при вставке из буфера.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описаны конкретные тексты ошибок (что не так + как исправить) и правило «reward early, punish late».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Добавлен ясный итог перед отправкой и сохранена активная кнопка Submit с фокусом на первую ошибку.</span></li>
        </ul>
        <button type="button" class="btn btn-sm btn-primary" id="openNotesFromPractice12">Открыть конспект для спецификации</button>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-12">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 12</div>
            <div class="widget-subtitle">Проверьте навык проектирования форм, валидации и контролов</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset12">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer12"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* ======================================================================
       1. Live Form Validation Modes Simulator
       ====================================================================== */
    const valState = {
      mode: 'smart', // 'aggressive' | 'smart' | 'submit'
      touched: { email: false, phone: false, pass: false },
      erroredOnce: { email: false, phone: false, pass: false },
      submitted: false,
      falseAlarms: 0,
      lastAlarmKey: ''
    };

    const formEl = rootEl.querySelector('#demoForm12');
    const emailInput = rootEl.querySelector('#fEmail12');
    const phoneInput = rootEl.querySelector('#fPhone12');
    const passInput = rootEl.querySelector('#fPass12');
    const promoInput = rootEl.querySelector('#fPromo12');
    const emailMsg = rootEl.querySelector('#fEmailMsg12');
    const phoneMsg = rootEl.querySelector('#fPhoneMsg12');
    const passMsg = rootEl.querySelector('#fPassMsg12');
    const ruleLen = rootEl.querySelector('#ruleLen12');
    const ruleDigit = rootEl.querySelector('#ruleDigit12');
    const passToggle = rootEl.querySelector('#fPassToggle12');
    const resetBtn12 = rootEl.querySelector('#fResetBtn12');
    const summaryEl = rootEl.querySelector('#valSummary12');
    const modeTag12 = rootEl.querySelector('#valModeTag12');
    const valMetrics = rootEl.querySelector('#valMetrics12');
    const valVerdict = rootEl.querySelector('#valVerdict12');
    const valModeBtns = rootEl.querySelectorAll('#valModeGroup12 [data-vmode]');

    function checkEmail(v) {
      const s = v.trim();
      if (!s) return { ok: false, msg: 'Укажите рабочий email — пришлём туда ссылку входа.' };
      if (!s.includes('@')) return { ok: false, msg: 'В адресе не хватает символа @ (например, ivan@company.ru).' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return { ok: false, msg: 'Проверьте домен после @ (например, .ru или .com).' };
      return { ok: true, msg: '✓ Отличный адрес' };
    }

    function formatPhone(raw) {
      let digits = raw.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (digits.length > 0 && !digits.startsWith('7')) digits = '7' + digits;
      digits = digits.slice(0, 11);
      if (!digits) return '';
      let out = '+7';
      if (digits.length > 1) out += ' ' + digits.slice(1, 4);
      if (digits.length > 4) out += ' ' + digits.slice(4, 7);
      if (digits.length > 7) out += '-' + digits.slice(7, 9);
      if (digits.length > 9) out += '-' + digits.slice(9, 11);
      return out;
    }

    function checkPhone(v) {
      const digits = v.replace(/\D/g, '');
      if (!digits) return { ok: false, msg: 'Введите номер мобильного для кода подтверждения.' };
      if (digits.length < 11) return { ok: false, msg: `Не хватает ${11 - digits.length} цифр до полного номера.` };
      return { ok: true, msg: '✓ Формат номера верный' };
    }

    function checkPass(v) {
      const hasLen = v.length >= 8;
      const hasDig = /\d/.test(v);
      if (!v) return { ok: false, hasLen, hasDig, msg: 'Придумайте пароль от 8 символов с цифрой.' };
      if (!hasLen && !hasDig) return { ok: false, hasLen, hasDig, msg: 'Добавьте ещё символов (минимум 8) и хотя бы одну цифру.' };
      if (!hasLen) return { ok: false, hasLen, hasDig, msg: `Нужно ещё ${8 - v.length} симв. до минимальной длины.` };
      if (!hasDig) return { ok: false, hasLen, hasDig, msg: 'Добавьте хотя бы одну цифру (0–9).' };
      return { ok: true, hasLen, hasDig, msg: '✓ Надёжный пароль' };
    }

    function applyFieldVisual(inputEl, msgEl, res, shouldShowError, shouldShowSuccess, defaultHint) {
      if (!inputEl || !msgEl) return;
      if (shouldShowError && !res.ok) {
        inputEl.style.borderColor = 'var(--rose)';
        msgEl.style.color = 'var(--rose)';
        msgEl.textContent = res.msg;
      } else if (shouldShowSuccess && res.ok) {
        inputEl.style.borderColor = 'var(--emerald)';
        msgEl.style.color = 'var(--emerald)';
        msgEl.textContent = res.msg;
      } else {
        inputEl.style.borderColor = 'var(--border-strong)';
        msgEl.style.color = 'var(--text-muted)';
        msgEl.textContent = defaultHint || '';
      }
    }

    function updateValidationUI(triggerField, isTyping) {
      if (!emailInput || !phoneInput || !passInput) return;
      const eRes = checkEmail(emailInput.value);
      const pRes = checkPhone(phoneInput.value);
      const pwRes = checkPass(passInput.value);

      if (ruleLen) {
        ruleLen.style.color = pwRes.hasLen ? 'var(--emerald)' : 'var(--text-muted)';
        ruleLen.textContent = (pwRes.hasLen ? '✓' : '○') + ' 8+ символов';
      }
      if (ruleDigit) {
        ruleDigit.style.color = pwRes.hasDig ? 'var(--emerald)' : 'var(--text-muted)';
        ruleDigit.textContent = (pwRes.hasDig ? '✓' : '○') + ' Хотя бы 1 цифра';
      }

      const fields = [
        { key: 'email', el: emailInput, msg: emailMsg, res: eRes, hint: '' },
        { key: 'phone', el: phoneInput, msg: phoneMsg, res: pRes, hint: 'Можно вставить в любом формате — пробелы и скобки уберём сами' },
        { key: 'pass', el: passInput, msg: passMsg, res: pwRes, hint: '' }
      ];

      fields.forEach((f) => {
        let showErr = false;
        let showOk = false;

        if (valState.mode === 'aggressive') {
          const hasInput = f.el.value.length > 0;
          showErr = hasInput || valState.submitted;
          showOk = hasInput && f.res.ok;
          if (isTyping && triggerField === f.key && hasInput && !f.res.ok) {
            const alarmKey = `${f.key}:${f.el.value.length}`;
            if (valState.lastAlarmKey !== alarmKey) {
              valState.falseAlarms += 1;
              valState.lastAlarmKey = alarmKey;
            }
          }
        } else if (valState.mode === 'smart') {
          if (valState.touched[f.key] || valState.submitted) {
            if (!f.res.ok) valState.erroredOnce[f.key] = true;
          }
          showErr = (valState.touched[f.key] || valState.submitted) && !f.res.ok;
          // Reward early: show green immediately once valid (either after error or as soon as valid while typing)
          showOk = f.res.ok && (f.el.value.length > 0);
        } else {
          // submit only
          showErr = valState.submitted && !f.res.ok;
          showOk = valState.submitted && f.res.ok;
        }

        applyFieldVisual(f.el, f.msg, f.res, showErr, showOk, f.hint);
      });

      const validCount = [eRes.ok, pRes.ok, pwRes.ok].filter(Boolean).length;

      if (modeTag12) {
        modeTag12.textContent =
          valState.mode === 'aggressive' ? 'Шумный (плохо)' : valState.mode === 'smart' ? 'Reward Early / Punish Late' : 'Только Submit';
        modeTag12.className =
          valState.mode === 'aggressive' ? 'badge badge-rose' : valState.mode === 'smart' ? 'badge badge-emerald' : 'badge badge-amber';
      }

      if (valMetrics) {
        valMetrics.innerHTML = `
          <div class="metric-card">
            <div class="metric-card-label">Валидных полей</div>
            <div class="metric-card-val" style="color:${validCount === 3 ? 'var(--emerald)' : 'var(--text)'};">${validCount} / 3</div>
            <div class="metric-card-sub">Обязательные поля формы</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Ложных красных тревог</div>
            <div class="metric-card-val" style="color:${valState.falseAlarms > 0 ? 'var(--rose)' : 'var(--emerald)'};">${valState.falseAlarms}</div>
            <div class="metric-card-sub">Крик на пользователя до конца ввода</div>
          </div>
          <div class="metric-card">
            <div class="metric-card-label">Снятие ошибки</div>
            <div class="metric-card-val" style="font-size:15px; color:${valState.mode === 'submit' ? 'var(--amber)' : 'var(--emerald)'};">${valState.mode === 'submit' ? 'Только при повторном Submit' : 'Мгновенно при исправлении'}</div>
            <div class="metric-card-sub">Скорость обратной связи</div>
          </div>
        `;
      }

      if (valVerdict) {
        if (valState.mode === 'aggressive') {
          valVerdict.style.borderLeftColor = 'var(--rose)';
          valVerdict.innerHTML =
            '<strong>Почему это раздражает:</strong> начните печатать свой email — форма орёт красным на первую же букву, хотя вы ещё не закончили. По замерам NN/g преждевременная валидация повышает стресс и увеличивает время заполнения.';
        } else if (valState.mode === 'smart') {
          valVerdict.style.borderLeftColor = 'var(--emerald)';
          valVerdict.innerHTML =
            '<strong>Эталонное поведение:</strong> при первом вводе система не мешает; если вы ушли из поля с ошибкой — мягко подсказывает; как только исправляете ошибку — зелёное подтверждение появляется сразу на лету.';
        } else {
          valVerdict.style.borderLeftColor = 'var(--amber)';
          valVerdict.innerHTML =
            '<strong>Плюсы и минусы:</strong> не мешает в процессе набора, поэтому допустимо для коротких форм из 2–3 полей. Но в длинных анкетах и при создании пароля человек узнаёт о проблеме слишком поздно.';
        }
      }
    }

    if (emailInput) {
      emailInput.addEventListener('input', () => updateValidationUI('email', true));
      emailInput.addEventListener('blur', () => {
        if (emailInput.value.length > 0) valState.touched.email = true;
        updateValidationUI('email', false);
      });
    }
    if (phoneInput) {
      phoneInput.addEventListener('input', () => {
        const formatted = formatPhone(phoneInput.value);
        phoneInput.value = formatted;
        updateValidationUI('phone', true);
      });
      phoneInput.addEventListener('blur', () => {
        if (phoneInput.value.length > 0) valState.touched.phone = true;
        updateValidationUI('phone', false);
      });
    }
    if (passInput) {
      passInput.addEventListener('input', () => updateValidationUI('pass', true));
      passInput.addEventListener('blur', () => {
        if (passInput.value.length > 0) valState.touched.pass = true;
        updateValidationUI('pass', false);
      });
    }
    if (passToggle && passInput) {
      passToggle.addEventListener('click', () => {
        const isPwd = passInput.type === 'password';
        passInput.type = isPwd ? 'text' : 'password';
        passToggle.textContent = isPwd ? 'Скрыть' : 'Показать';
      });
    }
    if (formEl) {
      formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        valState.submitted = true;
        valState.touched = { email: true, phone: true, pass: true };
        updateValidationUI(null, false);

        const errs = [];
        if (!checkEmail(emailInput.value).ok) errs.push({ el: emailInput, text: 'Рабочий email' });
        if (!checkPhone(phoneInput.value).ok) errs.push({ el: phoneInput, text: 'Телефон' });
        if (!checkPass(passInput.value).ok) errs.push({ el: passInput, text: 'Пароль' });

        if (errs.length > 0) {
          if (summaryEl) {
            summaryEl.style.display = 'block';
            summaryEl.innerHTML = `<strong>Проверьте ${errs.length} поля:</strong> ${errs.map((x) => x.text).join(', ')}. Фокус переведён в первое проблемное поле.`;
          }
          errs[0].el.focus();
        } else {
          if (summaryEl) {
            summaryEl.style.display = 'block';
            summaryEl.style.background = 'var(--emerald-soft)';
            summaryEl.style.borderColor = 'var(--emerald-border)';
            summaryEl.style.color = 'var(--emerald)';
            summaryEl.innerHTML = '<strong>Готово!</strong> Все 3 обязательных поля прошли проверку без единого тупика.';
          }
          helpers.showToast('Форма успешно отправлена!');
        }
      });
    }
    if (resetBtn12) {
      resetBtn12.addEventListener('click', () => {
        if (emailInput) emailInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (passInput) passInput.value = '';
        if (promoInput) promoInput.value = '';
        valState.touched = { email: false, phone: false, pass: false };
        valState.erroredOnce = { email: false, phone: false, pass: false };
        valState.submitted = false;
        valState.falseAlarms = 0;
        valState.lastAlarmKey = '';
        if (summaryEl) {
          summaryEl.style.display = 'none';
          summaryEl.style.background = 'var(--rose-soft)';
          summaryEl.style.borderColor = 'var(--rose-border)';
          summaryEl.style.color = 'var(--rose)';
        }
        updateValidationUI(null, false);
      });
    }

    valModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        valState.mode = btn.dataset.vmode;
        valState.falseAlarms = 0;
        valState.lastAlarmKey = '';
        valModeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        updateValidationUI(null, false);
      });
    });

    updateValidationUI(null, false);

    /* ======================================================================
       2. UI Control Picker Lab
       ====================================================================== */
    const cpState = { type: 'single', count: 'small', timing: 'submit' };
    const cpBadge = rootEl.querySelector('#cpResultBadge12');
    const cpCountWrap = rootEl.querySelector('#cpCountWrap12');
    const cpCanvas = rootEl.querySelector('#cpPreviewCanvas12');
    const cpExplain = rootEl.querySelector('#cpExplain12');

    function bindCpGroup(sel, key) {
      const grp = rootEl.querySelector(sel);
      if (!grp) return;
      grp.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          cpState[key] = btn.dataset.val;
          grp.querySelectorAll('.pill-toggle').forEach((b) => b.classList.toggle('active', b === btn));
          renderControlPicker();
        });
      });
    }

    function renderControlPicker() {
      if (!cpCanvas) return;
      const { type, count, timing } = cpState;
      if (cpCountWrap) cpCountWrap.style.opacity = type === 'bool' ? '0.4' : '1';

      let name = '';
      let why = '';
      let wrong = '';
      let preview = '';

      if (type === 'bool') {
        if (timing === 'instant') {
          name = 'Switch (тумблер)';
          why = 'Переключатель срабатывает как физический выключатель света: нажал — настройка сразу применилась без кнопки «Сохранить».';
          wrong = 'Не ставьте Switch в длинную анкету с кнопкой «Отправить» — там пользователь ждёт Checkbox.';
          preview = `
            <div style="max-width:380px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px; display:flex; align-items:center; justify-content:space-between; gap:12px;">
              <div>
                <div style="font-weight:700; font-size:14px;">Уведомления о доставке</div>
                <div style="font-size:12px; color:var(--text-muted);">Сохраняется сразу после клика</div>
              </div>
              <button type="button" id="cpLiveSwitch12" data-on="1" style="width:46px; height:26px; border-radius:999px; border:none; background:var(--emerald); position:relative; cursor:pointer; transition:background 0.15s;">
                <span style="position:absolute; top:3px; left:23px; width:20px; height:20px; border-radius:999px; background:#fff; transition:left 0.15s;"></span>
              </button>
            </div>
          `;
        } else {
          name = 'Checkbox (чекбокс)';
          why = 'Чекбокс — стандарт для булевых опций внутри форм, которые отправляются по кнопке «Сохранить» или «Оплатить».';
          wrong = 'Тумблер (Switch) рядом с кнопкой «Подтвердить» сбивает с толку: непонятно, сработало оно уже или нет.';
          preview = `
            <div style="max-width:380px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px;">
              <label style="display:flex; align-items:flex-start; gap:10px; cursor:pointer; font-size:13.5px;">
                <input type="checkbox" checked style="margin-top:3px; width:16px; height:16px; accent-color:var(--accent);" />
                <span><strong>Нужен закрывающий чек для бухгалтерии</strong><br/><span style="font-size:12px; color:var(--text-muted);">Применится при нажатии «Оформить заказ»</span></span>
              </label>
            </div>
          `;
        }
      } else if (type === 'single') {
        if (count === 'small' && timing === 'instant') {
          name = 'Segmented Control (переключатель сегментов)';
          why = 'Все 2–4 короткие опции видны сразу, переключаются в один клик и мгновенно меняют вид или тариф (как «Месяц / Год»).';
          wrong = 'Выпадающий Select для 2–3 опций прячет альтернативы и удваивает число кликов.';
          preview = `
            <div style="max-width:380px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px;">
              <div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:8px;">Период оплаты</div>
              <div id="cpLiveSeg12" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; padding:4px; border-radius:9px; background:var(--bg-subtle);">
                <button type="button" class="tab-btn active" data-seg="0">Месяц</button>
                <button type="button" class="tab-btn" data-seg="1">Квартал</button>
                <button type="button" class="tab-btn" data-seg="2">Год −20%</button>
              </div>
            </div>
          `;
        } else if (count === 'small') {
          name = 'Radio Group (радиокнопки / карточки выбора)';
          why = '2–4 варианта легко сканировать глазами сразу. Можно добавить короткое пояснение и цену прямо внутри каждой опции.';
          wrong = 'Select скрывает разницу в сроках и цене доставки — человек вынужден открывать меню и запоминать цифры.';
          preview = `
            <div style="max-width:400px; margin:0 auto; display:flex; flex-direction:column; gap:8px;">
              <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:9px; border:1.5px solid var(--accent); background:var(--surface); cursor:pointer;">
                <span style="display:flex; align-items:center; gap:9px; font-size:13.5px;"><input type="radio" name="cpRad12" checked style="accent-color:var(--accent);" /><span><strong>Курьером завтра</strong><br/><span style="font-size:12px; color:var(--text-muted);">Привезём с 10:00 до 18:00</span></span></span>
                <span class="mono" style="font-weight:700; font-size:13px;">350 ₽</span>
              </label>
              <label style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:9px; border:1px solid var(--border); background:var(--surface); cursor:pointer;">
                <span style="display:flex; align-items:center; gap:9px; font-size:13.5px;"><input type="radio" name="cpRad12" style="accent-color:var(--accent);" /><span><strong>Пункт выдачи</strong><br/><span style="font-size:12px; color:var(--text-muted);">Хранение 7 дней</span></span></span>
                <span class="mono" style="font-weight:700; font-size:13px; color:var(--emerald);">0 ₽</span>
              </label>
            </div>
          `;
        } else if (count === 'medium') {
          name = 'Select (выпадающий список)';
          why = 'Для 5–12 знакомых пользователю значений (часовой пояс, причина обращения, отдел) Select экономит вертикальное место, не перегружая форму.';
          wrong = 'Не используйте Select для длинных списков из 150 стран без поиска — скроллить такой список мучительно.';
          preview = `
            <div style="max-width:360px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px;">
              <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:6px;">Причина обращения (7 вариантов)</label>
              <select style="width:100%; height:38px; padding:0 10px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg); color:var(--text); font-size:13.5px;">
                <option>Статус доставки</option>
                <option>Возврат товара</option>
                <option>Оплата и чеки</option>
                <option>Смена адреса</option>
                <option>Проблема с курьером</option>
                <option>Промокод не сработал</option>
                <option>Сотрудничество</option>
              </select>
            </div>
          `;
        } else {
          name = 'Combobox (список с живым поиском)';
          why = 'Когда опций больше 15 (города, страны, банки, контрагенты), клавиатурная фильтрация находит нужный пункт за 2 секунды вместо 15 секунд скролла.';
          wrong = 'Обычный нативный Select на 200 пунктов почти всегда провоцирует промахи на мобильных экранах.';
          preview = `
            <div style="max-width:360px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px;">
              <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:6px;">Город доставки (120+ городов)</label>
              <input type="text" id="cpComboInput12" placeholder="Начните вводить: Казань, Москва, Сочи..." style="width:100%; height:36px; padding:0 10px; border-radius:8px; border:1px solid var(--accent); background:var(--bg); color:var(--text); font-size:13px; margin-bottom:6px;" />
              <div id="cpComboList12" style="display:flex; flex-wrap:wrap; gap:5px;"></div>
            </div>
          `;
        }
      } else {
        // multi
        if (count === 'large') {
          name = 'Multi-Select Combobox (поиск + чипы)';
          why = 'Позволяет быстро найти нужные теги или сотрудников среди десятков вариантов и наглядно видеть выбранное сверху в виде чипов.';
          wrong = 'Список из 40 голых чекбоксов растягивает форму на три экрана.';
          preview = `
            <div style="max-width:400px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px;">
              <div style="font-size:12.5px; font-weight:700; margin-bottom:7px;">Навыки кандидата (выбрано 2)</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; padding:7px; border-radius:8px; border:1px solid var(--border-strong); background:var(--bg);">
                <span class="badge badge-accent">Figma Variables ×</span>
                <span class="badge badge-accent">Design Systems ×</span>
                <span style="font-size:12.5px; color:var(--text-muted); padding:2px 4px;">Поиск навыка…</span>
              </div>
            </div>
          `;
        } else {
          name = count === 'small' ? 'Checkbox Group / Toggle Chips' : 'Компактная группа Checkbox';
          why = 'Чекбоксы честно показывают, что можно отметить несколько пунктов одновременно. Для 2–5 коротких фильтров отлично работают и Toggle Chips.';
          wrong = 'Никогда не используйте круглые радиокнопки для множественного выбора — форма круга десятилетиями закреплена за «только один».';
          preview = `
            <div style="max-width:400px; margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 16px; display:flex; flex-direction:column; gap:7px; font-size:13.5px;">
              <label style="display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" checked style="accent-color:var(--accent);" /><span>Уведомления в Telegram</span></label>
              <label style="display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" checked style="accent-color:var(--accent);" /><span>Еженедельный дайджест на почту</span></label>
              <label style="display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" style="accent-color:var(--accent);" /><span>СМС при задержке рейса</span></label>
            </div>
          `;
        }
      }

      if (cpBadge) cpBadge.textContent = name;
      cpCanvas.innerHTML = preview;
      if (cpExplain) {
        cpExplain.innerHTML = `<strong>Почему ${name}:</strong> ${why} <br/><span style="color:var(--rose);"><strong>Частая ошибка:</strong> ${wrong}</span>`;
      }

      // Live bindings inside preview
      const liveSw = cpCanvas.querySelector('#cpLiveSwitch12');
      if (liveSw) {
        liveSw.addEventListener('click', () => {
          const on = liveSw.dataset.on === '1';
          liveSw.dataset.on = on ? '0' : '1';
          liveSw.style.background = on ? 'var(--border-strong)' : 'var(--emerald)';
          const knob = liveSw.querySelector('span');
          if (knob) knob.style.left = on ? '3px' : '23px';
        });
      }
      const liveSeg = cpCanvas.querySelector('#cpLiveSeg12');
      if (liveSeg) {
        liveSeg.querySelectorAll('.tab-btn').forEach((b) => {
          b.addEventListener('click', () => {
            liveSeg.querySelectorAll('.tab-btn').forEach((x) => x.classList.toggle('active', x === b));
          });
        });
      }
      const comboIn = cpCanvas.querySelector('#cpComboInput12');
      const comboList = cpCanvas.querySelector('#cpComboList12');
      if (comboIn && comboList) {
        const cities = ['Москва', 'Санкт-Петербург', 'Казань', 'Екатеринбург', 'Новосибирск', 'Краснодар', 'Сочи', 'Нижний Новгород'];
        const drawCities = (q) => {
          const filtered = cities.filter((c) => c.toLowerCase().includes((q || '').toLowerCase()));
          comboList.innerHTML = filtered.length
            ? filtered.map((c) => `<button type="button" class="pill-toggle" style="padding:3px 9px; font-size:12px;">${c}</button>`).join('')
            : '<span style="font-size:12px; color:var(--text-muted);">Город не найден</span>';
          comboList.querySelectorAll('button').forEach((b) => {
            b.addEventListener('click', () => {
              comboIn.value = b.textContent;
              drawCities(b.textContent);
            });
          });
        };
        drawCities('');
        comboIn.addEventListener('input', (e) => drawCities(e.target.value));
      }
    }

    bindCpGroup('#cpType12', 'type');
    bindCpGroup('#cpCount12', 'count');
    bindCpGroup('#cpTiming12', 'timing');
    renderControlPicker();

    /* ======================================================================
       3. Helpers & Quiz
       ====================================================================== */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    const openNotesBtn = rootEl.querySelector('#openNotesFromPractice12');
    if (openNotesBtn) openNotesBtn.addEventListener('click', () => helpers.openNotes());

    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer12'),
      rootEl.querySelector('#quizReset12'),
      [
        {
          q: '1. Пользователь начал вводить email «al», а поле сразу покраснело и показало ошибку «Неверный формат». Что нарушено?',
          options: [
            'Слишком бледный оттенок красного',
            'Нарушен принцип «Reward early, punish late»: показывать ошибку нужно после ухода фокуса (blur) или отправки, а снимать — сразу при исправлении',
            'Email вообще нельзя проверять на фронтенде',
            'Нужно запретить ввод латиницы'
          ],
          answer: 1,
          explanation: 'Преждевременная валидация сбивает темп и раздражает: человек ещё не закончил вводить значение.'
        },
        {
          q: '2. В форме оформления заказа нужно выбрать один из трёх способов доставки с разной ценой и сроком. Какой контрол лучше?',
          options: [
            'Выпадающий Select без описаний',
            'Чекбоксы с множественным выбором',
            'Радиокнопки или радио-карточки, где все 3 варианта, цены и сроки видны сразу',
            'Текстовое поле для ввода вручную'
          ],
          answer: 2,
          explanation: 'Для 2–4 взаимоисключающих вариантов радио-карточки позволяют сравнить цену и сроки за один взгляд и выбрать в один клик.'
        },
        {
          q: '3. В форме 9 полей, из которых 8 обязательны и 1 («Комментарий курьеру») — нет. Как правильнее оформить подписи?',
          options: [
            'Поставить красную звёздочку * у всех восьми обязательных полей',
            'Не ставить звёздочки у 8 полей, а подписать одно: «Комментарий курьеру (необязательно)»',
            'Вообще не указывать, что обязательно',
            'Скрыть необязательное поле на другой странице'
          ],
          answer: 1,
          explanation: 'Маркировка меньшинства снижает визуальный шум и делает форму спокойнее для сканирования.'
        },
        {
          q: '4. В настройках уведомлений каждая опция применяется сразу без кнопки «Сохранить». Какой контрол соответствует этой ментальной модели?',
          options: [
            'Switch (тумблер)',
            'Select с пунктами «Да / Нет»',
            'Кнопка «Отправить» под каждой строкой',
            'Поле ввода текста'
          ],
          answer: 0,
          explanation: 'Switch в iOS, Android и современном вебе означает немедленное переключение состояния; внутри форм с кнопкой Submit используют Checkbox.'
        },
        {
          q: '5. Почему в длинной форме опасно держать кнопку «Отправить» неактивной (disabled) до заполнения всех полей?',
          options: [
            'Браузеры не поддерживают атрибут disabled',
            'Если человек пропустил поле выше за сгибом экрана, неактивная кнопка не объясняет причину и выглядит сломанной',
            'Кнопка станет слишком яркой',
            'Форма отправится дважды'
          ],
          answer: 1,
          explanation: 'Активная кнопка Submit, которая при ошибке переводит фокус к первому проблемному полю и подсвечивает причину, снимает ощущение тупика.'
        },
        {
          q: '6. Какая связка HTML-атрибутов лучше всего подходит для поля ввода 4-значного кода из СМС на смартфоне?',
          options: [
            'type="text" без дополнительных атрибутов',
            'inputmode="numeric" и autocomplete="one-time-code"',
            'type="password" с отключённой вставкой',
            'type="number" с атрибутом step="0.01"'
          ],
          answer: 1,
          explanation: 'inputmode="numeric" открывает цифровую клавиатуру, а autocomplete="one-time-code" позволяет iOS и Android подставить код из СМС одним касанием.'
        }
      ]
    );
  }
};
