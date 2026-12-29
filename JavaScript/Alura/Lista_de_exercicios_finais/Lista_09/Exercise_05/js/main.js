import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarRecados();

    const formulario = document.querySelector("#form-recado");
    const btnCancelar = document.querySelector("#btn-cancelar");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const autor = document.querySelector("#input-autor").value.trim();
        const mensagem = document.querySelector("#input-mensagem").value.trim();

        if (!autor || !mensagem) {
            alert("Preencha autor e mensagem corretamente (sem apenas espaços).");
            return;
        }

        try {
            await api.salvarRecado({ autor, mensagem });
            await ui.renderizarRecados();
            ui.limparFormulario();
        } catch (error) {
            alert("Não foi possível enviar o recado.");
        }
    });

    btnCancelar.addEventListener("click", () => {
        ui.limparFormulario();
    });
});