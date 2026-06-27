/* suffering.js — раздел «Опыт» открывается только через осознанное страдание. */
(function () {
  "use strict";

  var btn = document.getElementById("sufferBtn");
  var vault = document.getElementById("experienceVault");
  if (!btn || !vault) return;

  // Чуть-чуть поторгуемся перед тем, как показать опыт.
  var ladder = [
    "Точно готовы?",
    "А если подумать?",
    "Последний шанс отступить",
    "Ну ладно, открываю",
  ];
  var step = 0;

  btn.addEventListener("click", function () {
    if (step < ladder.length) {
      btn.textContent = ladder[step];
      step += 1;
      return;
    }

    vault.hidden = false;
    btn.textContent = "Страдание принято ✓";
    btn.disabled = true;
    btn.style.opacity = "0.6";
    btn.style.cursor = "not-allowed";

    // Плавно подведём к разделу — единственная вежливость на сайте.
    vault.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
