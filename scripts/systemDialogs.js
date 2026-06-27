/* systemDialogs.js — системные решения, которых никто не просил. */
(function () {
  "use strict";

  var exitSurvey = document.getElementById("exitSurvey");
  var exitYes = document.getElementById("exitYes");
  var exitNo = document.getElementById("exitNo");
  var exitAnswer = document.getElementById("exitAnswer");
  var darkThemeBtn = document.getElementById("darkThemeBtn");
  var darkThemeScreen = document.getElementById("darkThemeScreen");
  var leaveDarkTheme = document.getElementById("leaveDarkTheme");

  function showExitSurvey() {
    if (!exitSurvey || !exitSurvey.hidden) return;
    exitSurvey.hidden = false;
    document.body.classList.add("is-locked");
  }

  // Отсчитываем пять секунд только после того, как человеку показали сам сайт.
  document.addEventListener("about:unlocked", function () {
    window.setTimeout(showExitSurvey, 5000);
  }, { once: true });

  if (exitYes && exitSurvey && exitAnswer) {
    exitYes.addEventListener("click", function () {
      exitAnswer.hidden = false;
      exitAnswer.textContent = "Выход не входит в текущий спринт. Retention +1.";
      exitYes.textContent = "Выйти ещё сильнее";
      exitSurvey.classList.remove("is-refusing");
      window.requestAnimationFrame(function () {
        exitSurvey.classList.add("is-refusing");
      });
    });
  }

  if (exitNo && exitSurvey) {
    exitNo.addEventListener("click", function () {
      exitSurvey.hidden = true;
      document.body.classList.remove("is-locked");
    });
  }

  if (darkThemeBtn && darkThemeScreen && leaveDarkTheme) {
    darkThemeBtn.addEventListener("click", function () {
      darkThemeScreen.hidden = false;
      document.body.classList.add("is-locked");
      leaveDarkTheme.focus();
    });

    leaveDarkTheme.addEventListener("click", function () {
      darkThemeScreen.hidden = true;
      if (!exitSurvey || exitSurvey.hidden) document.body.classList.remove("is-locked");
      darkThemeBtn.textContent = "Тёмная тема (внутри)";
      darkThemeBtn.focus();
    });
  }
})();
