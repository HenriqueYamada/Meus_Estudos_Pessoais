import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarItens();

    const formulario = document.querySelector("#form-item");

    formulario.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("Formulário enviado sem recarregar a página!");
    });
});