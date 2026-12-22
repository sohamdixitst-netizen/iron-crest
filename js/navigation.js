
/* ==========================================================
   IRON CREST — NAVIGATION ENGINE
   Handles page transitions and onboarding progression.
   ========================================================== */

const ICNavigation = (() => {

    const ROUTES = {
        home: "index.html",
        registration: "registration.html",
        login: "login.html",
        welcome: "welcome.html",
        interests: "interests.html",
        assessment: "assessment.html",
        analysis: "analysis.html",
        journey: "journey.html"
    };

    function goTo(page) {
        const destination = ROUTES[page];

        if (!destination) {
            console.error("IRON CREST: Unknown destination:", page);
            return;
        }

        window.location.href = destination;
    }

    function getCurrentPage() {
        const file = window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        return file.replace(".html", "") || "home";
    }

    function goBack(fallback = "home") {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            goTo(fallback);
        }
    }

    function connectLinks() {
        document.querySelectorAll("[data-navigate]").forEach(element => {
            element.addEventListener("click", event => {
                event.preventDefault();
                goTo(element.dataset.navigate);
            });
        });
    }

    return {
        goTo,
        goBack,
        getCurrentPage,
        connectLinks
    };

})();
