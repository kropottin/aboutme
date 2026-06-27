/* cookies.js — сначала вечный лоадер, потом согласие, где обе кнопки означают «да». */
(function () {
  "use strict";

  var loader = document.getElementById("loaderGate");
  var loaderDismiss = document.getElementById("loaderDismiss");
  var loaderStatus = document.getElementById("loaderStatus");
  var banner = document.getElementById("cookies");
  var accept = document.getElementById("cookieAccept");
  var reject = document.getElementById("cookieReject");
  if (!loader || !loaderDismiss || !banner || !accept || !reject) return;

  document.body.classList.add("is-locked");

  var loaderPhrases = [
    "99,9%. Осталось примерно навсегда.",
    "Проверяем наличие серьёзного лица…",
    "Синхронизируем div по центру…",
    "Скачиваем ещё один созвон…",
  ];
  var phraseIndex = 0;
  var phraseTimer = window.setInterval(function () {
    phraseIndex = (phraseIndex + 1) % loaderPhrases.length;
    if (loaderStatus) loaderStatus.textContent = loaderPhrases[phraseIndex];
  }, 1100);

  loaderDismiss.addEventListener("click", function () {
    window.clearInterval(phraseTimer);
    loader.style.transition = "transform .45s ease, opacity .45s ease";
    loader.style.transform = "translateY(-110%) rotate(-2deg)";
    loader.style.opacity = "0";

    window.setTimeout(function () {
      loader.remove();
      banner.hidden = false;
      accept.focus();
    }, 450);
  });

  function dismiss(message) {
    banner.style.transition = "transform .45s ease, opacity .45s ease";
    banner.style.transform = "scale(1.5) rotate(8deg)";
    banner.style.opacity = "0";
    window.setTimeout(function () {
      banner.remove();
      document.body.classList.remove("is-locked");
      document.dispatchEvent(new CustomEvent("about:unlocked"));
    }, 450);
    if (message) console.log("%c" + message, "color:#b6ff00");
  }

  accept.addEventListener("click", function () {
    dismiss("Куки приняты. Спасибо за доверие, оно будет израсходовано.");
  });

  // «Отказ», который на самом деле соглашается на большее. Классика.
  reject.addEventListener("click", function () {
    reject.textContent = "Настройки сохранены: принимать всё";
    window.setTimeout(function () {
      dismiss("Вы приняли ЕЩЁ больше куки. Кнопка работала как задумано.");
    }, 500);
  });
})();
