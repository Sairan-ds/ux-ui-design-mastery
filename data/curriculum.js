window.UX_COURSE = {
  title: 'UX/UI Design Mastery',
  subtitle: 'Системный курс с нуля до Staff Product Designer и Design Engineer (2026)',
  sourceBasis:
    'Программа объединяет практику продуктового дизайна (NN/g, Refactoring UI, Material 3, Apple HIG, Teresa Torres) с современным стеком 2026 года: Figma Variables, W3C Design Tokens, контраст APCA/OKLCH, AI-native интерфейсы и прототипирование в живом коде.',
  tracks: [
    {
      badge: 'Трек 1 · С нуля',
      title: 'Вход в профессию без пробелов',
      desc: 'Идите последовательно от Модуля 01 к Модулю 07. К концу первого месяца вы соберёте осознанный визуальный фундамент, освоите Figma Variables и проведёте первые тесты на живых людях.'
    },
    {
      badge: 'Трек 2 · UI → Product',
      title: 'Переход от «красивых макетов» к продукту',
      desc: 'Фокус на Модулях 02, 03, 06 и 09: исследования, сложные состояния, дизайн-системы на токенах, передача в разработку без потерь и работа с воронками и A/B-тестами.'
    },
    {
      badge: 'Трек 3 · 2026 & Staff+',
      title: 'AI-интерфейсы, Design Engineering и лидерство',
      desc: 'Модули 08, 09 и 10: проектирование агентных и генеративных систем, быстрое прототипирование в коде (v0, Cursor, Claude Code), дизайн-критика и сильные кейсы уровня Staff.'
    }
  ],
  modules: [
    {
      id: 'm01-foundations',
      code: '01',
      title: 'Фундамент профессии, психология и визуальная база',
      summary: 'Как мыслят сильные продуктовые дизайнеры, как мозг читает интерфейсы и почему иерархия, сетка, типографика и цвет работают на измеримый результат.',
      lessons: [
        {
          id: '01-ux-ui-mindset-2026',
          number: '01',
          title: 'Как устроен современный UX/UI: от красивых картинок к продукту и AI-эпохе',
          level: 'Zero → Staff',
          readTime: '35 мин',
          summary: 'Разница между UX, UI, Product Design и Design Engineering. Как AI поменял работу дизайнера в 2025–2026 годах, разбор одного экрана «До / После» с рентгеном и поиск 5 ошибок в макете.',
          topics: [
            'UX vs UI vs Product Design vs Design Engineering',
            'Как изменилась профессия с приходом AI-инструментов',
            'Один кейс глазами Junior, Middle, Senior и Staff',
            'Процесс Double Diamond и Continuous Discovery',
            'Рентген интерфейса «До / После»',
            'Интерактивный аудит формы оплаты'
          ],
          practice: 'Сделайте разбор 1 экрана привычного приложения (банк, маркетплейс, доставка): выпишите 5 точек трения, цель пользователя и цель бизнеса.',
          references: ['Don Norman — The Design of Everyday Things', 'Marty Cagan — Inspired', 'NN/g — UX vs UI Design']
        },
        {
          id: '02-cognitive-psychology-ux-laws',
          number: '02',
          title: 'Психология восприятия, когнитивная нагрузка и законы UX',
          level: 'Zero → Middle',
          readTime: '35 мин',
          summary: 'Как ограничения рабочей памяти и зрения диктуют форму интерфейса. Тренажёр закона Фиттса с замером реакции, лаборатория закона Хика, гештальт-принципы и три вида когнитивной нагрузки.',
          topics: [
            'Рабочая память и эффект Миллера без мифа о «7±2»',
            'Закон Фиттса: размер целей, края экрана и мобильные зоны',
            'Закон Хика и прогрессивное раскрытие (Progressive Disclosure)',
            'Гештальт-принципы: близость, сходство, общий регион, замыкание',
            'Закон Якоба, порог Доэрти (400 мс) и эффект Пик-Конца',
            'Три вида когнитивной нагрузки и как резать лишнюю'
          ],
          practice: 'Возьмите перегруженный экран настроек или фильтров и перепроектируйте его в двух вариантах, снизив число одновременных решений на экране вдвое.',
          references: ['Jon Yablonski — Laws of UX', 'Steve Krug — Don’t Make Me Think', 'John Sweller — Cognitive Load Theory']
        },
        {
          id: '03-visual-hierarchy-layout-grids',
          number: '03',
          title: 'Визуальная иерархия, композиция, 8pt-сетка и ритм отступов',
          level: 'Zero → Middle',
          readTime: '35 мин',
          summary: 'Как управлять взглядом без кричащих баннеров. Живой конструктор иерархии карточки, правило внутреннего и внешнего отступа, 8pt-система, F/Z-паттерны и адаптивная 12-колоночная сетка.',
          topics: [
            'Пять рычагов иерархии: размер, вес, контраст, позиция и пустое пространство',
            'Правило «внутреннее ≤ внешнее» (Law of Proximity в пикселях)',
            '8pt-сетка, полушаг 4px и шкала отступов без магии',
            'Паттерны сканирования: F-паттерн, Z-паттерн и Layer-Cake',
            'Колоночные сетки, контейнеры, поля и адаптивные брейкпоинты',
            'Почему «пустота» делает интерфейс дороже и понятнее'
          ],
          practice: 'Соберите карточку тарифа или товара в Figma на 8pt-сетке, используя максимум 2 размера шрифта и без единой декоративной рамки вокруг каждого поля.',
          references: ['Adam Wathan & Steve Schoger — Refactoring UI', 'Josef Müller-Brockmann — Grid Systems in Graphic Design', 'NN/g — F-Shaped Pattern of Reading']
        },
        {
          id: '04-typography-color-accessibility',
          number: '04',
          title: 'Типографика, цвет в OKLCH, тёмная тема и контраст (WCAG 2.2 и APCA)',
          level: 'Zero → Senior',
          readTime: '40 мин',
          summary: 'Читаемая типографика на любом экране, почему HSL врёт о яркости, а OKLCH спасает палитры, расчёт контраста WCAG 2.2 и нового стандарта APCA, тёмная тема без «вырвиглазного» чёрного и тест дальтонизма.',
          topics: [
            'Модульная типографическая шкала, line-height и мера строки (45–75 знаков)',
            'Выбор гарнитуры, кириллица, tabular numerals для цифр и таблиц',
            'Модели цвета: RGB, HSL vs перцептивный OKLCH',
            'Семантические роли цвета: 60 / 30 / 10, поверхности и состояния',
            'Контраст WCAG 2.2 и новый перцептивный алгоритм APCA',
            'Тёмная тема через уровни возвышения и проверка на дальтонизм'
          ],
          practice: 'Соберите мини-палитру из 12 семантических токенов (Light + Dark) в OKLCH, проверьте все пары текст/фон по WCAG AA и APCA Lc ≥ 60.',
          references: ['Erik Kennedy — Color in UI Design', 'Matthew Butterick — Practical Typography', 'W3C WCAG 2.2 & APCA Contrast Guidelines', 'Evil Martians — OKLCH in CSS']
        }
      ]
    },
    {
      id: 'm02-research-discovery',
      code: '02',
      title: 'Исследования пользователей и Product Discovery',
      summary: 'Как не тратить месяцы разработки на никому не нужные функции: интервью, JTBD, карты пути, юзабилити-тесты и трезвое использование AI в исследованиях.',
      lessons: [
        {
          id: '05-product-discovery-jtbd',
          number: '05',
          title: 'Product Discovery, Jobs-to-be-Done (JTBD) и Opportunity Solution Trees',
          level: 'Core → Senior',
          readTime: '30 мин',
          summary: 'Как формулировать проблему раньше решения, отличать «работу» пользователя от портрета «Мария, 28 лет, любит кофе» и раскладывать бизнес-цель в дерево возможностей.',
          topics: [
            'Почему выдуманные персоны редко помогают в продукте',
            'Фреймворк Jobs-to-be-Done: функциональная, эмоциональная и социальная работа',
            'Силы прогресса (Push, Pull, Anxiety, Habit)',
            'Opportunity Solution Tree (Teresa Torres) на реальном кейсе',
            'Приоритизация гипотез по риску: ценность, удобство, реализуемость, бизнес'
          ],
          practice: 'Постройте Opportunity Solution Tree для одной метрики (например, отток на первом экране онбординга) с тремя ветками возможностей и проверкой самой рискованной гипотезы.',
          references: ['Teresa Torres — Continuous Discovery Habits', 'Bob Moesta — Demand-Side Sales 101', 'Alan Klement — When Coffee and Kale Compete']
        },
        {
          id: '06-user-interviews-mom-test',
          number: '06',
          title: 'Глубинные интервью, «Спроси маму» и защита от искажений',
          level: 'Core',
          readTime: '30 мин',
          summary: 'Почему вопрос «Вы бы пользовались такой фичей?» даёт бесполезные ответы. Гайд по подготовке скрипта, работе с прошлым опытом, рекрутингу и фиксации фактов вместо мнений.',
          topics: [
            'Правила «The Mom Test»: прошлое поведение вместо гипотетического будущего',
            'Структура интервью на 30–45 минут: разогрев, история, артефакты, итоги',
            'Когнитивные искажения интервьюера (confirmation bias, leading questions)',
            'Рекрутинг респондентов и скринеры без «профессиональных тестировщиков»',
            'Как слушать, выдерживать паузы и копать до первопричины («5 почему»)'
          ],
          practice: 'Напишите скрипт интервью из 8 открытых вопросов для сервиса учёта личных расходов и перепишите 5 плохих наводящих вопросов в рабочие.',
          references: ['Rob Fitzpatrick — The Mom Test', 'Erika Hall — Just Enough Research', 'Steve Portigal — Interviewing Users']
        },
        {
          id: '07-cjm-service-blueprints',
          number: '07',
          title: 'User Flows, CJM, Service Blueprint и поиск узких мест',
          level: 'Core → Middle',
          readTime: '30 мин',
          summary: 'Когда достаточно простой схемы экрана (User Flow), когда нужна карта клиентского пути (CJM), а когда без Service Blueprint с бэкендом и поддержкой не разобраться.',
          topics: [
            'Task Flow, User Flow и Wireflow: выбор инструмента под задачу',
            'Customer Journey Map на реальных данных, а не «из головы»',
            'Service Blueprint: линия взаимодействия, линия видимости, внутренние процессы',
            'Точки разрыва (drop-off points) и «моменты истины»',
            'Перевод карты боли в конкретный бэклог дизайн-задач'
          ],
          practice: 'Составьте Service Blueprint процесса возврата товара в интернет-магазине с учётом интерфейса покупателя, курьера, склада и платёжного шлюза.',
          references: ['Jim Kalbach — Mapping Experiences', 'NN/g — Service Blueprints Definition']
        },
        {
          id: '08-usability-testing-lab',
          number: '08',
          title: 'Юзабилити-тестирование: от коридорных тестов до модерируемых сессий',
          level: 'Core → Senior',
          readTime: '35 мин',
          summary: 'Как проверить прототип на 5 пользователях за один день и найти 80% критических проблем до написания кода. Сценарии задач, немодерируемые тесты и матрица серьёзности багов.',
          topics: [
            'Модерируемое vs немодерируемое тестирование (Maze, Useberry, созвоны)',
            'Как формулировать задания без подсказок словами из интерфейса',
            'Протокол «думай вслух» и когда лучше молчать',
            'Метрики теста: Task Success, Time on Task, Error Rate, SEQ',
            'Приоритизация находок: Rainbow Spreadsheet и шкала критичности'
          ],
          practice: 'Подготовьте план юзабилити-теста из 4 сценариев и проведите 3 сессии по 15 минут на прототипе или живом сайте, сведя находки в таблицу.',
          references: ['Steve Krug — Rocket Surgery Made Easy', 'NN/g — Why You Only Need to Test with 5 Users']
        },
        {
          id: '09-ai-research-synthesis',
          number: '09',
          title: 'AI в исследованиях: синтез интервью, репозитории и пределы синтетических пользователей',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'Как ускорить расшифровку, тегирование и кластеризацию интервью в 5 раз с помощью LLM без галлюцинаций и почему «AI-респонденты» не заменяют живых людей на валидации.',
          topics: [
            'Пайплайн: запись → транскрипт с таймкодами → тегирование → цитаты',
            'Промпты с обязательной привязкой к прямым цитатам (grounding)',
            'Репозиторий исследований (Dovetail, Notion, Linear) и атомарный UX-research',
            'Синтетические пользователи: где они полезны (стресс-тест формулировок), а где опасны',
            'Приватность, PII и юридические ограничения при загрузке интервью в AI'
          ],
          practice: 'Возьмите 3 обезличенных транскрипта интервью (или отзывов из App Store), проведите кластеризацию проблем вручную и через AI, затем сверьте расхождения.',
          references: ['NN/g — Synthetic Users: If, When, and How to Use AI-Generated Research', 'Tom Sharon — Atomic UX Research']
        }
      ]
    },
    {
      id: 'm03-ia-flows-writing',
      code: '03',
      title: 'Информационная архитектура, сценарии и UX-тексты',
      summary: 'Скелет интерфейса, в котором пользователь не теряется: структура разделов, поиск, формы, все крайние состояния и ясные тексты.',
      lessons: [
        {
          id: '10-information-architecture',
          number: '10',
          title: 'Информационная архитектура, ментальные модели и карточная сортировка',
          level: 'Core → Middle',
          readTime: '30 мин',
          summary: 'Почему структура «как у нас устроены отделы в компании» (закон Конвея) убивает навигацию. Таксономия, фасеты, открытая/закрытая сортировка карточек и Tree Testing.',
          topics: [
            'Ментальная модель пользователя vs модель реализации',
            'Глубина против ширины иерархии',
            'Четыре схемы организации: иерархия, фасеты, теги, последовательность',
            'Card Sorting (открытая, закрытая, гибридная) и Tree Testing',
            'Объектно-ориентированный UX (OOUX): сущности, связи и действия'
          ],
          practice: 'Проведите открытую сортировку 25 пунктов меню интернет-магазина или B2B-кабинета на 5 людях и проверьте новую структуру через Tree Test.',
          references: ['Louis Rosenfeld, Peter Morville — Information Architecture for the Web and Beyond', 'Sophia Prater — OOUX']
        },
        {
          id: '11-navigation-search-filtering',
          number: '11',
          title: 'Навигация, фасетный поиск, фильтры и работа с большими каталогами',
          level: 'Core → Middle',
          readTime: '30 мин',
          summary: 'Сайдбар, таббар, хлебные крошки, командная палитра (Cmd+K). Как проектировать поиск с автодополнением, нулевой выдачей, чипами активных фильтров и пагинацией.',
          topics: [
            'Паттерны навигации: Top Bar, Sidebar, Bottom Tab Bar, Command Palette',
            'Поиск: мгновенные подсказки, исправление опечаток, история и скоупы',
            'Фильтры: горизонтальная панель vs левая колонка vs шторка на мобилке',
            'Применение фильтров сразу vs кнопка «Показать 142 товара»',
            'Пагинация, «Загрузить ещё» и бесконечная лента — плюсы и минусы'
          ],
          practice: 'Спроектируйте экран каталога с 6 фильтрами, сортировкой, активными тегами сброса и продуманным состоянием «По вашему запросу ничего не найдено».',
          references: ['Baymard Institute — E-Commerce Search & Filtering UX', 'NN/g — Navigation Patterns']
        },
        {
          id: '12-forms-inputs-validation',
          number: '12',
          title: 'Проектирование форм, валидация, визарды и чекауты',
          level: 'Core → Senior',
          readTime: '35 мин',
          summary: 'Форма — главный момент, где бизнес теряет деньги. Одна колонка, подписи вместо плейсхолдеров, маски ввода, момент показа ошибки (reward early, punish late) и быстрый чекаут.',
          topics: [
            'Почему одноколоночные формы заполняют быстрее и с меньшим числом ошибок',
            'Выбор контрола: Radio, Segmented Control, Select, Combobox, Switch, Checkbox',
            'Inline-валидация: когда ругать пользователя, а когда хвалить',
            'Автозаполнение браузера (autocomplete), форматы телефонов и дат',
            'Многошаговые формы (визарды), сохранение черновика и резюме заказа'
          ],
          practice: 'Переработайте сложную форму оформления доставки или регистрации: сократите поля, пропишите все тексты ошибок и мобильные типы клавиатур.',
          references: ['Adam Silver — Form Design Patterns', 'Caroline Jarrett — Forms That Work', 'Baymard Checkout Usability']
        },
        {
          id: '13-states-edge-cases-errors',
          number: '13',
          title: 'Все состояния интерфейса: Empty, Loading, Skeleton, Optimistic UI и Error',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'Новички рисуют только идеальный экран «с красивыми данными». Профессионалы проектируют 9 состояний UI, длинные фамилии, потерю сети и мгновенный отклик через Optimistic UI.',
          topics: [
            'Матрица состояний (The Nine States of Design): Blank, Loading, Partial, Error, Ideal',
            'Спиннер vs прогресс-бар vs Skeleton Screen (когда что быстрее ощущается)',
            'Optimistic UI и мягкий откат при сбое сервера',
            'Стресс-тест макета: длинные тексты, 0 элементов, 10 000 элементов, отсутствие фото',
            'Информативные ошибки, Undo вместо лишнего окна «Вы уверены?»'
          ],
          practice: 'Возьмите один экран вашего проекта и распишите в таблице все 6 его состояний + тексты и действия пользователя в каждом.',
          references: ['Scott Hurff — Designing Products People Love (UI Stack)', 'NN/g — Response Times: The 3 Important Limits']
        },
        {
          id: '14-ux-writing-microcopy',
          number: '14',
          title: 'UX-тексты, голос продукта, микрокопирайтинг и локализация (i18n)',
          level: 'Core → Middle',
          readTime: '25 мин',
          summary: 'Интерфейс на 70% состоит из слов. Как писать кнопки, ошибки, пустые экраны и онбординг без канцелярита, и почему немецкий текст ломает кнопки на 35%.',
          topics: [
            'Кнопки-глаголы: почему «Удалить проект» лучше «ОК / Да»',
            'Формула хорошей ошибки: что случилось + почему + как исправить',
            'Tone of Voice: как тон меняется между успехом и критическим сбоем',
            'Убираем канцелярит и лишние слова (тест на сокращение вдвое)',
            'Локализация: запас ширины, плюрализация, форматы дат/валют и RTL'
          ],
          practice: 'Отредактируйте 10 интерфейсных сообщений (ошибки, диалоги подтверждения, пустые состояния) из реального сервиса, убрав канцелярит и двусмысленность.',
          references: ['Torrey Podmajersky — Strategic Writing for UX', 'Kinneret Yifrah — Microcopy']
        }
      ]
    },
    {
      id: 'm04-visual-craft',
      code: '04',
      title: 'Визуальное ремесло, данные и микроанимации',
      summary: 'Как довести интерфейс от «аккуратного» до уровня Stripe, Linear и Apple: свет, глубина, иконки, таблицы, графики и живая физика движения.',
      lessons: [
        {
          id: '15-visual-craft-elevation-lighting',
          number: '15',
          title: 'Визуальное ремесло: свет, глубина, границы, оптический баланс и скругления',
          level: 'Middle → Senior',
          readTime: '35 мин',
          summary: 'Почему математическое выравнивание иногда выглядит криво, как считать вложенные радиусы скруглений (R_outer = R_inner + padding) и как делать мягкие многослойные тени.',
          topics: [
            'Оптическая компенсация: иконка Play, круги vs квадраты, визуальный центр',
            'Многослойные тени и направленный свет сверху вместо грязной обводки',
            'Полупрозрачные границы (hairline borders) и разделение поверхностей без рамок',
            'Концентрические скругления (nested border-radius) и squircle',
            'Визуальная плотность и контроль «шума» (принцип минимального достаточного элемента)'
          ],
          practice: 'Сделайте редизайн одной SaaS-карточки в двух эстетиках (спокойный минимализм и выразительный high-craft) с проверкой концентрических радиусов и теней.',
          references: ['Rauno Freiberg — Interaction & Craft Essays', 'Refactoring UI — Depth & Shadows', 'Anthony Hobday — Visual Design Rules']
        },
        {
          id: '16-iconography-illustration-media',
          number: '16',
          title: 'Иконография, система иллюстраций, фото и работа с медиа',
          level: 'Core → Middle',
          readTime: '25 мин',
          summary: 'Как собрать консистентный набор иконок (сетка 24px, толщина штриха, оптические поля), когда иконке обязательна текстовая подпись и как работать с обрезкой фото.',
          topics: [
            'Анатомия иконки: keylines, optical padding, stroke weight, caps/joins',
            'Выбор библиотеки (Lucide, Phosphor, SF Symbols, Material Symbols) vs кастом',
            'Когда иконка без подписи вредит юзабилити',
            'Иллюстрации как навигатор и эмоция, а не «заглушка от скуки»',
            'Аспекты фото, фокусные точки, градиентные подложки (scrim) под текст'
          ],
          practice: 'Соберите мини-гайд по иконкам для проекта (16px / 20px / 24px) и нарисуйте 3 кастомные иконки в одном визуальном стиле по keyline-сетке.',
          references: ['Material Design 3 — Iconography Guidelines', 'Apple HIG — SF Symbols', 'NN/g — Icon Usability']
        },
        {
          id: '17-data-visualization-dashboards',
          number: '17',
          title: 'Дашборды, таблицы и визуализация данных без визуального шума',
          level: 'Middle → Senior',
          readTime: '35 мин',
          summary: 'Как проектировать аналитические экраны, по которым принимают решения за 5 секунд: выбор типа графика, соотношение data-ink ratio, спарклайны и читаемые таблицы на 15 колонок.',
          topics: [
            'Выбор графика под вопрос: тренд, сравнение, доля, распределение, корреляция',
            'Почему круговые диаграммы (pie charts) и 3D почти всегда проигрывают столбикам',
            'Data-ink ratio Эдварда Тафти: убираем лишние сетки, рамки и подписи',
            'Анатомия таблицы: выравнивание чисел по правому краю, tabular-nums, sticky-колонки',
            'Тултипы, сравнение периодов, бенчмарки и цветовое кодирование для дальтоников'
          ],
          practice: 'Спроектируйте аналитический дашборд SaaS-продукта: 4 KPI-карточки с дельтами, основной график с переключением периода и таблицу с фильтрацией и массовым выбором.',
          references: ['Stephen Few — Information Dashboard Design', 'Edward Tufte — The Visual Display of Quantitative Information', 'Datawrapper Blog — Chart Design']
        },
        {
          id: '18-microinteractions-motion-physics',
          number: '18',
          title: 'Микроанимации, физика пружин (Spring Physics) и `prefers-reduced-motion`',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'Хорошая анимация объясняет связь между экранами и ощущается мгновенной. Почему пружины лучше линейных кривых, длительности 120–300 мс и уважение к вестибулярному аппарату.',
          topics: [
            'Функции анимации: пространственная ориентация, обратная связь, фокус, характер',
            'Тайминги: микроотклик (100–150 мс), переходы (200–350 мс), почему >500 мс тормозит',
            'Кривые Безье (ease-out для появления, ease-in для ухода) vs Spring Physics (stiffness, damping)',
            'Прерываемость анимаций (interruptible motion) — секрет «нативности» iOS',
            'Доступность движения: `prefers-reduced-motion` и безопасные переходы'
          ],
          practice: 'Опишите motion-спецификацию для 3 элементов (модальное окно, тост, раскрытие аккордеона) и соберите прототип с прерываемым переходом.',
          references: ['Emil Kowalski — Animations on the Web', 'WWDC — Designing Fluid Interfaces', 'Val Head — Designing Interface Animation']
        },
        {
          id: '19-complex-b2b-enterprise-ui',
          number: '19',
          title: 'Сложные B2B и Enterprise-интерфейсы: плотность данных, bulk actions и шорткаты',
          level: 'Senior',
          readTime: '35 мин',
          summary: 'В CRM, ERP, логистике и финтехе пользователи проводят по 8 часов в день. Как проектировать высокую плотность информации, массовые операции, роли доступа и клавиатурный ввод.',
          topics: [
            'Разница между потребительским (B2C) и профессиональным (B2B/Pro) интерфейсом',
            'Режимы плотности (Compact / Comfortable) и настраиваемые виды (Table / Board / Split)',
            'Массовые действия (bulk edit), фильтры сохранённых представлений и экспорт',
            'Keyboard-first UX: шорткаты, Command Bar, быстрый ввод без мыши',
            'Ролевая модель (RBAC), аудит-логи и защита от разрушительных ошибок'
          ],
          practice: 'Спроектируйте экран диспетчера или менеджера заказов с master-detail панелью, массовым изменением статусов и панелью горячих клавиш.',
          references: ['Linear Method — Principles & Practices', 'NN/g — Enterprise UX & Complex Applications']
        }
      ]
    },
    {
      id: 'm05-modern-figma',
      code: '05',
      title: 'Современная Figma и производственный пайплайн',
      summary: 'Работа в Figma на уровне продуктовых команд 2026 года: Auto Layout как CSS Flexbox, слоты, переменные, мультибрендовость, Dev Mode, Code Connect и Figma AI.',
      lessons: [
        {
          id: '20-figma-auto-layout-constraints',
          number: '20',
          title: 'Figma с нуля до Pro: Auto Layout, Constraints, Wrap и порядок в файлах',
          level: 'Zero → Middle',
          readTime: '35 мин',
          summary: 'Как собирать макеты, которые не разваливаются при изменении текста. Связь Auto Layout с CSS Flexbox, Hug / Fill / Fixed, Absolute Position, Wrap и гигиена слоёв.',
          topics: [
            'Фреймы против групп: почему группы почти не нужны',
            'Auto Layout: направление, gap, padding, Hug Contents, Fill Container, Min/Max width',
            'Auto Layout Wrap для тегов, карточек и адаптивных панелей',
            'Constraints и Grids для отзывчивых экранов',
            'Организация файла: обложки, страницы Discovery / Spec / Ready for Dev, нейминг'
          ],
          practice: 'Соберите адаптивную карточку и шапку сайта на Auto Layout так, чтобы при растягивании фрейма от 360px до 1280px ни один элемент не наехал друг на друга.',
          references: ['Figma Help Center — Guide to Auto Layout', 'Joey Banks — Figma Best Practices']
        },
        {
          id: '21-figma-components-variants-slots',
          number: '21',
          title: 'Архитектура компонентов: Variants, Properties и паттерн слотов (Slots)',
          level: 'Middle',
          readTime: '35 мин',
          summary: 'Почему 256 вариантов одной кнопки — плохая архитектура. Как сократить матрицу вариантов в 5 раз через Boolean, Text, Instance Swap и гибкие контейнеры-слоты.',
          topics: [
            'Анатомия компонента: Main Component, Instance, Overrides и сохранение правок',
            'Component Properties: Text, Boolean, Instance Swap и Exposed Nested Instances',
            'Базовый компонент (Base / Sub-component) vs плоская структура',
            'Паттерн слотов (Slot Components) для модальных окон, карточек и таблиц',
            'Производительность памяти Figma: как не довести файл до предупреждения 60% RAM'
          ],
          practice: 'Спроектируйте компонент модального окна и компонент поля ввода (Input) с минимум 6 состояниями через Component Properties без раздувания числа вариантов.',
          references: ['Figma — Best Practices for Components & Properties', 'Nathan Curtis — Subcomponents & Slots']
        },
        {
          id: '22-figma-variables-modes-tokens',
          number: '22',
          title: 'Figma Variables, режимы (Light/Dark, плотность, бренды) и W3C Tokens',
          level: 'Middle → Senior',
          readTime: '35 мин',
          summary: 'Переход от жёстких стилей к живым переменным: коллекции примитивов и семантики, переключение темы и адаптивного размера в один клик, синхронизация с кодом через DTCG JSON.',
          topics: [
            'Типы переменных: Color, Number (отступы, радиусы), String (локализация), Boolean',
            'Двухуровневая и трёхуровневая связка коллекций (Alias Variables)',
            'Modes: Light / Dark, High Contrast, Compact / Spacious, Brand A / Brand B',
            'Scoping переменных, чтобы дизайнер видел только допустимые токены для заливки или отступа',
            'W3C Design Tokens Format (DTCG) и связка Figma ↔ Git (Tokens Studio / REST API)'
          ],
          practice: 'Настройте в Figma две коллекции переменных (Primitives и Semantic) с режимами Light/Dark и переключите готовую страницу между темами за один клик.',
          references: ['Figma — Guide to Variables', 'W3C Design Tokens Community Group Specification']
        },
        {
          id: '23-interactive-prototyping-figma',
          number: '23',
          title: 'Интерактивное прототипирование с переменными, условиями и Smart Animate',
          level: 'Middle',
          readTime: '30 мин',
          summary: 'Как собрать реалистичный прототип корзины, фильтров или чата на 3 экранах вместо 40 дублей: выражения, условная логика, интерактивные компоненты и Smart Animate.',
          topics: [
            'Интерактивные компоненты (hover, focus, чекбоксы, переключатели) внутри одного экрана',
            'Прототипирование с Variables: счётчик корзины, переключение вкладок, валидация',
            'Условия (if/else) и несколько действий на один триггер',
            'Smart Animate, оверлеи, скролл-контейнеры и фиксация шапки',
            'Когда пора остановиться в Figma и собрать прототип в коде'
          ],
          practice: 'Соберите интерактивный прототип корзины из 2 экранов с добавлением товара, подсчётом итоговой суммы через Variables и проверкой пустого состояния.',
          references: ['Figma — Advanced Prototyping with Variables']
        },
        {
          id: '24-figma-ai-plugins-workflow',
          number: '24',
          title: 'Figma AI, Dev Mode, Code Connect и автоматизация рутины дизайнера',
          level: 'Middle → Senior',
          readTime: '25 мин',
          summary: 'Как сократить механическую работу вдвое: автонейминг, генерация реалистичных данных, Dev Mode со статусами и Code Connect, показывающий разработчикам реальный код их компонентов.',
          topics: [
            'Полезные функции Figma AI: авто-переименование слоёв, генерация контента, поиск по смыслу',
            'Figma Dev Mode: Ready for Dev, сравнение версий, аннотации и измерения',
            'Code Connect: привязка Figma-компонентов к реальному React/Vue/Swift/Compose коду',
            'Набор плагинов без мусора: контраст, проверка токенов, реальные данные, линтер макетов',
            'Автоматизация проверок качества макета перед передачей в разработку'
          ],
          practice: 'Подготовьте страницу макета для Dev Mode: проставьте статусы, спецификацию крайних состояний, аннотации поведения и проверьте, что все цвета и отступы привязаны к переменным.',
          references: ['Figma — Dev Mode & Code Connect Documentation']
        }
      ]
    },
    {
      id: 'm06-design-systems',
      code: '06',
      title: 'Дизайн-системы и доступность (Accessibility)',
      summary: 'Системный масштаб: как проектировать, документировать, внедрять и развивать дизайн-систему, которой реально пользуются команды, и делать продукт доступным для всех.',
      lessons: [
        {
          id: '25-design-systems-architecture',
          number: '25',
          title: 'Архитектура дизайн-системы: когда она нужна, а когда тормозит продукт',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'UI-кит — это ещё не дизайн-система. Оцениваем зрелость компании, выбираем стратегию (своя с нуля, поверх Radix/Headless/MUI или гибрид) и считаем экономику поддержки.',
          topics: [
            'Разница между Style Guide, UI Kit, Component Library и Design System',
            'Когда стартапу рано строить свою ДС, а достаточно токенов поверх готового примитива',
            'Слои системы: Foundations → Primitives → Components → Patterns → Templates',
            'Headless UI (Radix, React Aria, Ark UI) как фундамент поведения и a11y',
            'Аудит существующего продукта (Interface Inventory) перед стартом'
          ],
          practice: 'Проведите Interface Inventory одного веб-сервиса: соберите все варианты кнопок, инпутов и карточек на одну доску и составьте план унификации.',
          references: ['Alla Kholmatova — Design Systems', 'Brad Frost — Atomic Design', 'Nathan Curtis — EightShapes Articles']
        },
        {
          id: '26-token-architecture-theming',
          number: '26',
          title: 'Трёхуровневая архитектура токенов и мультибрендовая темизация',
          level: 'Senior',
          readTime: '35 мин',
          summary: 'Как назвать токены так, чтобы через год не переписывать всю кодовую базу. Primitive, Semantic и Component токены, схема нейминга, Style Dictionary и отладка контраста в темах.',
          topics: [
            '3 уровня: Global/Primitive (`blue-500`), Semantic (`bg-action-primary`), Component (`button-bg`)',
            'Таксономия нейминга: namespace, object, role, variant, state',
            'Когда компонентные токены нужны, а когда создают лишний слой',
            'Пайплайн доставки: Figma JSON → Style Dictionary → CSS Variables / iOS / Android',
            'Миграция старых хардкод-цветов на токены без остановки релизов'
          ],
          practice: 'Спроектируйте таблицу нейминга токенов (цвет, типографика, отступы, радиусы, тени) и запишите фрагмент JSON в формате W3C Design Tokens.',
          references: ['Nathan Curtis — Naming Tokens in Design Systems', 'Style Dictionary Documentation']
        },
        {
          id: '27-component-api-documentation',
          number: '27',
          title: 'Проектирование API компонентов (как в коде) и документация в Storybook',
          level: 'Senior',
          readTime: '30 мин',
          summary: 'Если в Figma пропс называется `Type=Primary`, а в коде `variant="solid"`, команда постоянно ошибается. Единый словарь пропсов, композиция, Do/Don’t и живая документация.',
          topics: [
            'Выравнивание API между Figma и React/Vue/Flutter/SwiftUI',
            'Композиция вместо «мега-компонента с 40 булевыми пропсами»',
            'Что должно быть в спеке компонента: анатомия, состояния, поведение с клавиатуры, крайние случаи',
            'Документация, которую читают: интерактивные примеры, Do / Don’t, ссылки на код',
            'Storybook / Zeroheight / Supernova и принцип единого источника правды'
          ],
          practice: 'Напишите полную спецификацию одного компонента (например, Select / Combobox или Toast) с таблицей пропсов, состояниями и правилами применения.',
          references: ['Radix Primitives — Component API Patterns', 'Carbon & Polaris Design Systems Docs']
        },
        {
          id: '28-design-system-governance',
          number: '28',
          title: 'Внедрение, версионирование (SemVer), Contribution Model и метрики ДС',
          level: 'Senior → Staff',
          readTime: '30 мин',
          summary: 'Большинство дизайн-систем умирают не из-за плохой Figma, а из-за процессов. Модели команды (централизованная, федеративная, гибридная), приём предложений и метрики adoption.',
          topics: [
            'Оргмодели поддержки ДС: Solitary, Centralized, Federated, Cyclical',
            'Contribution workflow: как продуктовые дизайнеры предлагают новые паттерны без узкого горлышка',
            'Управление изменениями: SemVer, Deprecation notices, Release Notes, миграции',
            'Метрики дизайн-системы: Adoption Rate, Detach Rate, время сборки экрана, покрытие токенами',
            'Офисные часы (Design System Office Hours) и внутренний маркетинг системы'
          ],
          practice: 'Составьте одностраничный регламент Contribution Process: шаги от идеи нового компонента до релиза в Figma и коде, критерии приёмки и SLA ревью.',
          references: ['Dan Mall — Design That Scales', 'Nathan Curtis — Team Models for Scaling a Design System']
        },
        {
          id: '29-accessibility-wcag-inclusive',
          number: '29',
          title: 'Доступность (Accessibility) по-настоящему: клавиатура, фокус, ARIA и скринридеры',
          level: 'Core → Senior',
          readTime: '35 мин',
          summary: 'Доступность — это не галочка для юристов, а качество продукта для 15–20% аудитории и каждого пользователя на ярком солнце или с одной свободной рукой. Практика WCAG 2.2.',
          topics: [
            'Четыре принципа POUR и ключевые требования WCAG 2.2 (Target Size 24×24, Focus Appearance)',
            'Навигация с клавиатуры: Tab order, Focus Trap в модалках, Skip Links, видимый Focus Ring',
            'Скринридеры (VoiceOver, NVDA): заголовки, landmarks, alt-тексты, `aria-live` для уведомлений',
            'Не полагаться только на цвет: статус, графики, ошибки форм',
            'Спецификация a11y в макетах (Accessibility Annotations) перед передачей в разработку'
          ],
          practice: 'Пройдите один ключевой сценарий любого сайта только с клавиатуры (без мыши) и с включённым VoiceOver/NVDA; составьте отчёт из 5 найденных барьеров и способов починки.',
          references: ['W3C WCAG 2.2 Quick Reference', 'Deque University', 'Sara Soueidan — Practical Accessibility']
        }
      ]
    },
    {
      id: 'm07-platforms',
      code: '07',
      title: 'Платформы: Mobile, Responsive Web и Spatial UI',
      summary: 'Интерфейс живёт на конкретных устройствах с разной физикой ввода. Учимся уважать нативные привычки iOS и Android, строить гибкий веб и выходить за пределы плоского экрана.',
      lessons: [
        {
          id: '30-ios-hig-android-material3',
          number: '30',
          title: 'Нативные гайдлайны: iOS Human Interface Guidelines vs Material Design 3',
          level: 'Core → Middle',
          readTime: '30 мин',
          summary: 'Когда делать единый кросс-платформенный дизайн (Flutter/RN), а где обязательно соблюдать нативные паттерны навигации, диалогов, пикеров и системных жестов.',
          topics: [
            'Философия iOS HIG (глубина, Liquid/материалы, чёткость) против Material 3 (Dynamic Color, Expressive)',
            'Навигация: кнопка «Назад», свайп от края, системная кнопка Back в Android, Tab Bar vs Navigation Bar',
            'Типографика и системные шрифты: SF Pro (Dynamic Type) vs Roboto',
            'Системные контролы: Action Sheet vs Bottom Sheet, Alerts, Date Pickers, Permissions',
            'Стратегия кросс-платформенной команды: где 80% общих паттернов, а где 20% нативных отличий'
          ],
          practice: 'Адаптируйте один и тот же сценарий (выбор адреса и фильтрация списка) под iOS HIG и Material 3, выписав все отличия в навигации, шторках и типографике.',
          references: ['Apple Human Interface Guidelines', 'Google Material Design 3 Guidelines']
        },
        {
          id: '31-mobile-ergonomics-gestures',
          number: '31',
          title: 'Мобильная эргономика: зоны большого пальца, жесты, Bottom Sheets и офлайн',
          level: 'Core → Senior',
          readTime: '30 мин',
          summary: 'Экран современного смартфона вырос до 6.7 дюйма, а рука осталась прежней. Размеры тач-целей (44–48pt), Safe Areas, вырезы, тактильный отклик (Haptics) и работа в метро без сети.',
          topics: [
            'Зоны досягаемости одной рукой (Steven Hoober) и перенос главных действий вниз',
            'Минимальные тач-цели: 44×44pt (Apple) / 48×48dp (Android) и безопасные интервалы',
            'Safe Area, Dynamic Island, Home Indicator и перекрытие системной клавиатурой',
            'Bottom Sheets (уровни высоты, свайп-закрытие), жесты и их видимость (discoverability)',
            'Haptic feedback, офлайн-состояния, очередь синхронизации и экономия батареи/трафика'
          ],
          practice: 'Спроектируйте мобильный экран оформления заказа для работы одной рукой на ходу, проверив зоны нажатия, работу с открытой клавиатурой и потерю интернета.',
          references: ['Steven Hoober — Designing Mobile Interfaces', 'Luke Wroblewski — Mobile First']
        },
        {
          id: '32-responsive-fluid-web',
          number: '32',
          title: 'Отзывчивый и адаптивный веб: Fluid Layout, Container Queries и кросс-девайс',
          level: 'Middle',
          readTime: '30 мин',
          summary: 'Проектирование не под «три фиксированных макета 1440/768/375», а как гибкой системы. Container Queries, резиновые шрифты `clamp()`, адаптивные таблицы и переключение ввода мышь/тач.',
          topics: [
            'Responsive vs Adaptive vs Fluid: как поведение описывать правилами, а не 10 артбордами',
            'CSS Container Queries: компонент адаптируется под свой контейнер, а не ширину окна',
            'Паттерны трансформации: сайдбар → drawer, таблица → карточки/горизонтальный скролл',
            'Pointer coarse vs fine: hover-эффекты, которые не ломаются на тач-экранах',
            'Непрерывность сценария между телефоном и десктопом (QR-вход, черновики)'
          ],
          practice: 'Опишите правила адаптации сложной страницы маркетплейса на 4 ширинах (360, 768, 1024, 1440+ px), включая поведение сетки, типографики и карточки внутри сайдбара.',
          references: ['MDN — CSS Container Queries', 'Every Layout — Algorithmic CSS Layout']
        },
        {
          id: '33-cross-platform-spatial-voice',
          number: '33',
          title: 'За пределами плоского экрана: Desktop, Watch, Voice и Spatial UI',
          level: 'Senior',
          readTime: '25 мин',
          summary: 'Как меняются принципы UX, когда у пользователя нет мыши или монитора: десктопные окна и меню, glanceable UX на часах, голосовые интерфейсы и пространственный UI (visionOS).',
          topics: [
            'Desktop-first приложения (macOS/Windows): мультиоконность, drag-and-drop, системное меню',
            'Носимые устройства (Watch): сценарии на 3 секунды, один фокус, контекстные уведомления',
            'Voice & Multimodal UX: короткие ответы, восстановление после ошибки распознавания, гибрид голос + экран',
            'Spatial UI (visionOS / XR): фокус взгляда + щипок, глубина, комфорт шеи и глаз, стеклянные материалы',
            'Универсальный подход: проектируем намерение и контекст, а не только прямоугольник экрана'
          ],
          practice: 'Адаптируйте сценарий управления умным домом или таймером под три форм-фактора: смартфон, часы (взгляд за 2 секунды) и голос с экраном.',
          references: ['Apple HIG — Designing for visionOS & watchOS', 'Cathy Pearl — Designing Voice User Interfaces']
        }
      ]
    },
    {
      id: 'm08-ai-ux-2026',
      code: '08',
      title: 'AI-дизайн: интерфейсы эпохи LLM и агентов (2025–2026)',
      summary: 'Главное конкурентное преимущество дизайнера сегодня: как проектировать продукты поверх LLM и агентов и как использовать AI-стек для ускорения своей работы в разы.',
      lessons: [
        {
          id: '34-ai-ux-paradigm-shift',
          number: '34',
          title: 'Почему чат-бокс — слабый интерфейс: от Intent-UI к AI-native паттернам',
          level: 'Core → Senior',
          readTime: '35 мин',
          summary: 'Первая волна AI приклеила чат-сайдбар к каждому продукту — и пользователи не знали, что туда писать («страх чистого листа»). Разбираем AI-native паттерны: inline-действия, холсты, контекстные триггеры.',
          topics: [
            'Проблема пустого промпта (Blank Canvas Problem) и высокая когнитивная цена чата',
            'Детерминированный UI vs вероятностный (probabilistic) AI-интерфейс',
            'Паттерны без чата: inline-правки, умные пресеты, контекстное меню, фоновая автоматизация',
            'Спектр автономности: Assist → Copilot → Autopilot (Agent)',
            'Когда AI вообще не нужен и обычная кнопка работает быстрее и надёжнее'
          ],
          practice: 'Возьмите существующий SaaS-экран (например, почта, CRM или планировщик задач) и встройте AI-помощь без добавления отдельного чат-окна.',
          references: ['Jakob Nielsen — AI: First New UI Paradigm in 60 Years', 'Shape of AI — UX Patterns for AI', 'Amelia Wattenberger — Why Chatbots Are Not the Future']
        },
        {
          id: '35-generative-streaming-ui',
          number: '35',
          title: 'Паттерны генеративного UI: стриминг, рассуждения, итерация и контекст',
          level: 'Middle → Senior',
          readTime: '35 мин',
          summary: 'Как проектировать ожидание ответа на 3–30 секунд, потоковый вывод текста и интерактивных виджетов (Generative UI), управление прикреплённым контекстом и точечную доработку результата.',
          topics: [
            'Стриминг ответа, индикаторы шагов рассуждения (thinking / tool calls) и кнопка «Стоп»',
            'Generative UI: когда модель рендерит живые карточки, таблицы и графики вместо простыни текста',
            'Паттерны итерации: регенерация фрагмента, ползунки тона/длины, сравнение версий, ветвление',
            'Прозрачность контекста: какие файлы, ссылки и память модель видит прямо сейчас',
            'Работа с задержками, квотами, обрывом стрима и длинными задачами в фоне'
          ],
          practice: 'Спроектируйте сценарий генерации отчёта с прикреплением 3 источников, прогрессом вызова инструментов, точечным редактированием одного абзаца и экспортом.',
          references: ['Vercel AI SDK — Generative UI Patterns', 'Google PAIR — People + AI Guidebook']
        },
        {
          id: '36-agentic-ux-trust-hitl',
          number: '36',
          title: 'Интерфейсы для AI-агентов: Human-in-the-Loop, калибровка доверия и Undo',
          level: 'Senior → Staff',
          readTime: '35 мин',
          summary: 'Когда AI сам отправляет письма, меняет код или оформляет заказы, цена ошибки резко растёт. Проектируем подтверждение действий, уровни прав, источники (citations), аудит и безопасный откат.',
          topics: [
            'Калибровка доверия: защита от слепой веры (automation bias) и от полного недоверия',
            'Human-in-the-Loop (HITL): план действий до запуска, подтверждение необратимых шагов (checkpoints)',
            'Проверяемость: кликабельные источники, diff «было/стало», подсветка неуверенности модели',
            'Обработка галлюцинаций и сбоев инструментов: graceful fallback и ручной перехват управления',
            'Асинхронные агенты: очередь задач, уведомления о завершении, журнал действий и полный Undo'
          ],
          practice: 'Спроектируйте интерфейс AI-агента, который разбирает входящие заявки поддержки и предлагает возврат денег: покажите границы автономии, экран проверки и механизм отката.',
          references: ['Microsoft HAX Toolkit — Guidelines for Human-AI Interaction', 'Google PAIR — Explainability + Trust']
        },
        {
          id: '37-ai-assisted-design-workflow',
          number: '37',
          title: 'AI в ежедневной работе дизайнера: гипотезы, тексты, аудит и визуальные ассеты',
          level: 'Core → Senior',
          readTime: '30 мин',
          summary: 'Практический пайплайн современного дизайнера без потери авторского вкуса: как с помощью LLM и генеративных моделей быстрее исследовать варианты, писать UX-тексты, ловить крайние случаи и собирать ассеты.',
          topics: [
            'AI как спарринг-партнёр: генерация крайних состояний, негативных сценариев и возражений стейкхолдеров',
            'Реалистичный контент и локализация вместо Lorem Ipsum',
            'Визуальный арт-дирекшн: генерация иллюстраций и фото в едином стиле (style reference, консистентность)',
            'Эвристический пре-аудит макетов и текстов с помощью мультимодальных моделей',
            'Где AI ухудшает дизайн: усреднение решений, «пластиковая» эстетика и потеря продуктового контекста'
          ],
          practice: 'Проведите полный мини-цикл одной фичи с AI-ассистентом: соберите 10 edge cases, проверьте 3 варианта UX-текстов и оцените, какие советы модели пришлось отбросить и почему.',
          references: ['NN/g — AI Tools for UX Designers', 'Figma Config Talks — AI Workflows']
        },
        {
          id: '38-vibe-prototyping-code-tools',
          number: '38',
          title: 'Прототипирование в живом коде с AI: v0, Lovable, Cursor и Claude Code',
          level: 'Middle → Staff',
          readTime: '35 мин',
          summary: 'В 2026 году интерактивный прототип в браузере с настоящими данными и анимацией часто собирается быстрее, чем сложная связка в Figma. Разбираем рабочий процесс от идеи до рабочего прототипа в коде.',
          topics: [
            'Когда рисовать в Figma, а когда сразу собирать рабочий прототип в браузере',
            'Инструменты: v0, Lovable, Bolt, Figma Make, Cursor, Claude Code — сравнение под задачи',
            'Как формулировать дизайн-промпт: токены, состояния, поведение, адаптивность и реальные данные',
            'Итерация в коде: докрутка микроанимаций, отступов и реальных edge cases с пользователем',
            'Передача прототипа инженерам: что можно забрать в продакшен, а что должно быть переписано чисто'
          ],
          practice: 'Соберите интерактивный прототип сложного UI-компонента (например, умный фильтр с поиском и тегами) в коде с помощью AI-инструмента и протестируйте его на живом человеке.',
          references: ['Vercel v0 Docs', 'Anthropic / Cursor Prototyping Workflows']
        }
      ]
    },
    {
      id: 'm09-engineering-metrics-ethics',
      code: '09',
      title: 'Design Engineering, аналитика, эксперименты и этика',
      summary: 'Дизайнер, который понимает код, метрики и последствия своих решений, говорит с разработкой и бизнесом на равных и отвечает за реальный эффект в продакшене.',
      lessons: [
        {
          id: '39-css-html-for-designers',
          number: '39',
          title: 'Техническая грамотность дизайнера: HTML, Flexbox, CSS Grid, `clamp()` и токены',
          level: 'Core → Senior',
          readTime: '35 мин',
          summary: 'Дизайнеру не обязательно писать сложный бэкенд, но понимание блочной модели браузера, Flexbox, Grid и CSS-переменных навсегда избавляет от «нереализуемых» макетов и споров с фронтендом.',
          topics: [
            'Семантический HTML: почему `<button>` не равен `<div onclick>`',
            'Box Model, Flexbox и CSS Grid — прямая параллель с Figma Auto Layout',
            'Единицы измерения: `px`, `rem`, `%`, `dvh`, `ch` и флюидная формула `clamp()`',
            'CSS Custom Properties (токены), `color-mix()`, `oklch()` и слои `z-index`',
            'Инспектор браузера (DevTools) как главный инструмент Design QA'
          ],
          practice: 'Откройте DevTools на любом знакомом сайте, отредактируйте типографику и отступы одного блока прямо в браузере и соберите небольшую карточку на Flexbox + CSS-переменных.',
          references: ['Josh W. Comeau — Interactive Guide to Flexbox & CSS Grid', 'MDN Web Docs — CSS Layout']
        },
        {
          id: '40-handoff-design-qa',
          number: '40',
          title: 'Передача в разработку без потерь, Design QA и правки через Git/PR',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'Handoff — это не «кинул ссылку на Figma в Jira и забыл», а совместная работа с раннего этапа. Как оформлять спецификации, проводить Design QA на стенде и самому править мелкий UI в PR.',
          topics: [
            'Раннее вовлечение инженеров (Design-Dev pairing) до финализации макета',
            'Чек-лист спеки: сценарии, крайние состояния, адаптив, тексты, анимация, аналитика',
            'Design QA: проверка на реальных устройствах, длинных строках, медленной сети и тёмной теме',
            'Как формулировать UI-баги так, чтобы их чинили быстро и без раздражения',
            'Уровень Design Engineer: ветка, мелкие правки токенов/отступов и ревью Pull Request'
          ],
          practice: 'Проведите Design QA одной живой страницы (или своего пет-проекта) по чек-листу из 15 пунктов и оформите 5 воспроизводимых тикетов с ожидаемым и фактическим поведением.',
          references: ['Dan Mall — Hot Potato Process', 'Stripe & Linear Engineering/Design Collaboration Notes']
        },
        {
          id: '41-product-metrics-heart-funnels',
          number: '41',
          title: 'Продуктовые метрики для дизайнера: HEART, воронки, Activation и Retention',
          level: 'Middle → Senior',
          readTime: '30 мин',
          summary: 'Как связать редизайн с деньгами и удержанием, не скатившись в «метрики ради метрик». Фреймворк Google HEART, North Star, конверсионные воронки, Time-to-Value и контрметрики.',
          topics: [
            'Дерево метрик: бизнес-метрики → продуктовые → UX-метрики',
            'Фреймворк HEART (Happiness, Engagement, Adoption, Retention, Task Success)',
            'Воронки активации, Time-to-Value (TTV) и поиск шага с наибольшим отвалом',
            'Контрметрики (guardrail metrics): почему рост кликов может убить возвращаемость',
            'Как ставить события аналитики (трекинг-план) ещё на этапе макета'
          ],
          practice: 'Для выбранного продукта (доставка, финтех, SaaS) составьте дерево из 1 главной цели, 3 UX-метрик по HEART и 2 контрметрик.',
          references: ['Kerry Rodden (Google) — Measuring the User Experience on a Large Scale (HEART)', 'Amplitude — Product Analytics Playbook']
        },
        {
          id: '42-ab-testing-experimentation',
          number: '42',
          title: 'A/B-тесты, статистическая значимость, тепловые карты и поведенческая аналитика',
          level: 'Senior',
          readTime: '30 мин',
          summary: 'Как читать результаты экспериментов и не обмануться на шуме. Формулировка гипотезы, MDE, проблема подглядывания (peeking), качественный разбор записей сессий и сочетание Quant + Qual.',
          topics: [
            'Когда A/B-тест нужен, а когда трафика не хватит и лучше провести юзабилити-тест',
            'Структура сильной гипотезы: изменение → механизм → целевая метрика → контрметрика',
            'Базовая статистика без боли: p-value, мощность, размер выборки, MDE, эффект новизны',
            'Ловушки экспериментов: peeking, локальный максимум, каннибализация соседних блоков',
            'Записи сессий, rage clicks, тепловые карты и скролл-глубина (PostHog, Hotjar, Clarity)'
          ],
          practice: 'Сформулируйте карточку A/B-эксперимента для изменения онбординга или чекаута: гипотеза, вариант B, первичная метрика, контрметрики и критерий раскатки.',
          references: ['Ron Kohavi — Trustworthy Online Controlled Experiments', 'Evan Miller — How Not To Run an A/B Test']
        },
        {
          id: '43-ethics-dark-patterns-trust',
          number: '43',
          title: 'Этика интерфейсов: деконструкция тёмных паттернов, законы и долгосрочное доверие',
          level: 'Core → Senior',
          readTime: '25 мин',
          summary: 'Ложные таймеры, спрятанная кнопка отмены подписки (Roach Motel), запутанные баннеры cookies. Почему тёмные паттерны бьют по LTV и уже караются штрафами в ЕС и США.',
          topics: [
            'Таксономия Deceptive Patterns (Harry Brignull): Confirmshaming, Sneak into Basket, Roach Motel',
            'Где граница между убедительным UX (persuasive design) и манипуляцией',
            'Регуляторика: EU Digital Services Act (DSA), GDPR, FTC Click-to-Cancel',
            'Как убедить бизнес отказаться от тёмного паттерна цифрами (отток, возвраты, нагрузка на поддержку)',
            'Инклюзивный и спокойный дизайн (Calm Technology): уважение ко вниманию человека'
          ],
          practice: 'Найдите 3 примера манипулятивных паттернов в реальных продуктах, классифицируйте их и предложите честную альтернативу, сохраняющую бизнес-цель.',
          references: ['Harry Brignull — Deceptive Patterns (deceptive.design)', 'Mike Monteiro — Ruined by Design']
        }
      ]
    },
    {
      id: 'm10-career-staff',
      code: '10',
      title: 'Карьера, дизайн-критика, портфолио и уровень Staff+',
      summary: 'Как защищать свои решения, проходить сильные интервью, собирать портфолио с реальным весом и вырасти до Staff/Principal дизайнера.',
      lessons: [
        {
          id: '44-design-critique-stakeholders',
          number: '44',
          title: 'Дизайн-критика, аргументация решений и работа со стейкхолдерами',
          level: 'Middle → Staff',
          readTime: '30 мин',
          summary: 'Как перестать слышать «поиграй со шрифтами» и «сделай кнопку красной». Правила проведения критики, перевод визуальных решений на язык рисков и денег, работа с возражениями.',
          topics: [
            'Как готовить презентацию макета: контекст, цель, ограничения, варианты и конкретный запрос на фидбэк',
            'Как давать критику: вопросы вместо директив, фокус на пользователе и задаче, а не вкусе',
            'Реакция на «мне не нравится синий»: выявляем реальное опасение за вкусовым комментарием',
            'Асинхронные ревью (Loom, Figma comments, RFC) для распределённых команд',
            'Работа с конфликтующими интересами PM, маркетинга, юристов и разработки'
          ],
          practice: 'Подготовьте 5-минутную презентацию одного дизайн-решения по структуре «Контекст → Ограничения → 2 альтернативы и компромиссы → Рекомендация → Что проверяем».',
          references: ['Tom Greever — Articulating Design Decisions', 'Adam Connor & Aaron Irizarry — Discussing Design']
        },
        {
          id: '45-case-studies-portfolio',
          number: '45',
          title: 'Портфолио, которое дочитывают: структура кейсов, цифры и честные провалы',
          level: 'Zero → Staff',
          readTime: '30 мин',
          summary: 'Нанимающий менеджер тратит на первое сканирование портфолио 60–90 секунд. Как подать кейс без 15 слайдов «эмпатия → персона → стикеры», показать вклад, компромиссы и результат (даже под NDA).',
          topics: [
            'Как реально читают портфолио дизайн-лиды и рекрутеры (правило первых 30 секунд)',
            'Структура сильного кейса: Контекст и боль → Моя роль → Ключевые развилки → Итоговое решение → Эффект и уроки',
            'Почему «путь через 3 итерации и отброшенные гипотезы» продаёт лучше идеального финала',
            'Работа с NDA: обезличивание, пароли, презентационный дек на созвон, пет-проекты с живыми данными',
            'Чем отличается портфолио Junior, Middle, Senior и Staff'
          ],
          practice: 'Напишите скелет 1 кейса для своего портфолио на одну страницу: заголовок с результатом, 3 главные дизайн-развилки и 1 честный компромисс.',
          references: ['Brian Lovin & Marshall Bock — Design Details Portfolio Critiques', 'NN/g — UX Portfolios']
        },
        {
          id: '46-whiteboard-app-critique',
          number: '46',
          title: 'Собеседования на Middle/Senior/Staff: App Critique, Whiteboard и защита кейсов',
          level: 'Middle → Staff',
          readTime: '35 мин',
          summary: 'Пошаговый разбор трёх главных секций продуктового интервью. Как за 30 минут разобрать незнакомое приложение (App Critique) и структурированно решить задачу на доске (Whiteboard Challenge).',
          topics: [
            'App Critique: как анализировать продукт на слоях Бизнес → ЦА → Сценарий → Иерархия → Визуал → Крайние случаи',
            'Whiteboard Challenge: фреймворк на 45 минут (Цель → Пользователи → Контекст → Идеи → Сценарий → Метрики)',
            'Как вести диалог с интервьюером, проговаривать допущения и вовремя сужать скоуп',
            'Поведенческое интервью (STAR): конфликты, ошибки, влияние без полномочий',
            'Сигналы грейда: за что нанимают Senior, а за что отказывают даже при красивых макетах'
          ],
          practice: 'Поставьте таймер на 30 минут и проведите вслух App Critique одного популярного приложения (Spotify, Telegram, Notion или банк), записав себя на диктофон.',
          references: ['Artie — Solving Product Design Exercises', 'Julie Zhuo — Hiring Designers']
        },
        {
          id: '47-staff-design-leadership',
          number: '47',
          title: 'Грейд Staff и Principal: дизайн-стратегия, RFC, кросс-командное влияние',
          level: 'Staff+',
          readTime: '30 мин',
          summary: 'Индивидуальный трек (IC) без перехода в менеджмент: как задавать визуальное и продуктовое видение на 1–2 года вперёд, писать дизайн-RFC, связывать разрозненные команды и растить сильных дизайнеров.',
          topics: [
            'Масштаб влияния Staff+: от одной фичи к платформенным и кросс-командным проблемам',
            'Северная звезда (Vision Prototype): как выровнять 5 команд вокруг будущего опыта',
            'Дизайн-RFC и архитектурные решения на стыке UX, платформы и бизнеса',
            'Подъём планки качества (Raising the Quality Bar) через ревью, общие ритуалы и менторство',
            'Управление неопределённостью и личной энергией без выгорания'
          ],
          practice: 'Напишите короткий Design RFC (1–2 страницы) на кросс-командную проблему: унификация навигации, внедрение AI-помощника или переход на токены.',
          references: ['Will Larson — Staff Engineer (адаптация под Design IC)', 'Peter Merholz & Kristin Skinner — Org Design for Design Orgs']
        },
        {
          id: '48-capstone-end-to-end-product',
          number: '48',
          title: 'Финальный сквозной проект: от гипотезы до дизайн-системы, живого прототипа и кейса',
          level: 'Capstone',
          readTime: '60 мин',
          summary: 'Итоговая дипломная работа, которая объединяет весь курс: реальная проблема, 5 интервью, информационная архитектура, ключевые сценарии со всеми состояниями, мини-ДС на переменных, живой код-прототип и кейс в портфолио.',
          topics: [
            'Выбор темы: 3 готовых брифа разной сложности (B2C AI-сервис, B2B SaaS, Mobile Fintech)',
            'Этап 1: Discovery, 5 интервью, JTBD и дерево возможностей',
            'Этап 2: ИА, User Flows, прототип и 5 юзабилити-тестов',
            'Этап 3: Токены OKLCH (Light/Dark), Figma Variables, a11y-проверка и живой прототип в коде',
            'Этап 4: Метрики запуска, защита решения и сборка финального кейса в портфолио'
          ],
          practice: 'Пройдите все 4 этапа дипломного проекта по чек-листу самооценки уровня Middle+/Senior и опубликуйте готовый кейс с живой ссылкой на прототип.',
          references: ['Все ключевые первоисточники Модулей 01–10']
        }
      ]
    },
    {
      id: 'm11-product-economics',
      code: '11',
      title: 'Продуктовая экономика, приоритизация и статистика экспериментов',
      summary: 'Как принимать и защищать продуктовые решения на уровне Staff+: считать реальную юнит-экономику с учётом AI-инфры, резать раздутые ТЗ через Cost of Delay и находить статистические ловушки в A/B-тестах.',
      lessons: [
        {
          id: '49-unit-economics-and-product-pnl',
          number: '49',
          title: 'Юнит-экономика и P&L продукта: LTV, CAC, маржинальность и цена фичи',
          level: 'Staff+',
          readTime: '35 мин',
          summary: 'Когортный LTV, честный Paid CAC, период окупаемости, разница Gross Margin и Contribution Margin, влияние LLM-токенов на маржу фичи и перевод UX-инвестиций на язык P&L.',
          topics: [
            'Слои P&L: Revenue, COGS, Gross Margin, Contribution Margin и OpEx',
            'Когортный LTV против наивной формулы ARPU / Churn',
            'Paid CAC vs Blended CAC и риски кассового разрыва при долгом Payback',
            'Как AI-токены и нагрузка на поддержку создают «убыточный рост»',
            'Интерактивный калькулятор Unit Economics & Payback с пресетами бизнес-моделей',
            'Защита UX- и инженерных инвестиций на языке финансового директора'
          ],
          practice: 'Рассчитайте юнит-экономику и переменные расходы одной фичи своего продукта, проверьте маржу power-юзеров и сформулируйте защитный кейс в строках P&L.',
          references: ['David Skok — SaaS Metrics 2.0', 'a16z — The Economic Case for Generative AI', 'Bessemer Venture Partners — State of the Cloud', 'Dan McCarthy & Peter Fader — Customer-Based Corporate Valuation']
        },
        {
          id: '50-prioritization-and-scope-cutting',
          number: '50',
          title: 'Приоритизация и резка скоупа: RICE vs Cost of Delay и MVP в 3× дешевле ТЗ',
          level: 'Staff+',
          readTime: '35 мин',
          summary: 'Почему RICE ломается на субъективности, как считать Cost of Delay и CD3, чем вертикальный срез отличается от горизонтальных слоёв, One-way vs Two-way doors и конструктивный отказ лишнему скоупу.',
          topics: [
            'Почему скоринг RICE и ICE превращаются в театр формул без фактора времени',
            'Cost of Delay, четыре профиля срочности и индекс CD3 / WSJF',
            'Вертикальный срез против горизонтальных слоёв поставки',
            'Симулятор резки скоупа: сжатие 3-месячного ТЗ до 2-недельного MVP',
            'One-way vs Two-way doors (Type 1 / Type 2) в архитектуре и UX',
            'Конструктивное «нет» через явный trade-off срока и упущенной выгоды'
          ],
          practice: 'Возьмите крупную 3-месячную задачу из бэклога, оцените Cost of Delay и сожмите её в 2-недельный вертикальный срез с явным списком Non-Goals.',
          references: ['Donald G. Reinertsen — The Principles of Product Development Flow', 'Jeff Patton — User Story Mapping', 'Ryan Singer — Shape Up', 'Jeff Bezos — Amazon Shareholder Letters (Type 1 / Type 2)']
        },
        {
          id: '51-ab-testing-statistical-traps',
          number: '51',
          title: 'Статистические ловушки экспериментов: peeking, SRM, MDE, CUPED и почему A/B-тесты врут',
          level: 'Staff+',
          readTime: '35 мин',
          summary: 'Углублённое продолжение Урока 42: инфляция ошибки при подглядывании (peeking), диагностика Sample Ratio Mismatch (SRM), ошибка масштаба в недокормленных тестах, ускорение через CUPED и сетевые эффекты.',
          topics: [
            'Почему «зелёный» A/B-тест с p < 0.05 часто оказывается шумом или багом',
            'Конвейер надёжного эксперимента: от pre-registration и SRM Gate до holdout',
            'Снижение дисперсии и ускорение тестов через CUPED (предпериодные ковариаты)',
            'Нарушение SUTVA, сетевые эффекты, кластерная и switchback-рандомизация',
            'Калькулятор MDE, длительности, CUPED и реального риска α при peeking',
            'Эффект новизны, эффект первичности и когда A/B-тест вообще бессмыслен'
          ],
          practice: 'Проведите аудит последнего A/B-эксперимента вашей команды по шести воротам качества: SRM, peeking, мощность/MDE, CUPED, единица сплита и эффект новизны.',
          references: ['Ron Kohavi, Diane Tang & Ya Xu — Trustworthy Online Controlled Experiments', 'Alex Deng et al. — Improving the Sensitivity of Online Controlled Experiments (CUPED)', 'Aleksander Fabijan et al. — Diagnosing Sample Ratio Mismatch', 'Evan Miller — How Not To Run an A/B Test']
        }
      ]
    }
  ]
};
