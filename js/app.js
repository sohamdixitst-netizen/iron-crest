
/* ==========================================================
   IRON CREST — APPLICATION CORE
   Initialises all application systems.
   ========================================================== */

const IRONCREST = (() => {

    function init() {
        console.log("IRON CREST — SYSTEM INITIALISING");

        // Verify that all required modules are available.
        if (
            typeof ICStorage === "undefined" ||
            typeof ICNavigation === "undefined" ||
            typeof ICOnboarding === "undefined"
        ) {
            console.error("IRON CREST — A required module is missing.");
            return;
        }

        // Connect navigation links.
        ICNavigation.connectLinks();

        // Identify the current page.
        const currentPage = ICNavigation.getCurrentPage();

        console.log("IRON CREST — ACTIVE PAGE:", currentPage);
        console.log("IRON CREST — ALL SYSTEMS OPERATIONAL");
    }

    return { init };

})();

document.addEventListener("DOMContentLoaded", IRONCREST.init);
