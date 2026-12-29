import api from "./api.js";

const ui = {
    limparFormulario() {
        document.querySelector("#form-item").reset();
        document.querySelector("#item-id").value = "";
    },

    async preencherFormulario(id) {
        try {
            const item = await api.buscarPorId(id);
            document.querySelector("#item-id").value = item.id;
            document.querySelector("#input-titulo").value = item.titulo;
        } catch (error) {
            alert("Erro ao carregar item para edição.");
        }
    },

    async renderizarItens() {
        const lista = document.querySelector("#lista-itens");
        lista.innerHTML = "";

        try {
            const itens = await api.buscarItens();

            itens.forEach((item) => {
                const li = document.createElement("li");
                li.setAttribute("data-id", item.id);

                const titulo = document.createElement("span");
                titulo.textContent = `${item.titulo} `;

                const btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.textContent = "Editar";
                btnEditar.onclick = () => ui.preencherFormulario(item.id);

                li.append(titulo, btnEditar);
                lista.appendChild(li);
            });
        } catch (error) {
            console.error(error);
        }
    }
};

export default ui;