
/* ==========================================================
   IRON CREST — ANALYSIS ENGINE
   Dynamic profile generation, priorities, experience,
   availability and mission distribution.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ------------------------------------------------------
    // ELEMENTS
    // ------------------------------------------------------

    const $ = selector => document.querySelector(selector);

    const domainList = $("#domain-list");
    const experienceList = $("#experience-list");
    const status = $("#profile-status");

    if (!domainList || !experienceList) {
        console.error("IRON CREST: Analysis elements are missing.");
        return;
    }

    // ------------------------------------------------------
    // INTEREST DATABASE
    // ------------------------------------------------------

    const INTERESTS = {
        fitness: {
            name: "Fitness & Athletic Performance",
            icon: "i-strength",
            description: "Movement, physical skills and age-appropriate athletic development."
        },
        "mental-discipline": {
            name: "Mental Discipline & Focus",
            icon: "i-interests",
            description: "Focus, consistency, reflection and personal discipline."
        },
        education: {
            name: "Education & Learning",
            icon: "i-academic",
            description: "Focused study, revision, practice and deeper understanding."
        },
        technology: {
            name: "Technology & Coding",
            icon: "i-tech",
            description: "Practical projects, programming and problem-solving."
        },
        sports: {
            name: "Sports & Skills",
            icon: "i-strength",
            description: "Skill development, technique, teamwork and practice."
        },
        creativity: {
            name: "Creativity & Art",
            icon: "i-interests",
            description: "Creative exploration, artistic practice and original work."
        },
        productivity: {
            name: "Personal Productivity",
            icon: "i-clock",
            description: "Planning, organisation and sustainable routines."
        },
        communication: {
            name: "Communication & Confidence",
            icon: "i-interests",
            description: "Communication practice, expression and confidence."
        }
    };

    const PRIORITY_LABELS = {
        primary: "Primary Focus",
        secondary: "Secondary Focus",
        exploration: "Exploration"
    };

    const EXPERIENCE_LEVELS = [
        "beginner",
        "developing",
        "experienced",
        "advanced"
    ];

    const EXPERIENCE_LABELS = {
        beginner: "Beginner",
        developing: "Developing",
        experienced: "Experienced",
        advanced: "Advanced"
    };

    // ------------------------------------------------------
    // READ SAVED INFORMATION
    // ------------------------------------------------------

    function getSelectedInterests() {
        try {
            const saved = JSON.parse(
                localStorage.getItem("ironcrest.interests") || "[]"
            );

            if (!Array.isArray(saved)) return [];

            return saved.filter(id =>
                Object.prototype.hasOwnProperty.call(INTERESTS, id)
            );

        } catch (error) {
            console.error("IRON CREST: Could not read interests.", error);
            return [];
        }
    }

    function getAssessment() {
        if (
            typeof ICOnboarding !== "undefined" &&
            typeof ICOnboarding.getSection === "function"
        ) {
            return ICOnboarding.getSection("assessment") || {};
        }

        return {};
    }

    const selectedInterests = getSelectedInterests();
    const assessment = getAssessment();

    // ------------------------------------------------------
    // READ PRIORITIES AND EXPERIENCE
    // ------------------------------------------------------

    function getPriority(id) {
        return assessment[`priority-${id}`] || "";
    }

    function getExperience(id) {
        return assessment[`interest-experience-${id}`] || "";
    }

    function getDomainsByPriority(priority) {
        return selectedInterests.filter(
            id => getPriority(id) === priority
        );
    }

    const primaryDomains = getDomainsByPriority("primary");
    const secondaryDomains = getDomainsByPriority("secondary");
    const explorationDomains = getDomainsByPriority("exploration");

    // ------------------------------------------------------
    // DISPLAY STATUS
    // ------------------------------------------------------

    function setStatus(message) {
        if (!status) return;

        status.innerHTML =
            '<span class="status-dot" aria-hidden="true"></span>' + message;
    }

    // ------------------------------------------------------
    // PROFILE SUMMARY
    // ------------------------------------------------------

    const ambitionLabels = {
        strength: "Strength Development",
        skill: "Skill Mastery",
        academic: "Academic Development",
        technology: "Technology & Skill Mastery",
        discipline: "Mental Discipline",
        creative: "Creative Development",
        transformation: "Personal Transformation",
        multiple: "Multiple Areas of Development"
    };

    const ambition = assessment["primary-ambition"] || "";
    const generalExperience = assessment["experience-level"] || "";

    function updateText(selector, value) {
        const element = $(selector);
        if (element) element.textContent = value;
    }

    updateText(
       "#primary-ambition",
    primaryDomains.length
        ? primaryDomains.map(id => INTERESTS[id].name).join(", ")
        : ambitionLabels[ambition] || "No primary focus assigned"
    );

    updateText(
        "#secondary-ambition",
        secondaryDomains.length
            ? secondaryDomains.map(id => INTERESTS[id].name).join(", ")
            : "No secondary focus selected"
    );

    updateText(
        "#profile-experience",
        EXPERIENCE_LABELS[generalExperience] || "Not specified"
    );

    const missionPreferences =
        assessment["mission-preferences"] || [];

    const preferenceLabels = {
        structured: "Structured missions",
        practical: "Practical missions",
        quick: "Quick missions",
        "deep-work": "Deep-work missions",
        creative: "Creative missions",
        mixed: "Mixed mission experience"
    };

    updateText(
        "#profile-approach",
        Array.isArray(missionPreferences) && missionPreferences.length
            ? missionPreferences
                .map(value => preferenceLabels[value] || value)
                .join(", ")
            : "Not specified"
    );

    const sessionLabels = {
        "15-30": "15–30 minutes per session",
        "30-45": "30–45 minutes per session",
        "45-60": "45–60 minutes per session",
        flexible: "Flexible session length"
    };

    updateText(
        "#profile-time",
        sessionLabels[assessment["session-length"]] || "Not specified"
    );

    updateText(
        "#profile-days",
        assessment["days-per-week"]
            ? `${assessment["days-per-week"]} days per week`
            : "Not specified"
    );

    // ------------------------------------------------------
    // PROFILE DESIGNATION
    // ------------------------------------------------------

    function generateDesignation() {
    if (primaryDomains.length === 0) {
        return "Developing Strategist";
    }

    if (primaryDomains.length > 1) {
        return "Multi-Domain Strategist";
    }

    const designations = {
        fitness: "Athletic Aspirant",
        "mental-discipline": "Focused Strategist",
        education: "Knowledge Seeker",
        technology: "Emerging Technologist",
        sports: "Skill-driven Competitor",
        creativity: "Creative Architect",
        productivity: "Strategic Organiser",
        communication: "Confident Communicator"
    };

    return designations[primaryDomains[0]] || "Emerging Strategist";
}

    // ------------------------------------------------------
    // PROFILE ANALYSIS TEXT
    // ------------------------------------------------------

    function generateProfileAnalysis() {
        if (!selectedInterests.length) {
            return "No interests have been selected yet. Return to the Interests page to begin.";
        }

        const primaryText = primaryDomains.length
            ? primaryDomains.map(id => INTERESTS[id].name).join(", ")
            : "No primary focus assigned";

        const secondaryText = secondaryDomains.length
            ? secondaryDomains.map(id => INTERESTS[id].name).join(", ")
            : "No secondary focus assigned";

        return `Your profile identifies ${primaryText} as your primary development focus. ${secondaryText} ${
            secondaryDomains.length
                ? "will provide supporting development."
                : "has not been assigned a secondary role."
        } Your journey will be organised around your selected interests, experience levels and available time.`;
    }

    updateText("#profile-analysis", generateProfileAnalysis());

    // ------------------------------------------------------
    // DOMAIN CARDS
    // ------------------------------------------------------

    function createDomainCard(id) {
        const interest = INTERESTS[id];
        const priority = getPriority(id);
        const experience = getExperience(id);

        const article = document.createElement("article");

        article.className =
            "domain-card" + (priority === "primary" ? " is-primary" : "");

        article.id = `domain-${id}`;
        article.dataset.domain = id;
        article.dataset.priority = priority;
        article.dataset.experience = experience;

        const header = document.createElement("header");
        header.className = "domain-top";

        const icon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        icon.setAttribute("class", "icon");
        icon.setAttribute("aria-hidden", "true");

        const use = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "use"
        );

        use.setAttribute("href", `#${interest.icon}`);
        icon.appendChild(use);

        const tag = document.createElement("span");
        tag.className = "priority-tag";
        tag.textContent =
            PRIORITY_LABELS[priority] || "Priority not assigned";

        header.append(icon, tag);

        const title = document.createElement("h3");
        title.className = "domain-name";
        title.textContent = interest.name;

        const meta = document.createElement("p");
        meta.className = "domain-meta";

        const metaLabel = document.createElement("span");
        metaLabel.textContent = "Experience";

        const metaValue = document.createElement("b");
        metaValue.textContent =
            EXPERIENCE_LABELS[experience] || "Not specified";

        meta.append(metaLabel, metaValue);

        const description = document.createElement("p");
        description.className = "domain-desc";

        const descriptionLabel = document.createElement("span");
        descriptionLabel.className = "label-sm";
        descriptionLabel.textContent = "Suggested mission types";

        description.append(
            descriptionLabel,
            document.createTextNode(interest.description)
        );

        const edit = document.createElement("a");
        edit.className = "btn-edit";
        edit.href = "assessment.html#section-3";
        edit.textContent = "Edit";
        edit.setAttribute(
            "aria-label",
            `Edit ${interest.name}`
        );

        article.append(header, title, meta, description, edit);

        return article;
    }

    function renderDomains() {
        domainList.innerHTML = "";

        selectedInterests.forEach(id => {
            domainList.appendChild(createDomainCard(id));
        });

        if (!selectedInterests.length) {
            domainList.textContent = "No interests selected.";
        }
    }

    // ------------------------------------------------------
    // EXPERIENCE LIST
    // ------------------------------------------------------

    function renderExperience() {
        experienceList.innerHTML = "";

        selectedInterests.forEach(id => {
            const level = getExperience(id);
            const row = document.createElement("li");

            row.className = "exp-row";
            row.dataset.domain = id;
            row.dataset.level = level;

            const name = document.createElement("span");
            name.className = "exp-name";
            name.textContent = INTERESTS[id].name;

            const stages = document.createElement("ol");
            stages.className = "stages";
            stages.setAttribute(
                "aria-label",
                `Experience level: ${EXPERIENCE_LABELS[level] || "Not specified"}`
            );

            EXPERIENCE_LEVELS.forEach(stage => {
                const item = document.createElement("li");

                item.textContent = EXPERIENCE_LABELS[stage];

                if (stage === level) {
                    item.classList.add("is-active");

                    const selected = document.createElement("span");
                    selected.className = "sr-only";
                    selected.textContent = "Selected: ";

                    item.prepend(selected);
                }

                stages.appendChild(item);
            });

            row.append(name, stages);
            experienceList.appendChild(row);
        });
    }

    // ------------------------------------------------------
    // AVAILABILITY
    // ------------------------------------------------------

    const DAY_NAMES = {
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        sunday: "Sunday"
    };

    function renderAvailability() {
        const activeDays = assessment["active-days"] || [];

        const preferredDays = Array.isArray(activeDays)
            ? activeDays
            : [];

        const panels = document.querySelectorAll(".avail-panel dd");

        if (panels.length >= 4) {
            panels[0].textContent =
                sessionLabels[assessment["session-length"]] || "Not specified";

            panels[1].textContent =
                assessment["days-per-week"] || "Not specified";

            panels[2].textContent = preferredDays.length
                ? preferredDays.map(day => DAY_NAMES[day] || day).join(", ")
                : "Not specified";

            panels[3].textContent =
                assessment["days-per-week"] === "flexible"
                    ? "Flexible"
                    : "Based on selected availability";
        }

        const schedule = $("#weekly-schedule");

        if (!schedule) return;

        schedule.innerHTML = "";

        Object.entries(DAY_NAMES).forEach(([id, name]) => {
            const active = preferredDays.includes(id);

            const item = document.createElement("li");
            item.className = active ? "day is-active" : "day";
            item.dataset.day = id;

            const abbreviation = document.createElement("span");
            abbreviation.className = "day-abbr";
            abbreviation.textContent = id.slice(0, 3).toUpperCase();

            const dayName = document.createElement("span");
            dayName.className = "day-name";
            dayName.textContent = name;

            const dayStatus = document.createElement("span");
            dayStatus.className = "day-status";
            dayStatus.textContent = active
                ? "● Active"
                : "○ Flexible / rest";

            item.append(abbreviation, dayName, dayStatus);
            schedule.appendChild(item);
        });

        schedule.setAttribute(
            "aria-label",
            "Your selected weekly availability"
        );
    }

    // ------------------------------------------------------
    // MISSION DISTRIBUTION
    // ------------------------------------------------------

    function renderMissionDistribution() {
        const distribution = $("#mission-distribution");

        if (!distribution) return;

        const weights = {
            primary: 50,
            secondary: 30,
            exploration: 20
        };

        const counts = {
            primary: primaryDomains.length,
            secondary: secondaryDomains.length,
            exploration: explorationDomains.length
        };

        const totalWeight = Object.entries(counts).reduce(
            (sum, [priority, count]) =>
                sum + weights[priority] * count,
            0
        );

        const percentages = {};

        Object.keys(weights).forEach(priority => {
            percentages[priority] = totalWeight
                ? Math.round(
                    (weights[priority] * counts[priority] / totalWeight) * 100
                )
                : 0;
        });

        // Correct rounding so the total is exactly 100.
        const totalPercentage = Object.values(percentages).reduce(
            (sum, value) => sum + value,
            0
        );

        if (totalPercentage !== 100 && totalWeight > 0) {
            const largest = Object.keys(percentages).reduce(
                (a, b) => percentages[a] >= percentages[b] ? a : b
            );

            percentages[largest] += 100 - totalPercentage;
        }

        const bar = distribution.querySelector(".dist-bar");
        const legend = distribution.querySelector(".legend");

        if (!bar || !legend) return;

        bar.innerHTML = "";
        legend.innerHTML = "";

        bar.setAttribute(
            "aria-label",
            `Calculated mission distribution: primary ${percentages.primary} percent, secondary ${percentages.secondary} percent, exploration ${percentages.exploration} percent`
        );

        const classNames = {
            primary: "seg-50",
            secondary: "seg-30",
            exploration: "seg-20"
        };

        Object.keys(weights).forEach(priority => {
            if (!counts[priority]) return;

            const percentage = percentages[priority];

            const segment = document.createElement("span");
            segment.className = `seg ${classNames[priority]}`;
            segment.style.width = `${percentage}%`;
            segment.textContent = `${percentage}%`;

            bar.appendChild(segment);

            const item = document.createElement("li");

            const swatch = document.createElement("i");
            swatch.className = `sw sw-${Object.keys(weights).indexOf(priority) + 1}`;
            swatch.setAttribute("aria-hidden", "true");

            item.append(
                swatch,
                document.createTextNode(
                    `${PRIORITY_LABELS[priority]} — ${percentage}%`
                )
            );

            legend.appendChild(item);
        });

        if (!totalWeight) {
            bar.textContent = "Assign priorities to calculate distribution.";
            bar.removeAttribute("role");
            legend.textContent = "No priority distribution available.";
        }
    }

    // ------------------------------------------------------
    // STRATEGY CARDS
    // ------------------------------------------------------

    function renderStrategy() {
        const cards = document.querySelectorAll(".strategy .strat");

        const groups = [
            {
                title: "Primary development",
                ids: primaryDomains,
                description: "Your main development focus."
            },
            {
                title: "Supporting development",
                ids: secondaryDomains,
                description: "Your supporting development areas."
            },
            {
                title: "Exploration",
                ids: explorationDomains,
                description: "Areas you want to explore and discover."
            }
        ];

        cards.forEach((card, index) => {
            const group = groups[index];
            if (!group) return;

            const title = card.querySelector("h3");
            const paragraph = card.querySelector("p");

            if (title) title.textContent = group.title;

            if (paragraph) {
                paragraph.textContent = group.ids.length
                    ? `${group.description} ${group.ids
                        .map(id => INTERESTS[id].name)
                        .join(", ")}.`
                    : "No interests have been assigned to this priority.";
            }
        });
    }

    // ------------------------------------------------------
    // RECOMMENDATION REASONS
    // ------------------------------------------------------

    function renderReasons() {
        const reasons = document.querySelectorAll(".reasons .reason");

        if (reasons.length >= 3) {
            reasons[0].querySelector("p").textContent =
                selectedInterests.length
                    ? `You selected ${selectedInterests
                        .map(id => INTERESTS[id].name)
                        .join(", ")}.`
                    : "No interests have been selected.";

            reasons[1].querySelector("p").textContent =
                `Your priority selections assign ${primaryDomains.length} primary, ${secondaryDomains.length} secondary and ${explorationDomains.length} exploration domains.`;

            reasons[2].querySelector("p").textContent =
                `Your selected availability is ${sessionLabels[assessment["session-length"]] || "not specified"} and ${assessment["days-per-week"] || "an unspecified number of"} days per week.`;
        }
    }
    
    // ------------------------------------------------------
    // PROFILE CONFIRMATION & JOURNEY NAVIGATION
    // ------------------------------------------------------

    function connectProfileConfirmation() {
        const button = $("#confirm-profile");

        const accurate = $("#review-accurate");
        const realistic = $("#review-realistic");
        const adjustable = $("#review-adjust");

        if (!button || !accurate || !realistic || !adjustable) {
            console.error("IRON CREST: Confirmation elements are missing.");
            return;
        }

        button.addEventListener("click", event => {
            event.preventDefault();

            const checklist = {
                accurate: accurate.checked,
                realistic: realistic.checked,
                adjustable: adjustable.checked
            };

            const incomplete = [
                accurate,
                realistic,
                adjustable
            ].find(item => !item.checked);

            if (incomplete) {
                setStatus("Please complete all three review items before continuing.");
                incomplete.focus();
                return;
            }

            const saved = ICStorage.saveUser({
                journeyConfirmation: {
                    confirmed: true,
                    confirmedAt: new Date().toISOString(),
                    checklist
                }
            });

            if (!saved) {
                setStatus("Your confirmation could not be saved. Please try again.");
                return;
            }

            setStatus("Profile confirmed — opening your journey.");

            ICNavigation.goTo("journey");
        });
    }

    // ------------------------------------------------------
    // INITIALISE
    // ------------------------------------------------------

    if (!selectedInterests.length) {
        setStatus("Interests not found — return to onboarding");
    } else {
        setStatus("Profile ready for review");
    }

    renderDomains();
    renderExperience();
    renderAvailability();
    renderMissionDistribution();
    renderStrategy();
    renderReasons();
    connectProfileConfirmation();

    console.log("IRON CREST — ANALYSIS ENGINE ONLINE");
    console.log("IRON CREST — SELECTED INTERESTS:", selectedInterests);
    console.log("IRON CREST — PRIORITIES:", {
        primary: primaryDomains,
        secondary: secondaryDomains,
        exploration: explorationDomains
    });

});
