document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");
    const globalMessage = document.getElementById("globalMessage");
    const showPassword = document.getElementById("showPassword");

    // Mostrar/ocultar contraseña
    showPassword.addEventListener("change", () => {
        if (showPassword.checked) {
            passwordInput.type = "text";
        } else {
            passwordInput.type = "password";
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errores
        userError.textContent = "";
        passError.textContent = "";
        globalMessage.textContent = "";

        // Validaciones básicas
        if (usernameInput.value.trim() === "") {
            userError.textContent = "El usuario o correo es obligatorio.";
            isValid = false;
        }

        if (passwordInput.value.trim() === "") {
            passError.textContent = "La contraseña es obligatoria.";
            isValid = false;
        }

        if (!isValid) return;

        // Obtener usuarios guardados
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(u => u.username === usernameInput.value.trim() || u.email === usernameInput.value.trim());

        if (!user) {
            globalMessage.style.color = "#ff4d4d";
            globalMessage.textContent = "Usuario o correo no registrado.";
            return;
        }

        if (user.password !== passwordInput.value.trim()) {
            globalMessage.style.color = "#ff4d4d";
            globalMessage.textContent = "Contraseña incorrecta.";
            return;
        }

        // Login exitoso
        localStorage.setItem("activeUser", JSON.stringify(user)); // Guardar usuario activo
        globalMessage.style.color = "#00ff88";
        globalMessage.textContent = "Login exitoso ✅ Redirigiendo...";

        setTimeout(() => {
            window.location.href = "pages/home.html";
        }, 1000);
    });
});
