import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const btnSimular = document.querySelector("#btn-simular-erro");

    btnSimular.addEventListener("click", () => {
        ui.mostrarErro("Falha ao conectar com o servidor.");
    });
});