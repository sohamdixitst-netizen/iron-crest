
/* ==========================================================
   IRON CREST — STORAGE ENGINE
   Handles saving and retrieving onboarding information.
   ========================================================== */

const ICStorage = (() => {
    const STORAGE_KEY = "iron_crest_user";

    function getUser() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : {};
        } catch (error) {
            console.error("IRON CREST: Unable to read user data.", error);
            return {};
        }
    }

    function saveUser(updates) {
        try {
            const currentData = getUser();

            const updatedData = {
                ...currentData,
                ...updates,
                updatedAt: new Date().toISOString()
            };

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedData)
            );

            return true;
        } catch (error) {
            console.error("IRON CREST: Unable to save user data.", error);
            return false;
        }
    }

    function getValue(key) {
        return getUser()[key] ?? null;
    }

    function clearUser() {
        localStorage.removeItem(STORAGE_KEY);
    }

    return {
        getUser,
        saveUser,
        getValue,
        clearUser
    };
})();
