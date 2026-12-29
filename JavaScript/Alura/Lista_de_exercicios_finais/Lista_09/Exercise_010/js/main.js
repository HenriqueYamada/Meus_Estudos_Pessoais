// Exercício 90 [CRUD #3] — Ponto de entrada (DOMContentLoaded, submit de criação/edição e botão cancelar)

import api from "./api.js";
import ui from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarDespesas();

    const formulario = document.querySelector("#despesa-form");
    const btnCancelar = document.querySelector("#botao-cancelar");

    formulario.addEventListener("submit", async (event) => {
        event.preventDefault();

        const id = document.querySelector("#despesa-id").value;
        const descricao = document.querySelector("#despesa-descricao").value.trim();
        const valor = Number(document.querySelector("#despesa-valor").value);
        const categoria = document.querySelector("#despesa-categoria").value;

        if (!descricao || isNaN(valor) || valor <= 0) {
            alert("Preencha uma descrição válida e um valor maior que zero.");
            return;
        }

        try {
            if (id) {
                await api.editarDespesa({ id, descricao, valor, categoria });
            } else {
                await api.salvarDespesa({ descricao, valor, categoria });
            }

            await ui.renderizarDespesas();
            ui.limparFormulario();
        } catch (error) {
            console.error("Operação falhou; dados preservados no formulário:", error);
        }
    });

    btnCancelar.addEventListener("click", () => {
        ui.limparFormulario();
    });
});