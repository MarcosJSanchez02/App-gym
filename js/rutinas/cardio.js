const ejerciciosCardio = [
    { nombre: "Saltar la cuerda", descripcion: "Mejora resistencia y coordinación." },
    { nombre: "Burpees", descripcion: "Alta intensidad, combina sentadilla, salto y flexión." },
    { nombre: "Correr en cinta", descripcion: "Cardio de bajo impacto, controla velocidad e intensidad." },
    { nombre: "Bicicleta estática", descripcion: "Fortalece piernas y mejora resistencia cardiovascular." },
    { nombre: "Mountain climbers", descripcion: "Trabaja abdomen, brazos y piernas mientras eleva tu ritmo." },
    { nombre: "Jumping jacks", descripcion: "Elevan frecuencia cardíaca y mejoran coordinación." },
    { nombre: "Step-ups", descripcion: "Subir y bajar de un escalón, excelente para piernas y glúteos." },
    { nombre: "High knees", descripcion: "Corre en el lugar elevando rodillas al pecho, tonifica piernas." },
    { nombre: "Sprints cortos", descripcion: "Corre a máxima velocidad en distancias cortas, mejora potencia y resistencia." },
    { nombre: "Box jumps", descripcion: "Saltos sobre plataforma, trabaja piernas y potencia explosiva." }
];

const container = document.getElementById("cardioContainer");

function mostrarEjercicios() {
    ejerciciosCardio.forEach((ejercicio, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const titulo = document.createElement("h2");
        titulo.textContent = ejercicio.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = ejercicio.descripcion;

        card.appendChild(titulo);
        card.appendChild(descripcion);
        container.appendChild(card);
        card.style.animationDelay = `${0.1 + index * 0.1}s`;
    });
}

mostrarEjercicios();

document.getElementById("btnVolver").addEventListener("click", () => {
    window.location.href = "/pages/rutinas.html";
});

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    window.location.href = "/pages/login.html";
});
