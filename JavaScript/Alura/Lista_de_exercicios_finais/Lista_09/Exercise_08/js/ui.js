import api from "./api.js";

const ui = {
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

                const btnExcluir = document.createElement("button");
                btnExcluir.type = "button";
                btnExcluir.textContent = "Excluir";
                btnExcluir.onclick = async () => {
                    try {
                        await api.excluirItem(item.id);
                        await ui.renderizarItens();
                    } catch (error) {
                        alert("Não foi possível excluir o item.");
                    }
                };

                li.append(titulo, btnExcluir);
                lista.appendChild(li);
            });
        } catch (error) {
            console.error(error);
        }
    }
};

export default ui;