window.UX_LESSONS['25-design-systems-architecture'] = {
  lead: 'UI-кит в Figma ещё не делает работу быстрее. Разбираем, в какой момент дизайн-система начинает окупаться, как выбрать стек (Headless vs своя библиотека), из каких пяти слоёв состоит архитектура и как разобрать хаос продукта через Interface Inventory.',
  html: `
    <section class="lesson-section">
      <h2 id="ds-spectrum-25">Style Guide, UI Kit, Component Library или Design System</h2>
      <p>Команды часто говорят «нам нужна дизайн-система», хотя на деле имеют в виду набор карточек в Figma или один файл со шрифтами. Путаница в терминах стоит дорого: стартап из четырёх человек тратит три месяца на архитектуру уровня IBM Carbon вместо запуска продукта, а крупный финтех пытается склеить шесть приложений на одном UI-ките без кода и правил.</p>
      <p>Четыре уровня зрелости отличаются не красотой компонентов, а связью с кодом и процессами поддержки.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Артефакт</th>
              <th>Что внутри</th>
              <th>Связь с кодом</th>
              <th>Когда достаточно</th>
              <th>Где ломается</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Style Guide</strong></td>
              <td>Цвета, шрифты, логотип, сетка, тон текста</td>
              <td>Нет, это статичный документ</td>
              <td>Лендинги, маркетинг, ранний MVP</td>
              <td>Как только появляются интерактивные экраны и состояния</td>
            </tr>
            <tr>
              <td><strong>UI Kit</strong></td>
              <td>Компоненты в Figma с вариантами и переменными</td>
              <td>Односторонняя: разработчики верстают руками по макету</td>
              <td>1 продукт, 1–2 дизайнера, быстрые гипотезы</td>
              <td>Макеты и продакшн расходятся за 2–3 спринта</td>
            </tr>
            <tr>
              <td><strong>Component Library</strong></td>
              <td>Пакет компонентов в коде (React/Vue/SwiftUI) + Storybook</td>
              <td>Реальный код, но часто без гайдлайнов применения</td>
              <td>Инженерная команда 5–15 человек на одном продукте</td>
              <td>Разработчики собирают экраны из верных кирпичей, но с разным UX</td>
            </tr>
            <tr>
              <td><strong>Design System</strong></td>
              <td>Токены, Figma + код, документация Do/Don’t, a11y, процесс обновлений и владелец</td>
              <td>Двусторонняя: токены из JSON, Code Connect, SemVer-релизы</td>
              <td>2+ продукта или 15+ инженеров и дизайнеров</td>
              <td>Умирает без выделенного времени на поддержку и ревью</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout callout-staff">
        <div class="callout-title">Правило Staff-дизайнера: система окупается на повторениях</div>
        <p>Дизайн-система — это инфраструктурный продукт, у которого внутренние клиенты (дизайнеры и инженеры). Один сложный компонент вроде <code>Combobox</code> с доступностью с клавиатуры, виртуализацией, мобильной шторкой и документацией стоит 3–5 недель работы пары «дизайнер + инженер». Если этот контрол нужен в одном экране одного продукта — дешевле купить или взять готовый Headless-примитив, чем писать свой с нуля.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ds-strategy-calc-25">Экономика выбора: Headless-примитивы vs своя ДС</h2>
      <p>В 2026 году почти никто не пишет с нуля поведение модальных окон, выпадающих списков, вкладок и тултипов. Сделать руками корректный Focus Trap, обработку клавиши Escape, позиционирование поверх скролла и озвучку в VoiceOver/NVDA — месяцы скрытой работы, которую пользователь даже не заметит, пока она не сломается.</p>
      <p>Поэтому индустрия разделила <strong>поведение и доступность</strong> (Headless-слой: Radix Primitives, React Aria, Ark UI, Base UI) и <strong>визуальный язык</strong> (ваши токены, типографика, отступы и фирменная эстетика поверх примитивов).</p>

      <div class="widget-card" id="dsCalcWidget25">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор стратегии дизайн-системы</div>
            <div class="widget-subtitle">Задайте параметры вашей компании и получите архитектурную стратегию, оценку затрат и план на 90 дней</div>
          </div>
          <span class="badge badge-accent" id="dsStrategyBadge25">Токены + Headless</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label">
                <span>Дизайнеры + фронтенд/мобайл</span>
                <span class="control-value" id="dsTeamVal25">12 чел.</span>
              </div>
              <input type="range" id="dsTeamRange25" min="2" max="120" value="12" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Число продуктов / витрин</span>
                <span class="control-value" id="dsProdVal25">2 продукта</span>
              </div>
              <input type="range" id="dsProdRange25" min="1" max="10" value="2" />
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Платформы</span>
                <span class="control-value" id="dsPlatVal25">Web + iOS</span>
              </div>
              <div class="pill-toggle-group" id="dsPlatGroup25">
                <button type="button" class="pill-toggle" data-plat="1">Только Web</button>
                <button type="button" class="pill-toggle active" data-plat="2">Web + 1 Mobile</button>
                <button type="button" class="pill-toggle" data-plat="3">Web + iOS + Android</button>
              </div>
            </div>
            <div class="control-group">
              <div class="control-label">
                <span>Зрелость продукта</span>
                <span class="control-value" id="dsStageVal25">Growth</span>
              </div>
              <div class="pill-toggle-group" id="dsStageGroup25">
                <button type="button" class="pill-toggle" data-stage="mvp">Поиск PMF</button>
                <button type="button" class="pill-toggle active" data-stage="growth">Рост</button>
                <button type="button" class="pill-toggle" data-stage="scale">Масштаб / Enterprise</button>
              </div>
            </div>
          </div>

          <div class="studio-canvas">
            <div id="dsStrategyCard25" style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:18px 20px;"></div>
          </div>

          <div class="metrics-strip" id="dsCalcMetrics25"></div>
        </div>
      </div>

      <h3>Сравнение подходов к базе компонентов (2026)</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Подход</th>
              <th>Примеры стека</th>
              <th>Плюсы</th>
              <th>Скрытая цена</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Готовая стилизованная библиотека</strong></td>
              <td>MUI, Ant Design, Chakra, Mantine</td>
              <td>Быстрый старт за 1–2 дня, богатые таблицы и дейтпикеры</td>
              <td>Тяжело перекрасить под уникальный бренд; борьба со стилями при обновлениях</td>
            </tr>
            <tr>
              <td><strong>Headless-примитивы + свои токены</strong></td>
              <td>Radix UI, React Aria, Ark UI, Base UI + Tailwind / CSS Variables</td>
              <td>100% контроль визуала, a11y и клавиатура из коробки, быстрая сборка</td>
              <td>Нужно продумать свой слой токенов и визуальные состояния руками</td>
            </tr>
            <tr>
              <td><strong>Копируемые исходники</strong></td>
              <td>shadcn/ui подход (код живёт в вашем репозитории)</td>
              <td>Нет «чёрного ящика», легко кастомизировать под бизнес-логику</td>
              <td>Обновления багфиксов и a11y приходится переносить в свои форки вручную</td>
            </tr>
            <tr>
              <td><strong>Полностью своя ДС с нуля</strong></td>
              <td>Carbon, Polaris, Spectrum, своя кросс-платформенная система</td>
              <td>Полное соответствие домену, свои нативные движки iOS/Android/Web</td>
              <td>От 3–5 выделенных FTE в год; не окупается при команде меньше 40–50 человек</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="ds-layers-25">Пять слоёв архитектуры дизайн-системы</h2>
      <p>Метафора «атомов и молекул» Брэда Фроста помогла индустрии в 2013 году, но на практике команды постоянно спорят, считать ли поле поиска молекулой или организмом. Современная инженерная архитектура делит систему по <strong>частоте изменений и зоне ответственности</strong> на пять чётких слоёв.</p>

      <div class="widget-card" id="dsLayersWidget25">
        <div class="widget-header">
          <div>
            <div class="widget-title">Карта слоёв архитектуры ДС</div>
            <div class="widget-subtitle">Кликните на любой слой, чтобы увидеть состав, владельца, ритм изменений и частую ошибку</div>
          </div>
          <span class="badge badge-violet">5 слоёв</span>
        </div>
        <div class="widget-body">
          <div class="timeline-track" id="dsLayersTrack25">
            <button type="button" class="timeline-step active" data-layer="0">
              <div class="timeline-step-num">Слой 01</div>
              <div class="timeline-step-name">Foundations</div>
            </button>
            <button type="button" class="timeline-step" data-layer="1">
              <div class="timeline-step-num">Слой 02</div>
              <div class="timeline-step-name">Primitives</div>
            </button>
            <button type="button" class="timeline-step" data-layer="2">
              <div class="timeline-step-num">Слой 03</div>
              <div class="timeline-step-name">Components</div>
            </button>
            <button type="button" class="timeline-step" data-layer="3">
              <div class="timeline-step-num">Слой 04</div>
              <div class="timeline-step-name">Patterns</div>
            </button>
            <button type="button" class="timeline-step" data-layer="4">
              <div class="timeline-step-num">Слой 05</div>
              <div class="timeline-step-name">Templates</div>
            </button>
          </div>
          <div class="timeline-detail" id="dsLayersDetail25"></div>
        </div>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Антипаттерн «перевёрнутой пирамиды»</div>
        <p>Команда вносит в общую библиотеку 140 готовых экранов и бизнес-карточек (слой Templates), но не зафиксировала базовые токены отступов и 15 главных компонентов. Через два месяца каждый продуктовый дизайнер отсоединяет (Detach) эти экраны, потому что бизнес-требования поменялись, и библиотека превращается в кладбище мёртвых макетов.</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="interface-inventory-25">Interface Inventory: аудит хаоса перед стартом</h2>
      <p>Не начинайте дизайн-систему с рисования идеальной кнопки в чистом файле. Сначала проведите <strong>Interface Inventory</strong> (инвентаризацию интерфейса): пройдитесь по живому продакшну, сделайте скриншоты всех кнопок, инпутов, модалок, тегов и алертов и сложите их на одну доску по категориям.</p>
      <p>Обычно на этом шаге стейкхолдеры впервые видят масштаб проблемы: 11 оттенков синего, 7 разных скруглений и 9 версий кнопки «Сохранить». Такой слайд продаёт бюджет на дизайн-систему лучше любой презентации о «консистентности».</p>

      <div class="widget-card" id="inventoryWidget25">
        <div class="widget-header">
          <div>
            <div class="widget-title">Лаборатория Interface Inventory: склейка 9 дублей кнопок в 3 роли</div>
            <div class="widget-subtitle">Назначьте каждой кнопке из продакшна целевую роль в будущей ДС и посмотрите, насколько сократится библиотека</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-amber" id="invProgressBadge25">Разобрано: 0 / 9</span>
            <button type="button" class="btn btn-sm btn-secondary" id="invAutoBtn25">Склеить эталонно</button>
            <button type="button" class="btn btn-sm btn-secondary" id="invResetBtn25">Сбросить</button>
          </div>
        </div>
        <div class="widget-body">
          <div class="studio-canvas">
            <div id="invBoard25" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:12px;"></div>
          </div>
          <div class="metrics-strip" id="invMetrics25"></div>
          <div id="invSummary25" class="level-verdict" style="margin-top:14px;"></div>
        </div>
      </div>

      <h3>Как защитить дизайн-систему от провала в первые 6 месяцев</h3>
      <ul>
        <li><strong>Не рисуйте впрок.</strong> Добавляйте компонент в ДС, только когда он реально нужен минимум в двух сценариях продукта.</li>
        <li><strong>Начинайте с «пилотного экрана».</strong> Переведите на новые токены и 6 базовых компонентов один живой экран с высоким трафиком — сразу вскроются пробелы в контрасте, состояниях и пропсах.</li>
        <li><strong>Не замораживайте продуктовые релизы.</strong> ДС внедряется параллельно: новые экраны собираются на системе, старые мигрируют по мере плановых доработок.</li>
      </ul>
    </section>

    <section class="lesson-section">
      <h2 id="practice-25">Практическое задание: Interface Inventory реального сервиса</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 25 · 40 минут</div>
        <h3 style="margin-top:0;">Проведите аудит UI-дублей и соберите план унификации</h3>
        <p>Откройте рабочий проект или любой крупный веб-сервис (маркетплейс, банк, SaaS-кабинет). Пройдите 5–7 ключевых экранов, соберите на доску в Figma/FigJam все найденные варианты кнопок, полей ввода и бейджей статусов и составьте короткий план консолидации.</p>
        <ul class="checklist" data-checklist-id="l25-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Собрано минимум 15 скриншотов живых элементов из продакшна, сгруппированных по категориям (Buttons, Inputs, Badges/Alerts).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Посчитано текущее число уникальных стилей (оттенки, радиусы, высоты) и зафиксировано целевое сокращение (например, с 12 до 4).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Для каждого дубля помечено решение: «Слить в роль X», «Заменить ссылкой/иконкой» или «Оставить как локальный паттерн».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Выбрана архитектурная стратегия (Headless + токены / готовая библиотека / своя ДС) с аргументацией под размер команды.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Определён 1 пилотный экран и список первых 6–8 компонентов, которые дадут 80% покрытия интерфейса.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-25">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по Уроку 25</div>
            <div class="widget-subtitle">Проверьте умение выбирать стратегию и архитектуру дизайн-системы</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset25">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer25"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. DS Strategy Calculator */
    const teamRange = rootEl.querySelector('#dsTeamRange25');
    const prodRange = rootEl.querySelector('#dsProdRange25');
    const teamVal = rootEl.querySelector('#dsTeamVal25');
    const prodVal = rootEl.querySelector('#dsProdVal25');
    const platVal = rootEl.querySelector('#dsPlatVal25');
    const stageVal = rootEl.querySelector('#dsStageVal25');
    const stratBadge = rootEl.querySelector('#dsStrategyBadge25');
    const stratCard = rootEl.querySelector('#dsStrategyCard25');
    const calcMetrics = rootEl.querySelector('#dsCalcMetrics25');

    let platCount = 2;
    let stage = 'growth';

    function pluralProd(n) {
      if (n === 1) return '1 продукт';
      if (n >= 2 && n <= 4) return `${n} продукта`;
      return `${n} продуктов`;
    }

    function renderCalc() {
      if (!teamRange || !prodRange || !stratCard) return;
      const team = Number(teamRange.value);
      const prods = Number(prodRange.value);

      teamVal.textContent = `${team} чел.`;
      prodVal.textContent = pluralProd(prods);
      platVal.textContent = platCount === 1 ? 'Только Web' : platCount === 2 ? 'Web + 1 Mobile' : 'Web + iOS + Android';
      stageVal.textContent = stage === 'mvp' ? 'Поиск PMF' : stage === 'growth' ? 'Рост' : 'Масштаб / Enterprise';

      // Score from 0 to 100
      let score = 0;
      score += Math.min(40, team * 0.45);
      score += Math.min(28, (prods - 1) * 4.5);
      score += (platCount - 1) * 11;
      score += stage === 'mvp' ? -15 : stage === 'growth' ? 8 : 18;
      score = Math.max(5, Math.min(100, Math.round(score)));

      let tier;
      if (score < 32 || (stage === 'mvp' && team < 12)) {
        tier = {
          badge: 'Токены + Headless / UI-база',
          badgeCls: 'badge badge-emerald',
          title: 'Лёгкий старт: семантические токены поверх готового примитива',
          stack: 'Figma Variables (15–20 токенов) + Radix / Ark UI / shadcn-подход (или нативные контролы HIG/M3)',
          fte: '0.2–0.5 FTE (часть времени продуктового дизайнера и фронтендера)',
          payback: 'Окупается за 3–6 недель',
          plan: [
            'Зафиксируйте цвета, типографику и 8pt-отступы в переменных — без раздувания библиотеки.',
            'Возьмите проверенные Headless-примитивы для диалогов, селектов и тултипов, чтобы не тратить спринты на a11y.',
            'Не стройте отдельный портал документации: держите правила прямо рядом с компонентами в Figma и README.'
          ],
          risk: 'Главный риск на этом этапе — оверинжиниринг: потратить квартал на «идеальную ДС», пока продукт ещё ищет рынок.'
        };
      } else if (score < 68) {
        tier = {
          badge: 'Своя базовая ДС поверх Headless',
          badgeCls: 'badge badge-accent',
          title: 'Собственная компонентная система поверх Headless-движка',
          stack: 'W3C DTCG JSON → Style Dictionary + Radix / React Aria + Storybook + Figma Code Connect',
          fte: '1.5–3 FTE (1 дизайнер ДС + 1–2 дизайн-инженера)',
          payback: 'Окупается за 4–7 месяцев',
          plan: [
            'Проведите Interface Inventory по всем продуктам и сократите дубли базовых контролов в 2–3 раза.',
            'Запустите трёхуровневые токены с доставкой в Web и мобильные платформы из одного репозитория.',
            'Внедрите 15–20 ядерных компонентов, семантическое версионирование и еженедельные Office Hours.'
          ],
          risk: 'Главный риск — сделать Figma быстрее кода. Компонент считается готовым, только когда он опубликован и в макетах, и в пакете.'
        };
      } else {
        tier = {
          badge: 'Выделенная платформа ДС',
          badgeCls: 'badge badge-violet',
          title: 'Полноценная кросс-платформенная Design System Platform',
          stack: 'Собственная токен-шина (Web/iOS/Android), выделенные пакеты компонентов, мультибренд, автотесты a11y и визуальной регрессии',
          fte: '4–8+ FTE (Core-команда + федеративные контрибьюторы из продуктовых стримов)',
          payback: 'Окупается за 9–14 месяцев при высокой доле внедрения',
          plan: [
            'Разделите слои: Core-команда владеет Foundations, Primitives и 25 базовыми компонентами; доменные паттерны ведут продуктовые команды.',
            'Настройте автоматический сбор метрик: Adoption Rate, Detach Rate, покрытие токенами и SLA ревью контрибьюций.',
            'Заведите формальный процесс RFC, Deprecation Policy и кодемоды для безболезненных мажорных обновлений.'
          ],
          risk: 'Главный риск — превратиться в «полицию дизайна» с месячными очередями. Спасают прозрачный Contribution Model и фокус на скорости команд.'
        };
      }

      stratBadge.className = tier.badgeCls;
      stratBadge.textContent = tier.badge;

      stratCard.innerHTML = `
        <div style="font-size:16px; font-weight:750; margin-bottom:6px; color:var(--text);">${tier.title}</div>
        <div style="font-size:13.5px; color:var(--text-secondary); margin-bottom:12px;"><strong>Рекомендуемый стек:</strong> ${tier.stack}</div>
        <div style="font-size:13px; font-weight:700; color:var(--text); margin-bottom:6px;">План на первые 90 дней:</div>
        <ol style="margin:0 0 12px 18px; padding:0; font-size:13.5px; color:var(--text-secondary); line-height:1.55;">
          ${tier.plan.map((p) => `<li style="margin-bottom:4px;">${p}</li>`).join('')}
        </ol>
        <div style="font-size:13px; padding:10px 12px; border-radius:8px; background:var(--amber-soft); border:1px solid var(--amber-border); color:var(--text);">
          <strong style="color:var(--amber);">Осторожно:</strong> ${tier.risk}
        </div>
      `;

      const estAnnualCost = Math.max(3, Math.round(score * 0.65 + platCount * 4));
      calcMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Индекс масштаба ДС</div>
          <div class="metric-card-val" style="color:var(--accent);">${score} / 100</div>
          <div class="metric-card-sub">${score < 32 ? 'Ранний этап' : score < 68 ? 'Точка окупаемости' : 'Крупная платформа'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Команда поддержки</div>
          <div class="metric-card-val" style="font-size:14.5px;">${tier.fte.split(' (')[0]}</div>
          <div class="metric-card-sub">Оценка выделенного ресурса</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Бюджет поддержки / год</div>
          <div class="metric-card-val">~${estAnnualCost} ч/мес</div>
          <div class="metric-card-sub">${tier.payback}</div>
        </div>
      `;
    }

    teamRange.addEventListener('input', renderCalc);
    prodRange.addEventListener('input', renderCalc);
    rootEl.querySelectorAll('#dsPlatGroup25 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#dsPlatGroup25 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        platCount = Number(btn.dataset.plat);
        renderCalc();
      });
    });
    rootEl.querySelectorAll('#dsStageGroup25 .pill-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        rootEl.querySelectorAll('#dsStageGroup25 .pill-toggle').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        stage = btn.dataset.stage;
        renderCalc();
      });
    });
    renderCalc();

    /* 2. Five Layers Interactive Explorer */
    const layersData = [
      {
        title: 'Слой 01 · Foundations (Фундамент)',
        owner: 'Core DS Team (дизайнер + инженер)',
        cadence: 'Меняется редко: 1–2 раза в год (ребрендинг, новая тема)',
        items: 'Цветовые токены (OKLCH, Light/Dark), типографическая шкала, 8pt-сетка и отступы, радиусы, тени/возвышения, кривые анимаций, сетка иконок.',
        mistake: 'Хардкодить HEX-цвета и случайные отступы (13px, 19px) прямо внутри компонентов вместо ссылок на переменные.'
      },
      {
        title: 'Слой 02 · Primitives (Поведенческие примитивы)',
        owner: 'Design Engineers / Frontend Platform',
        cadence: 'Обновления безопасности, багфиксы браузеров и WCAG',
        items: 'Нестилизованная логика фокуса, порталов, оверлеев, клавиш стрелок, ARIA-ролей и Dismissable Layer (Radix Primitives, React Aria, Ark UI).',
        mistake: 'Писать собственный Popover и Focus Trap с нуля ради «экономии 12 КБ бандла» и потом годами ловить баги в Safari и VoiceOver.'
      },
      {
        title: 'Слой 03 · Components (Базовые UI-компоненты)',
        owner: 'Core DS Team + ревью продуктовых команд',
        cadence: 'Регулярные минорные релизы раз в 1–2 недели',
        items: 'Button, Input, Select, Checkbox, Switch, Tabs, Modal, Toast, Tooltip, Badge, Avatar, Table. Универсальные кирпичи без привязки к бизнес-домену.',
        mistake: 'Добавлять внутрь базовой кнопки пропс `isCheckoutPromo` или 35 булевых флагов на все случаи жизни.'
      },
      {
        title: 'Слой 04 · Patterns (Сценарные паттерны)',
        owner: 'Совместно: DS Team + ведущие продуктовые дизайнеры',
        cadence: 'Развиваются по мере роста сценариев продукта',
        items: 'Повторяемые UX-решения: валидация форм, пустые состояния, массовые действия в таблице, загрузка файлов, подтверждение удаления, фильтры каталога.',
        mistake: 'Описывать паттерны только словами без живых примеров, из-за чего каждая команда трактует их по-своему.'
      },
      {
        title: 'Слой 05 · Templates & Domain Blocks (Продуктовые шаблоны)',
        owner: 'Продуктовые команды (локальные библиотеки доменов)',
        cadence: 'Меняются каждый спринт под гипотезы и A/B-тесты',
        items: 'Карточка заказа, шапка дашборда логистики, форма оформления подписки, виджет аналитики. Живут в локальной библиотеке домена, а не в глобальном ядре.',
        mistake: 'Заталкивать доменные карточки в общую ДС компании: ядро раздувается и начинает тормозить продуктовые эксперименты.'
      }
    ];

    const layersDetail = rootEl.querySelector('#dsLayersDetail25');
    function renderLayer(idx) {
      const d = layersData[idx];
      if (!layersDetail || !d) return;
      layersDetail.innerHTML = `
        <div style="font-size:15.5px; font-weight:750; margin-bottom:10px; color:var(--text);">${d.title}</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; margin-bottom:12px;">
          <div style="padding:10px 12px; border-radius:8px; background:var(--surface); border:1px solid var(--border); font-size:13px;">
            <div style="color:var(--text-muted); font-size:11.5px; font-weight:650;">Кто отвечает</div>
            <div style="margin-top:3px; font-weight:600;">${d.owner}</div>
          </div>
          <div style="padding:10px 12px; border-radius:8px; background:var(--surface); border:1px solid var(--border); font-size:13px;">
            <div style="color:var(--text-muted); font-size:11.5px; font-weight:650;">Ритм изменений</div>
            <div style="margin-top:3px; font-weight:600;">${d.cadence}</div>
          </div>
        </div>
        <p style="margin:0 0 10px; font-size:14px;"><strong>Состав:</strong> ${d.items}</p>
        <p style="margin:0; font-size:13.5px; color:var(--rose);"><strong>Типовая ошибка:</strong> ${d.mistake}</p>
      `;
    }

    rootEl.querySelectorAll('#dsLayersTrack25 .timeline-step').forEach((step) => {
      step.addEventListener('click', () => {
        rootEl.querySelectorAll('#dsLayersTrack25 .timeline-step').forEach((s) => s.classList.remove('active'));
        step.classList.add('active');
        renderLayer(Number(step.dataset.layer));
      });
    });
    renderLayer(0);

    /* 3. Interface Inventory Lab (9 duplicate buttons -> 3 roles) */
    const invItems = [
      {
        id: 'b1',
        source: 'Экран оплаты',
        label: 'Оплатить 4 900 ₽',
        style: 'background:#2563EB; color:#fff; border:none; border-radius:8px; padding:9px 16px; font-weight:700;',
        ideal: 'primary',
        note: 'Главное действие экрана — чистый Primary.'
      },
      {
        id: 'b2',
        source: 'Модалка профиля',
        label: 'Сохранить',
        style: 'background:linear-gradient(135deg,#3B82F6,#1D4ED8); color:#fff; border:none; border-radius:999px; padding:8px 18px; font-weight:600;',
        ideal: 'primary',
        note: 'Самодельный градиент и пилюля. Сливается в стандартный Primary.'
      },
      {
        id: 'b3',
        source: 'Баннер онбординга',
        label: 'Начать работу',
        style: 'background:#4338CA; color:#fff; border:none; border-radius:4px; padding:10px 15px; font-weight:700;',
        ideal: 'primary',
        note: 'Третий оттенок синего и острый угол 4px — тоже Primary.'
      },
      {
        id: 'b4',
        source: 'Фильтры каталога',
        label: 'Экспорт CSV',
        style: 'background:#FFFFFF; color:#1E293B; border:1px solid #CBD5E1; border-radius:8px; padding:8px 14px; font-weight:600;',
        ideal: 'secondary',
        note: 'Второстепенное действие рядом с контентом — Secondary.'
      },
      {
        id: 'b5',
        source: 'Модалка редактирования',
        label: 'Отмена',
        style: 'background:#E2E8F0; color:#334155; border:none; border-radius:6px; padding:8px 14px; font-weight:600;',
        ideal: 'secondary',
        note: 'Серая заливка создаёт отдельный стиль; унифицируем в Secondary (или Ghost).'
      },
      {
        id: 'b6',
        source: 'Карточка тарифа',
        label: 'Подробнее',
        style: 'background:transparent; color:#2563EB; border:1.5px dashed #93C5FD; border-radius:8px; padding:7px 14px; font-weight:600;',
        ideal: 'secondary',
        note: 'Пунктирная обводка для навигации — лишний стиль, переносим в Secondary или текстовую ссылку.'
      },
      {
        id: 'b7',
        source: 'Настройки команды',
        label: 'Удалить проект',
        style: 'background:#DC2626; color:#fff; border:none; border-radius:8px; padding:8px 14px; font-weight:700;',
        ideal: 'destructive',
        note: 'Необратимое удаление — системная роль Destructive.'
      },
      {
        id: 'b8',
        source: 'Карточка участника',
        label: 'Исключить',
        style: 'background:#FEE2E2; color:#B91C1C; border:1px solid #FCA5A5; border-radius:20px; padding:7px 14px; font-weight:700;',
        ideal: 'destructive',
        note: 'Опасное действие, переносим в единую роль Destructive (тон subtle или solid).'
      },
      {
        id: 'b9',
        source: 'Старый раздел биллинга',
        label: 'Отменить изменения',
        style: 'background:#EF4444; color:#fff; border:none; border-radius:4px; padding:8px 14px; font-weight:700;',
        ideal: 'secondary',
        note: 'Ловушка! «Отменить» — не разрушительное удаление данных, красный цвет пугает пользователя. Правильная роль — Secondary.'
      }
    ];

    const invChoices = {};
    const invBoard = rootEl.querySelector('#invBoard25');
    const invProgress = rootEl.querySelector('#invProgressBadge25');
    const invMetrics = rootEl.querySelector('#invMetrics25');
    const invSummary = rootEl.querySelector('#invSummary25');

    const roleMeta = {
      primary: { label: 'Primary', cls: 'badge-accent' },
      secondary: { label: 'Secondary', cls: 'badge-emerald' },
      destructive: { label: 'Destructive', cls: 'badge-rose' }
    };

    function renderInventory() {
      if (!invBoard) return;
      const assignedCount = Object.keys(invChoices).length;
      const correctCount = invItems.filter((it) => invChoices[it.id] === it.ideal).length;
      const uniqueRoles = new Set(Object.values(invChoices)).size;

      invProgress.textContent = `Разобрано: ${assignedCount} / ${invItems.length}`;
      invProgress.className = assignedCount === invItems.length && correctCount === invItems.length
        ? 'badge badge-emerald'
        : assignedCount === invItems.length
        ? 'badge badge-amber'
        : 'badge badge-accent';

      invBoard.innerHTML = invItems
        .map((it) => {
          const picked = invChoices[it.id];
          const isRight = picked === it.ideal;
          const borderCol = !picked
            ? 'var(--border)'
            : isRight
            ? 'var(--emerald-border)'
            : 'var(--amber-border)';
          return `
            <div style="background:var(--surface); border:1px solid ${borderCol}; border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <span style="font-size:11.5px; color:var(--text-muted); font-weight:650;">${it.source}</span>
                ${picked ? `<span class="badge ${roleMeta[picked].cls}">${roleMeta[picked].label}</span>` : '<span class="badge" style="background:var(--bg-subtle); color:var(--text-muted);">Не назначено</span>'}
              </div>
              <div style="min-height:46px; display:flex; align-items:center; justify-content:center; background:var(--bg); border-radius:8px; padding:8px;">
                <span style="display:inline-block; font-size:13px; line-height:1.2; ${it.style}">${it.label}</span>
              </div>
              <div class="pill-toggle-group" style="justify-content:center;">
                <button type="button" class="pill-toggle ${picked === 'primary' ? 'active' : ''}" data-inv="${it.id}" data-role="primary" style="padding:4px 8px; font-size:11.5px;">Primary</button>
                <button type="button" class="pill-toggle ${picked === 'secondary' ? 'active' : ''}" data-inv="${it.id}" data-role="secondary" style="padding:4px 8px; font-size:11.5px;">Secondary</button>
                <button type="button" class="pill-toggle ${picked === 'destructive' ? 'active' : ''}" data-inv="${it.id}" data-role="destructive" style="padding:4px 8px; font-size:11.5px;">Destructive</button>
              </div>
              ${
                picked
                  ? `<div style="font-size:12px; line-height:1.45; color:${isRight ? 'var(--emerald)' : 'var(--amber)'};">${isRight ? 'Верно: ' : 'Проверьте смысл: '}${it.note}</div>`
                  : ''
              }
            </div>
          `;
        })
        .join('');

      invBoard.querySelectorAll('button[data-inv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          invChoices[btn.dataset.inv] = btn.dataset.role;
          renderInventory();
        });
      });

      const remainingVariants = assignedCount === 0 ? 9 : Math.max(uniqueRoles, 9 - assignedCount + uniqueRoles);
      const reductionPct = Math.round(((9 - remainingVariants) / 9) * 100);

      invMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Стилей кнопок было</div>
          <div class="metric-card-val" style="color:var(--rose);">9</div>
          <div class="metric-card-sub">Разные HEX, радиусы и тени</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Осталось после склейки</div>
          <div class="metric-card-val" style="color:${remainingVariants <= 3 ? 'var(--emerald)' : 'var(--accent)'};">${remainingVariants}</div>
          <div class="metric-card-sub">Сокращение на ${reductionPct}%</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Точность ролей</div>
          <div class="metric-card-val">${correctCount} / ${invItems.length}</div>
          <div class="metric-card-sub">Особое внимание к кнопке «Отменить»</div>
        </div>
      `;

      if (assignedCount === 0) {
        invSummary.innerHTML = 'Кликайте по ролям под каждой кнопкой. Обратите внимание на кнопку <strong>«Отменить изменения»</strong> из старого биллинга — в ней спрятана классическая ошибка продуктового аудита.';
      } else if (assignedCount < invItems.length) {
        invSummary.innerHTML = `Разобрано ${assignedCount} из 9 дублей. Завершите инвентаризацию, чтобы увидеть итоговое сокращение вариантов.`;
      } else if (correctCount === invItems.length) {
        invSummary.innerHTML = '<strong>Отличная консолидация!</strong> 9 разрозненных кнопок сжались в 3 понятные системные роли (<code>primary</code>, <code>secondary</code>, <code>destructive</code>), а ложная красная кнопка «Отменить изменения» больше не пугает пользователей.';
      } else {
        invSummary.innerHTML = `Все 9 кнопок распределены (${correctCount} из 9 совпали с эталоном). Посмотрите жёлтые подсказки под спорными карточками — роль кнопки определяется действием, а не её старым цветом.`;
      }
    }

    const invAutoBtn = rootEl.querySelector('#invAutoBtn25');
    const invResetBtn = rootEl.querySelector('#invResetBtn25');
    if (invAutoBtn) {
      invAutoBtn.addEventListener('click', () => {
        invItems.forEach((it) => {
          invChoices[it.id] = it.ideal;
        });
        renderInventory();
        helpers.showToast('Эталонная склейка применена');
      });
    }
    if (invResetBtn) {
      invResetBtn.addEventListener('click', () => {
        Object.keys(invChoices).forEach((k) => delete invChoices[k]);
        renderInventory();
      });
    }
    renderInventory();

    /* 4. Checklists & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer25'),
      rootEl.querySelector('#quizReset25'),
      [
        {
          q: '1. Чем полноценная дизайн-система принципиально отличается от аккуратного UI-кита в Figma?',
          options: [
            'Количеством вариантов одной кнопки (в ДС их всегда больше 100)',
            'Наличием связи с кодом (токены, библиотека компонентов), правил применения, стандартов доступности и живого процесса поддержки',
            'Использованием только собственной гарнитуры шрифта',
            'Отсутствием любых правок после первого релиза'
          ],
          answer: 1,
          explanation: 'UI-кит — это статичная витрина в Figma. Дизайн-система объединяет токены, код, документацию и процесс обновлений, которым реально пользуются продуктовые команды.'
        },
        {
          q: '2. Стартап из 6 человек (1 дизайнер, 3 фронтендера) запускает первый веб-продукт и ищет Product-Market Fit. Какая стратегия оптимальна?',
          options: [
            'Заморозить продуктовые фичи на 3 месяца и написать свою библиотеку компонентов с нуля',
            'Зафиксировать 15–20 базовых токенов в Figma/CSS и собирать сложные контролы поверх Headless-примитивов (Radix, Ark UI) или готовой базы',
            'Сразу нанять отдельную команду дизайн-системы из 4 человек',
            'Обойтись вообще без переиспользуемых переменных цвета и шрифтов'
          ],
          answer: 1,
          explanation: 'На раннем этапе главная ценность — скорость проверки гипотез. Семантические токены + готовые доступные примитивы дают порядок за дни, а не месяцы.'
        },
        {
          q: '3. Зачем в 2026 году команды используют Headless-библиотеки (Radix Primitives, React Aria, Ark UI) под своим визуальным слоем?',
          options: [
            'Чтобы скопировать внешний вид Google Material без изменений',
            'Чтобы не писать с нуля сложную логику клавиатуры, Focus Trap, позиционирования оверлеев и ARIA-атрибутов, сохранив 100% контроля над своим визуалом',
            'Потому что Headless-библиотеки работают только в Figma и не требуют кода',
            'Чтобы отказаться от цветовых токенов'
          ],
          answer: 1,
          explanation: 'Headless берёт на себя самую дорогую и хрупкую часть — поведение и доступность, оставляя команде полную свободу в стилизации через свои токены.'
        },
        {
          q: '4. Куда в пятислойной архитектуре ДС следует положить карточку маршрута доставки, которая используется только в одном разделе логистического продукта?',
          options: [
            'В слой Foundations вместе с цветами',
            'В слой базовых Components общей дизайн-системы компании',
            'В локальную доменную библиотеку команды (слой Templates / Domain Blocks), собранную из общих компонентов',
            'В слой Headless Primitives'
          ],
          answer: 2,
          explanation: 'Специфичные доменные блоки меняются каждый спринт. Если тащить их в глобальное ядро, дизайн-система быстро раздуется и потеряет гибкость.'
        },
        {
          q: '5. Какую главную задачу решает Interface Inventory перед запуском работы над дизайн-системой?',
          options: [
            'Заменяет юзабилити-тестирование на пользователях',
            'Наглядно показывает дубли и расхождения в живом продакшне, даёт список приоритетных компонентов и помогает обосновать бюджет перед бизнесом',
            'Автоматически конвертирует Figma-макеты в React-код',
            'Определяет цветовую модель OKLCH'
          ],
          answer: 1,
          explanation: 'Одна доска с 9 разными версиями кнопки из реального продакшна снимает споры о нужности ДС и сразу задаёт измеримый план консолидации.'
        },
        {
          q: '6. На инвентаризации вы нашли в старом разделе ярко-красную кнопку «Отменить изменения». Как с ней поступить при переносе в ДС?',
          options: [
            'Отнести в роль Destructive, потому что она исторически красная',
            'Перевести в нейтральную роль Secondary/Ghost: отмена редактирования не удаляет данные безвозвратно, а красный цвет создаёт ложную тревогу',
            'Удалить кнопку отмены из всех модальных окон',
            'Сделать её оранжевой, чтобы оставить компромисс'
          ],
          answer: 1,
          explanation: 'Системная роль кнопки определяется семантикой действия, а не старым стилем. Destructive резервируется только под опасные или необратимые операции.'
        }
      ]
    );
  }
};
