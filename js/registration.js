
/* ==========================================================
   IRON CREST — REGISTRATION ENGINE
   Validation, password visibility, Supabase Auth
   and inline feedback.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".form");
    if (!form) return;

    const username = document.querySelector("#username");
    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const confirm = document.querySelector("#confirm");
    const terms = document.querySelector("#terms");
    const status = document.querySelector("#form-status");
    const submitButton = form.querySelector('[type="submit"]');

    // PASSWORD VISIBILITY
    document.querySelectorAll(".toggle").forEach(button => {
        button.addEventListener("click", () => {
            const input = button.parentElement.querySelector("input");
            if (!input) return;

            const isPassword = input.type === "password";
            input.type = isPassword ? "text" : "password";

            button.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );
        });
    });

    // INLINE STATUS
    function showStatus(message, type = "success") {
        status.textContent = message;
        status.className = `form-status visible ${type}`;
    }

    function clearStatus() {
        status.textContent = "";
        status.className = "form-status";
    }

    // FIELD MESSAGES
    function showMessage(field, message, success = false) {
        const element = document.querySelector(`#${field.id}-msg`);
        if (!element) return;

        element.textContent = message;
        element.classList.toggle("success", success);
        element.classList.toggle("error", !success && !!message);
    }

    // VALIDATION
    function validateUsername() {
        const value = username.value.trim();

        if (value.length < 3) {
            showMessage(username, "Username must contain at least 3 characters.");
            return false;
        }

        showMessage(username, "Username looks good.", true);
        return true;
    }

    function validateEmail() {
        const value = email.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

        if (!valid) {
            showMessage(email, "Enter a valid email address.");
            return false;
        }

        showMessage(email, "Email format looks good.", true);
        return true;
    }

    function validatePassword() {
        if (password.value.length < 8) {
            showMessage(password, "Password must contain at least 8 characters.");
            return false;
        }

        showMessage(password, "Password meets the minimum length.", true);
        return true;
    }

    function validateConfirm() {
        if (!confirm.value || confirm.value !== password.value) {
            showMessage(confirm, "Passwords do not match.");
            return false;
        }

        showMessage(confirm, "Passwords match.", true);
        return true;
    }

    // LIVE VALIDATION
    username.addEventListener("input", () => {
        validateUsername();
        clearStatus();
    });

    email.addEventListener("input", () => {
        validateEmail();
        clearStatus();
    });

    password.addEventListener("input", () => {
        validatePassword();
        if (confirm.value) validateConfirm();
        clearStatus();
    });

    confirm.addEventListener("input", () => {
        validateConfirm();
        clearStatus();
    });

    terms.addEventListener("change", clearStatus);

    // FORM SUBMISSION — SUPABASE AUTH
    form.addEventListener("submit", async event => {
        event.preventDefault();
        clearStatus();

        const usernameValid = validateUsername();
        const emailValid = validateEmail();
        const passwordValid = validatePassword();
        const confirmValid = validateConfirm();

        if (!terms.checked) {
            showStatus(
                "Please accept the Terms of Service and Privacy Policy.",
                "error"
            );
            return;
        }

        if (
            !usernameValid ||
            !emailValid ||
            !passwordValid ||
            !confirmValid
        ) {
            showStatus(
                "Please review the highlighted fields and try again.",
                "error"
            );
            return;
        }

        if (
            typeof supabaseClient === "undefined" ||
            !supabaseClient.auth
        ) {
            showStatus(
                "Connection unavailable. Please refresh and try again.",
                "error"
            );
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Creating account...";

        try {
            const usernameValue = username.value.trim();
            const emailValue = email.value.trim().toLowerCase();

            const { data, error } =
                await supabaseClient.auth.signUp({
                    email: emailValue,
                    password: password.value,
                    options: {
                        data: {
                            username: usernameValue
                        }
                    }
                });

            if (error) {
                throw error;
            }

            if (!data.user) {
                throw new Error(
                    "Account creation could not be confirmed. Please try again."
                );
            }

            // Save non-sensitive profile information locally.
            // Never store the password in local storage.
            if (
                typeof ICStorage !== "undefined" &&
                typeof ICStorage.saveUser === "function"
            ) {
                ICStorage.saveUser({
                    username: usernameValue,
                    email: emailValue
                });
            }

            if (data.session) {
                showStatus(
                    "Your IRON CREST account has been created successfully!"
                );
            } else {
                showStatus(
                    "Account created! Please check your email and confirm your address before logging in."
                );
            }

            submitButton.textContent = "Account created";

        } catch (error) {
            console.error("IRON CREST registration error:", error);

            showStatus(
                error.message || "Registration failed. Please try again.",
                "error"
            );

            submitButton.disabled = false;
            submitButton.textContent = "Create account";
        }
    });

});
