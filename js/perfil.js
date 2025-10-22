// Botones Volver y Cerrar sesión
document.getElementById("btnVolver").addEventListener("click", () => {
    window.location.href = "/pages/home.html";
});

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    window.location.href = "/pages/login.html";
});

// Función para cargar información del usuario
function cargarPerfil(usuario) {
    document.getElementById("nombreUsuario").textContent = usuario.nombre;
    document.getElementById("emailUsuario").textContent = usuario.email;
    document.getElementById("nivelUsuario").textContent = `Nivel: ${usuario.nivel}`;
    document.getElementById("metaUsuario").textContent = `Meta: ${usuario.meta}`;

    // Animar barras de estadísticas
    document.getElementById("entrenamientos").style.width = usuario.entrenamientos + "%";
    document.getElementById("calorias").style.width = usuario.calorias + "%";
    document.getElementById("progresoMeta").style.width = usuario.progreso + "%";
}

// Ejemplo de datos del usuario
const usuarioEjemplo = {
    nombre: "Marcos Sánchez",
    email: "marcos@email.com",
    nivel: "Intermedio",
    meta: "Mejorar resistencia cardiovascular",
    entrenamientos: 75, // porcentaje completado
    calorias: 60,       // porcentaje de objetivo
    progreso: 50        // progreso de la meta general
};

cargarPerfil(usuarioEjemplo);
