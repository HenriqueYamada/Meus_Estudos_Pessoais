import api from "./api.js";

const ui = {
    limparFormulario() {
        document.querySelector("#form-recado").reset();
    },

    async renderizarRecados() {
        const lista = document.querySelector("#lista-recados");
        lista.innerHTML = "";

        try {
            const recados = await api.buscarRecados();

            recados.forEach((recado) => {
                lista.innerHTML += `
                    <li data-id="${recado.id}">
                        <strong>${recado.autor}:</strong> ${recado.mensagem}
                    </li>
                `;
            });
        } catch (error) {
            console.error(error);
        }
    }
};

export default ui;