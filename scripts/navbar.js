/* navbar.js — навигация, которая принципиально ведёт не туда. */
(function () {
  "use strict";

  var nav = document.getElementById("navbar");
  if (!nav) return;

  var links = nav.querySelectorAll("a[data-lies]");

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      // Подпись обещает одно, href указывает на другое,
      // а data-lies отправляет в третье. Полная честность во лжи.
      var targetId = link.getAttribute("data-lies");
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        flash(target);
      }
    });
  });

  // Короткая подсветка секции, чтобы было видно, куда нас обманули.
  function flash(el) {
    var prev = el.style.outline;
    el.style.outline = "6px solid var(--cyan)";
    window.setTimeout(function () {
      el.style.outline = prev;
    }, 700);
  }
})();
