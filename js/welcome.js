
/* ==========================================================
   IRON CREST — WELCOME ENGINE
   Handles the welcome page and onboarding entry.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.querySelector(".cta");

    if (!startButton) return;

    startButton.addEventListener("click", event => {
        event.preventDefault();

        // Move the member into interest selection.
        ICNavigation.goTo("interests");
    });

    console.log("IRON CREST — WELCOME SYSTEM ONLINE");

});
