/* normalize.js — кнопка «Сделать нормально», которая делает строго хуже. */
(function () {
  "use strict";

  var btn = document.getElementById("normalizeBtn");
  if (!btn) return;

  // Каждое нажатие «улучшает» сайт ещё на одну ступень падения.
  var stages = [
    function () {
      document.body.style.filter = "hue-rotate(90deg)";
      return "Готово! Стало нормально (на 12%)";
    },
    function () {
      document.body.style.filter = "hue-rotate(180deg) invert(0.1)";
      document.body.style.fontStyle = "italic";
      return "Ещё нормальнее. Курсив добавлен бесплатно";
    },
    function () {
      document.body.style.filter = "hue-rotate(270deg) saturate(2)";
      document.documentElement.style.setProperty("--paper", "#ff66cc");
      return "Идеально. Теперь розовый";
    },
    function () {
      document.body.style.transform = "rotate(0.6deg)";
      document.body.style.filter = "saturate(3) contrast(1.2)";
      return "Выпрямил. Кажется, наклонил";
    },
    function () {
      // Финальный аккорд: всё «нормально» откатывается с извинением.
      document.body.style.filter = "";
      document.body.style.transform = "";
      document.body.style.fontStyle = "";
      document.documentElement.style.setProperty("--paper", "#fdf6e3");
      return "Откатил всё. Нормально так и не наступило";
    },
  ];
  var i = 0;

  btn.addEventListener("click", function () {
    var message = stages[i % stages.length]();
    btn.textContent = message;
    i += 1;
  });
})();
