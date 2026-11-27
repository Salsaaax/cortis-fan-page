function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function showError(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.add("invalid");
}

function clearError(input, errorEl) {
    errorEl.textContent = "";
    input.classList.remove("invalid");
}

function showMessage(el, message, type) {
    el.textContent = message;
    el.className = "form-msg " + type; 
}


const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const loginMsg = document.querySelector("#login-msg");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    if (email === "") {
        showError(emailInput, emailError, "Email is required.");
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, emailError, "Please enter a valid email, e.g. name@email.com.");
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    if (password === "") {
        showError(passwordInput, passwordError, "Password is required.");
        isValid = false;
    } else if (password.length < 6) {
        showError(passwordInput, passwordError, "Password must be at least 6 characters.");
        isValid = false;
    } else {
        clearError(passwordInput, passwordError);
    }

    if (isValid) {
        showMessage(loginMsg, "Welcome back, COER! Taking you to the home page...", "success");
        setTimeout(function () {
            window.location.href = "index.html";
        }, 2000);
    } else {
        loginMsg.textContent = "";
    }
});

const togglePass = document.querySelector("#toggle-pass");
const eyeIcon = togglePass.querySelector("i");

togglePass.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";               
        eyeIcon.className = "bi bi-eye-slash";   
        togglePass.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";          
        eyeIcon.className = "bi bi-eye";         
        togglePass.setAttribute("aria-label", "Show password");
    }
});


document.querySelector("#forgot-link").addEventListener("click", function (event) {
    event.preventDefault();
    showMessage(document.querySelector("#forgot-msg"),
        "This is a fan page demo, so no account is stored.", "info");
});



const registerModal = document.querySelector("#register-modal");

function openRegister() {
    registerModal.classList.add("show");
}

function closeRegister() {
    registerModal.classList.remove("show");
}

document.querySelector("#open-register").addEventListener("click", function (event) {
    event.preventDefault();
    openRegister();
});

document.querySelector("#register-close").addEventListener("click", closeRegister);

document.querySelector("#back-to-login").addEventListener("click", function (event) {
    event.preventDefault();
    closeRegister();
});

registerModal.addEventListener("click", function (event) {
    if (event.target === registerModal) {
        closeRegister();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && registerModal.classList.contains("show")) {
        closeRegister();
    }
});

const registerForm = document.querySelector("#register-form");
const regName = document.querySelector("#reg-name");
const regEmail = document.querySelector("#reg-email");
const regPassword = document.querySelector("#reg-password");
const regConfirm = document.querySelector("#reg-confirm");
const registerMsg = document.querySelector("#register-msg");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = regName.value.trim();
    const email = regEmail.value.trim();
    const password = regPassword.value;
    const confirm = regConfirm.value;
    let isValid = true;

    if (name === "") {
        showError(regName, document.querySelector("#reg-name-error"), "Name is required.");
        isValid = false;
    } else {
        clearError(regName, document.querySelector("#reg-name-error"));
    }

    if (email === "") {
        showError(regEmail, document.querySelector("#reg-email-error"), "Email is required.");
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(regEmail, document.querySelector("#reg-email-error"), "Please enter a valid email.");
        isValid = false;
    } else {
        clearError(regEmail, document.querySelector("#reg-email-error"));
    }

    if (password.length < 6) {
        showError(regPassword, document.querySelector("#reg-password-error"), "Password must be at least 6 characters.");
        isValid = false;
    } else {
        clearError(regPassword, document.querySelector("#reg-password-error"));
    }

    if (confirm === "") {
        showError(regConfirm, document.querySelector("#reg-confirm-error"), "Please confirm your password.");
        isValid = false;
    } else if (confirm !== password) {
        showError(regConfirm, document.querySelector("#reg-confirm-error"), "Passwords do not match.");
        isValid = false;
    } else {
        clearError(regConfirm, document.querySelector("#reg-confirm-error"));
    }

    if (isValid) {
        showMessage(registerMsg, "Account created! Welcome, " + name + ". You can sign in now.", "success");
        emailInput.value = email;

        setTimeout(function () {
            registerForm.reset();
            registerMsg.textContent = "";
            closeRegister();
        }, 2000);
    } else {
        registerMsg.textContent = "";
    }
});

const allInputs = document.querySelectorAll(".form input");

for (let i = 0; i < allInputs.length; i++) {
    allInputs[i].addEventListener("input", function () {
        // id error selalu = id input + "-error", contoh: "email" -> "email-error"
        const errorEl = document.querySelector("#" + this.id + "-error");
        if (this.classList.contains("invalid") && errorEl) {
            clearError(this, errorEl);
        }
    });
}