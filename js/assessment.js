/* ==========================================================
   IRON CREST — ASSESSMENT ENGINE
   Dynamic interest assessment, priorities, saving and
   restoration of onboarding responses.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("assessment-form");
    const continueButton = document.getElementById("continue-btn");
    const specificList = document.querySelector(".specific-list");
    const priorityList = document.getElementById("priority-list");
    const milestones = document.getElementById("milestones");
    const milestonesCounter = document.getElementById("milestones-counter");

    if (!form || !continueButton || !specificList || !priorityList) {
        console.error("IRON CREST: Assessment elements are missing.");
        return;
    }

    const INTERESTS_KEY = "ironcrest.interests";

    const INTEREST_NAMES = {
        fitness: "Fitness & Athletic Performance",
        "mental-discipline": "Mental Discipline & Focus",
        education: "Education & Learning",
        technology: "Technology & Coding",
        sports: "Sports & Skills",
        creativity: "Creativity & Art",
        productivity: "Personal Productivity",
        communication: "Communication & Confidence"
    };

    const EXPERIENCE_LEVELS = [
        { value: "beginner", label: "Beginner" },
        { value: "developing", label: "Developing" },
        { value: "experienced", label: "Experienced" },
        { value: "advanced", label: "Advanced" }
    ];

    const PRIORITIES = [
        { value: "primary", label: "Primary focus" },
        { value: "secondary", label: "Secondary focus" },
        { value: "exploration", label: "Explore and discover" }
    ];

    // ------------------------------------------------------
    // STATUS MESSAGE
    // ------------------------------------------------------

    let status = document.getElementById("assessment-status");

    if (!status) {
        status = document.createElement("p");
        status.id = "assessment-status";
        status.className = "assessment-status";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        continueButton.insertAdjacentElement("beforebegin", status);
    }

    function showStatus(message, type = "info") {
        status.textContent = message;
        status.dataset.type = type;
        status.classList.add("is-visible");
    }

    function clearStatus() {
        status.textContent = "";
        status.classList.remove("is-visible");
        delete status.dataset.type;
    }

    // ------------------------------------------------------
    // READ SELECTED INTERESTS
    // ------------------------------------------------------

    function getSelectedInterests() {
        try {
            const saved = localStorage.getItem(INTERESTS_KEY);
            const interests = saved ? JSON.parse(saved) : [];

            if (!Array.isArray(interests)) return [];

            return interests.filter(id =>
                Object.prototype.hasOwnProperty.call(INTEREST_NAMES, id)
            );
        } catch (error) {
            console.error("IRON CREST: Could not read interests.", error);
            return [];
        }
    }

    const selectedInterests = getSelectedInterests();

    // ------------------------------------------------------
    // BUILD INTEREST-SPECIFIC EXPERIENCE ASSESSMENTS
    // ------------------------------------------------------

    function createExperienceAssessment(interestId) {
    const item = document.createElement("li");

    const name = document.createElement("span");
    name.className = "sp-interest";
    name.textContent = INTEREST_NAMES[interestId];

    const arrow = document.createElement("span");
    arrow.className = "sp-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";

    const select = document.createElement("select");
    select.className = "sp-level";
    select.name = `interest-experience-${interestId}`;
    select.id = `interest-experience-${interestId}`;
    select.required = true;

    select.setAttribute(
        "aria-label",
        `Experience level for ${INTEREST_NAMES[interestId]}`
    );

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select experience";
    placeholder.disabled = true;
    placeholder.selected = true;

    select.appendChild(placeholder);

    EXPERIENCE_LEVELS.forEach(level => {
        const option = document.createElement("option");
        option.value = level.value;
        option.textContent = level.label;
        select.appendChild(option);
    });

    item.append(name, arrow, select);

    return item;
}

    // ------------------------------------------------------
    // BUILD INTEREST PRIORITY PANELS
    // ------------------------------------------------------

    function createPriorityPanel(interestId, index) {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "priority-panel";
    fieldset.dataset.interestSlot = String(index + 1);

    fieldset.setAttribute(
        "aria-label",
        `Priority for ${INTEREST_NAMES[interestId]}`
    );

    // HEADER
    const header = document.createElement("div");
    header.className = "priority-head";

    const icon = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );

    icon.setAttribute("viewBox", "0 0 48 48");
    icon.setAttribute("class", "icon icon-sm");
    icon.setAttribute("aria-hidden", "true");

    const diamond = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
    );

    diamond.setAttribute("d", "M24 4 44 24 24 44 4 24z");
    icon.appendChild(diamond);

    const title = document.createElement("h3");
    title.className = "priority-name";
    title.textContent = INTEREST_NAMES[interestId];

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `DOMAIN 0${index + 1}`;

    header.append(icon, title, tag);

    // DESCRIPTION
    const description = document.createElement("p");
    description.className = "priority-description";
    description.textContent =
        "Define the role this domain will play in your journey.";

    // PRIORITY OPTIONS
    const options = document.createElement("div");
    options.className = "priority-options";

    const descriptions = {
        primary: "Your main area of development.",
        secondary: "An important supporting focus.",
        exploration: "An area you want to discover."
    };

    PRIORITIES.forEach((priority, optionIndex) => {
        const wrapper = document.createElement("div");
        wrapper.className = "choice choice-priority";

        const input = document.createElement("input");
        input.type = "radio";
        input.className = "choice-input";
        input.name = `priority-${interestId}`;
        input.id = `priority-${interestId}-${priority.value}`;
        input.value = priority.value;
        input.required = true;

        const label = document.createElement("label");
        label.className = "choice-label";
        label.htmlFor = input.id;

        // CARD TOP
        const top = document.createElement("span");
        top.className = "choice-top";

        const number = document.createElement("span");
        number.className = "choice-num";
        number.textContent = `0${optionIndex + 1}`;

        const mark = document.createElement("span");
        mark.className = "choice-mark";

        const check = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        check.setAttribute("viewBox", "0 0 16 16");
        check.setAttribute("aria-hidden", "true");

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute("d", "m3 8 3 3 7-7");

        check.appendChild(path);
        mark.appendChild(check);

        top.append(number, mark);

        // CARD TEXT
        const optionTitle = document.createElement("span");
        optionTitle.className = "choice-title";
        optionTitle.textContent = priority.label;

        const optionDescription = document.createElement("span");
        optionDescription.className = "choice-desc";
        optionDescription.textContent = descriptions[priority.value];

        label.append(top, optionTitle, optionDescription);

        wrapper.append(input, label);
        options.appendChild(wrapper);
    });

    fieldset.append(header, description, options);

    return fieldset;
}
// ------------------------------------------------------
// BUILD DYNAMIC INTEREST SECTIONS
// ------------------------------------------------------

function buildDynamicSections() {

    // Clear existing placeholder content
    specificList.innerHTML = "";
    priorityList.innerHTML = "";

    if (selectedInterests.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No interests selected.";
        specificList.appendChild(message);
        return;
    }

    // Generate experience assessments
    selectedInterests.forEach(interestId => {

        const experienceItem =
            createExperienceAssessment(interestId);

        specificList.appendChild(experienceItem);

    });

    // Generate priority panels
    selectedInterests.forEach((interestId, index) => {

        const priorityPanel =
            createPriorityPanel(interestId, index);

        priorityList.appendChild(priorityPanel);

    });

    console.log(
        "IRON CREST — DYNAMIC INTERESTS GENERATED:",
        selectedInterests
    );
}
    // ------------------------------------------------------
    // MILESTONE CHARACTER COUNTER
    // ------------------------------------------------------

    function updateMilestoneCounter() {
        if (!milestones || !milestonesCounter) return;

        const total = milestones.value.length;
        milestonesCounter.textContent = `${total}/500`;
    }

    if (milestones) {
        milestones.addEventListener("input", updateMilestoneCounter);
    }

    // ------------------------------------------------------
    // RESTORE PREVIOUS ASSESSMENT ANSWERS
    // ------------------------------------------------------

    function restoreAssessment() {
        if (
            typeof ICOnboarding === "undefined" ||
            typeof ICOnboarding.restoreSection !== "function"
        ) {
            console.error("IRON CREST: Onboarding engine is unavailable.");
            return;
        }

        ICOnboarding.restoreSection("assessment", form);
        updateMilestoneCounter();
    }

    // ------------------------------------------------------
    // VALIDATE ASSESSMENT
    // ------------------------------------------------------

    function validateAssessment() {
        clearStatus();

        if (selectedInterests.length === 0) {
            showStatus(
                "No interests were found. Return to the Interests page and select at least one domain.",
                "error"
            );
            return false;
        }

        const requiredRadioGroups = [
            "primary-ambition",
            "experience-level",
            "session-length",
            "days-per-week"
        ];

        for (const groupName of requiredRadioGroups) {
            const selected = form.querySelector(
                `input[name="${groupName}"]:checked`
            );

            if (!selected) {
                showStatus(
                    "Please complete all required assessment selections.",
                    "error"
                );

                const firstOption = form.querySelector(
                    `input[name="${groupName}"]`
                );

                firstOption?.focus();
                return false;
            }
        }

        for (const interestId of selectedInterests) {
            const experience = form.querySelector(
                `[name="interest-experience-${interestId}"]`
            );

            const priority = form.querySelector(
                `[name="priority-${interestId}"]:checked`
            );

            if (!experience || !experience.value || !priority) {
                showStatus(
                    `Please complete the experience and priority selections for ${INTEREST_NAMES[interestId]}.`,
                    "error"
                );

                experience?.focus();
                return false;
            }
        }

        const activeDays = form.querySelectorAll(
            'input[name="active-days"]:checked'
        );

        if (activeDays.length === 0) {
            showStatus("Please select at least one active day.", "error");
            form.querySelector('input[name="active-days"]')?.focus();
            return false;
        }

        const missionPreferences = form.querySelectorAll(
            'input[name="mission-preferences"]:checked'
        );

        if (missionPreferences.length === 0) {
            showStatus("Please select at least one mission preference.", "error");
            form.querySelector('input[name="mission-preferences"]')?.focus();
            return false;
        }

        return true;
    }

    // ------------------------------------------------------
    // SAVE AND CONTINUE
    // ------------------------------------------------------

    function continueToAnalysis(event) {
        event.preventDefault();

        if (!validateAssessment()) return;

        if (
            typeof ICOnboarding === "undefined" ||
            typeof ICOnboarding.saveSection !== "function"
        ) {
            showStatus(
                "The saving system is unavailable. Please reload the page.",
                "error"
            );
            return;
        }

        const saved = ICOnboarding.saveSection("assessment", form);

        if (!saved) {
            showStatus(
                "Your assessment could not be saved. Please try again.",
                "error"
            );
            return;
        }

        showStatus("Assessment saved. Preparing your analysis...", "success");

        if (
            typeof ICNavigation !== "undefined" &&
            typeof ICNavigation.goTo === "function"
        ) {
            ICNavigation.goTo("analysis");
        } else {
            window.location.href = "analysis.html";
        }
    }

    continueButton.addEventListener("click", continueToAnalysis);

    form.addEventListener("submit", continueToAnalysis);

    // ------------------------------------------------------
    // INITIALISE
    // ------------------------------------------------------

    buildDynamicSections();
    restoreAssessment();

    if (selectedInterests.length === 0) {
        showStatus(
            "Select at least one interest before starting your assessment.",
            "error"
        );
    }

    console.log("IRON CREST — ASSESSMENT ENGINE ONLINE");
    console.log("IRON CREST — SELECTED DOMAINS:", selectedInterests);

});