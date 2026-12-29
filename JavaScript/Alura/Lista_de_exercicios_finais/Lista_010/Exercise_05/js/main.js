// Exercício 95 [CRUD #4] — Ponto de entrada (DOMContentLoaded, submit único, cancelar e busca em tempo real)

import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarReceitas();

    const formulario = document.querySelector("#receita-form");
    const btnCancelar = document.querySelector("#botao-cancelar");
    const campoBusca = document.querySelector("#busca-receita");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const id = document.querySelector("#receita-id").value;
        const titulo = document.querySelector("#receita-titulo").value.trim();
        const categoria = document.querySelector("#receita-categoria").value;
        const ingredientes = document.querySelector("#receita-ingredientes").value.trim();

        if (!titulo || !ingredientes) {
            alert("Preencha o nome da receita e os ingredientes corretamente.");
            return;
        }

        try {
            if (id) {
                await api.editarReceita({ id, titulo, categoria, ingredientes });
            } else {
                await api.salvarReceita({ titulo, categoria, ingredientes });
            }

            await ui.renderizarReceitas();
            ui.limparFormulario();
        } catch (error) {
            alert("Erro ao salvar a receita. Seus dados foram mantidos no formulário.");
        }
    });

    btnCancelar.addEventListener("click", () => {
        ui.limparFormulario();
    });

    campoBusca.addEventListener("input", () => {
        const termoBusca = campoBusca.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".card-receita");

        cards.forEach((card) => {
            const titulo = card.querySelector(".receita-titulo").textContent.toLowerCase();
            const ingredientes = card.querySelector(".receita-ingredientes").textContent.toLowerCase();

            if (titulo.includes(termoBusca) || ingredientes.includes(termoBusca)) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});