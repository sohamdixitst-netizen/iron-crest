
/* ==========================================================
   IRON CREST — JOURNEY ENGINE
   Reads saved onboarding data and builds the member profile.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ------------------------------------------------------
    // INTEREST DATABASE
    // ------------------------------------------------------

    const INTERESTS = {
        fitness: "Fitness & Athletic Performance",
        "mental-discipline": "Mental Discipline & Focus",
        education: "Education & Learning",
        technology: "Technology & Coding",
        sports: "Sports & Skills",
        creativity: "Creativity & Art",
        productivity: "Personal Productivity",
        communication: "Communication & Confidence"
    };

    const PRIORITY_LABELS = {
        primary: "Primary",
        secondary: "Secondary",
        exploration: "Exploration"
    };

    const SESSION_LABELS = {
        "15-30": "15–30 minutes",
        "30-45": "30–45 minutes",
        "45-60": "45–60 minutes",
        flexible: "Flexible"
    };

    const DAYS_LABELS = {
        "2-3": "2–3 days",
        "4-5": "4–5 days",
        "6": "6 days",
        flexible: "Flexible"
    };

    const PREFERENCE_LABELS = {
        structured: "Structured missions",
        practical: "Practical missions",
        quick: "Quick missions",
        "deep-work": "Deep-work missions",
        creative: "Creative missions",
        mixed: "Mixed mission experience"
    };

    // ------------------------------------------------------
    // READ SAVED DATA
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
    // PROFILE HELPERS
    // ------------------------------------------------------

    function getDomainsByPriority(priority) {
        return selectedInterests.filter(
            id => assessment[`priority-${id}`] === priority
        );
    }

    function getDomainNames(domains) {
        return domains.map(id => INTERESTS[id]).join(", ");
    }

    function updateText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    // ------------------------------------------------------
    // DEVELOPMENT IDENTITY
    // ------------------------------------------------------

    function renderIdentity() {

        const primaryDomains = getDomainsByPriority("primary");
        const secondaryDomains = getDomainsByPriority("secondary");

        updateText(
            "journey-rank",
            "Placement pending"
        );

        updateText(
            "journey-primary",
            primaryDomains.length
                ? getDomainNames(primaryDomains)
                : "No primary focus assigned"
        );

        updateText(
            "journey-secondary",
            secondaryDomains.length
                ? getDomainNames(secondaryDomains)
                : "No secondary focus assigned"
        );

        const preferences = assessment["mission-preferences"] || [];

        updateText(
            "journey-approach",
            Array.isArray(preferences) && preferences.length
                ? preferences
                    .map(value => PREFERENCE_LABELS[value] || value)
                    .join(", ")
                : "Not specified"
        );

        updateText(
            "journey-commitment",
            DAYS_LABELS[assessment["days-per-week"]] || "Not specified"
        );

        updateText(
            "journey-availability",
            SESSION_LABELS[assessment["session-length"]] || "Not specified"
        );
    }

    // ------------------------------------------------------
    // DYNAMIC DEVELOPMENT DOMAIN CARDS
    // ------------------------------------------------------

    const DOMAIN_DETAILS = {
        fitness: {
            icon: "j-strength",
            description: "Develop physical capability through age-appropriate strength, speed, stamina and coordination.",
            objective: "Build a consistent foundation of athletic ability."
        },
        "mental-discipline": {
            icon: "j-control",
            description: "Develop focus, consistency, reflection and self-management.",
            objective: "Build sustainable habits and stronger concentration."
        },
        education: {
            icon: "j-code",
            description: "Strengthen understanding through focused learning and practical application.",
            objective: "Build knowledge through regular learning and practice."
        },
        technology: {
            icon: "j-code",
            description: "Develop technical understanding, programming and problem-solving skills.",
            objective: "Create practical projects and strengthen technical foundations."
        },
        sports: {
            icon: "j-athletic",
            description: "Improve technique, coordination, teamwork and sporting ability.",
            objective: "Develop sporting skills through structured practice."
        },
        creativity: {
            icon: "j-adaptive",
            description: "Explore artistic expression, original ideas and creative techniques.",
            objective: "Develop a consistent creative practice."
        },
        productivity: {
            icon: "j-consistency",
            description: "Improve planning, organisation and sustainable time management.",
            objective: "Build a practical system for managing responsibilities."
        },
        communication: {
            icon: "j-control",
            description: "Develop expression, listening, presentation and communication skills.",
            objective: "Build confidence through regular communication practice."
        }
    };

    const EXPERIENCE_LABELS = {
        beginner: "Beginner",
        developing: "Developing",
        experienced: "Experienced",
        advanced: "Advanced"
    };

    function createJourneyDomain(id) {
        const details = DOMAIN_DETAILS[id];

        if (!details) return null;

        const priority = assessment[`priority-${id}`] || "";
        const experience = assessment[`interest-experience-${id}`] || "";

        const article = document.createElement("article");
        article.className = "journey-domain";
        article.id = `journey-domain-${id}`;
        article.dataset.domain = id;
        article.dataset.priority = priority;

        const header = document.createElement("header");
        header.className = "journey-domain-top";

        const icon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        icon.setAttribute("class", "journey-icon");
        icon.setAttribute("aria-hidden", "true");

        const use = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "use"
        );

        use.setAttribute("href", `#${details.icon}`);
        icon.appendChild(use);

        const chip = document.createElement("span");
        chip.className = "journey-chip";
        chip.textContent = PRIORITY_LABELS[priority] || "Priority pending";

        header.append(icon, chip);

        const title = document.createElement("h3");
        title.className = "journey-domain-name";
        title.textContent = INTERESTS[id];

        const description = document.createElement("p");
        description.className = "journey-domain-text";
        description.textContent = details.description;

        const experienceText = document.createElement("p");
        experienceText.className = "journey-objective";

        const experienceLabel = document.createElement("span");
        experienceLabel.className = "journey-label";
        experienceLabel.textContent = "Current experience";

        experienceText.append(
            experienceLabel,
            document.createTextNode(
                EXPERIENCE_LABELS[experience] || "Not specified"
            )
        );

        const objective = document.createElement("p");
        objective.className = "journey-objective";

        const objectiveLabel = document.createElement("span");
        objectiveLabel.className = "journey-label";
        objectiveLabel.textContent = "Development objective";

        objective.append(
            objectiveLabel,
            document.createTextNode(details.objective)
        );

        const meter = document.createElement("div");
        meter.className = "journey-meter";

        const meterLabel = document.createElement("span");
        meterLabel.className = "journey-label";
        meterLabel.textContent = "Journey progress · starting point";

        const track = document.createElement("div");
        track.className = "journey-track";
        track.setAttribute("aria-label", "Journey not yet started");

        const fill = document.createElement("i");
        fill.className = "journey-fill";
        fill.style.width = "0%";

        track.appendChild(fill);
        meter.append(meterLabel, track);

        article.append(
            header,
            title,
            description,
            experienceText,
            objective,
            meter
        );

        return article;
    }

    function renderJourneyDomains() {
        const container = document.getElementById("journey-domain-list");

        if (!container) return;

        container.innerHTML = "";

        selectedInterests.forEach(id => {
            const card = createJourneyDomain(id);

            if (card) {
                container.appendChild(card);
            }
        });

        console.log(
            "IRON CREST — JOURNEY DOMAINS RENDERED:",
            selectedInterests
        );
    }
    
    // ------------------------------------------------------
    // DYNAMIC WEEKLY SCHEDULE
    // ------------------------------------------------------

    const DAY_ORDER = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday"
    ];

    const DAY_NAMES = {
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        sunday: "Sunday"
    };

    function getActiveDays() {
        const savedDays = assessment["active-days"];

        if (!Array.isArray(savedDays)) return [];

        return DAY_ORDER.filter(day => savedDays.includes(day));
    }

    function renderWeeklySchedule() {
        const container = document.getElementById("journey-week");

        if (!container) return;

        container.innerHTML = "";

        const activeDays = getActiveDays();

        DAY_ORDER.forEach(day => {
            const isSelected = activeDays.includes(day);

            const item = document.createElement("li");
            item.className = isSelected
                ? "journey-day journey-day-dev"
                : "journey-day journey-day-rest";

            item.dataset.day = day;
            item.dataset.type = isSelected ? "available" : "unselected";

            const name = document.createElement("span");
            name.className = "journey-day-name";
            name.textContent = DAY_NAMES[day];

            const icon = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );

            icon.setAttribute("class", "journey-icon");
            icon.setAttribute("aria-hidden", "true");

            const use = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "use"
            );

            use.setAttribute(
                "href",
                isSelected ? "#j-adaptive" : "#j-rest"
            );

            icon.appendChild(use);

            const focus = document.createElement("span");
            focus.className = "journey-day-focus";
            focus.textContent = isSelected
                ? "Available for development"
                : "Not selected";

            const kind = document.createElement("span");
            kind.className = "journey-day-kind";
            kind.textContent = isSelected
                ? "Selected availability"
                : "Outside selected availability";

            item.append(name, icon, focus, kind);
            container.appendChild(item);
        });

        console.log(
            "IRON CREST — ACTIVE DAYS:",
            activeDays
        );
    }

    // ------------------------------------------------------
    // PERSONAL MILESTONES
    // ------------------------------------------------------

    function renderMilestones() {
        const existing = document.getElementById("journey-milestones");

        if (existing) existing.remove();

        const domainsSection = document
            .getElementById("journey-domain-list")
            ?.closest(".journey-section");

        if (!domainsSection) return;

        const section = document.createElement("section");
        section.className = "journey-wrap journey-section";
        section.id = "journey-milestones";

        const header = document.createElement("header");
        header.className = "journey-head";

        const eyebrow = document.createElement("p");
        eyebrow.className = "journey-eyebrow";
        eyebrow.textContent = "02 / Personal milestones";

        const heading = document.createElement("h2");
        heading.className = "journey-section-title";
        heading.textContent = "Your milestones. Your progress.";

        header.append(eyebrow, heading);

        const content = document.createElement("div");
        content.className = "journey-principles";

        const rawMilestones = assessment.milestones || "";

        const milestones = rawMilestones
            .split(/\r?\n/)
            .map(value => value.trim())
            .filter(Boolean);

        if (milestones.length) {
            milestones.forEach((milestone, index) => {
                const card = document.createElement("article");
                card.className = "journey-principle";

                const label = document.createElement("p");
                label.className = "journey-label";
                label.textContent = `MILESTONE ${String(index + 1).padStart(2, "0")}`;

                const text = document.createElement("p");
                text.textContent = milestone;

                card.append(label, text);
                content.appendChild(card);
            });
        } else {
            const card = document.createElement("article");
            card.className = "journey-principle";

            const title = document.createElement("h3");
            title.textContent = "No milestones added yet.";

            const description = document.createElement("p");
            description.textContent =
                "You can define personal milestones as your journey develops.";

            card.append(title, description);
            content.appendChild(card);
        }

        section.append(header, content);

        domainsSection.insertAdjacentElement("afterend", section);
    }

    // ------------------------------------------------------
    // DYNAMIC JOURNEY STATISTICS
    // ------------------------------------------------------

    function renderJourneyStats() {
        const container = document.getElementById("journey-stats");

        if (!container) return;

        container.innerHTML = "";

        const activeDays = getActiveDays();
        const preferences = Array.isArray(assessment["mission-preferences"])
            ? assessment["mission-preferences"]
            : [];

        const primaryDomains = getDomainsByPriority("primary");

        const stats = [
            {
                value: selectedInterests.length,
                label: "Selected domains"
            },
            {
                value: activeDays.length,
                label: "Available days"
            },
            {
                value: primaryDomains.length,
                label: "Primary domains"
            },
            {
                value: preferences.length,
                label: "Mission preferences"
            }
        ];

        stats.forEach(stat => {
            const item = document.createElement("li");
            item.className = "journey-stat";

            const number = document.createElement("span");
            number.className = "journey-stat-num";
            number.textContent = stat.value;

            const label = document.createElement("span");
            label.className = "journey-stat-label";
            label.textContent = stat.label;

            item.append(number, label);
            container.appendChild(item);
        });
    }

    // ------------------------------------------------------
    // INITIALISE
    // ------------------------------------------------------

    if (!selectedInterests.length) {
        console.error(
            "IRON CREST: No saved interests found. Complete onboarding first."
        );

        updateText(
            "journey-primary",
            "Profile information unavailable"
        );
    } else {
        renderIdentity();
        renderJourneyDomains();
    }

    renderWeeklySchedule();
    renderMilestones();
    renderJourneyStats();

    console.log("IRON CREST — JOURNEY ENGINE ONLINE");
    console.log("IRON CREST — MEMBER INTERESTS:", selectedInterests);
    console.log("IRON CREST — MEMBER ASSESSMENT:", assessment);


});
