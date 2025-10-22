document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registerForm");
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const userError = document.getElementById("userError");
    const emailError = document.getElementById("emailError");
    const passError = document.getElementById("passError");
    const confirmError = document.getElementById("confirmError");
    const globalMessage = document.getElementById("globalMessage");
    const showRegisterPassword = document.getElementById("showRegisterPassword");

    // Mostrar/Ocultar contraseñas
    showRegisterPassword.addEventListener("change", () => {
        if(showRegisterPassword.checked){
            password.type = "text";
            confirmPassword.type = "text";
        } else {
            password.type = "password";
            confirmPassword.type = "password";
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errores
        userError.textContent = "";
        emailError.textContent = "";
        passError.textContent = "";
        confirmError.textContent = "";
        globalMessage.textContent = "";

        // Validar usuario
        if(username.value.trim() === "") {
            userError.textContent = "El usuario es obligatorio.";
            isValid = false;
        } else if(username.value.trim().length < 4) {
            userError.textContent = "Debe tener al menos 4 caracteres.";
            isValid = false;
        }

        // Validar email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(email.value.trim() === "") {
            emailError.textContent = "El correo es obligatorio.";
            isValid = false;
        } else if(!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Correo inválido.";
            isValid = false;
        }

        // Validar contraseña
        if(password.value.trim() === "") {
            passError.textContent = "La contraseña es obligatoria.";
            isValid = false;
        } else if(password.value.trim().length < 6) {
            passError.textContent = "Debe tener al menos 6 caracteres.";
            isValid = false;
        }

        // Confirmar contraseña
        if(confirmPassword.value.trim() === "") {
            confirmError.textContent = "Debes confirmar la contraseña.";
            isValid = false;
        } else if(confirmPassword.value.trim() !== password.value.trim()) {
            confirmError.textContent = "Las contraseñas no coinciden.";
            isValid = false;
        }

        if(isValid) {
            const users = JSON.parse(localStorage.getItem("users")) || [];

            if(users.find(u => u.email === email.value.trim())) {
                globalMessage.style.color = "#ff4d4d";
                globalMessage.textContent = "Este correo ya está registrado.";
                return;
            }

            users.push({
                username: username.value.trim(),
                email: email.value.trim(),
                password: password.value.trim()
            });

            localStorage.setItem("users", JSON.stringify(users));

            globalMessage.style.color = "#00ff88";
            globalMessage.textContent = "Registro exitoso ✅ Redirigiendo al login...";

            setTimeout(() => {
                window.location.href = "../index.html";
            }, 1500);
        }
    });
});
