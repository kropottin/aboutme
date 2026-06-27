/* easterEggs.js — пасхалки, консольные приветы и вердикт чёрного пояса. */
(function () {
  "use strict";

  /* --- Вердикт по код-ревью --- */
  var beltBtn = document.getElementById("beltBtn");
  var verdict = document.getElementById("beltVerdict");
  var verdicts = [
    "Запрос на изменения. Обоснование: я 12 лет тренировался говорить «нет».",
    "Approve, но с подвохом: вы теперь должны мне рефакторинг.",
    "Reverted. Приёмом. С уважением.",
    "LGTM. (Looks Good, Try Me.)",
  ];
  var v = 0;
  if (beltBtn && verdict) {
    beltBtn.addEventListener("click", function () {
      verdict.hidden = false;
      verdict.textContent = verdicts[v % verdicts.length];
      v += 1;
    });
  }

  /* --- Настоящие отзывы существуют только юридически --- */
  var reviewsBtn = document.getElementById("realReviewsBtn");
  var realReviews = document.getElementById("realReviews");
  if (reviewsBtn && realReviews) {
    reviewsBtn.addEventListener("click", function () {
      realReviews.hidden = false;
      reviewsBtn.textContent = "Юристы уже выехали";
      reviewsBtn.disabled = true;
      reviewsBtn.style.opacity = "0.65";
    });
  }

  /* --- Пустые ссылки футера: честно признаются, что они пустые --- */
  var noops = document.querySelectorAll("[data-noop]");
  Array.prototype.forEach.call(noops, function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      var original = el.textContent;
      el.textContent = "(тут ничего нет, я предупреждал)";
      window.setTimeout(function () {
        el.textContent = original;
      }, 1400);
    });
  });

  /* --- Заголовок: тройной клик переключает «режим серьёзности» --- */
  var title = document.getElementById("heroTitle");
  if (title) {
    var clicks = 0;
    var timer = null;
    title.addEventListener("click", function () {
      clicks += 1;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        clicks = 0;
      }, 600);
      if (clicks >= 3) {
        clicks = 0;
        document.body.classList.toggle("serious-mode");
        if (document.body.classList.contains("serious-mode")) {
          document.body.style.filter = "grayscale(1)";
          console.log("%cРежим серьёзности активирован. Шутки временно недоступны.", "color:#888");
        } else {
          document.body.style.filter = "";
        }
      }
    });
  }

  /* --- Привет тем, кто открыл DevTools (то есть таким же, как Кирилл) --- */
  var hello = [
    "%cПривет, коллега 👋",
    "color:#ff00aa;font-size:20px;font-weight:bold",
  ];
  console.log(hello[0], hello[1]);
  console.log(
    "%cДа, футер сверху. Да, навбар снизу. Нет, это не баг.\n" +
      "Этот сайт прошёл 0 UX-аудитов из 10 — и горд этим.\n" +
      "Если читаете это — вы наняты в команду здравого смысла (вакансий нет).",
    "color:#00bbaa;font-size:13px"
  );
})();
