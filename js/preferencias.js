// ---------------- Botones de navegación ----------------
document.getElementById("btnVolver").addEventListener("click", () => {
    window.location.href = "/pages/home.html";
});

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    // Aquí puedes limpiar datos de sesión si los tienes
    localStorage.clear(); // ejemplo básico
    window.location.href = "/pages/login.html";
});

// ---------------- Guardar preferencias ----------------
const preferencias = [
    "notifEntrenamiento",
    "notifLogros",
    "notifPromos",
    "metaCalorias",
    "metaEntrenamientos",
    "prefFuerza",
    "prefCardio",
    "prefFlexibilidad"
];

preferencias.forEach(id => {
    const element = document.getElementById(id);
    if (!element) return;

    // Guardar en localStorage al cambiar
    element.addEventListener("change", () => {
        let value;
        if (element.type === "checkbox") {
            value = element.checked;
        } else {
            value = element.value;
        }
        localStorage.setItem(id, value);
        console.log(`Preferencia ${id} guardada:`, value);
    });

    // Recuperar valor guardado al cargar la página
    const saved = localStorage.getItem(id);
    if (saved !== null) {
        if (element.type === "checkbox") {
            element.checked = saved === "true";
        } else {
            element.value = saved;
        }
    }
});
