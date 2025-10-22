const ejerciciosFlexibilidad = [
    { nombre: "Estiramiento de cuello", descripcion: "Relaja los músculos del cuello y hombros." },
    { nombre: "Estiramiento de hombros", descripcion: "Mejora movilidad y reduce tensión." },
    { nombre: "Estiramiento de espalda", descripcion: "Flexiona suavemente para mejorar postura y flexibilidad." },
    { nombre: "Estiramiento de piernas", descripcion: "Estira cuádriceps, isquiotibiales y glúteos." },
    { nombre: "Giros de tronco", descripcion: "Incrementa la movilidad de la columna y abdomen." },
    { nombre: "Estiramiento de brazos", descripcion: "Relaja bíceps, tríceps y antebrazos." },
    { nombre: "Torsiones de cadera", descripcion: "Mejora movilidad de caderas y zona lumbar." },
    { nombre: "Estiramiento de pantorrillas", descripcion: "Flexibiliza músculos de la parte inferior de la pierna." },
    { nombre: "Flexión lateral", descripcion: "Incrementa la flexibilidad lateral de la columna." },
    { nombre: "Postura del gato y vaca", descripcion: "Suaviza y flexibiliza la columna vertebral." }
];

const containerFlex = document.getElementById("flexibilidadContainer");

function mostrarEjerciciosFlex() {
    ejerciciosFlexibilidad.forEach((ejercicio, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const titulo = document.createElement("h2");
        titulo.textContent = ejercicio.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = ejercicio.descripcion;

        card.appendChild(titulo);
        card.appendChild(descripcion);
        containerFlex.appendChild(card);
        card.style.animationDelay = `${0.1 + index * 0.1}s`;
    });
}

mostrarEjerciciosFlex();

document.getElementById("btnVolver").addEventListener("click", () => {
    window.location.href = "/pages/rutinas.html";
});

document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    window.location.href = "/pages/login.html";
});
