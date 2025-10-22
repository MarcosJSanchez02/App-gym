const logoutBtn = document.getElementById('logoutBtn');
const backBtn = document.getElementById('backBtn');

// Verificar usuario
let usuario = localStorage.getItem('usuario') || sessionStorage.getItem('usuario');
if (!usuario) {
    window.location.href = 'login.html';
}

// Cerrar sesión
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('usuario');
    sessionStorage.removeItem('usuario');
    window.location.href = 'login.html';
});

// Volver atrás al home
backBtn.addEventListener('click', () => {
    window.location.href = 'home.html';
});

// Navegación entre subtarjetas
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        const titulo = card.querySelector('h2').textContent;
        if (titulo.includes('Fuerza')) {
            window.location.href = 'fuerza.html';
        } else if (titulo.includes('Cardio')) {
            window.location.href = 'cardio.html';
        } else if (titulo.includes('Flexibilidad')) {
            window.location.href = 'flexibilidad.html';
        }
    });
});
