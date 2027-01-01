/* HVAC Stuff — шапка, подвал, язык, тема и ссылки на скачивание. Подключается на всех страницах, кроме name-parsing.html.
   Тексты страниц лежат прямо в HTML: <lx data-l="uk">…</lx><lx data-l="en">…</lx><lx data-l="ru">…</lx>,
   видимым остаётся тот, что совпадает с <html lang>. */
(function () {
  var REPO = "iMrVoLaNd/HVAC-Stuff-Releases";
  var LANGS = [["uk", "UA"], ["en", "EN"], ["ru", "RU"]];
  var THEMES = [
    ["graphite", "#1D222A", "#F0A840", "Графіт", "Graphite", "Графит"],
    ["night", "#172238", "#4CC3F0", "Нічне креслення", "Night drawing", "Ночной чертёж"],
    ["mist", "#E9E7E1", "#B96D08", "Теплий туман", "Warm mist", "Тёплый туман"]
  ];
  var root = document.documentElement, listeners = [];
  var H = window.HVAC = {
    version: "1.9.4",
    repo: REPO,
    lang: function () { return root.lang; },
    onLang: function (fn) { listeners.push(fn); fn(root.lang); }
  };

  function t(uk, en, ru) {
    return '<lx data-l="uk">' + uk + '</lx><lx data-l="en">' + en + '</lx><lx data-l="ru">' + ru + "</lx>";
  }
  function each(selector, fn) { Array.prototype.forEach.call(document.querySelectorAll(selector), fn); }
  function keep(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage may be unavailable */ } }

  /* ---------- шапка и подвал ---------- */
  var home = document.body.getAttribute("data-page") === "home" ? "" : "index.html";
  var nav = document.getElementById("siteNav");
  nav.className = "nav";
  nav.innerHTML = '<div class="wrap"><a class="brand" href="index.html"><img src="img/logo-128.png" alt="" width="36" height="36">HVAC <i>Stuff</i></a>' +
    '<a class="link" href="' + home + '#plugins">' + t("Плагіни", "Plugins", "Плагины") + "</a>" +
    '<a class="link" href="' + home + '#install">' + t("Встановлення", "Install", "Установка") + "</a>" +
    '<a class="link" href="' + home + '#faq">' + t("Питання", "Questions", "Вопросы") + "</a>" +
    '<span class="seg" role="group" aria-label="Language">' + LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l[0] + '">' + l[1] + "</button>";
    }).join("") + "</span>" +
    '<span class="seg" role="group" aria-label="Theme">' + THEMES.map(function (p) {
      return '<button type="button" class="swatch" data-theme-name="' + p[0] + '" style="--a:' + p[1] + ";--b:" + p[2] + '"></button>';
    }).join("") + "</span>" +
    '<a class="btn" href="' + home + '#install">' + t("Завантажити", "Download", "Скачать") + "</a></div>";

  document.getElementById("siteFoot").innerHTML = '<div class="wrap">' +
    '<p><img class="foot-logo" src="img/logo-128.png" alt="" width="44" height="44">HVAC Stuff © 2027 Maliuhin Volodymyr. ' + t("Безкоштовна надбудова Revit для спеціалістів систем опалення, вентиляції та кондиціонування.", "A free Revit add-in for heating, ventilation and air conditioning engineers.", "Бесплатная надстройка Revit для специалистов по отоплению, вентиляции и кондиционированию.") + "</p>" +
    '<p><a href="https://github.com/' + REPO + '/blob/main/LICENSE.md">' + t("Ліцензія", "License", "Лицензия") + "</a> · " +
    '<a href="https://github.com/' + REPO + '/blob/main/THIRD-PARTY-NOTICES.md">' + t("Сторонні компоненти", "Third-party notices", "Сторонние компоненты") + "</a> · " +
    '<a href="https://github.com/' + REPO + '/releases">' + t("Усі релізи", "All releases", "Все релизы") + "</a> · " +
    '<a href="mailto:habrahabrtank@gmail.com">habrahabrtank@gmail.com</a></p></div>';

  /* ---------- язык и тема ---------- */
  function mark() {
    var theme = root.getAttribute("data-palette");
    each("[data-lang]", function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === root.lang); });
    each("[data-theme-name]", function (b) {
      var name = b.getAttribute("data-theme-name");
      var item = THEMES.filter(function (p) { return p[0] === name; })[0];
      b.title = item[root.lang === "uk" ? 3 : root.lang === "en" ? 4 : 5];
      b.setAttribute("aria-label", b.title);
      b.setAttribute("aria-pressed", name === theme);
    });
  }
  /* ---------- заголовок вкладки на языке страницы ---------- */
  listeners.push(function (lang) {
    var title = document.body.getAttribute("data-title-" + lang);
    if (title) document.title = title;
  });
  listeners[0](root.lang);

  each("[data-lang]", function (b) {
    b.addEventListener("click", function () {
      root.lang = b.getAttribute("data-lang");
      keep("hvac-lang", root.lang);
      mark();
      listeners.forEach(function (fn) { fn(root.lang); });
    });
  });
  each("[data-theme-name]", function (b) {
    b.addEventListener("click", function () {
      root.setAttribute("data-palette", b.getAttribute("data-theme-name"));
      keep("hvac-theme", b.getAttribute("data-theme-name"));
      mark();
    });
  });
  mark();

  /* ---------- появление блоков при прокрутке ---------- */
  if ("IntersectionObserver" in window) {
    root.classList.add("js");
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } });
    });
    each(".reveal", function (n) { seen.observe(n); });
  }

  /* ---------- версия и ссылки на MSI из последнего релиза; без сети остаётся запасная версия ---------- */
  function setVersion(v, assets) {
    H.version = v;
    each(".verx", function (e) { e.textContent = v; });
    var base = "https://github.com/" + REPO + "/releases/download/" + v + "/HVAC.Stuff-" + v;
    [["single", "SingleUser"], ["multi", "MultiUser"]].forEach(function (k) {
      var found = (assets || []).filter(function (x) { return new RegExp(k[1] + "\\.msi$", "i").test(x.name); })[0];
      each('[data-dl="' + k[0] + '"]', function (a) { a.href = found ? found.browser_download_url : base + "-" + k[1] + ".msi"; });
    });
  }
  if (document.querySelector(".verx, [data-dl]")) {
    setVersion(H.version);
    fetch("https://api.github.com/repos/" + REPO + "/releases/latest").then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.tag_name) setVersion(j.tag_name.replace(/^v/, ""), j.assets); }).catch(function () {});
  }
})();
