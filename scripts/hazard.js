/* hazard.js — предупреждающая полоса, которую невозможно закрыть «по-человечески». */
(function () {
  "use strict";

  var bar = document.getElementById("hazard");
  var btn = document.getElementById("hazardClose");
  if (!bar || !btn) return;

  var phrases = [
    "Не закрывать",
    "Точно не закрывать",
    "Кнопка передумала",
    "Попробуйте ещё раз",
    "Почти закрыли",
    "А вот и нет",
  ];
  var i = 0;

  btn.addEventListener("click", function () {
    i += 1;
    if (i < phrases.length) {
      btn.textContent = phrases[i];
      bar.style.transform = "translateX(" + (i % 2 ? "6px" : "-6px") + ")";
      return;
    }
    // На шестой раз честно прячем — упорство вознаграждается.
    bar.style.transition = "opacity .4s ease, transform .4s ease";
    bar.style.opacity = "0";
    bar.style.transform = "translateY(-100%)";
    window.setTimeout(function () {
      bar.remove();
    }, 400);
  });
})();
