window.UX_LESSONS['27-component-api-documentation'] = {
  lead: 'Если в Figma свойство кнопки называется `Style=Blue`, а в React — `variant="primary"`, команда тратит часы на переписку и плодит баги. Учимся проектировать единый API компонентов между дизайном и кодом, выбирать композицию вместо десятков булевых флагов и писать живую документацию, которую реально открывают.',
  html: `
    <section class="lesson-section">
      <h2 id="api-alignment-27">Единый словарь пропсов между Figma и кодом</h2>
      <p>Компонент дизайн-системы — это контракт. Если дизайнер и инженер называют одни и те же вещи по-разному, при передаче макета в Dev Mode возникает постоянный перевод: «А что значит <code>Type=Ghost + Small + With Icon</code> в нашем React-пакете?».</p>
      <p>В 2026 году с приходом <strong>Figma Code Connect</strong> и AI-генерации UI из макетов совпадение имён пропсов перестало быть прихотью перфекционистов. Чем точнее Figma Component Properties совпадают с интерфейсом кода, тем меньше ошибок делает разработчик и тем точнее работает автогенерация сниппетов.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Что описываем</th>
              <th>Плохой нейминг в Figma</th>
              <th>Единый API (Figma = React / Vue / SwiftUI)</th>
              <th>Почему так лучше</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Визуальная роль</td>
              <td><code>Style = Blue / Gray / Red</code></td>
              <td><code>variant = primary | secondary | ghost | destructive</code></td>
              <td>Привязано к смыслу, переживёт смену бренда</td>
            </tr>
            <tr>
              <td>Размер</td>
              <td><code>Size = Big / Normal / Mini</code></td>
              <td><code>size = sm | md | lg</code></td>
              <td>Предсказуемая шкала для всех контролов системы</td>
            </tr>
            <tr>
              <td>Состояние загрузки</td>
              <td>Отдельный компонент <code>Button / Loader</code></td>
              <td><code>loading = true | false</code> (Boolean)</td>
              <td>Кнопка сохраняет ширину и не прыгает в вёрстке</td>
            </tr>
            <tr>
              <td>Иконка слева</td>
              <td><code>Icon = Left / Right / Both / None</code></td>
              <td><code>leadingIcon</code> + <code>trailingIcon</code> (Instance Swap / Slot)</td>
              <td>Прямо ложится на пропсы слотов в коде и не раздувает варианты</td>
            </tr>
            <tr>
              <td>Ошибка поля</td>
              <td><code>Status = Red</code></td>
              <td><code>invalid = true</code> + <code>errorMessage = "..."</code></td>
              <td>Явно связывает визуал с атрибутом <code>aria-invalid</code> и текстом</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-note">
        <div class="callout-title">Правило «один пропс — одна ось смысла»</div>
        <p>Никогда не склеивайте две независимые характеристики в один enum. Пропс <code>variant="primary-small-disabled"</code> — сигнал сломанной архитектуры. Разделяйте ортогональные оси: <code>variant</code> (визуальная роль), <code>size</code> (габариты), <code>disabled</code> (интерактивность), <code>loading</code> (асинхронная операция).</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="component-api-inspector-27">Живой инспектор API компонента (Figma ↔ Код)</h2>
      <p>Попробуйте покрутить свойства компонентов <code>Button</code> и <code>TextField</code> ниже. Обратите внимание, как одно изменение пропса синхронно обновляет живое превью, панель свойств в Figma и код для React / Vue / SwiftUI — и предупреждает о конфликтующих состояниях.</p>

      <div class="widget-card" id="apiInspectorWidget27">
        <div class="widget-header">
          <div>
            <div class="widget-title">Интерактивный инспектор API: Button и TextField</div>
            <div class="widget-subtitle">Переключайте пропсы и наблюдайте синхронную работу превью, Figma Properties и кода</div>
          </div>
          <div class="pill-toggle-group" id="apiCompSwitch27">
            <button type="button" class="pill-toggle active" data-comp="button">Button</button>
            <button type="button" class="pill-toggle" data-comp="input">TextField</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="controls-grid" id="apiControls27"></div>

          <div class="studio-canvas" style="margin-bottom:16px;">
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:112px; gap:10px;">
              <div id="apiPreviewStage27"></div>
              <div id="apiWarningBox27" style="width:100%; max-width:520px;"></div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;">
            <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:14px 16px;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                <span style="font-size:12.5px; font-weight:750; color:var(--text);">Figma Properties Panel</span>
                <span class="badge badge-violet">Main Component</span>
              </div>
              <div id="apiFigmaPanel27" style="display:flex; flex-direction:column; gap:7px; font-size:13px;"></div>
            </div>

            <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:14px 16px; min-width:0;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
                <span style="font-size:12.5px; font-weight:750; color:var(--text);">Code Connect Output</span>
                <div class="pill-toggle-group" id="apiLangTabs27">
                  <button type="button" class="pill-toggle active" data-lang="react" style="padding:3px 9px; font-size:11.5px;">React</button>
                  <button type="button" class="pill-toggle" data-lang="vue" style="padding:3px 9px; font-size:11.5px;">Vue</button>
                  <button type="button" class="pill-toggle" data-lang="swift" style="padding:3px 9px; font-size:11.5px;">SwiftUI</button>
                </div>
              </div>
              <pre id="apiCodeOut27" style="margin:0; font-size:12.5px; padding:12px 14px;"></pre>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="composition-vs-props-27">Композиция против «мега-компонента на 40 пропсов»</h2>
      <p>Типичная болезнь растущей дизайн-системы — «пропс-взрыв». Сначала у <code>Modal</code> есть только <code>title</code> и <code>body</code>. Через месяц продукт просит иконку в шапке → появляется <code>showHeaderIcon</code>. Ещё через месяц — бейдж, потом чекбокс «Больше не показывать» в футере, потом третья кнопка и предупреждение внутри. Через год у модального окна 38 булевых пропсов, и никто не понимает, как они сочетаются.</p>
      <p>Инженерное решение — <strong>композиция (Compound Components в коде и Slot Pattern в Figma)</strong>. Вместо одного монолита с десятками флагов вы даёте каркас из понятных подкомпонентов: <code>Modal.Root</code>, <code>Modal.Header</code>, <code>Modal.Body</code>, <code>Modal.Footer</code>.</p>

      <div class="widget-card" id="compVsMonoWidget27">
        <div class="widget-header">
          <div>
            <div class="widget-title">Симулятор масштабирования: Монолит на пропсах vs Композиция слотов</div>
            <div class="widget-subtitle">Добавляйте продуктовые требования к компоненту Modal и смотрите, как растёт сложность API</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="compResetBtn27">Сбросить требования</button>
        </div>
        <div class="widget-body">
          <div style="margin-bottom:14px;">
            <div style="font-size:12.5px; font-weight:700; color:var(--text-secondary); margin-bottom:8px;">Отметьте требования продуктовых команд к Modal:</div>
            <div class="pill-toggle-group" id="compFeaturesGroup27">
              <button type="button" class="pill-toggle active" data-feat="subtitle">Подзаголовок</button>
              <button type="button" class="pill-toggle active" data-feat="badge">Бейдж статуса</button>
              <button type="button" class="pill-toggle" data-feat="checkbox">Чекбокс в футере</button>
              <button type="button" class="pill-toggle" data-feat="thirdBtn">Третья кнопка «Справка»</button>
              <button type="button" class="pill-toggle" data-feat="banner">Алерт внутри тела</button>
              <button type="button" class="pill-toggle" data-feat="stepper">Индикатор шага 2/4</button>
            </div>
          </div>

          <div class="tabs-bar" id="compModeTabs27">
            <button type="button" class="tab-btn active" data-mode="monolith">Антипаттерн: Монолит на пропсах</button>
            <button type="button" class="tab-btn" data-mode="composition">Эталон: Композиция + Слоты</button>
          </div>

          <pre id="compCodeCompare27" style="margin-top:0; font-size:12.5px;"></pre>
          <div class="metrics-strip" id="compMetrics27"></div>
        </div>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Где граница композиции?</div>
        <p>Не делайте композицию ради самой композиции. Маленьким атомарным элементам вроде <code>Button</code> или <code>Badge</code> удобнее простые плоские пропсы (<code>variant</code>, <code>size</code>, <code>leadingIcon</code>). А вот контейнерам — <code>Card</code>, <code>Modal</code>, <code>Drawer</code>, <code>Popover</code>, <code>EmptyState</code> — почти всегда нужна слотовая композиция.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="component-spec-storybook-27">Спецификация компонента и документация, которую читают</h2>
      <p>Документацию в 12 страниц текста никто не читает: разработчик и дизайнер открывают портал на 40 секунд, чтобы скопировать пример и проверить крайний случай. Хорошая страница компонента в Storybook 8 / Zeroheight / Supernova отвечает на семь конкретных вопросов:</p>

      <div class="accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>1. Когда использовать, а когда выбрать альтернативу</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Короткий блок на 4 строки: например, для <code>Toast</code> — «используй для некритичных подтверждений, которые можно пропустить. Если ошибка требует действия пользователя — бери <code>Inline Alert</code> или <code>Modal</code>».</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>2. Живая песочница + таблица API (Props / Slots / Events)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Интерактивный стенд Storybook Controls с автогенерацией типов прямо из TypeScript-кода. Никаких ручных таблиц в Confluence, которые устаревают через две недели.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>3. Анатомия, токены и матрица состояний</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Схема слотов и отступов с именами токенов (не в сырых пикселях) плюс все 7 состояний: <code>default</code>, <code>hover</code>, <code>active</code>, <code>focus-visible</code>, <code>disabled</code>, <code>loading</code>, <code>invalid</code>.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>4. Крайние случаи и переполнение (Overflow)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Что будет при немецком слове на 28 букв внутри кнопки? Перенос на две строки, <code>text-overflow: ellipsis</code> с тултипом или рост высоты? Если этого нет в спеке, разработчик придумает поведение сам.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>5. Клавиатура и скринридеры (A11y Contract)</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Таблица клавиш (<code>Tab</code>, <code>Enter</code>, <code>Space</code>, <code>Escape</code>, стрелки), обязательные ARIA-роли и требования к доступному имени для icon-only вариантов.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>6. Конкретные Do / Don’t на реальных экранах</span>
            <span class="accordion-chevron">▾</span>
          </button>
          <div class="accordion-content">
            <p>Визуальные пары: зелёная карточка «Делай так» и красная «Не делай так» с одной строкой причины. Например: «Не ставь две Primary-кнопки рядом в одном футере модалки — пользователь теряет главное действие».</p>
          </div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-27">Практическое задание: полная спецификация компонента</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 27 · 45 минут</div>
        <h3 style="margin-top:0;">Напишите инженерную спеку для компонента Toast или Select / Combobox</h3>
        <p>Выберите один сложный компонент (<code>Select / Combobox</code> или <code>Toast / Notification</code>) и оформите его спецификацию так, чтобы дизайнер мог сразу собрать Figma-компонент, а фронтендер — реализовать его без уточняющих созвонов.</p>
        <ul class="checklist" data-checklist-id="l27-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Составлена таблица пропсов с одинаковыми именами для Figma и кода (тип, значения, дефолт, описание).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Обосновано, какие части идут через плоские пропсы, а какие — через композицию/слоты.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Описаны все состояния (включая focus-visible, disabled, loading, error, пустой список) и поведение при длинном тексте.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Зафиксирован A11y-контракт: управление с клавиатуры, роль ARIA и озвучка в скринридере.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Добавлены минимум 3 конкретные пары Do / Don’t и правило выбора альтернативного компонента.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-27">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 27</div>
            <div class="widget-subtitle">API компонентов, композиция, слоты и документация</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset27">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer27"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Live Component API Inspector (Button / TextField) */
    const inspector = {
      comp: 'button',
      lang: 'react',
      button: {
        variant: 'primary',
        size: 'md',
        state: 'default',
        disabled: false,
        loading: false,
        leadingIcon: true,
        trailingIcon: false
      },
      input: {
        size: 'md',
        state: 'default',
        disabled: false,
        invalid: false,
        leadingIcon: true,
        helperText: true
      }
    };

    const controlsEl = rootEl.querySelector('#apiControls27');
    const previewEl = rootEl.querySelector('#apiPreviewStage27');
    const warningEl = rootEl.querySelector('#apiWarningBox27');
    const figmaEl = rootEl.querySelector('#apiFigmaPanel27');
    const codeEl = rootEl.querySelector('#apiCodeOut27');

    function renderControls() {
      if (!controlsEl) return;
      if (inspector.comp === 'button') {
        const s = inspector.button;
        controlsEl.innerHTML = `
          <div class="control-group">
            <div class="control-label"><span>variant</span><span class="control-value">${s.variant}</span></div>
            <div class="pill-toggle-group">
              ${['primary', 'secondary', 'ghost', 'destructive']
                .map((v) => `<button type="button" class="pill-toggle ${s.variant === v ? 'active' : ''}" data-k="variant" data-v="${v}">${v}</button>`)
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label"><span>size</span><span class="control-value">${s.size}</span></div>
            <div class="pill-toggle-group">
              ${['sm', 'md', 'lg']
                .map((v) => `<button type="button" class="pill-toggle ${s.size === v ? 'active' : ''}" data-k="size" data-v="${v}">${v}</button>`)
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label"><span>Интерактивное состояние (превью)</span><span class="control-value">${s.state}</span></div>
            <div class="pill-toggle-group">
              ${['default', 'hover', 'focus']
                .map((v) => `<button type="button" class="pill-toggle ${s.state === v ? 'active' : ''}" data-k="state" data-v="${v}">${v}</button>`)
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label"><span>Boolean / Slot пропсы</span></div>
            <div class="pill-toggle-group">
              <button type="button" class="pill-toggle ${s.disabled ? 'active' : ''}" data-bool="disabled">disabled</button>
              <button type="button" class="pill-toggle ${s.loading ? 'active' : ''}" data-bool="loading">loading</button>
              <button type="button" class="pill-toggle ${s.leadingIcon ? 'active' : ''}" data-bool="leadingIcon">leadingIcon</button>
              <button type="button" class="pill-toggle ${s.trailingIcon ? 'active' : ''}" data-bool="trailingIcon">trailingIcon</button>
            </div>
          </div>
        `;
      } else {
        const s = inspector.input;
        controlsEl.innerHTML = `
          <div class="control-group">
            <div class="control-label"><span>size</span><span class="control-value">${s.size}</span></div>
            <div class="pill-toggle-group">
              ${['sm', 'md', 'lg']
                .map((v) => `<button type="button" class="pill-toggle ${s.size === v ? 'active' : ''}" data-k="size" data-v="${v}">${v}</button>`)
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label"><span>Состояние фокуса</span><span class="control-value">${s.state}</span></div>
            <div class="pill-toggle-group">
              ${['default', 'focus']
                .map((v) => `<button type="button" class="pill-toggle ${s.state === v ? 'active' : ''}" data-k="state" data-v="${v}">${v}</button>`)
                .join('')}
            </div>
          </div>
          <div class="control-group">
            <div class="control-label"><span>Boolean / Slot пропсы</span></div>
            <div class="pill-toggle-group">
              <button type="button" class="pill-toggle ${s.invalid ? 'active' : ''}" data-bool="invalid">invalid</button>
              <button type="button" class="pill-toggle ${s.disabled ? 'active' : ''}" data-bool="disabled">disabled</button>
              <button type="button" class="pill-toggle ${s.leadingIcon ? 'active' : ''}" data-bool="leadingIcon">leadingIcon</button>
              <button type="button" class="pill-toggle ${s.helperText ? 'active' : ''}" data-bool="helperText">helperText</button>
            </div>
          </div>
        `;
      }

      controlsEl.querySelectorAll('button[data-k]').forEach((btn) => {
        btn.addEventListener('click', () => {
          inspector[inspector.comp][btn.dataset.k] = btn.dataset.v;
          renderInspector();
        });
      });
      controlsEl.querySelectorAll('button[data-bool]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cur = inspector[inspector.comp][btn.dataset.bool];
          inspector[inspector.comp][btn.dataset.bool] = !cur;
          renderInspector();
        });
      });
    }

    function renderInspector() {
      renderControls();
      const warnings = [];

      if (inspector.comp === 'button') {
        const s = inspector.button;
        const sizeMap = {
          sm: { pad: '6px 11px', fs: '12.5px', h: '32px' },
          md: { pad: '9px 15px', fs: '14px', h: '40px' },
          lg: { pad: '12px 20px', fs: '15.5px', h: '48px' }
        };
        const sz = sizeMap[s.size];

        let bg = 'var(--accent)';
        let color = '#FFFFFF';
        let border = '1px solid transparent';
        if (s.variant === 'secondary') {
          bg = s.state === 'hover' ? 'var(--bg-subtle)' : 'var(--surface)';
          color = 'var(--text)';
          border = '1px solid var(--border-strong)';
        } else if (s.variant === 'ghost') {
          bg = s.state === 'hover' ? 'var(--bg-subtle)' : 'transparent';
          color = 'var(--text)';
          border = '1px solid transparent';
        } else if (s.variant === 'destructive') {
          bg = s.state === 'hover' ? '#9F1239' : 'var(--rose)';
          color = '#FFFFFF';
        } else if (s.state === 'hover') {
          bg = 'var(--accent-hover)';
        }

        const focusRing = s.state === 'focus' ? 'box-shadow:0 0 0 2px var(--bg), 0 0 0 4px var(--accent);' : '';
        const opacity = s.disabled ? 'opacity:0.46; cursor:not-allowed;' : 'cursor:pointer;';
        const leadHtml = s.loading
          ? '<span style="display:inline-block; width:14px; height:14px; border:2px solid currentColor; border-right-color:transparent; border-radius:50%;"></span>'
          : s.leadingIcon
          ? '<span aria-hidden="true">✦</span>'
          : '';
        const trailHtml = !s.loading && s.trailingIcon ? '<span aria-hidden="true">→</span>' : '';

        previewEl.innerHTML = `
          <button type="button" ${s.disabled ? 'disabled' : ''} style="display:inline-flex; align-items:center; justify-content:center; gap:8px; height:${sz.h}; padding:${sz.pad}; font-size:${sz.fs}; font-weight:700; border-radius:9px; background:${bg}; color:${color}; border:${border}; ${focusRing} ${opacity} transition:all 0.14s;">
            ${leadHtml}
            <span>${s.loading ? 'Сохраняем…' : 'Сохранить изменения'}</span>
            ${trailHtml}
          </button>
        `;

        if (s.loading && s.disabled) {
          warnings.push('Конфликт API: при `loading=true` кнопка уже блокирует повторный клик через `aria-busy="true"`. Не дублируйте `disabled`, иначе фокус сбросится и скринридер не объявит статус загрузки.');
        }
        if (s.leadingIcon && s.trailingIcon) {
          warnings.push('UX-предупреждение: две иконки сразу (слева и справа) перегружают кнопку. В документации Do/Don’t обычно разрешают максимум одну иконку.');
        }

        figmaEl.innerHTML = [
          ['variant', s.variant, 'Variant'],
          ['size', s.size, 'Variant'],
          ['state', s.disabled ? 'disabled' : s.state, 'Variant'],
          ['loading', String(s.loading), 'Boolean'],
          ['leadingIcon', s.leadingIcon ? '✦ Sparkle' : 'false', 'Boolean + Instance Swap'],
          ['trailingIcon', s.trailingIcon ? '→ ArrowRight' : 'false', 'Boolean + Instance Swap']
        ]
          .map(
            ([k, v, t]) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px; background:var(--surface); border:1px solid var(--border); border-radius:7px;">
              <span><code style="font-weight:700;">${k}</code> <span style="font-size:11px; color:var(--text-muted);">(${t})</span></span>
              <span class="mono" style="font-size:12px; font-weight:700; color:var(--accent);">${v}</span>
            </div>`
          )
          .join('');

        if (inspector.lang === 'react') {
          const props = [`variant="${s.variant}"`, `size="${s.size}"`];
          if (s.loading) props.push('loading');
          if (s.disabled) props.push('disabled');
          if (s.leadingIcon) props.push('leadingIcon={<SparkleIcon />}');
          if (s.trailingIcon) props.push('trailingIcon={<ArrowRightIcon />}');
          codeEl.textContent = `<Button\n  ${props.join('\n  ')}\n>\n  Сохранить изменения\n</Button>`;
        } else if (inspector.lang === 'vue') {
          const props = [`variant="${s.variant}"`, `size="${s.size}"`];
          if (s.loading) props.push(':loading="true"');
          if (s.disabled) props.push('disabled');
          const slots = [];
          if (s.leadingIcon) slots.push('  <template #leading><SparkleIcon /></template>');
          slots.push('  Сохранить изменения');
          if (s.trailingIcon) slots.push('  <template #trailing><ArrowRightIcon /></template>');
          codeEl.textContent = `<DsButton ${props.join(' ')}>\n${slots.join('\n')}\n</DsButton>`;
        } else {
          const args = [`variant: .${s.variant}`, `size: .${s.size}`];
          if (s.loading) args.push('isLoading: true');
          if (s.leadingIcon) args.push('leadingIcon: "sparkles"');
          if (s.trailingIcon) args.push('trailingIcon: "arrow.right"');
          codeEl.textContent = `DSButton(\n  "Сохранить изменения",\n  ${args.join(',\n  ')}\n)${s.disabled ? '\n  .disabled(true)' : ''}`;
        }
      } else {
        const s = inspector.input;
        const sizeMap = {
          sm: { h: '34px', fs: '13px', px: '10px' },
          md: { h: '40px', fs: '14px', px: '12px' },
          lg: { h: '48px', fs: '15px', px: '14px' }
        };
        const sz = sizeMap[s.size];
        const borderCol = s.invalid ? 'var(--rose)' : s.state === 'focus' ? 'var(--accent)' : 'var(--border-strong)';
        const shadow = s.state === 'focus'
          ? `box-shadow:0 0 0 3px ${s.invalid ? 'var(--rose-soft)' : 'var(--accent-soft)'};`
          : '';
        const bg = s.disabled ? 'var(--bg-subtle)' : 'var(--surface)';

        previewEl.innerHTML = `
          <div style="width:290px; max-width:100%; text-align:left; opacity:${s.disabled ? '0.6' : '1'};">
            <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:5px; color:var(--text);">Рабочий email</label>
            <div style="display:flex; align-items:center; gap:8px; height:${sz.h}; padding:0 ${sz.px}; border-radius:9px; border:1.5px solid ${borderCol}; background:${bg}; ${shadow}">
              ${s.leadingIcon ? '<span style="color:var(--text-muted); font-size:14px;">✉</span>' : ''}
              <span style="font-size:${sz.fs}; color:${s.disabled ? 'var(--text-muted)' : 'var(--text)'};">alex@company.dev</span>
            </div>
            ${
              s.invalid
                ? '<div style="font-size:12px; color:var(--rose); margin-top:5px; font-weight:600;">▲ Укажите корректный домен, например name@company.ru</div>'
                : s.helperText
                ? '<div style="font-size:12px; color:var(--text-muted); margin-top:5px;">На этот адрес придёт ссылка для входа</div>'
                : ''
            }
          </div>
        `;

        if (s.invalid && s.disabled) {
          warnings.push('Конфликт состояний: отключённое поле (`disabled`) нельзя исправить. Не показывайте на нём ошибку валидации (`invalid`).');
        }

        figmaEl.innerHTML = [
          ['size', s.size, 'Variant'],
          ['state', s.disabled ? 'disabled' : s.state, 'Variant'],
          ['invalid', String(s.invalid), 'Boolean'],
          ['leadingIcon', s.leadingIcon ? '✉ Mail' : 'false', 'Boolean + Instance Swap'],
          ['helperText', s.invalid ? 'Error slot active' : String(s.helperText), 'Boolean + Text']
        ]
          .map(
            ([k, v, t]) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px; background:var(--surface); border:1px solid var(--border); border-radius:7px;">
              <span><code style="font-weight:700;">${k}</code> <span style="font-size:11px; color:var(--text-muted);">(${t})</span></span>
              <span class="mono" style="font-size:12px; font-weight:700; color:var(--accent);">${v}</span>
            </div>`
          )
          .join('');

        if (inspector.lang === 'react') {
          const props = [`label="Рабочий email"`, `size="${s.size}"`];
          if (s.leadingIcon) props.push('leadingIcon={<MailIcon />}');
          if (s.invalid) props.push('invalid', 'errorMessage="Укажите корректный домен"');
          else if (s.helperText) props.push('helperText="На этот адрес придёт ссылка"');
          if (s.disabled) props.push('disabled');
          codeEl.textContent = `<TextField\n  ${props.join('\n  ')}\n/>`;
        } else if (inspector.lang === 'vue') {
          const props = [`label="Рабочий email"`, `size="${s.size}"`];
          if (s.invalid) props.push(':invalid="true"', 'error-message="Укажите корректный домен"');
          else if (s.helperText) props.push('helper-text="На этот адрес придёт ссылка"');
          if (s.disabled) props.push('disabled');
          codeEl.textContent = `<DsTextField\n  ${props.join('\n  ')}\n>${s.leadingIcon ? '\n  <template #leading><MailIcon /></template>\n' : ''}</DsTextField>`;
        } else {
          const args = [`label: "Рабочий email"`, `size: .${s.size}`];
          if (s.leadingIcon) args.push('leadingIcon: "envelope"');
          if (s.invalid) args.push('errorMessage: "Укажите корректный домен"');
          else if (s.helperText) args.push('helperText: "На этот адрес придёт ссылка"');
          codeEl.textContent = `DSTextField(\n  text: $email,\n  ${args.join(',\n  ')}\n)${s.disabled ? '\n  .disabled(true)' : ''}`;
        }
      }

      warningEl.innerHTML = warnings.length
        ? `<div style="padding:9px 12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); font-size:12.5px; color:var(--text);"><strong style="color:var(--amber);">Проверка контракта:</strong> ${warnings.join(' ')}</div>`
        : '';
    }

    rootEl.querySelectorAll('#apiCompSwitch27 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#apiCompSwitch27 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        inspector.comp = btn.dataset.comp;
        renderInspector();
      });
    });

    rootEl.querySelectorAll('#apiLangTabs27 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#apiLangTabs27 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        inspector.lang = btn.dataset.lang;
        renderInspector();
      });
    });
    renderInspector();

    /* 2. Composition vs Monolith Simulator */
    const activeFeats = new Set(['subtitle', 'badge']);
    let compMode = 'monolith';
    const compCodeEl = rootEl.querySelector('#compCodeCompare27');
    const compMetricsEl = rootEl.querySelector('#compMetrics27');

    function renderCompSim() {
      if (!compCodeEl || !compMetricsEl) return;
      const f = activeFeats;

      const monoProps = ['open={isOpen}', 'onClose={close}', 'title="Удалить workspace"'];
      if (f.has('subtitle')) monoProps.push('subtitle="Действие нельзя отменить"');
      if (f.has('badge')) monoProps.push('headerBadgeText="Pro"', 'headerBadgeTone="amber"');
      if (f.has('stepper')) monoProps.push('showStepCounter', 'currentStep={2}', 'totalSteps={4}');
      if (f.has('banner')) monoProps.push('inlineAlertText="Активна платная подписка"', 'inlineAlertType="warning"');
      monoProps.push('primaryButtonText="Удалить"', 'primaryButtonVariant="destructive"', 'secondaryButtonText="Отмена"');
      if (f.has('thirdBtn')) monoProps.push('tertiaryButtonText="Справка"', 'onTertiaryClick={openDocs}');
      if (f.has('checkbox')) monoProps.push('showFooterCheckbox', 'footerCheckboxLabel="Я понимаю последствия"', 'onFooterCheckboxChange={setAck}');

      const compLines = ['<Modal open={isOpen} onOpenChange={setOpen}>', '  <Modal.Header>'];
      if (f.has('stepper')) compLines.push('    <StepBadge current={2} total={4} />');
      compLines.push('    <Modal.Title>Удалить workspace</Modal.Title>');
      if (f.has('badge')) compLines.push('    <Badge tone="amber">Pro</Badge>');
      if (f.has('subtitle')) compLines.push('    <Modal.Description>Действие нельзя отменить</Modal.Description>');
      compLines.push('  </Modal.Header>', '  <Modal.Body>');
      if (f.has('banner')) compLines.push('    <Alert tone="warning">Активна платная подписка</Alert>');
      compLines.push('    <Text>Все проекты и история токенов будут удалены.</Text>', '  </Modal.Body>', '  <Modal.Footer>');
      if (f.has('checkbox')) compLines.push('    <Checkbox label="Я понимаю последствия" onChange={setAck} />');
      if (f.has('thirdBtn')) compLines.push('    <Button variant="ghost" onClick={openDocs}>Справка</Button>');
      compLines.push('    <Button variant="secondary" onClick={close}>Отмена</Button>');
      compLines.push('    <Button variant="destructive">Удалить</Button>');
      compLines.push('  </Modal.Footer>', '</Modal>');

      compCodeEl.textContent =
        compMode === 'monolith'
          ? `<Modal\n  ${monoProps.join('\n  ')}\n/>`
          : compLines.join('\n');

      const monoCount = monoProps.length;
      const monoFigmaVariants = Math.pow(2, f.size + 1) * 2;

      compMetricsEl.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Пропсов у Modal</div>
          <div class="metric-card-val" style="color:${compMode === 'monolith' ? 'var(--rose)' : 'var(--emerald)'};">${compMode === 'monolith' ? monoCount : 3}</div>
          <div class="metric-card-sub">${compMode === 'monolith' ? 'Растут с каждой фичей' : 'Ядро стабильно (open, size, onOpenChange)'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Комбинаций в Figma</div>
          <div class="metric-card-val" style="color:${compMode === 'monolith' ? 'var(--rose)' : 'var(--emerald)'};">${compMode === 'monolith' ? monoFigmaVariants : 3}</div>
          <div class="metric-card-sub">${compMode === 'monolith' ? 'Матрица вариантов взрывается' : '3 размера каркаса + 3 слота'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Нужен PR в ДС под новую фичу?</div>
          <div class="metric-card-val" style="font-size:15px; color:${compMode === 'monolith' ? 'var(--amber)' : 'var(--emerald)'};">${compMode === 'monolith' ? 'Да, каждый раз' : 'Нет, собирают сами'}</div>
          <div class="metric-card-sub">${compMode === 'monolith' ? 'ДС становится узким горлышком' : 'Продукт комбинирует готовые блоки'}</div>
        </div>
      `;
    }

    rootEl.querySelectorAll('#compFeaturesGroup27 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const feat = btn.dataset.feat;
        if (activeFeats.has(feat)) {
          activeFeats.delete(feat);
          btn.classList.remove('active');
        } else {
          activeFeats.add(feat);
          btn.classList.add('active');
        }
        renderCompSim();
      });
    });

    rootEl.querySelectorAll('#compModeTabs27 .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#compModeTabs27 .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        compMode = btn.dataset.mode;
        renderCompSim();
      });
    });

    const compResetBtn = rootEl.querySelector('#compResetBtn27');
    if (compResetBtn) {
      compResetBtn.addEventListener('click', () => {
        activeFeats.clear();
        activeFeats.add('subtitle');
        activeFeats.add('badge');
        rootEl.querySelectorAll('#compFeaturesGroup27 .pill-toggle').forEach((b) => {
          b.classList.toggle('active', activeFeats.has(b.dataset.feat));
        });
        renderCompSim();
      });
    }
    renderCompSim();

    /* 3. Accordions, Checklists & Quiz */
    helpers.bindAccordions(rootEl);
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer27'),
      rootEl.querySelector('#quizReset27'),
      [
        {
          q: '1. Почему в Figma и коде критически важно использовать одинаковые имена пропсов (например, `variant` и `size`)?',
          options: [
            'Без этого Figma не сможет экспортировать SVG',
            'Убирает «перевод» при передаче в разработку, снижает число багов и позволяет точно связывать макеты с кодом через Figma Code Connect',
            'Уменьшает размер шрифтов на странице',
            'Это требование исключительно для Android'
          ],
          answer: 1,
          explanation: 'Единый словарь API экономит время на каждом ревью и превращает Dev Mode в достоверный источник кода, а не приблизительный набросок.'
        },
        {
          q: '2. В компоненте `Card` продуктовые команды постоянно просят добавить то бейдж, то график, то строку аватаров, то меню действий. Как спроектировать API?',
          options: [
            'Добавить 25 булевых пропсов `showBadge`, `showChart`, `showAvatars`, `showMenu`',
            'Сделать композицию со слотами (`Card.Header`, `Card.Body`, `Card.Footer` в коде и Slot-компоненты в Figma)',
            'Создать 18 отдельных компонентов `CardWithChart`, `CardWithAvatars` и т.д.',
            'Запретить командам менять карточку'
          ],
          answer: 1,
          explanation: 'Слотовая композиция сохраняет стабильные отступы, радиусы и тени контейнера, не блокируя продуктовую гибкость и не раздувая матрицу вариантов.'
        },
        {
          q: '3. Что не так с одновременным включением `loading={true}` и `disabled={true}` на кнопке отправки формы?',
          options: [
            'Кнопка станет слишком широкой',
            'Атрибут `disabled` сбрасывает клавиатурный фокус и скрывает элемент от части скринридеров; при загрузке лучше оставлять фокус и использовать `aria-busy="true"` с блокировкой повторного клика',
            'Браузер запрещает иметь два булевых пропса на кнопке',
            'Никакой проблемы нет'
          ],
          answer: 1,
          explanation: 'Пользователь с клавиатурой или скринридером должен получить подтверждение, что форма отправляется, а не внезапно потерять фокус.'
        },
        {
          q: '4. Какое свойство кнопки лучше описывает иконку, чем единый enum `iconPosition="left|right|both|none"`?',
          options: [
            'Два отдельных слотовых пропса `leadingIcon` и `trailingIcon` (в Figma — Boolean + Instance Swap)',
            'Текстовая строка с SVG-кодом',
            'Отдельный компонент для каждой иконки из набора',
            'Числовой индекс иконки от 1 до 200'
          ],
          answer: 0,
          explanation: '`leadingIcon` и `trailingIcon` напрямую соответствуют слотам в коде, работают для RTL-языков и не множат варианты в Figma.'
        },
        {
          q: '5. Какой раздел документации компонента чаще всего забывают, из-за чего разработчики додумывают поведение на свой вкус?',
          options: [
            'Историю создания логотипа компании',
            'Крайние случаи переполнения текста, клавиатурное управление (A11y Contract) и правило выбора альтернативного компонента',
            'Список всех дизайнеров компании',
            'Цветовую палитру Primitives'
          ],
          answer: 1,
          explanation: 'Когда в спеке нет ответа про длинные строки, Tab/Escape и разницу между Toast и Alert, каждая продуктовая команда придумывает свою версию.'
        },
        {
          q: '6. Для какого компонента плоские пропсы обычно удобнее слотовой композиции?',
          options: [
            'Для сложного Modal с переменным содержимым',
            'Для атомарного Badge или Button с фиксированной структурой',
            'Для целой страницы настроек',
            'Для таблицы с кастомными ячейками'
          ],
          answer: 1,
          explanation: 'У атомарных элементов структура жёсткая, поэтому `variant`, `size` и `leadingIcon` читаются проще и защищают от случайного нарушения визуала.'
        }
      ]
    );
  }
};
