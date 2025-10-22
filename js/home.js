document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logoutBtn");

    // ✅ Cerrar sesión
    logoutBtn.addEventListener("click", () => {
        // Limpiar usuario guardado en localStorage o sessionStorage
        localStorage.removeItem("usuario");
        sessionStorage.removeItem("usuario");

        // Redirigir al login
        window.location.href = "../pages/login.html";
    });

    // 🔹 Futuras funcionalidades pueden agregarse aquí
    // Por ejemplo: clic en tarjetas para mostrar detalles dinámicamente
});
