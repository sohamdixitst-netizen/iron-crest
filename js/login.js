
/* ==========================================================
   IRON CREST — LOGIN ENGINE
   Validation, password visibility and status feedback.
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".form");
    if (!form) return;

    const email = document.querySelector("#email");
    const password = document.querySelector("#password");
    const remember = document.querySelector("#remember");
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

    // STATUS MESSAGES
    function showStatus(message, type = "success") {
        status.textContent = message;
        status.className = `form-status visible ${type}`;
    }

    function clearStatus() {
        status.textContent = "";
        status.className = "form-status";
    }

    // FIELD FEEDBACK
    function showMessage(field, message, success = false) {
        const element = document.querySelector(
            `#${field.id}-msg`
        );

        if (!element) return;

        element.textContent = message;
        element.classList.toggle("success", success);
        element.classList.toggle("error", !success && !!message);

        field.setAttribute("aria-invalid", String(!success));
    }

    // EMAIL VALIDATION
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

    // PASSWORD VALIDATION
    function validatePassword() {
        if (password.value.length < 8) {
            showMessage(
                password,
                "Password must contain at least 8 characters."
            );
            return false;
        }

        showMessage(password, "Password entered.", true);
        return true;
    }

    // LIVE VALIDATION
    email.addEventListener("input", () => {
        validateEmail();
        clearStatus();
    });

    password.addEventListener("input", () => {
        validatePassword();
        clearStatus();
    });

    // FORM SUBMISSION
    form.addEventListener("submit", event => {
        event.preventDefault();
        clearStatus();

        const emailValid = validateEmail();
        const passwordValid = validatePassword();

        if (!emailValid || !passwordValid) {
            showStatus(
                "Please review the highlighted fields.",
                "error"
            );

            if (!emailValid) {
                email.focus();
            } else {
                password.focus();
            }

            return;
        }

        // Authentication will be connected later.
        // Never save passwords in localStorage.
        showStatus(
            "Login details validated. Secure sign-in will be connected in the next stage."
        );

        submitButton.disabled = true;
        submitButton.textContent = "Details validated";
    });

    // Allow editing after validation.
    form.addEventListener("input", () => {
        submitButton.disabled = false;
        submitButton.textContent = "Sign in";
    });

});
