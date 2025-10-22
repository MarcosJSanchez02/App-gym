document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");
  const backBtn = document.getElementById("backBtn");
  const routineList = document.getElementById("routineList");

  // ✅ Cerrar sesión
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("usuario");
    sessionStorage.removeItem("usuario");
    window.location.href = "../../login.html";
  });

  // 🔙 Volver a Rutinas
  backBtn.addEventListener("click", () => {
    window.location.href = "../rutinas.html"; // <-- Cambio aquí
  });

  // 💪 Rutinas de fuerza predefinidas
  const routines = [
    {
      nombre: "Pecho y tríceps",
      ejercicios: [
        "Press de banca (4x10)",
        "Fondos en paralelas (3x12)",
        "Extensión de tríceps con mancuerna (3x10)"
      ]
    },
    {
      nombre: "Espalda y bíceps",
      ejercicios: [
        "Dominadas (4x8)",
        "Remo con barra (3x10)",
        "Curl con barra (3x12)"
      ]
    },
    {
      nombre: "Piernas",
      ejercicios: [
        "Sentadillas (4x10)",
        "Peso muerto (3x8)",
        "Prensa (3x12)"
      ]
    },
    {
      nombre: "Hombros y core",
      ejercicios: [
        "Press militar (4x10)",
        "Elevaciones laterales (3x12)",
        "Plancha (3x1 min)"
      ]
    }
  ];

  // 🏋️ Mostrar las rutinas
  routines.forEach(rutina => {
    const card = document.createElement("div");
    card.classList.add("routine-card");

    const title = document.createElement("h3");
    title.textContent = rutina.nombre;

    const list = document.createElement("ul");
    rutina.ejercicios.forEach(ej => {
      const li = document.createElement("li");
      li.textContent = ej;
      list.appendChild(li);
    });

    card.appendChild(title);
    card.appendChild(list);
    routineList.appendChild(card);
  });
});
