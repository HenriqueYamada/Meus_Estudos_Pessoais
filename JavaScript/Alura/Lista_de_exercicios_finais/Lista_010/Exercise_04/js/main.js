import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarReceitas();

    const campoBusca = document.querySelector("#busca-receita");

    campoBusca.addEventListener("input", () => {
        const termoBusca = campoBusca.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".card-receita");

        cards.forEach((card) => {
            const titulo = card.querySelector(".receita-titulo").textContent.toLowerCase();
            const ingredientes = card.querySelector(".receita-ingredientes").textContent.toLowerCase();

            if (titulo.includes(termoBusca) || ingredientes.includes(termoBusca)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});