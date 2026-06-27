/* runawayButton.js — кнопка «Связаться со мной» уважает личные границы. */
(function () {
  "use strict";

  var btn = document.getElementById("contactBtn");
  var hint = document.getElementById("contactHint");
  if (!btn) return;

  var dodges = 0;
  var caught = false;

  // Сдвигаем кнопку прочь от курсора. На тач-устройствах не дёргаемся,
  // иначе связаться будет физически невозможно (а это уже жестоко).
  function flee(event) {
    if (caught) return;

    var rect = btn.getBoundingClientRect();
    var cursorX = event.clientX;
    var cursorY = event.clientY;
    var btnX = rect.left + rect.width / 2;
    var btnY = rect.top + rect.height / 2;

    var dx = btnX - cursorX;
    var dy = btnY - cursorY;
    var dist = Math.hypot(dx, dy) || 1;

    // Чем ближе курсор — тем дальше прыжок.
    var push = Math.min(140, 4000 / dist);
    var moveX = (dx / dist) * push;
    var moveY = (dy / dist) * push;

    // Держим кнопку в пределах вьюпорта, чтобы не убежала в небытие.
    var maxX = window.innerWidth / 2 - rect.width;
    var maxY = 120;
    var nextX = clamp(currentX + moveX, -maxX, maxX);
    var nextY = clamp(currentY + moveY, -maxY, maxY);

    currentX = nextX;
    currentY = nextY;
    btn.style.transform = "translate(" + nextX + "px," + nextY + "px) rotate(" + (nextX / 10) + "deg)";

    dodges += 1;
    if (hint && dodges === 3) hint.hidden = false;
    if (hint && dodges === 9) hint.textContent = "Серьёзно, попробуйте поймать. Я подожду.";
  }

  var currentX = 0;
  var currentY = 0;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  btn.addEventListener("mouseover", flee);
  btn.addEventListener("mousemove", flee);

  // Если всё-таки поймали (клик прошёл) — сдаёмся достойно.
  btn.addEventListener("click", function () {
    caught = true;
    btn.style.transform = "translate(0,0)";
    btn.textContent = "Ладно, вы победили: kirill@about.exe";
    btn.style.background = "var(--bile)";
    btn.style.color = "var(--ink)";
    if (hint) {
      hint.hidden = false;
      hint.textContent = "Поздравляю. Это была проверка на упорство. Вы наняты (нет).";
    }
  });
})();
