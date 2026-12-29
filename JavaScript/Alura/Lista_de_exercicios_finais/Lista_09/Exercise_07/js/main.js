import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarItens();

    const formulario = document.querySelector("#form-item");
    const btnCancelar = document.querySelector("#btn-cancelar");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const id = document.querySelector("#item-id").value;
        const titulo = document.querySelector("#input-titulo").value.trim();

        if (!titulo) {
            alert("Informe o título.");
            return;
        }

        try {
            if (id) {
                await api.editarItem({ id, titulo });
            } else {
                await api.salvarItem({ titulo });
            }

            await ui.renderizarItens();
            ui.limparFormulario();
        } catch (error) {
            alert("Erro ao salvar os dados.");
        }
    });

    btnCancelar.addEventListener("click", () => {
        ui.limparFormulario();
    });
});