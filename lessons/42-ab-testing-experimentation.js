window.UX_LESSONS['42-ab-testing-experimentation'] = {
  lead: 'A/B-тест с малой выборкой или остановкой «как только график позеленел» опаснее гадания на кофейной гуще — он придаёт случайному шуму вид науки. Разбираем математику выборки без занудства, ловушку peeking и связку цифр с записями сессий.',
  html: `
    <section class="lesson-section">
      <h2 id="when-to-ab-42">Когда A/B-тест нужен, а когда он — пустая трата квартала</h2>
      <p>Эксперимент — дорогой инструмент. Он требует времени аналитика, поддержки двух веток кода и достаточного трафика. Запускать A/B-тест на странице B2B-настроек, куда заходит 40 человек в день, бессмысленно: статистической значимости вы будете ждать два года.</p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ситуация</th>
              <th>Нужен ли A/B-тест?</th>
              <th>Что делать на практике</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Высокий трафик (чекаут, главная, онбординг B2C), изменение влияет на деньги или привычку</td>
              <td><span class="badge badge-emerald">Да, A/B-тест</span></td>
              <td>Фиксируем гипотезу, MDE, размер выборки, контрметрики и держим минимум 1–2 полные недели.</td>
            </tr>
            <tr>
              <td>Явный баг юзабилити (сломанная кнопка, провален контраст, нечитаемая ошибка)</td>
              <td><span class="badge badge-rose">Нет</span></td>
              <td>Чините сразу и проверяйте по мониторингу ошибок — не тратьте слот экспериментов на очевидные дефекты.</td>
            </tr>
            <tr>
              <td>Низкий трафик (B2B-админка, новый стартап, редкий тариф)</td>
              <td><span class="badge badge-amber">Нет</span></td>
              <td>5–7 модерируемых юзабилити-тестов + записи сессий (PostHog / Clarity) + до/после по когортам.</td>
            </tr>
            <tr>
              <td>Проверка спроса на новую сложную фичу до разработки</td>
              <td><span class="badge badge-violet">Fake Door / Опрос</span></td>
              <td>Замеряйте клик по честной точке входа («Скоро откроем — оставить почту») и интервьюируйте заинтересованных.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="hypothesis-card-42">Анатомия сильной гипотезы эксперимента</h2>
      <p>Плохая гипотеза звучит так: <em>«Сделаем кнопку зелёной — конверсия вырастет»</em>. Даже если вариант B проиграет, команда ничему не научится. Сильная продуктовая гипотеза всегда описывает <strong>поведенческий механизм</strong> и заранее фиксирует критерий решения:</p>

      <div class="callout callout-staff">
        <div class="callout-title">Шаблон карточки гипотезы</div>
        <p style="margin-bottom:6px;"><strong>Если мы изменим</strong> [конкретный элемент UX: перенесём расчёт стоимости доставки из шага 3 на карточку товара],</p>
        <p style="margin-bottom:6px;"><strong>то произойдёт</strong> [механизм: снизится «шок от скрытой цены» на шаге оплаты],</p>
        <p style="margin-bottom:6px;"><strong>что увеличит</strong> [первичную метрику: сквозную конверсию «карточка → оплата» на ≥ +6% отн.],</p>
        <p style="margin-bottom:0;"><strong>при сохранении контрметрик</strong> [средний чек не падает ниже −1%, время загрузки LCP &lt; 2.5 с].</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="sample-peeking-lab-42">Размер выборки, MDE и смертельная ловушка Peeking</h2>
      <p>Четыре термина, которые дизайнер обязан уверенно читать на разборе эксперимента:</p>
      <ul>
        <li><strong>MDE (Minimum Detectable Effect):</strong> минимальный относительный прирост, который тест способен уверенно заметить (например, +10% от базы 5% → 5.5%). Чем меньше MDE вы хотите поймать, тем <em>в квадрате</em> больше нужна выборка: снижение MDE вдвое увеличивает нужное число пользователей в 4 раза.</li>
        <li><strong>Уровень значимости (<code>α</code>, обычно 5%):</strong> допустимый риск ложной тревоги — признать победителем вариант, который ничем не лучше контроля (<code>p-value &lt; 0.05</code>).</li>
        <li><strong>Статистическая мощность (Power, <code>1 − β</code>, обычно 80%):</strong> шанс действительно заметить эффект, если он есть на уровне MDE.</li>
        <li><strong>Проблема подглядывания (Peeking):</strong> если вы заходите в дашборд каждый день и останавливаете тест в момент, когда <code>p-value</code> впервые упал ниже <code>0.05</code>, реальная вероятность ложного успеха подскакивает с 5% до <strong>25–30%</strong>. Случайный шум постоянно «пробивает» порог в первые дни, а потом возвращается к нулю.</li>
      </ul>

      <div class="widget-card" id="abLab42">
        <div class="widget-header">
          <div>
            <div class="widget-title">Калькулятор выборки A/B-теста + симулятор ловушки Peeking</div>
            <div class="widget-subtitle">Подберите параметры эксперимента и проверьте, что случается при остановке на 2-й день</div>
          </div>
          <span class="badge badge-emerald" id="abFeasibilityBadge42">Реалистичный тест</span>
        </div>
        <div class="widget-body">
          <div class="controls-grid">
            <div class="control-group">
              <div class="control-label"><span>Базовая конверсия (p₀)</span><span class="control-value" id="abBaseVal42">5.0%</span></div>
              <input type="range" id="abBaseRange42" min="1" max="25" step="0.5" value="5" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Ожидаемый прирост (MDE отн.)</span><span class="control-value" id="abMdeVal42">+10%</span></div>
              <input type="range" id="abMdeRange42" min="3" max="40" step="1" value="10" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Суточный трафик на экран</span><span class="control-value" id="abTrafficVal42">4 000 / день</span></div>
              <input type="range" id="abTrafficRange42" min="500" max="40000" step="500" value="4000" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Уровень значимости (α)</span><span class="control-value" id="abAlphaVal42">0.05 (95%)</span></div>
              <div class="pill-toggle-group" id="abAlphaToggle42">
                <button type="button" class="pill-toggle active" data-alpha="0.05">α = 0.05</button>
                <button type="button" class="pill-toggle" data-alpha="0.01">α = 0.01</button>
              </div>
            </div>
          </div>

          <div class="metrics-strip" id="abSampleMetrics42" style="margin-top:0; margin-bottom:18px;"></div>

          <div class="studio-canvas">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
              <div>
                <div style="font-weight:750; font-size:14.5px; color:var(--text);">Симулятор Peeking: A/A-тест (истинная разница = 0%)</div>
                <div style="font-size:12.5px; color:var(--text-secondary);">Сравните решение при ранней остановке на 2-й день и при ожидании всей 14-дневной выборки</div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <div class="pill-toggle-group" id="peekingModeToggle42">
                  <button type="button" class="pill-toggle active" data-mode="peek">Остановили на 2-й день (Peeking)</button>
                  <button type="button" class="pill-toggle" data-mode="full">Дождались 14-го дня (Полная выборка)</button>
                </div>
                <button type="button" class="btn btn-sm btn-secondary" id="rerollAATest42">Новый A/A-прогон</button>
              </div>
            </div>

            <div id="peekingChartWrap42" style="background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px;"></div>
            <div id="peekingVerdict42" class="level-verdict" style="margin-top:12px;"></div>
          </div>
        </div>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Минимум один полный недельный цикл (7 или 14 дней)</div>
        <p>Даже если огромный трафик набирает расчётную выборку за 18 часов, останавливать тест нельзя. Поведение пользователей в будний вторник утром и в субботу вечером принципиально различается. Стандартная минимальная длительность A/B-теста — <strong>7 или 14 полных суток</strong> (исключение — экстренный откат при падении контрметрик или критических ошибках).</p>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="pitfalls-qual-42">Четыре скрытые ловушки экспериментов и связка Quant + Qual</h2>
      <p>Цифры A/B-теста отвечают на вопрос <em>«что изменилось»</em>, но молчат о том, <em>«почему»</em>. В 2026 году сильные команды всегда смотрят эксперимент в связке с поведенческой аналитикой (PostHog, Microsoft Clarity, Hotjar): фильтруют записи сессий по ветке <code>variant = B</code>, ищут <strong>rage clicks</strong> (серии яростных кликов по одному месту), <strong>dead clicks</strong> (клики по неинтерактивным заголовкам и бейджам) и карту глубины прокрутки.</p>

      <div class="widget-card" id="abDiag42">
        <div class="widget-header">
          <div>
            <div class="widget-title">Тренажёр диагностики A/B-тестов: примите решение по 4 реальным кейсам</div>
            <div class="widget-subtitle">Изучите цифры и выберите действие — проверьте интуицию против разбора уровня Staff</div>
          </div>
          <span class="badge badge-violet" id="abCasesScore42">Разобрано: 0 / 4</span>
        </div>
        <div class="widget-body">
          <div class="tabs-bar" id="abCaseTabs42">
            <button type="button" class="tab-btn active" data-case="0">Кейс 1 · Перекос трафика</button>
            <button type="button" class="tab-btn" data-case="1">Кейс 2 · Яркий старт</button>
            <button type="button" class="tab-btn" data-case="2">Кейс 3 · Победа баннера</button>
            <button type="button" class="tab-btn" data-case="3">Кейс 4 · Провал новой формы</button>
          </div>

          <div id="abCaseBody42"></div>
        </div>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="practice-42">Практическое задание: карточка A/B-эксперимента до запуска</h2>
      <div class="practice-card">
        <div class="eyebrow" style="margin-bottom:6px;">Задание к Уроку 42 · 35 минут</div>
        <h3 style="margin-top:0;">Подготовьте предрегистрацию одного дизайн-эксперимента (Pre-registration Doc)</h3>
        <p>Выберите реальное изменение в онбординге, карточке товара или чекауте и оформите одностраничную карточку эксперимента до написания кода — так работают команды Booking, Airbnb и Stripe, чтобы защититься от подгонки выводов задним числом.</p>
        <ul class="checklist" data-checklist-id="l42-practice">
          <li class="checklist-item"><input type="checkbox" data-item="1" /><span>Сформулировали гипотезу по шаблону «Изменение → Поведенческий механизм → Первичная метрика → Контрметрики».</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="2" /><span>Указали строго 1 первичную метрику (OEC) и 2–3 контрметрики (выручка, ошибки, возвраты или скорость загрузки).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="3" /><span>Посчитали размер выборки и длительность при заданных p₀, MDE и суточном трафике (не короче 7–14 дней).</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="4" /><span>Зафиксировали правило остановки (без подглядывания) и проверку SRM (50/50 split) в первые 24 часа.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="5" /><span>Описали, какие записи сессий и события (rage clicks, отвал на поле) посмотрите в PostHog/Clarity по обеим веткам.</span></li>
          <li class="checklist-item"><input type="checkbox" data-item="6" /><span>Прописали заранее три исхода: что делаем при победе, при нейтральном результате и при проигрыше.</span></li>
        </ul>
      </div>
    </section>

    <section class="lesson-section">
      <h2 id="quiz-42">Проверка понимания</h2>
      <div class="widget-card">
        <div class="widget-header">
          <div>
            <div class="widget-title">6 сценарных вопросов по A/B-тестам, статистике и поведенческой аналитике</div>
            <div class="widget-subtitle">Проверьте защиту от ложных побед и шума</div>
          </div>
          <button type="button" class="btn btn-sm btn-secondary" id="quizReset42">Сбросить</button>
        </div>
        <div class="widget-body" id="quizContainer42"></div>
      </div>
    </section>
  `,
  mount(rootEl, helpers) {
    /* 1. Sample Size Calculator + Peeking Simulator */
    const baseRange = rootEl.querySelector('#abBaseRange42');
    const mdeRange = rootEl.querySelector('#abMdeRange42');
    const trafficRange = rootEl.querySelector('#abTrafficRange42');
    const baseVal = rootEl.querySelector('#abBaseVal42');
    const mdeVal = rootEl.querySelector('#abMdeVal42');
    const trafficVal = rootEl.querySelector('#abTrafficVal42');
    const alphaVal = rootEl.querySelector('#abAlphaVal42');
    const alphaToggle = rootEl.querySelector('#abAlphaToggle42');
    const sampleMetrics = rootEl.querySelector('#abSampleMetrics42');
    const feasBadge = rootEl.querySelector('#abFeasibilityBadge42');

    let alpha = 0.05;

    function calcSamplePerVariant(p1, relMde, alphaLevel) {
      const p2 = Math.min(0.99, p1 * (1 + relMde));
      const pBar = (p1 + p2) / 2;
      const zAlpha = alphaLevel === 0.01 ? 2.576 : 1.96;
      const zBeta = 0.8416; // 80% power
      const numerator = Math.pow(
        zAlpha * Math.sqrt(2 * pBar * (1 - pBar)) + zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)),
        2
      );
      const denom = Math.pow(p2 - p1, 2);
      return Math.ceil(numerator / denom);
    }

    function renderSampleCalc() {
      if (!baseRange || !sampleMetrics) return;
      const p0 = Number(baseRange.value) / 100;
      const mde = Number(mdeRange.value) / 100;
      const dailyTraffic = Number(trafficRange.value);

      baseVal.textContent = `${(p0 * 100).toFixed(1)}%`;
      mdeVal.textContent = `+${Math.round(mde * 100)}%`;
      trafficVal.textContent = `${dailyTraffic.toLocaleString('ru-RU')} / день`;
      alphaVal.textContent = alpha === 0.01 ? '0.01 (99%)' : '0.05 (95%)';

      const perVariant = calcSamplePerVariant(p0, mde, alpha);
      const totalUsers = perVariant * 2;
      const rawDays = Math.ceil(totalUsers / dailyTraffic);
      const recDays = Math.max(7, rawDays);
      const targetCr = (p0 * (1 + mde) * 100).toFixed(2);

      let feasText = 'Оптимальный A/B-тест';
      let feasCls = 'badge badge-emerald';
      if (rawDays > 60) {
        feasText = 'Трафика мало (> 60 дней)';
        feasCls = 'badge badge-rose';
      } else if (rawDays > 30) {
        feasText = 'Долгий тест (1–2 мес.)';
        feasCls = 'badge badge-amber';
      } else if (rawDays < 7) {
        feasText = 'Держать минимум 7–14 дней';
        feasCls = 'badge badge-accent';
      }

      feasBadge.className = feasCls;
      feasBadge.textContent = feasText;

      sampleMetrics.innerHTML = `
        <div class="metric-card">
          <div class="metric-card-label">Выборка на 1 ветку</div>
          <div class="metric-card-val">${perVariant.toLocaleString('ru-RU')}</div>
          <div class="metric-card-sub">Всего (A + B): ${totalUsers.toLocaleString('ru-RU')}</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Цель для ветки B</div>
          <div class="metric-card-val">${targetCr}%</div>
          <div class="metric-card-sub">против ${(p0 * 100).toFixed(1)}% в контроле</div>
        </div>
        <div class="metric-card">
          <div class="metric-card-label">Расчётная длительность</div>
          <div class="metric-card-val" style="color:${rawDays > 60 ? 'var(--rose)' : rawDays > 30 ? 'var(--amber)' : 'var(--emerald)'};">${rawDays} дн.</div>
          <div class="metric-card-sub">${rawDays < 7 ? `Рекомендуем ≥ ${recDays} дн. (недельный цикл)` : rawDays > 60 ? 'Лучше юзабилити-тест + записи сессий' : 'Хорошо укладывается в 1–2 цикла'}</div>
        </div>
      `;
    }

    [baseRange, mdeRange, trafficRange].forEach((el) => {
      if (el) el.addEventListener('input', renderSampleCalc);
    });
    if (alphaToggle) {
      alphaToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          alphaToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          alpha = Number(btn.dataset.alpha);
          renderSampleCalc();
        });
      });
    }
    renderSampleCalc();

    /* Peeking Simulator (SVG trajectory of 14-day A/A test) */
    const peekingToggle = rootEl.querySelector('#peekingModeToggle42');
    const rerollBtn = rootEl.querySelector('#rerollAATest42');
    const chartWrap = rootEl.querySelector('#peekingChartWrap42');
    const verdictBox = rootEl.querySelector('#peekingVerdict42');

    // Classic illustrative first run where Day 2 falsely hits p < 0.05, then regresses to mean
    let aaSeries = [
      { day: 1, delta: 9.2, p: 0.14 },
      { day: 2, delta: 13.8, p: 0.024 },
      { day: 3, delta: 8.6, p: 0.09 },
      { day: 4, delta: 5.4, p: 0.21 },
      { day: 5, delta: 3.1, p: 0.39 },
      { day: 6, delta: 4.0, p: 0.29 },
      { day: 7, delta: 1.9, p: 0.54 },
      { day: 8, delta: -0.6, p: 0.81 },
      { day: 9, delta: 0.8, p: 0.74 },
      { day: 10, delta: -1.1, p: 0.66 },
      { day: 11, delta: 0.4, p: 0.85 },
      { day: 12, delta: 1.2, p: 0.58 },
      { day: 13, delta: 0.5, p: 0.79 },
      { day: 14, delta: 0.3, p: 0.86 }
    ];
    let peekingMode = 'peek';
    let runCount = 1;
    let falsePositiveRuns = 1;

    function normalCdfComplement(zAbs) {
      // Abramowitz & Stegun approximation for two-tailed p-value
      const t = 1 / (1 + 0.2316419 * zAbs);
      const d = 0.3989423 * Math.exp((-zAbs * zAbs) / 2);
      const prob = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return Math.max(0.001, Math.min(0.99, 2 * prob));
    }

    function generateNewAARun() {
      const pTrue = 0.05;
      const dailyPerArm = 800;
      let convA = 0;
      let convB = 0;
      const series = [];
      let everFalsePos = false;

      for (let d = 1; d <= 14; d++) {
        // Approximate binomial draws via Box-Muller normal
        const draw = () => {
          const u1 = Math.max(1e-6, Math.random());
          const u2 = Math.random();
          const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          const mean = dailyPerArm * pTrue;
          const sd = Math.sqrt(dailyPerArm * pTrue * (1 - pTrue));
          return Math.max(0, Math.round(mean + z * sd));
        };
        convA += draw();
        convB += draw();
        const n = d * dailyPerArm;
        const rA = convA / n;
        const rB = convB / n;
        const pPool = (convA + convB) / (2 * n);
        const se = Math.sqrt(2 * pPool * (1 - pPool) / n);
        const z = se > 0 ? Math.abs(rB - rA) / se : 0;
        const pVal = normalCdfComplement(z);
        const relDelta = rA > 0 ? ((rB - rA) / rA) * 100 : 0;
        if (d <= 10 && pVal < 0.05) everFalsePos = true;
        series.push({ day: d, delta: Number(relDelta.toFixed(1)), p: Number(pVal.toFixed(3)) });
      }
      aaSeries = series;
      runCount += 1;
      if (everFalsePos) falsePositiveRuns += 1;
      renderPeekingChart();
    }

    function renderPeekingChart() {
      if (!chartWrap || !verdictBox) return;
      const showDays = peekingMode === 'peek' ? 2 : 14;
      const visible = aaSeries.slice(0, showDays);
      const last = visible[visible.length - 1];
      const day2 = aaSeries[1];
      const anyEarlyHit = aaSeries.slice(0, 10).find((pt) => pt.p < 0.05);

      const W = 580;
      const H = 175;
      const padL = 42;
      const padR = 20;
      const padT = 18;
      const padB = 28;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const xFor = (day) => padL + ((day - 1) / 13) * plotW;
      const yForP = (p) => padT + (1 - Math.min(1, p)) * plotH;
      const yThresh = yForP(0.05);

      const pointsAttr = visible.map((pt) => `${xFor(pt.day).toFixed(1)},${yForP(pt.p).toFixed(1)}`).join(' ');
      const ghostPointsAttr = aaSeries.map((pt) => `${xFor(pt.day).toFixed(1)},${yForP(pt.p).toFixed(1)}`).join(' ');

      const dotsSvg = visible
        .map((pt) => {
          const cx = xFor(pt.day).toFixed(1);
          const cy = yForP(pt.p).toFixed(1);
          const hit = pt.p < 0.05;
          return `<circle cx="${cx}" cy="${cy}" r="${hit ? 5.5 : 3.8}" fill="${hit ? 'var(--rose)' : 'var(--accent)'}" stroke="var(--surface)" stroke-width="1.5"></circle>`;
        })
        .join('');

      const xLabels = [1, 2, 4, 7, 10, 14]
        .map(
          (d) =>
            `<text x="${xFor(d).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Д${d}</text>`
        )
        .join('');

      chartWrap.innerHTML = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:12px; margin-bottom:8px;">
          <span><strong>Текущая точка (День ${last.day}):</strong> дельта <span class="mono">${last.delta >= 0 ? '+' : ''}${last.delta}%</span> · <span class="mono" style="color:${last.p < 0.05 ? 'var(--rose)' : 'var(--emerald)'}; font-weight:700;">p = ${last.p.toFixed(3)}</span></span>
          <span class="mono" style="color:var(--text-muted);">Прогонов: ${runCount} · Ложных пробоев p&lt;0.05: ${falsePositiveRuns}</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;" role="img" aria-label="Динамика p-value по дням A/A-теста">
          <rect x="${padL}" y="${yThresh.toFixed(1)}" width="${plotW}" height="${(padT + plotH - yThresh).toFixed(1)}" fill="var(--rose-soft)" opacity="0.85"></rect>
          <line x1="${padL}" y1="${yThresh.toFixed(1)}" x2="${W - padR}" y2="${yThresh.toFixed(1)}" stroke="var(--rose)" stroke-dasharray="4 4" stroke-width="1.4"></line>
          <text x="${padL + 6}" y="${(yThresh - 5).toFixed(1)}" font-size="10.5" font-weight="700" fill="var(--rose)">Порог p = 0.05 (ниже — зона «значимого результата»)</text>
          <text x="6" y="${padT + 8}" font-size="10" fill="var(--text-muted)">p=1.0</text>
          <text x="6" y="${(padT + plotH).toFixed(1)}" font-size="10" fill="var(--text-muted)">p=0.0</text>
          ${peekingMode === 'peek' ? `<polyline points="${ghostPointsAttr}" fill="none" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.55"></polyline>` : ''}
          <polyline points="${pointsAttr}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></polyline>
          ${dotsSvg}
          ${xLabels}
        </svg>
      `;

      if (peekingMode === 'peek') {
        const hitText =
          day2.p < 0.05
            ? `На 2-й день график провалился в красную зону (<strong>p = ${day2.p.toFixed(3)}</strong>, дельта <strong>${day2.delta >= 0 ? '+' : ''}${day2.delta}%</strong>). Команда радостно закрывает тест и раскатывает вариант B — хотя на самом деле это чистый шум (A = B)! Переключите на «Дождались 14-го дня», чтобы увидеть реальность.`
            : `В этом прогоне на 2-й день <strong>p = ${day2.p.toFixed(3)}</strong> (шум не дотянул до 0.05). ${anyEarlyHit ? `Но обратите внимание: в День ${anyEarlyHit.day} случайный скачок всё равно пробьёт p = ${anyEarlyHit.p.toFixed(3)}!` : 'Нажмите «Новый A/A-прогон» пару раз — примерно в каждом 3–4-м тесте раннее подглядывание даст ложную победу.'}`;
        verdictBox.style.borderLeftColor = 'var(--rose)';
        verdictBox.innerHTML = `<strong>Режим подглядывания (День 2):</strong> ${hitText}`;
      } else {
        verdictBox.style.borderLeftColor = 'var(--emerald)';
        verdictBox.innerHTML = `<strong>Полная выборка (День 14):</strong> итог <strong>p = ${last.p.toFixed(3)}</strong>, дельта <strong>${last.delta >= 0 ? '+' : ''}${last.delta}%</strong>. Когда набрана расчётная выборка и пройдено два недельных цикла, случайный шум первых дней сгладился — команда не потратила силы на раскатку бесполезного изменения.`;
      }
    }

    if (peekingToggle) {
      peekingToggle.querySelectorAll('.pill-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          peekingToggle.querySelectorAll('.pill-toggle').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          peekingMode = btn.dataset.mode;
          renderPeekingChart();
        });
      });
    }
    if (rerollBtn) {
      rerollBtn.addEventListener('click', () => {
        generateNewAARun();
      });
    }
    renderPeekingChart();

    /* 2. A/B Result Diagnosis Trainer (4 Cases) */
    const diagCases = [
      {
        title: 'Кейс 1 · Конверсия B выше на +11% (p = 0.01), но трафик разделился 53% / 47%',
        data: 'За 14 дней в ветку A попало 26 500 пользователей, а в ветку B — 23 500 (ожидалось 50/50). Конверсия в B выше на +11%, p = 0.01.',
        options: [
          'Раскатывать B на 100% — p = 0.01 очень сильная значимость',
          'Объявить тест невалидным (SRM) и проверить сплитер/логирование до любых выводов',
          'Продлить тест ещё на 7 дней, чтобы выборки сами выровнялись'
        ],
        correct: 1,
        explanation: 'Это Sample Ratio Mismatch (SRM). Разброс 53/47 на 50 000 пользователей практически невозможен случайно (p < 0.0001). Чаще всего часть пользователей (например, медленный Android или старый Safari) падала с ошибкой при открытии B и не попадала в событие показа — оставшиеся в B были более платёжеспособными. Любые цифры такого теста недействительны.'
      },
      {
        title: 'Кейс 2 · Новый яркий виджет на главной дал +16% в дни 1–3, но +0.4% в дни 10–14',
        data: 'Вы добавили заметную анимированную карточку нового тарифа на главный экран. Суммарно за 14 дней тест в плюсе (+4.2%, p = 0.04), но график по дням неуклонно падает к нулю.',
        options: [
          'Раскатить на 100% — суммарный p < 0.05 есть',
          'Подозрение на эффект новизны (Novelty Effect): продлить тест для новых и вернувшихся когорт отдельно',
          'Увеличить анимацию вдвое, чтобы вернуть клики первых дней'
        ],
        correct: 1,
        explanation: 'Постоянные пользователи кликали из любопытства, увидев что-то новое, а затем привыкли и стали игнорировать блок (баннерная слепота). Всегда смотрите динамику по дням и отдельно сегмент новых пользователей без старой привычки.'
      },
      {
        title: 'Кейс 3 · Редизайн промо-блока поднял клики по нему на +32%, но общая выручка не выросла',
        data: 'Вы перенесли промо-карточку подписки выше каталога. CTR блока вырос на +32% (p = 0.001), а общая конверсия в оплату по всему сайту осталась 4.1% vs 4.1%.',
        options: [
          'Успех дизайна — метрика блока выросла на треть, идём в кейс портфолио',
          'Это каннибализация: новый блок перетянул тех же покупателей из соседней точки входа, реальной ценности нет',
          'Отключить трекинг общей выручки, чтобы не портить отчёт'
        ],
        correct: 1,
        explanation: 'Локальный CTR легко накрутить за счёт перетягивания внимания с соседних блоков. Оценивать победу нужно по сквозной метрике продукта (OEC), а не по кликам внутри одного компонента.'
      },
      {
        title: 'Кейс 4 · Упрощённый чекаут проиграл −7%, но PostHog показывает 38% rage clicks на кнопке оплаты',
        data: 'В новом одностраничном чекауте конверсия неожиданно упала на −7%. В записях сессий видно, что на iOS Safari кнопка «Оплатить» перекрыта полупрозрачным футером при открытой клавиатуре.',
        options: [
          'Закрыть идею навсегда: пользователям нравится старый длинный чекаут',
          'Это не провал дизайн-гипотезы, а баг реализации: починить вёрстку (`dvh` / z-index) и перезапустить тест с нуля',
          'Оставить новую форму только на десктопе, не чиня мобилку'
        ],
        correct: 1,
        explanation: 'Без качественного разбора записей сессий команда похоронила бы сильную продуктовую идею из-за одного CSS-бага на iOS. Quant показывает падение, Qual находит причину за 5 минут.'
      }
    ];

    let activeCaseIdx = 0;
    const solvedCases = {};
    const tabsBar = rootEl.querySelector('#abCaseTabs42');
    const caseBody = rootEl.querySelector('#abCaseBody42');
    const scoreBadge = rootEl.querySelector('#abCasesScore42');

    function renderDiagCase() {
      if (!caseBody) return;
      const c = diagCases[activeCaseIdx];
      const chosen = solvedCases[activeCaseIdx];
      const isDone = chosen !== undefined;
      const solvedCount = Object.keys(solvedCases).length;
      const rightCount = Object.entries(solvedCases).filter(([i, v]) => diagCases[Number(i)].correct === v).length;

      scoreBadge.textContent = `Разобрано: ${solvedCount} / ${diagCases.length} (верно: ${rightCount})`;
      scoreBadge.className = solvedCount === diagCases.length ? 'badge badge-emerald' : 'badge badge-violet';

      const optsHtml = c.options
        .map((opt, idx) => {
          let cls = 'quiz-opt';
          if (isDone) {
            if (idx === c.correct) cls += ' correct';
            else if (idx === chosen) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-opt="${idx}" ${isDone ? 'disabled' : ''}>${opt}</button>`;
        })
        .join('');

      caseBody.innerHTML = `
        <div style="background:var(--bg); border:1px solid var(--border); border-radius:10px; padding:14px; margin-bottom:12px;">
          <div style="font-weight:750; font-size:15px; margin-bottom:6px;">${c.title}</div>
          <p style="margin:0; font-size:14px; color:var(--text-secondary);">${c.data}</p>
        </div>
        <div class="quiz-options">${optsHtml}</div>
        ${
          isDone
            ? `<div class="level-verdict" style="border-left-color:${chosen === c.correct ? 'var(--emerald)' : 'var(--rose)'};">
                 <strong>${chosen === c.correct ? 'Точное решение.' : 'Опасная ловушка.'}</strong> ${c.explanation}
               </div>`
            : ''
        }
      `;

      caseBody.querySelectorAll('.quiz-opt:not([disabled])').forEach((btn) => {
        btn.addEventListener('click', () => {
          solvedCases[activeCaseIdx] = Number(btn.dataset.opt);
          renderDiagCase();
        });
      });
    }

    if (tabsBar) {
      tabsBar.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCaseIdx = Number(btn.dataset.case);
          tabsBar.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
          renderDiagCase();
        });
      });
      renderDiagCase();
    }

    /* 3. Checklist & Quiz */
    helpers.bindChecklists(rootEl);
    helpers.mountQuiz(
      rootEl.querySelector('#quizContainer42'),
      rootEl.querySelector('#quizReset42'),
      [
        {
          q: '1. Вы снижаете целевой MDE (минимальный обнаруживаемый эффект) с +10% до +5% при той же базовой конверсии. Как изменится нужный размер выборки?',
          options: [
            'Уменьшится вдвое',
            'Вырастет примерно в 4 раза',
            'Останется прежним, нужно просто поднять мощность',
            'Вырастет на 5%'
          ],
          answer: 1,
          explanation: 'Размер выборки обратно пропорционален квадрату MDE. Желание поймать вдвое более тонкий эффект требует в 4 раза больше пользователей.'
        },
        {
          q: '2. Почему нельзя останавливать A/B-тест на 2-й день, как только калькулятор показал `p = 0.03`?',
          options: [
            'Аналитика обновляется раз в месяц',
            'Постоянное подглядывание (peeking) завышает вероятность ложной победы до 25–30%, плюс за 2 дня не сглажена недельная сезонность',
            'При p = 0.03 победил вариант A, а не B',
            'За 2 дня браузер не успевает загрузить CSS'
          ],
          answer: 1,
          explanation: 'Стандартный критерий p < 0.05 работает корректно только при фиксированном горизонте выборки (либо при специальных последовательных критериях вроде Sequential Testing).'
        },
        {
          q: '3. Что означает Sample Ratio Mismatch (SRM) в отчёте эксперимента?',
          options: [
            'Пользователи слишком быстро пролистали страницу',
            'Фактическое распределение пользователей между A и B статистически отклонилось от заданного (например, 54/46 вместо 50/50) — результатам теста доверять нельзя',
            'Слишком маленький размер экрана на мобильном',
            'Вариант B победил с большим отрывом'
          ],
          answer: 1,
          explanation: 'SRM почти всегда указывает на технический перекос: баг в одной ветке, потерю событий аналитики, кэширование или некорректный сплитер.'
        },
        {
          q: '4. В вашем B2B-сервисе через экран настройки прав проходит 90 пользователей в неделю. Как правильнее всего проверить редизайн этого экрана?',
          options: [
            'Запустить классический A/B-тест на 50/50 и ждать 3 года до значимости',
            'Провести 5–7 модерируемых юзабилити-тестов на прототипе, затем выкатить обновление и отслеживать ошибки и записи сессий (PostHog / Clarity)',
            'Выбрать вариант голосованием в дизайн-чате',
            'Поставить уровень значимости α = 0.40'
          ],
          answer: 1,
          explanation: 'При малом трафике качественные методы и поведенческие записи сессий дают в разы больше пользы и скорости, чем бессмысленно долгий A/B-тест.'
        },
        {
          q: '5. Что такое «rage clicks» в инструментах вроде PostHog, Microsoft Clarity или Hotjar?',
          options: [
            'Обычная быстрая печать в поле поиска',
            'Серия быстрых повторных кликов пользователя по одному и тому же месту за секунду — прямой сигнал зависшей кнопки или обманчивого некликабельного элемента',
            'Клики ботов из поисковых систем',
            'Переключение вкладок клавиатурой'
          ],
          answer: 1,
          explanation: 'Фильтр сессий по rage clicks — самый быстрый способ найти сломанные кнопки, перекрытия слоёв и элементы, которые выглядят кликабельными, но не работают.'
        },
        {
          q: '6. Трафик на главную страницу огромен: расчётная выборка для A/B-теста набирается за 14 часов. Когда можно подводить итог?',
          options: [
            'Сразу через 14 часов',
            'Не раньше чем через 7 (а лучше 14) полных суток, чтобы охватить будни и выходные',
            'Через 1 час, если дельта выше 20%',
            'Только через 6 месяцев'
          ],
          answer: 1,
          explanation: 'Суточная и недельная сезонность искажает состав аудитории: дневной офисный трафик в среду ведёт себя иначе, чем вечерний мобильный трафик в воскресенье.'
        }
      ]
    );
  }
};
