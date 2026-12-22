
/* ==========================================================
   IRON CREST — ONBOARDING ENGINE
   Saves and restores onboarding form information.
   ========================================================== */

const ICOnboarding = (() => {

    function saveSection(sectionName, form) {
        if (!sectionName || !form) {
            console.error("IRON CREST: Missing section or form.");
            return false;
        }

        const sectionData = {};

        Array.from(form.elements).forEach(field => {
            if (!field.name || field.disabled) return;

            const type = field.type;

            if (["submit", "button", "reset", "file"].includes(type)) {
                return;
            }

            if (type === "radio") {
                if (field.checked) {
                    sectionData[field.name] = field.value;
                } else if (!(field.name in sectionData)) {
                    sectionData[field.name] = null;
                }
                return;
            }

            if (type === "checkbox") {
                if (!Array.isArray(sectionData[field.name])) {
                    sectionData[field.name] = [];
                }

                if (field.checked) {
                    sectionData[field.name].push(field.value);
                }
                return;
            }

            if (field.tagName === "SELECT" && field.multiple) {
                sectionData[field.name] = Array.from(field.selectedOptions)
                    .map(option => option.value);
                return;
            }

            sectionData[field.name] = field.value;
        });

        const user = ICStorage.getUser();
        const onboarding = user.onboarding || {};

        return ICStorage.saveUser({
            onboarding: {
                ...onboarding,
                [sectionName]: sectionData
            }
        });
    }

    function restoreSection(sectionName, form) {
        if (!sectionName || !form) return false;

        const user = ICStorage.getUser();
        const savedData = user.onboarding?.[sectionName];

        if (!savedData) return false;

        Array.from(form.elements).forEach(field => {
            if (!field.name || field.disabled) return;

            const value = savedData[field.name];

            if (value === undefined) return;

            if (field.type === "radio") {
                field.checked = field.value === value;
                return;
            }

            if (field.type === "checkbox") {
                field.checked = Array.isArray(value)
                    ? value.includes(field.value)
                    : Boolean(value);
                return;
            }

            if (field.tagName === "SELECT" && field.multiple) {
                Array.from(field.options).forEach(option => {
                    option.selected = Array.isArray(value)
                        && value.includes(option.value);
                });
                return;
            }

            field.value = value ?? "";
        });

        return true;
    }

    function getSection(sectionName) {
        const user = ICStorage.getUser();
        return user.onboarding?.[sectionName] || null;
    }

    return {
        saveSection,
        restoreSection,
        getSection
    };

})();
