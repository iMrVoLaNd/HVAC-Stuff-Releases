/* HVAC Stuff — ролики на страницах плагинов. Список — video/list.js, файлы video/<id>-<uk|en|ru>.mp4 и .jpg.
   Их делает HVAC-Stuff, docs/manual/media/anim/render.mjs. Нужен <div class="vids" id="vids" data-groups="qfc"></div> внутри своей секции. */
(function () {
  var H = window.HVAC, box = document.getElementById("vids");
  if (!box) return;
  var groups = box.dataset.groups.split(",");
  var mine = (window.HVAC_VIDEOS || []).filter(function (v) { return groups.indexOf(v.grp) >= 0; });
  if (!mine.length) { box.closest("section").hidden = true; return; }
  H.addStrings({
    uk: { "vid.eyebrow": "Відео", "vid.title": "Подивіться, як це працює", "vid.lead": "Одна функція — один ролик. Це анімації, намальовані за поведінкою плагіна, а не запис екрана Revit.", "vid.note": "Анімація, {0} с" },
    en: { "vid.eyebrow": "Videos", "vid.title": "See it in action", "vid.lead": "One function, one video. These are animations drawn after the behavior of the plug-in, not Revit screen recordings.", "vid.note": "Animation, {0} s" },
    ru: { "vid.eyebrow": "Видео", "vid.title": "Посмотрите, как это работает", "vid.lead": "Одна функция — один ролик. Это анимации, нарисованные по поведению плагина, а не запись экрана Revit.", "vid.note": "Анимация, {0} с" }
  });
  H.apply();
  function render() {
    var l = H.lang();
    box.innerHTML = mine.map(function (v) {
      var file = "video/" + v.id + "-" + l;
      return '<article class="vid"><div class="screen"><video controls preload="none" playsinline poster="' + file + '.jpg" src="' + file + '.mp4"></video></div>' +
        '<div class="body"><h4>' + v.title[l] + "</h4><p>" + v.sub[l] + ". " + H.t("vid.note").replace("{0}", v.seconds) + "</p></div></article>";
    }).join("");
  }
  /* Играет только один ролик: остальные встают на паузу. */
  box.addEventListener("play", function (e) {
    box.querySelectorAll("video").forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);
  H.onLang(render);
})();
