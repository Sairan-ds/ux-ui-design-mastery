window.UX_LESSONS['04-typography-color-accessibility'] = {
  lead: '90% интерфейса — это текст и цвет. Учимся настраивать комфортную типографику, понимать, почему HSL врёт о яркости, а OKLCH спасает дизайн-системы, проверять контраст по WCAG 2.2 и APCA и собирать чистую тёмную тему.',
  html: `
    <section class="lesson-section">
      <h2 id="typography-craft">Типографика, которую легко читать часами</h2>
      <p>Большинство ошибок в типографике связаны не с выбором «немодного шрифта», а с четырьмя физическими параметрами: размером основного текста, межстрочным интервалом, длиной строки и отсутствием цифр фиксированной ширины в таблицах.</p>
      <ul>
        <li><strong>Базовый кегль (Body):</strong> <code>16 px</code> для веба (минимум <code>14 px</code> для плотных B2B-таблиц, никогда <code>10–11 px</code> для основного текста).</li>
        <li><strong>Межстрочный интервал (Line-height):</strong> для обычного текста <code>1.45–1.65</code>, для крупных заголовков — плотнее: <code>1.1–1.25</code>. Чем шире колонка текста, тем больше нужен интерлиньяж, чтобы глаз не терял следующую строку.</li>
        <li><strong>Мера строки (Line length):</strong> золотой диапазон — <strong>45–75 символов в строке</strong> (в CSS удобно ограничивать через <code>max-width: 65ch</code>). Строка на 120 символов утомляет шею и глаза; строка на 25 символов рвёт ритм.</li>
        <li><strong>Табличные цифры (<code>font-variant-numeric: tabular-nums</code>):</strong> в ценах, таймерах и таблицах цифры должны иметь одинаковую ширину, чтобы разряды выстраивались строго друг под другом и текст не «дёргался» при тике секундомера.</li>
      </ul>

      <div class="widget-card" id="typoLabWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Живая лаборатория типографики</div>
            <div class="widget-subtitle">Покрутите размер, интерлиньяж и ширину колонки — проверьте читаемость на себе</div>
          </div>
          <span class="badge badge-emerald" id="typoHealthBadge">Комфортно читать</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Размер текста (Body)</span>
                <span class="control-value" id="tSizeVal">16 px</span>
              </div>
              <input type="range" id="tSizeRange" min="12" max="22" value="16" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Межстрочный интервал</span>
                <span class="control-value" id="tLhVal">1.60</span>
              </div>
              <input type="range" id="tLhRange" min="1.05" max="2.15" step="0.05" value="1.60" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Ширина строки (мера)</span>
                <span class="control-value" id="tChVal">60 зн.</span>
              </div>
              <input type="range" id="tChRange" min="28" max="96" value="60" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Множитель заголовка</span>
                <span class="control-value" id="tScaleVal">1.75×</span>
              </div>
              <input type="range" id="tScaleRange" min="1.1" max="2.5" step="0.05" value="1.75" />
            </div>
          </div>

          <div class="studio-canvas">
            <div id="typoSampleBox" style="margin:0 auto; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:24px;">
              <div id="typoHeading" style="font-weight:800; letter-spacing:-0.02em; margin-bottom:10px;">Почему системная типографика экономит часы команде</div>
              <p id="typoPara1" style="margin:0 0 12px; color:var(--text);">Когда шкала размеров и межстрочных интервалов зафиксирована в токенах, дизайнеру не нужно каждый раз гадать, какой размер выбрать для подписи или модального окна. Читатель мгновенно считывает структуру текста даже на экране смартфона.</p>
              <p id="typoPara2" style="margin:0; color:var(--text-secondary);">Попробуйте растянуть ширину строки до 95 символов и сжать интерлиньяж до 1.15 — вы физически почувствуете, как трудно взгляду возвращаться в начало следующей строчки.</p>
            </div>
          </div>

          <div class="metrics-strip" id="typoDiagnostics"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="color-oklch">Цвет в 2026: почему HSL обманывает, а OKLCH и роли спасают палитру</h2>
      <p>Десять лет дизайнеры строили палитры в модели <strong>HSL</strong> (оттенок, насыщенность, светлота). У неё есть фундаментальный дефект: математическая «светлота 50%» в HSL не соответствует человеческому зрению. Жёлтый <code>hsl(60, 100%, 50%)</code> режет глаза яркостью, а синий <code>hsl(240, 100%, 50%)</code> выглядит почти чёрным — при абсолютно одинаковом параметре L = 50%!</p>
      <p>Поэтому современные дизайн-системы и CSS перешли на <strong>OKLCH</strong> (Lightness, Chroma, Hue). В OKLCH два разных цвета с одинаковым <code>L</code> воспринимаются глазом как <em>одинаково светлые</em>. Меняете оттенок H с синего на зелёный или оранжевый — контраст текста поверх кнопки остаётся предсказуемым.</p>

      <div class="widget-card" id="oklchCompareWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Наглядное сравнение: одинаковая «светлота» в HSL vs OKLCH</div>
            <div class="widget-subtitle">Посмотрите, как белый текст читается на 4 оттенках с равным параметром L</div>
          </div>
          <span class="badge badge-violet">Перцептивная равномерность</span>
        </div>
        <div class="widget-body">
          <div style="margin-bottom:16px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-muted); margin-bottom:8px;">HSL (везде L = 50% — но яркость прыгает, жёлтый нечитаем с белым текстом):</div>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;">
              <div style="background:hsl(240, 85%, 50%); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Blue · L 50%</div>
              <div style="background:hsl(150, 85%, 50%); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Green · L 50%</div>
              <div style="background:hsl(55, 95%, 50%); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Yellow · L 50%</div>
              <div style="background:hsl(350, 85%, 50%); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Red · L 50%</div>
            </div>
          </div>
          <div>
            <div style="font-size:12.5px; font-weight:700; color:var(--text-muted); margin-bottom:8px;">OKLCH (везде L = 54% — ровная воспринимаемая яркость и стабильный контраст):</div>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;">
              <div style="background:oklch(54% 0.18 260); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Blue · L 54%</div>
              <div style="background:oklch(54% 0.14 155); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Green · L 54%</div>
              <div style="background:oklch(54% 0.13 85); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Ochre · L 54%</div>
              <div style="background:oklch(54% 0.19 20); color:#fff; padding:14px 10px; border-radius:8px; font-weight:700; font-size:13px; text-align:center;">Red · L 54%</div>
            </div>
          </div>
        </div>
      </div>

      <h3>Правило ролей 60 / 30 / 10</h3>
      <p>Не берите 5 ярких цветов в один интерфейс. Рабочая формула продуктовой палитры:</p>
      <ul>
        <li><strong>60–75% — Нейтральные поверхности (Surfaces):</strong> фон страницы, карточки, поля ввода (тёплый или холодный почти-белый в светлой теме, глубокий графит в тёмной).</li>
        <li><strong>20–30% — Нейтральный текст и границы:</strong> 3 ступени контраста текста + мягкие разделители.</li>
        <li><strong>5–10% — Акцент и семантика:</strong> один главный брендовый цвет для CTA + системные цвета статусов (успех, предупреждение, ошибка, информация), используемые строго по смыслу.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="contrast-apca">Контраст: WCAG 2.2, новый стандарт APCA и проверка на дальтонизм</h2>
      <p>Стандарт <strong>WCAG 2.2</strong> требует для обычного текста контраст минимум <code>4.5 : 1</code> (уровень AA) и <code>3.0 : 1</code> для крупного текста (от 24 px или 18.66 px жирного) и границ UI-контролов. Но у формулы WCAG 2 есть известная слепая зона: она одинаково оценивает белый текст на оранжевом и чёрный на оранжевом, хотя человеческий глаз читает их совершенно по-разному.</p>
      <p>Поэтому в 2025–2026 годах команды дополнительно проверяют пары через <strong>APCA</strong> (Accessible Perceptual Contrast Algorithm — кандидат для WCAG 3). APCA возвращает индекс <code>Lc</code> (от 0 до ~108) и учитывает полярность (тёмное на светлом против светлого на тёмном): для обычного текста ориентируйтесь на <code>|Lc| ≥ 60</code> (лучше 75+ для длинных статей), для крупных заголовков — <code>|Lc| ≥ 45</code>.</p>

      <div class="widget-card" id="contrastLabWidget">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор контраста WCAG 2.2 + APCA и симулятор дальтонизма</div>
            <div class="widget-subtitle">Подбирайте цвета, пробуйте пресеты и проверяйте интерфейс глазами людей с CVD</div>
          </div>
          <span class="badge badge-accent" id="contrastSummaryBadge">AA / APCA OK</span>
        </div>
        <div class="widget-body">
          <div class="color-swatches-row" id="contrastPresets">
            <button type="button" class="swatch-btn" data-fg="#14151A" data-bg="#FAF9F7"><span class="swatch-dot" style="background:#14151A;"></span>Бумага (Light)</button>
            <button type="button" class="swatch-btn" data-fg="#94A3B8" data-bg="#FFFFFF"><span class="swatch-dot" style="background:#94A3B8;"></span>Бледный серый (Провал)</button>
            <button type="button" class="swatch-btn" data-fg="#FFFFFF" data-bg="#EA580C"><span class="swatch-dot" style="background:#EA580C;"></span>Ловушка оранжевой кнопки</button>
            <button type="button" class="swatch-btn" data-fg="#ECEFF6" data-bg="#171B24"><span class="swatch-dot" style="background:#171B24;"></span>Студийный Dark</button>
            <button type="button" class="swatch-btn" data-fg="#FFFFFF" data-bg="#3B49DF"><span class="swatch-dot" style="background:#3B49DF;"></span>Акцентная CTA</button>
          </div>

          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Цвет текста (Foreground)</span><span class="control-value" id="fgHexLabel">#14151A</span></div>
              <input type="color" id="fgColorPicker" value="#14151A" style="width:100%; height:36px; border:1px solid var(--border); border-radius:8px; cursor:pointer; background:transparent;" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Цвет фона (Background)</span><span class="control-value" id="bgHexLabel">#FAF9F7</span></div>
              <input type="color" id="bgColorPicker" value="#FAF9F7" style="width:100%; height:36px; border:1px solid var(--border); border-radius:8px; cursor:pointer; background:transparent;" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Симуляция зрения (CVD)</span></div>
              <select id="cvdSelect" style="height:36px; border-radius:8px; border:1px solid var(--border-strong); background:var(--surface); color:var(--text); padding:0 10px; font-size:13px;">
                <option value="none">Обычное зрение</option>
                <option value="url(#cvd-deuteranopia)">Дейтеранопия (нет зелёного, ~5% мужчин)</option>
                <option value="url(#cvd-protanopia)">Протанопия (нет красного)</option>
                <option value="url(#cvd-tritanopia)">Тританопия (сине-жёлтая)</option>
                <option value="url(#cvd-achromatopsia)">Ахроматопсия (только оттенки серого)</option>
              </select>
            </div>
          </div>

          <div id="contrastPreviewWrap">
            <div class="contrast-preview-box" id="contrastPreviewBox">
              <div style="font-size:22px; font-weight:800; letter-spacing:-0.02em; margin-bottom:6px;">Заголовок 22 px · Подтвердите перевод</div>
              <p style="font-size:15px; line-height:1.55; margin:0 0 14px;">Обычный текст 15 px: проверьте, удобно ли читать эту пару цветов на экране без напряжения. Именно такой кегль составляет основу интерфейса.</p>
              <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                <span style="display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:8px; background:#16A34A; color:#fff; font-size:12.5px; font-weight:700;">● Оплачено</span>
                <span style="display:inline-flex; align-items:center; gap:6px; padding:6px 12px; border-radius:8px; background:#DC2626; color:#fff; font-size:12.5px; font-weight:700;">▲ Ошибка списания</span>
                <span style="font-size:12.5px; opacity:0.85;">← переключите CVD и посмотрите, как статусы спасают формы иконки и текст!</span>
              </div>
            </div>
          </div>

          <div class="metrics-strip" id="contrastMetrics"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="dark-mode">Тёмная тема без усталости глаз</h2>
      <p>Тёмная тема — это не инверсия светлого макета кнопкой Invert. Четыре правила, которые отличают аккуратную тёмную тему от «вырвиглазной»:</p>
      <ol>
        <li><strong>Не используйте чистый <code>#FFFFFF</code> по чистому <code>#000000</code> для длинного текста.</strong> Максимальный контраст 21:1 вызывает эффект галяции (буквы «расплываются» на чёрном фоне, особенно при астигматизме). Комфортная пара: фон <code>#0D0F14</code>–<code>#12151C</code>, основной текст <code>#E6EAF2</code>–<code>#ECEFF6</code>.</li>
        <li><strong>Глубина через светлоту, а не тени.</strong> На тёмном фоне чёрные тени почти не видны. Чем «выше» элемент к пользователю (фон → карточка → модальное окно → тултип), тем чуть светлее его поверхность, плюс тонкая верхняя граница <code>rgba(255,255,255,0.08)</code>.</li>
        <li><strong>Снижайте насыщенность (Chroma) акцентов.</strong> Ярко-синий или кислотно-красный на тёмном фоне начинают «вибрировать». В тёмной теме акцентные цвета делают чуть светлее и спокойнее по насыщенности.</li>
        <li><strong>Работайте через семантические токены.</strong> Никаких <code>#14151A</code> прямо в слоях — только <code>surface-canvas</code>, <code>surface-card</code>, <code>text-primary</code>, <code>border-subtle</code>. Тогда смена темы происходит автоматически.</li>
      </ol>
    </section>

    <section class="lesson-section">
      <h2 id="practice-04">Практическое задание: система типографики и 12 токенов (Light + Dark)</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 04 · 50 минут</div>
        <h3 style="margin-top:0;">Соберите базовые токены цвета и текста для собственного мини-проекта</h3>
        <p>Создайте страницу Foundations в Figma (или CSS-файл) с типографической шкалой и 12 семантическими цветовыми токенами для светлой и тёмной тем.</p>

        <ul class="checklist" data-checklist-id="l04-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Задана типографическая шкала из 6 стилей: Display, H1, H2, Body (16px / 1.55), Caption (13px), Mono/Tabular.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Собраны 12 цветовых ролей: 3 поверхности (bg, surface, elevated), 3 текста (primary, secondary, muted), граница, 1 акцент + 4 статуса (success, warning, danger, info).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Все текстовые пары проверены: WCAG 2.2 ≥ 4.5:1 и APCA |Lc| ≥ 60 (для светлой и тёмной тем).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>В тёмной теме карточка светлее основного фона, а основной текст не чистый #FFFFFF по #000000.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Статусы (успех / ошибка) продублированы иконкой и текстом и проверены через симулятор дейтеранопии.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-04">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 вопросов по типографике, OKLCH, контрасту и тёмной теме</div>
            <div class="widget-subtitle">Финальная проверка Модуля 01</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset04">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer04"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Typography Lab */
    const tSize = rootEl.querySelector('#tSizeRange');
    const tLh = rootEl.querySelector('#tLhRange');
    const tCh = rootEl.querySelector('#tChRange');
    const tScale = rootEl.querySelector('#tScaleRange');
    const tSizeVal = rootEl.querySelector('#tSizeVal');
    const tLhVal = rootEl.querySelector('#tLhVal');
    const tChVal = rootEl.querySelector('#tChVal');
    const tScaleVal = rootEl.querySelector('#tScaleVal');
    const tBox = rootEl.querySelector('#typoSampleBox');
    const tHeading = rootEl.querySelector('#typoHeading');
    const tPara1 = rootEl.querySelector('#typoPara1');
    const tPara2 = rootEl.querySelector('#typoPara2');
    const tBadge = rootEl.querySelector('#typoHealthBadge');
    const tDiag = rootEl.querySelector('#typoDiagnostics');

    function renderTypo() {
      if (!tSize || !tBox) return;
      const size = Number(tSize.value);
      const lh = Number(tLh.value);
      const ch = Number(tCh.value);
      const scale = Number(tScale.value);

      tSizeVal.textContent = `${size} px`;
      tLhVal.textContent = lh.toFixed(2);
      tChVal.textContent = `${ch} зн.`;
      tScaleVal.textContent = `${scale.toFixed(2)}×`;

      tBox.style.maxWidth = `min(100%, ${ch}ch)`;
      tHeading.style.fontSize = `${Math.round(size * scale)}px`;
      tHeading.style.lineHeight = '1.18';
      tPara1.style.fontSize = `${size}px`;
      tPara1.style.lineHeight = String(lh);
      tPara2.style.fontSize = `${size}px`;
      tPara2.style.lineHeight = String(lh);

      const sizeOk = size >= 15 && size <= 19;
      const lhOk = lh >= 1.45 && lh <= 1.75;
      const chOk = ch >= 45 && ch <= 75;
      const scaleOk = scale >= 1.4;
      const okCount = [sizeOk, lhOk, chOk, scaleOk].filter(Boolean).length;

      tBadge.className = okCount === 4 ? 'badge badge-emerald' : okCount >= 2 ? 'badge badge-amber' : 'badge badge-rose';
      tBadge.textContent = okCount === 4 ? 'Комфортно читать (4/4)' : `Есть перекосы (${okCount}/4)`;

      tDiag.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Кегль</div>
          <div class="metric-card-val" style="color:${sizeOk ? 'var(--emerald)' : 'var(--amber)'};">${size} px</div>
          <div class="metric-card-sub">${size < 15 ? 'Мелковат для веба' : size > 19 ? 'Крупноват для UI' : 'Оптимум 15–18 px'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Интерлиньяж</div>
          <div class="metric-card-val" style="color:${lhOk ? 'var(--emerald)' : 'var(--rose)'};">${lh.toFixed(2)}</div>
          <div class="metric-card-sub">${lh < 1.45 ? 'Строки слипаются' : lh > 1.75 ? 'Абзац рассыпается' : 'Оптимум 1.45–1.7'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Мера строки</div>
          <div class="metric-card-val" style="color:${chOk ? 'var(--emerald)' : 'var(--rose)'};">${ch} ch</div>
          <div class="metric-card-sub">${ch < 45 ? 'Слишком узко' : ch > 75 ? 'Глаза теряют строку' : 'Идеал 45–75 знаков'}</div>
        </div>
      `;
    }

    [tSize, tLh, tCh, tScale].forEach((el) => {
      if (el) el.addEventListener('input', renderTypo);
    });
    renderTypo();

    /* 2. WCAG 2.2 + APCA Contrast & CVD Simulator */
    const fgPicker = rootEl.querySelector('#fgColorPicker');
    const bgPicker = rootEl.querySelector('#bgColorPicker');
    const fgLabel = rootEl.querySelector('#fgHexLabel');
    const bgLabel = rootEl.querySelector('#bgHexLabel');
    const cvdSelect = rootEl.querySelector('#cvdSelect');
    const previewBox = rootEl.querySelector('#contrastPreviewBox');
    const previewWrap = rootEl.querySelector('#contrastPreviewWrap');
    const metricsEl = rootEl.querySelector('#contrastMetrics');
    const summaryBadge = rootEl.querySelector('#contrastSummaryBadge');

    function hexToRgb(hex) {
      const clean = hex.replace('#', '');
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }

    function relLuminance([r, g, b]) {
      const f = (c) => {
        const s = c / 255;
        return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    }

    function wcagRatio(fgHex, bgHex) {
      const l1 = relLuminance(hexToRgb(fgHex));
      const l2 = relLuminance(hexToRgb(bgHex));
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    // Приближённый расчёт APCA-W3 (0.0.98G-4g) для наглядной инженерной оценки
    function apcaLc(fgHex, bgHex) {
      const srgbToY = ([r, g, b]) =>
        0.2126729 * Math.pow(r / 255, 2.4) +
        0.7151522 * Math.pow(g / 255, 2.4) +
        0.072175 * Math.pow(b / 255, 2.4);

      let Ytxt = srgbToY(hexToRgb(fgHex));
      let Ybg = srgbToY(hexToRgb(bgHex));
      const blkThrs = 0.022;
      const blkClmp = 1.414;
      if (Ytxt < blkThrs) Ytxt += Math.pow(blkThrs - Ytxt, blkClmp);
      if (Ybg < blkThrs) Ybg += Math.pow(blkThrs - Ybg, blkClmp);
      if (Math.abs(Ybg - Ytxt) < 0.0005) return 0;

      let sapc = 0;
      if (Ybg > Ytxt) {
        sapc = (Math.pow(Ybg, 0.56) - Math.pow(Ytxt, 0.57)) * 1.14;
        return sapc < 0.1 ? 0 : (sapc - 0.027) * 100;
      } else {
        sapc = (Math.pow(Ybg, 0.65) - Math.pow(Ytxt, 0.62)) * 1.14;
        return sapc > -0.1 ? 0 : (sapc + 0.027) * 100;
      }
    }

    function renderContrast() {
      if (!fgPicker || !bgPicker || !previewBox) return;
      const fg = fgPicker.value.toUpperCase();
      const bg = bgPicker.value.toUpperCase();
      fgLabel.textContent = fg;
      bgLabel.textContent = bg;

      previewBox.style.color = fg;
      previewBox.style.backgroundColor = bg;
      if (previewWrap && cvdSelect) {
        previewWrap.style.filter = cvdSelect.value === 'none' ? 'none' : cvdSelect.value;
      }

      const ratio = wcagRatio(fg, bg);
      const lc = apcaLc(fg, bg);
      const absLc = Math.abs(lc);

      const wcagGrade = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA (текст)' : ratio >= 3 ? 'Только крупный' : 'Провал';
      const wcagColor = ratio >= 4.5 ? 'var(--emerald)' : ratio >= 3 ? 'var(--amber)' : 'var(--rose)';

      const apcaGrade = absLc >= 75 ? 'Отлично (статьи)' : absLc >= 60 ? 'Хорошо (UI текст)' : absLc >= 45 ? 'Крупный / кнопки' : 'Слабо читается';
      const apcaColor = absLc >= 60 ? 'var(--emerald)' : absLc >= 45 ? 'var(--amber)' : 'var(--rose)';

      const passBoth = ratio >= 4.5 && absLc >= 60;
      summaryBadge.className = passBoth ? 'badge badge-emerald' : absLc >= 45 ? 'badge badge-amber' : 'badge badge-rose';
      summaryBadge.textContent = passBoth ? 'WCAG AA + APCA OK' : absLc >= 45 ? 'Ограниченно годно' : 'Контраст провален';

      metricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">WCAG 2.2 Ratio</div>
          <div class="metric-card-val" style="color:${wcagColor};">${ratio.toFixed(2)} : 1</div>
          <div class="metric-card-sub">${wcagGrade}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">APCA Lightness Contrast</div>
          <div class="metric-card-val" style="color:${apcaColor};">Lc ${Math.round(lc)}</div>
          <div class="metric-card-sub">${apcaGrade}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Полярность</div>
          <div class="metric-card-val" style="font-size:15px;">${lc >= 0 ? 'Тёмное на светлом' : 'Светлое на тёмном'}</div>
          <div class="metric-card-sub">${lc < 0 ? 'В тёмной теме избегайте тонких шрифтов 300' : 'Стандартная высокая читаемость'}</div>
        </div>
      `;
    }

    if (fgPicker) fgPicker.addEventListener('input', renderContrast);
    if (bgPicker) bgPicker.addEventListener('input', renderContrast);
    if (cvdSelect) cvdSelect.addEventListener('change', renderContrast);
    rootEl.querySelectorAll('#contrastPresets .swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        fgPicker.value = btn.dataset.fg;
        bgPicker.value = btn.dataset.bg;
        renderContrast();
      });
    });
    renderContrast();

    /* 3. Checklist & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer04'),
      rootEl.querySelector('#quizReset04'),
      [
        {
          q: '1. Какая ширина текстовой колонки (мера строки) считается самой комфортной для чтения длинного текста?',
          options: [
            '20–30 символов',
            '45–75 символов (примерно 60–65 ch)',
            '110–140 символов на всю ширину 27-дюймового монитора',
            'Ширина не влияет на читаемость, если шрифт крупный'
          ],
          answer: 1,
          explanation: 'При длине строки 45–75 знаков глаза легко перескакивают с конца одной строки в начало следующей без потери фокуса.'
        },
        {
          q: '2. Зачем включать `font-variant-numeric: tabular-nums` в финансовых таблицах и таймерах?',
          options: [
            'Чтобы цифры стали жирнее',
            'Чтобы каждая цифра занимала одинаковую ширину: разряды выстраиваются ровно друг под другом, а таймер не дёргается',
            'Чтобы заменить арабские цифры римскими',
            'Чтобы уменьшить вес файла шрифта'
          ],
          answer: 1,
          explanation: 'Пропорциональные цифры («1» уже, чем «8») ломают выравнивание сумм в колонке и заставляют счётчики трястись при каждом обновлении.'
        },
        {
          q: '3. В чём главное преимущество цветовой модели OKLCH перед HSL при построении дизайн-системы?',
          options: [
            'В OKLCH больше оттенков красного',
            'Параметр светлоты L в OKLCH перцептивно равномерен: разные оттенки с одинаковым L воспринимаются глазом одинаково яркими и дают предсказуемый контраст',
            'OKLCH работает только в тёмной теме',
            'HSL не поддерживается в браузерах'
          ],
          answer: 1,
          explanation: 'В HSL жёлтый и синий при L = 50% имеют совершенно разную воспринимаемую яркость. OKLCH решает эту проблему математически.'
        },
        {
          q: '4. Какой минимальный коэффициент контраста требует WCAG 2.2 (уровень AA) для обычного основного текста?',
          options: [
            '2.0 : 1',
            '3.0 : 1',
            '4.5 : 1',
            '12.0 : 1'
          ],
          answer: 2,
          explanation: '4.5 : 1 — обязательный порог AA для обычного текста. 3.0 : 1 допустим только для крупного текста (от 24 px или 18.66 px жирного) и UI-границ.'
        },
        {
          q: '5. Как правильно показывать глубину (карточка над фоном, модалка над карточкой) в тёмной теме?',
          options: [
            'Делать тени ещё темнее и размытее, как в светлой теме',
            'Постепенно осветлять поверхность более высоких слоёв и добавлять деликатную полупрозрачную границу',
            'Обводить каждый элемент яркой белой рамкой 2 px',
            'Использовать чистый #000000 для всех слоёв'
          ],
          answer: 1,
          explanation: 'Чёрная тень на тёмном фоне почти незаметна. Восприятие глубины в тёмной теме строится на ступенях светлоты поверхности и тонком верхнем блике/границе.'
        },
        {
          q: '6. Вы показываете статус оплаты в таблице только цветом точки: зелёная — «Оплачено», красная — «Ошибка». В чём проблема?',
          options: [
            'Проблемы нет, зелёный и красный все знают с детства',
            'Около 5–8% мужчин имеют красно-зелёный дальтонизм (дейтеранопия/протанопия) и не отличат два статуса друг от друга без текста или разной формы иконки',
            'Зелёный цвет запрещён в Apple HIG',
            'Точки нельзя выровнять по 8pt-сетке'
          ],
          answer: 1,
          explanation: 'Одно из базовых правил доступности (WCAG 1.4.1): никогда не передавайте смысл исключительно цветом — дублируйте его текстом, формой иконки или паттерном.'
        }
      ]
    );
  }
};
