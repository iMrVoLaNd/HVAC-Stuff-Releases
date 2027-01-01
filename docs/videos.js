/* HVAC Stuff — проигрыватель роликов на странице плагина: список слева, выбранный ролик справа.
   Список роликов — video/list.js, файлы video/<id>-<uk|en|ru>.mp4 и .jpg (обложка). Их делает HVAC-Stuff,
   docs/manual/media/anim/render.mjs. Нужен <div class="player" id="player" data-group="qfc"> с .list и video внутри. */
(function () {
  var H = window.HVAC, box = document.getElementById("player");
  if (!box) return;
  var mine = (window.HVAC_VIDEOS || []).filter(function (v) { return v.grp === box.getAttribute("data-group"); });
  if (!mine.length) { box.closest("section").hidden = true; return; }
  var list = box.querySelector(".list"), video = box.querySelector("video"), chosen = 0;
  var SECONDS = { uk: "с", en: "s", ru: "с" };

  function show(play) {
    var file = "video/" + mine[chosen].id + "-" + H.lang();
    video.poster = file + ".jpg";
    video.src = file + ".mp4";
    Array.prototype.forEach.call(list.children, function (b, i) { b.setAttribute("aria-pressed", i === chosen); });
    if (play) { var started = video.play(); if (started) started.catch(function () {}); }
  }

  H.onLang(function (lang) {
    list.innerHTML = mine.map(function (v) {
      return '<button type="button" class="item"><b>' + v.title[lang] + "</b><span>" + v.sub[lang] + "</span><em>" + v.seconds + " " + SECONDS[lang] + "</em></button>";
    }).join("");
    Array.prototype.forEach.call(list.children, function (b, i) {
      b.addEventListener("click", function () { chosen = i; show(true); });
    });
    show(false);
  });
})();
