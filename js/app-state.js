
/* =====================================================
   IRON CREST — SHARED APPLICATION STATE
   Version 1.0
   ===================================================== */

const IC_STORE = "ironCrestProfile";

const IC_DEFAULT_PROFILE = {
  version: 1,
  account: {
    username: "",
    email: ""
  },
  onboarding: {
    interests: [],
    assessment: {
      primaryAmbition: "",
      experience: {},
      priorities: {},
      sessionLength: "",
      weeklyAvailability: "",
      activeDays: [],
      missionPreferences: [],
      milestones: ""
    },
    analysisReviewed: false,
    journeyConfirmed: false
  }
};

const IC = {
  getProfile() {
    try {
      const saved = localStorage.getItem(IC_STORE);

      if (!saved) {
        return structuredClone(IC_DEFAULT_PROFILE);
      }

      const parsed = JSON.parse(saved);

      return {
        ...structuredClone(IC_DEFAULT_PROFILE),
        ...parsed,
        account: {
          ...IC_DEFAULT_PROFILE.account,
          ...parsed.account
        },
        onboarding: {
          ...IC_DEFAULT_PROFILE.onboarding,
          ...parsed.onboarding,
          assessment: {
            ...IC_DEFAULT_PROFILE.onboarding.assessment,
            ...parsed.onboarding?.assessment
          }
        }
      };
    } catch (error) {
      console.error("IRON CREST: Could not load profile.", error);
      return structuredClone(IC_DEFAULT_PROFILE);
    }
  },

  saveProfile(profile) {
    try {
      localStorage.setItem(IC_STORE, JSON.stringify(profile));
      return true;
    } catch (error) {
      console.error("IRON CREST: Could not save profile.", error);
      return false;
    }
  },

  updateProfile(updates) {
    const current = this.getProfile();

    const updated = {
      ...current,
      ...updates,
      account: {
        ...current.account,
        ...(updates.account || {})
      },
      onboarding: {
        ...current.onboarding,
        ...(updates.onboarding || {})
      }
    };

    if (updates.onboarding?.assessment) {
      updated.onboarding.assessment = {
        ...current.onboarding.assessment,
        ...updates.onboarding.assessment
      };
    }

    return this.saveProfile(updated);
  },

  resetOnboarding() {
    const profile = this.getProfile();

    profile.onboarding =
      structuredClone(IC_DEFAULT_PROFILE.onboarding);

    return this.saveProfile(profile);
  }
};
