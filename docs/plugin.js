/* HVAC Stuff — карточки «Чому саме так» на страницах плагинов. Ролики — videos.js.
   Карточки: <div class="grid3" data-feat="f1 f2 f3"></div>. Нужен <div class="tabs" id="vtabs"></div><div class="vids" id="vids" data-groups="qfc,common"></div>.
   Чтобы подключить видео, положите в docs/video файлы <имя>-<uk|en|ru>.mp4 и .jpg и добавьте запись в VIDEOS. */
(function () {
  var H = window.HVAC;
  H.addStrings({
    uk: {
      "feat.eyebrow": "Чому саме так", "feat.title": "Менше рутини — більше проєктування", "feat.lead": "Надбудова бере на себе дрібні операції й робить їх передбачуваними.",
      "f1.t": "Точний вибір конектора", "f1.p": "Підсвічується той конектор, що найближче до курсора на екрані — навіть серед восьми врізок камери.",
      "f2.t": "Видно майбутню гофру", "f2.p": "Контур під курсором, а у вікні — справжній гнучкий повітропровід, що перебудовується при кожній зміні.",
      "f3.t": "Зрозумілі повідомлення", "f3.p": "Що сталося, чому й що робити — з посиланням на елемент, кнопками «Копіювати» та «Відкрити журнал».",
      "f4.t": "План, розріз, 3D", "f4.p": "Працює на планах, розрізах і 3D-видах без перспективи. Де не має сенсу — кнопки сірі.",
      "f5.t": "Три мови", "f5.p": "Українська, англійська, російська. Мова змінюється в налаштуваннях і діє одразу, разом зі стрічкою.",
      "f6.t": "Швидкий запуск", "f6.p": "Revit стартує, як і раніше: важке завантажується лише при першому натисканні.",
      "vid.eyebrow": "Відео", "vid.title": "Подивіться, як це працює", "vid.lead": "Один ролик — одна задача. Це анімації, намальовані за поведінкою плагіна, а не запис екрана Revit.",
      "more.eyebrow": "Також у наборі", "more.title": "Інші плагіни HVAC Stuff"
    },
    en: {
      "feat.eyebrow": "Why it feels different", "feat.title": "Less routine, more design", "feat.lead": "The add-in takes the small chores off your hands and makes them predictable.",
      "f1.t": "Precise connector pick", "f1.p": "The connector nearest to the cursor on screen is highlighted, even among eight taps of a plenum.",
      "f2.t": "See the flex before it exists", "f2.p": "An outline follows the cursor; the window shows the real flex duct, rebuilt on every change.",
      "f3.t": "Messages that explain", "f3.p": "What happened, why, and what to do, with a link to the element, Copy, and Open log buttons.",
      "f4.t": "Plan, section, 3D", "f4.p": "Works on plans, sections, and non-perspective 3D views. Where it makes no sense, the buttons are gray.",
      "f5.t": "Three languages", "f5.p": "English, Ukrainian, Russian. Change it in Settings; it applies at once, including the ribbon.",
      "f6.t": "Fast start", "f6.p": "Revit starts as before: the heavy parts load on the first click only.",
      "vid.eyebrow": "Videos", "vid.title": "See it in action", "vid.lead": "One video, one task. These are animations drawn after the behavior of the plug-in, not Revit screen recordings.",
      "more.eyebrow": "Also in the set", "more.title": "Other HVAC Stuff plugins"
    },
    ru: {
      "feat.eyebrow": "Чем удобно", "feat.title": "Меньше рутины — больше проектирования", "feat.lead": "Надстройка берёт на себя мелкие операции и делает их предсказуемыми.",
      "f1.t": "Точный выбор коннектора", "f1.p": "Подсвечивается коннектор, ближайший к курсору на экране, даже среди восьми врезок камеры.",
      "f2.t": "Будущая гофра видна заранее", "f2.p": "Контур под курсором, а в окне — настоящий гибкий воздуховод, перестраивающийся при каждом изменении.",
      "f3.t": "Понятные сообщения", "f3.p": "Что произошло, почему и что делать — со ссылкой на элемент и кнопками «Копировать» и «Открыть журнал».",
      "f4.t": "План, разрез, 3D", "f4.p": "Работает на планах, разрезах и 3D-видах без перспективы. Где не имеет смысла — кнопки серые.",
      "f5.t": "Три языка", "f5.p": "Украинский, английский, русский. Язык меняется в настройках и действует сразу, вместе с лентой.",
      "f6.t": "Быстрый запуск", "f6.p": "Revit стартует как раньше: тяжёлое загружается только при первом нажатии.",
      "vid.eyebrow": "Видео", "vid.title": "Посмотрите, как это работает", "vid.lead": "Один ролик — одна задача. Это анимации, нарисованные по поведению плагина, а не запись экрана Revit.",
      "more.eyebrow": "Также в наборе", "more.title": "Другие плагины HVAC Stuff"
    }
  });
  var ICONS = { f1: "target", f2: "eye", f3: "chat", f4: "layers", f5: "globe", f6: "bolt" };
  document.querySelectorAll("[data-feat]").forEach(function (g) {
    g.innerHTML = g.dataset.feat.split(" ").map(function (k) {
      return '<div class="card"><div class="ico"><svg><use href="#i-' + ICONS[k] + '"/></svg></div><h3 data-i18n="' + k + '.t"></h3><p data-i18n="' + k + '.p"></p></div>';
    }).join("");
  });
  H.apply();
})();
