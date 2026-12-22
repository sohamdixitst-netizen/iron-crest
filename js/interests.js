
/* ==========================================================
   IRON CREST — INTERESTS ENGINE
   Selection counter, local persistence and navigation.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("interest-form");
    const checkboxes = document.querySelectorAll(
        'input[name="interests"]'
    );
    const count = document.getElementById("selection-count");
    const status = document.getElementById("selection-status");
    const continueButton = document.getElementById("continue-btn");

    if (!form || !count || !status || !continueButton) return;

    const STORAGE_KEY = "ironcrest.interests";

    // GET SELECTED DOMAINS
    function getSelectedInterests() {
        return Array.from(checkboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);
    }

    // UPDATE SELECTION COUNTER
    function updateSelectionCount() {
        const total = getSelectedInterests().length;

        count.textContent =
            `${total} ${total === 1 ? "domain" : "domains"} selected`;
    }

    // SAVE SELECTED DOMAINS
    function saveInterests() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(getSelectedInterests())
            );

            return true;
        } catch (error) {
            status.textContent =
                "Your selections could not be saved in this browser.";

            return false;
        }
    }

    // RESTORE PREVIOUS SELECTIONS
    function restoreInterests() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return;

            const selected = JSON.parse(saved);

            if (!Array.isArray(selected)) return;

            checkboxes.forEach(checkbox => {
                checkbox.checked = selected.includes(checkbox.value);
            });

            status.textContent =
                "Your previous domain selections have been restored.";
        } catch (error) {
            status.textContent =
                "Previous selections could not be restored. Please select your domains again.";
        }
    }

    // HANDLE SELECTION CHANGES
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            updateSelectionCount();

            if (saveInterests()) {
                status.textContent =
                    "Your domain selections have been saved.";
            }
        });
    });

    // CONTINUE TO ASSESSMENT
    function continueToAssessment(event) {
        event.preventDefault();

        if (getSelectedInterests().length === 0) {
            status.textContent =
                "Select at least one domain before continuing.";

            checkboxes[0]?.focus();
            return;
        }

        if (!saveInterests()) return;

        window.location.href = "assessment.html";
    }

    continueButton.addEventListener(
        "click",
        continueToAssessment
    );

    form.addEventListener("submit", continueToAssessment);

    // INITIALISE
    restoreInterests();
    updateSelectionCount();
});
