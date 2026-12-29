import api from "./api.js";

const ui = {
    async preencherFormulario(id) {
        try {
            const item = await api.buscarPorId(id);

            document.querySelector("#item-id").value = item.id;
            document.querySelector("#input-titulo").value = item.titulo;
            document.querySelector("#input-descricao").value = item.descricao;
        } catch (error) {
            alert("Erro ao carregar item no formulário.");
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

                const texto = document.createElement("span");
                texto.textContent = `${item.titulo} — ${item.descricao} `;

                const btnEditar = document.createElement("button");
                btnEditar.type = "button";
                btnEditar.textContent = "Editar";
                btnEditar.onclick = () => ui.preencherFormulario(item.id);

                li.append(texto, btnEditar);
                lista.appendChild(li);
            });
        } catch (error) {
            console.error(error);
        }
    }
};

export default ui;