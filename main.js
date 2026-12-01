// La luz de la antorcha sigue al cursor
const raiz = document.documentElement;

document.addEventListener("mousemove", (evento) => {
    raiz.style.setProperty("--x", evento.clientX + "px");
    raiz.style.setProperty("--y", evento.clientY + "px");
});

// Botón para apagar y encender la antorcha
const boton = document.getElementById("btn-antorcha");

if (boton) {
    boton.addEventListener("click", () => {
        const apagada = document.body.classList.toggle("sin-antorcha");
        boton.textContent = apagada ? "Encender antorcha" : "Apagar antorcha";
    });
}
