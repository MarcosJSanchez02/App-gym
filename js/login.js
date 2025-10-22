const loginBtn = document.getElementById('loginBtn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const rememberMe = document.getElementById('rememberMe');

loginBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    let valid = true;

    // Limpiar errores anteriores
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    // Validaciones simples
    if (username === '') {
        document.querySelector('#username + .error').textContent = 'El usuario es obligatorio';
        valid = false;
    }
    if (password === '') {
        document.querySelector('#password + .error').textContent = 'La contraseña es obligatoria';
        valid = false;
    }

    if (!valid) return;

    // Guardar usuario según Recordarme
    if (rememberMe.checked) {
        localStorage.setItem('usuario', username); // Persistente
    } else {
        sessionStorage.setItem('usuario', username); // Se borra al cerrar navegador
    }

    // Redirigir al home
    window.location.href = 'home.html';
});

// Mostrar / ocultar contraseña
const showPassword = document.getElementById('showPassword');
showPassword.addEventListener('change', () => {
    passwordInput.type = showPassword.checked ? 'text' : 'password';
});
